import os
import re
import asyncio
import subprocess
import json
import edge_tts

os.makedirs('public/audio/characters', exist_ok=True)

VOICE_CONFIGS = {
    'shinchan': {
        'voice': 'en-US-AnaNeural',
        'rate': '-5%',
        'pitch': '+14Hz'
    },
    'doraemon': {
        'voice': 'en-US-JennyNeural',
        'rate': '-6%',
        'pitch': '+12Hz'
    },
    'ironman': {
        'voice': 'en-US-BrianNeural',
        'rate': '-4%',
        'pitch': '-2Hz'
    },
    'spiderman': {
        'voice': 'en-US-SteffanNeural',
        'rate': '-2%',
        'pitch': '+3Hz'
    },
    'batman': {
        'voice': 'en-US-ChristopherNeural',
        'rate': '-12%',
        'pitch': '-20Hz'
    },
    'captainamerica': {
        'voice': 'en-US-GuyNeural',
        'rate': '-6%',
        'pitch': '-4Hz'
    },
    'wonderwoman': {
        'voice': 'en-US-EmmaNeural',
        'rate': '-5%',
        'pitch': '+0Hz'
    }
}

SPECIAL_LINES = [
    "Want to collaborate with Chahat? Transmit a message via the terminal below!",
    "Super interaction! +25 Neural Points awarded!",
    "Superpower combat maneuver executed!",
    "Deployed to screen! Watch me roam across the viewport!"
]

def prepare_text_for_speech(text: str) -> str:
    t = text.strip()
    t = t.replace('CHAHAT.SYS', 'Chahat Systems')
    t = t.replace('9x6', '9 by 6')
    t = t.replace('+25 PTS', 'plus 25 points')
    t = t.replace('+25', 'plus 25 points')
    t = t.replace('+30 PTS', 'plus 30 points')
    t = t.replace('+35 PTS', 'plus 35 points')
    t = t.replace('+40 PTS', 'plus 40 points')
    t = t.replace('+35', 'plus 35 points')
    t = t.replace('+40', 'plus 40 points')
    t = t.replace('+30', 'plus 30 points')
    t = t.replace('+15 PTS', 'plus 15 points')
    t = t.replace('+15', 'plus 15 points')
    t = t.replace('YOLOv8n', 'YOLO v8 nano')
    t = t.replace('YOLOv8', 'YOLO v8')
    t = t.replace('MDP', 'M D P')
    t = t.replace('DQN', 'D Q N')
    t = t.replace('OCR', 'O C R')
    t = t.replace('QR', 'Q R')
    t = t.replace('ROS', 'R O S')
    t = t.replace('IIIT Sri City', 'Triple I T Sri City')
    t = t.replace('Buri Buri Zaemon', 'Buri Buri Zaymon')
    t = t.replace('Misae', 'Misa-ae')
    t = t.replace('Dorayaki', 'Dora-yaki')
    t = t.replace('Take-Copter', 'Take-copter')
    return t

with open('src/data/characters.ts') as f:
    text = f.read()

char_blocks = re.findall(r'(\w+):\s*\{[\s\S]*?id:\s*\'(\w+)\'[\s\S]*?dialogues:\s*\{([\s\S]*?)\},\s*funFacts:', text)

manifest = {}

async def generate_all():
    for key, char_id, diag_text in char_blocks:
        if char_id not in VOICE_CONFIGS:
            continue
        cfg = VOICE_CONFIGS[char_id]
        print(f"\n=== Generating neural voice for: {char_id} ({cfg['voice']}) ===")
        
        categories = re.findall(r'(\w+):\s*\[([\s\S]*?)\]', diag_text)
        for cat_name, lines_text in categories:
            lines = re.findall(r'\"([^\"]+)\"', lines_text)
            for idx, line in enumerate(lines):
                filename = f"{char_id}_{cat_name}_{idx}.mp3"
                mp3_path = os.path.join('public/audio/characters', filename)
                raw_path = f"/tmp/raw_{filename}"
                web_url = f"/audio/characters/{filename}"
                
                manifest_key = f"{char_id}::{line.strip()}"
                manifest[manifest_key] = web_url
                
                spoken_text = prepare_text_for_speech(line)
                try:
                    comm = edge_tts.Communicate(spoken_text, cfg['voice'], rate=cfg['rate'], pitch=cfg['pitch'])
                    await comm.save(raw_path)
                    
                    # Volume normalize & resample to 44.1kHz with ffmpeg
                    subprocess.run([
                        'ffmpeg', '-y', '-i', raw_path,
                        '-af', 'volume=1.3,aresample=44100',
                        mp3_path
                    ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
                    if os.path.exists(raw_path):
                        os.remove(raw_path)
                    print(f"  [OK] {filename}")
                except Exception as e:
                    print(f"  [ERROR] {filename}: {e}")

        # Special action lines
        for s_idx, s_line in enumerate(SPECIAL_LINES):
            filename = f"{char_id}_special_{s_idx}.mp3"
            mp3_path = os.path.join('public/audio/characters', filename)
            raw_path = f"/tmp/raw_{filename}"
            web_url = f"/audio/characters/{filename}"
            manifest[f"{char_id}::{s_line.strip()}"] = web_url
            
            spoken_text = prepare_text_for_speech(s_line)
            try:
                comm = edge_tts.Communicate(spoken_text, cfg['voice'], rate=cfg['rate'], pitch=cfg['pitch'])
                await comm.save(raw_path)
                subprocess.run([
                    'ffmpeg', '-y', '-i', raw_path,
                    '-af', 'volume=1.3,aresample=44100',
                    mp3_path
                ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
                if os.path.exists(raw_path):
                    os.remove(raw_path)
                print(f"  [OK SPECIAL] {filename}")
            except Exception as e:
                print(f"  [ERROR SPECIAL] {filename}: {e}")

asyncio.run(generate_all())

# Write manifest TS file
json_manifest = json.dumps(manifest, indent=2)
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

with open('src/data/characterVoicesManifest.ts', 'w') as f:
    f.write(manifest_ts_content)

print(f"\nManifest regenerated with {len(manifest)} neural voice tracks in src/data/characterVoicesManifest.ts")
