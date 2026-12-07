import argparse
import json
import os
import re
import subprocess
import time
import numpy as np
import soundfile as sf
from mlx_audio.tts.utils import load_model

DEFAULT_MODEL_ID = "mlx-community/chatterbox-turbo-fp16"
DEFAULT_REF_DIR = "/Users/chahatsharma/.gemini/antigravity-cli/brain/0dd2f6a8-bd65-4bae-a681-394dced7c9f6/scratch/ref_voices_v2"
OUTPUT_AUDIO_DIR = "public/audio/characters"
MANIFEST_PATH = "src/data/characterVoicesManifest.ts"

CHARACTER_IDS = [
    "doraemon",
    "shinchan",
    "ironman",
    "spiderman",
    "batman",
    "captainamerica",
    "wonderwoman",
]

SPECIAL_LINES = [
    "Want to collaborate with Chahat? Transmit a message via the terminal below!",
    "Super interaction! +25 Neural Points awarded!",
    "Superpower combat maneuver executed!",
    "Deployed to screen! Watch me roam across the viewport!",
]


def prepare_text_for_speech(text: str) -> str:
    """Normalize acronyms, symbols, and proper nouns for natural TTS pronunciation."""
    t = text.strip()
    replacements = [
        ("CHAHAT.SYS", "Chahat Systems"),
        ("IIIT Sri City", "Triple I T Sree City"),
        ("Sri City", "Sree City"),
        ("J.A.R.V.I.S.", "Jarvis"),
        ("S.H.I.E.L.D.", "Shield"),
        ("YOLOv8n", "YOLO v8 nano"),
        ("YOLOv8", "YOLO v8"),
        ("9x6", "9 by 6"),
        ("4D", "four D"),
        ("22nd", "twenty-second"),
        ("100%", "one hundred percent"),
        ("10,000", "ten thousand"),
        ("4,500", "forty-five hundred"),
        ("2026", "twenty twenty-six"),
        ("+40 PTS", "plus 40 points"),
        ("+35 PTS", "plus 35 points"),
        ("+30 PTS", "plus 30 points"),
        ("+25 PTS", "plus 25 points"),
        ("+15 PTS", "plus 15 points"),
        ("+40", "plus 40"),
        ("+35", "plus 35"),
        ("+30", "plus 30"),
        ("+25", "plus 25"),
        ("+15", "plus 15"),
        ("MDP", "M D P"),
        ("DQN", "D Q N"),
        ("OCR", "O C R"),
        ("QR", "Q R"),
        ("ROS", "R O S"),
        ("PEW PEW PEW!", "pew, pew, pew!"),
        ("ACTION BEAM!", "Action beam!"),
        ("UNIBEAM PULSE!", "Uni-beam pulse!"),
        ("Ohohoho!", "Oh ho ho ho!"),
        ("Buri Buri Zaemon", "Buri Buri Zaymon"),
        ("Chocobi", "Chocko-bee"),
        ("Kasukabe", "Kasu-ka-bay"),
        ("Hiroshi", "Hee-ro-she"),
        ("Misae", "Mee-say"),
        ("Dorayaki", "Dora-yaki"),
        ("Take-Copter", "Take-copter"),
        ("KrishiDisha", "Krishi Disha"),
        ("CipherVerse", "Cipher-verse"),
        ("Cipherverse", "Cipher-verse"),
        ("Themyscira", "Themy-sceera"),
        ("Nasiko", "Nah-siko"),
        ("TADAAA!", "Ta-daa!"),
        ("—", ", "),
    ]
    for src, dst in replacements:
        t = t.replace(src, dst)
    return t


def parse_character_dialogues(ts_path: str) -> dict[str, list[tuple[str, int, str]]]:
    """Extract all (category, index, text) entries per character from src/data/characters.ts."""
    with open(ts_path, "r", encoding="utf-8") as f:
        text = f.read()

    char_blocks = re.findall(
        r"(\w+):\s*\{[\s\S]*?id:\s*'(\w+)'[\s\S]*?dialogues:\s*\{([\s\S]*?)\},\s*funFacts:",
        text,
    )

    parsed: dict[str, list[tuple[str, int, str]]] = {}
    for _, char_id, diag_text in char_blocks:
        if char_id not in CHARACTER_IDS:
            continue
        entries: list[tuple[str, int, str]] = []
        categories = re.findall(r"(\w+):\s*\[([\s\S]*?)\]", diag_text)
        for cat_name, lines_text in categories:
            # Match double-quoted or single-quoted JS string literals cleanly
            raw_matches = re.findall(r'"((?:[^"\\]|\\.)*)"|\'((?:[^\'\\]|\\.)*)\'', lines_text)
            lines = [m[0] if m[0] else m[1] for m in raw_matches]
            for idx, line in enumerate(lines):
                entries.append((cat_name, idx, line.strip()))
        parsed[char_id] = entries
    return parsed


def synthesize_to_mp3(model, spoken_text: str, mp3_path: str, tmp_wav: str):
    """Generate audio with preconditioned Chatterbox-Turbo model and normalize with speech-clarity EQ."""
    chunks = []
    for res in model.generate(text=spoken_text, temperature=0.42, top_p=0.88, repetition_penalty=1.3):
        chunks.append(np.array(res.audio))
    if not chunks:
        raise RuntimeError(f"Empty audio generated for: {spoken_text}")
    audio = np.concatenate(chunks, axis=0) if len(chunks) > 1 else chunks[0]
    sf.write(tmp_wav, audio, model.sample_rate)

    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-i",
            tmp_wav,
            "-af",
            "highpass=f=85,equalizer=f=2800:width_type=q:width=1.2:g=3.0,acompressor=threshold=-18dB:ratio=2.5:attack=5:release=60,loudnorm=I=-16:TP=-1.5:LRA=9,aresample=44100",
            "-b:a",
            "128k",
            mp3_path,
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        check=True,
    )
    if os.path.exists(tmp_wav):
        os.remove(tmp_wav)


def main():
    parser = argparse.ArgumentParser(description="Generate cloned character voice MP3s and manifest.")
    parser.add_argument("--ref-dir", default=DEFAULT_REF_DIR, help="Directory containing <charId>.wav reference files")
    parser.add_argument("--model-id", default=DEFAULT_MODEL_ID, help="MLX Chatterbox model ID")
    args = parser.parse_args()

    os.makedirs(OUTPUT_AUDIO_DIR, exist_ok=True)
    dialogues_by_char = parse_character_dialogues("src/data/characters.ts")

    print(f"Loading voice cloning model: {args.model_id}")
    model = load_model(args.model_id)

    manifest: dict[str, str] = {}
    expected_files: set[str] = set()
    t_start = time.time()

    for char_id in CHARACTER_IDS:
        ref_wav = os.path.join(args.ref_dir, f"{char_id}.wav")
        if not os.path.exists(ref_wav):
            raise FileNotFoundError(f"Missing reference audio for {char_id}: {ref_wav}")

        print(f"\n=== Preparing voice conditioning for {char_id} ({ref_wav}) ===")
        model.prepare_conditionals(ref_wav)

        entries = list(dialogues_by_char.get(char_id, []))
        for s_idx, s_line in enumerate(SPECIAL_LINES):
            entries.append(("special", s_idx, s_line.strip()))

        for cat_name, idx, line in entries:
            filename = f"{char_id}_{cat_name}_{idx}.mp3"
            mp3_path = os.path.join(OUTPUT_AUDIO_DIR, filename)
            tmp_wav = f"/tmp/raw_{char_id}_{cat_name}_{idx}.wav"
            web_url = f"/audio/characters/{filename}"

            manifest[f"{char_id}::{line}"] = web_url
            expected_files.add(filename)

            spoken_text = prepare_text_for_speech(line)
            synthesize_to_mp3(model, spoken_text, mp3_path, tmp_wav)
            print(f"  [OK] {filename}")

    # Remove stale MP3s so only active tracks remain
    for existing in os.listdir(OUTPUT_AUDIO_DIR):
        if existing.endswith(".mp3") and existing not in expected_files:
            os.remove(os.path.join(OUTPUT_AUDIO_DIR, existing))
            print(f"  [CLEANUP] Removed stale {existing}")

    json_manifest = json.dumps(manifest, indent=2, ensure_ascii=False)
    manifest_ts_content = f"""// Auto-generated Character Voices Audio Manifest
export const characterVoiceAudioMap: Record<string, string> = {json_manifest};

export function getCharacterVoiceAudio(charId: string, text: string): string | null {{
  const cleanText = text.trim();
  const key = `${{charId}}::${{cleanText}}`;
  if (characterVoiceAudioMap[key]) {{
    return characterVoiceAudioMap[key];
  }}
  // Fuzzy lookup in case of trailing quotes or ellipses
  for (const [k, url] of Object.entries(characterVoiceAudioMap)) {{
    if (k.startsWith(`${{charId}}::`)) {{
      const candidateText = k.slice(charId.length + 2);
      if (cleanText.includes(candidateText) || candidateText.includes(cleanText)) {{
        return url;
      }}
    }}
  }}
  return null;
}}
"""

    with open(MANIFEST_PATH, "w", encoding="utf-8") as f:
        f.write(manifest_ts_content)

    print(
        f"\nCompleted {len(manifest)} cloned voice tracks in {time.time() - t_start:.1f}s -> {MANIFEST_PATH}"
    )


if __name__ == "__main__":
    main()
