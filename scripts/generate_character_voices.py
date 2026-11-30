import os
import re
import subprocess
import hashlib
import json

os.makedirs('public/audio/characters', exist_ok=True)

VOICE_CONFIGS = {
    'shinchan': {
        'voice': 'Junior',
        'rate': '170',
        'filter': 'asetrate=44100*1.32,aresample=44100,atempo=0.86,equalizer=f=2000:width_type=h:width=1000:g=5'
    },
    'doraemon': {
        'voice': 'Samantha',
        'rate': '185',
        'filter': 'asetrate=44100*1.28,aresample=44100,atempo=0.88,chorus=0.6:0.8:30:0.35:0.25:2'
    },
    'ironman': {
        'voice': 'Daniel',
        'rate': '185',
        'filter': 'highpass=f=280,lowpass=f=3600,equalizer=f=1700:width_type=h:width=800:g=6,aecho=0.8:0.7:12:0.25'
    },
    'spiderman': {
        'voice': 'Eddy (English (US))',
        'rate': '195',
        'filter': 'asetrate=44100*1.08,aresample=44100,atempo=0.96,treble=g=4:f=3200'
    },
    'batman': {
        'voice': 'Fred',
        'rate': '130',
        'filter': 'asetrate=44100*0.78,aresample=44100,atempo=1.2,bass=g=10:f=90'
    },
    'captainamerica': {
        'voice': 'Daniel',
        'rate': '155',
        'filter': 'equalizer=f=180:width_type=h:width=100:g=4,equalizer=f=2400:width_type=h:width=1000:g=2'
    },
    'wonderwoman': {
        'voice': 'Samantha',
        'rate': '160',
        'filter': 'equalizer=f=260:width_type=h:width=150:g=3,equalizer=f=3000:width_type=h:width=1200:g=2'
    }
}

SPECIAL_LINES = [
    "Want to collaborate with Chahat? Transmit a message via the terminal below!",
    "Super interaction! +25 Neural Points awarded!",
    "Superpower combat maneuver executed!",
    "Deployed to screen! Watch me roam across the viewport!"
]

with open('src/data/characters.ts') as f:
    text = f.read()

char_blocks = re.findall(r'(\w+):\s*\{[\s\S]*?id:\s*\'(\w+)\'[\s\S]*?dialogues:\s*\{([\s\S]*?)\},\s*funFacts:', text)

manifest = {}

for key, char_id, diag_text in char_blocks:
    if char_id not in VOICE_CONFIGS:
        continue
    cfg = VOICE_CONFIGS[char_id]
    print(f"=== Generating audio for character: {char_id} ===")
    
    categories = re.findall(r'(\w+):\s*\[([\s\S]*?)\]', diag_text)
    for cat_name, lines_text in categories:
        lines = re.findall(r'\"([^\"]+)\"', lines_text)
        for idx, line in enumerate(lines):
            filename = f"{char_id}_{cat_name}_{idx}.mp3"
            mp3_path = os.path.join('public/audio/characters', filename)
            web_url = f"/audio/characters/{filename}"
            
            # Map by exact text
            manifest_key = f"{char_id}::{line.strip()}"
            manifest[manifest_key] = web_url
            
            if not os.path.exists(mp3_path) or os.path.getsize(mp3_path) < 1000:
                aiff = f"/tmp/{char_id}_{cat_name}_{idx}.aiff"
                try:
                    subprocess.run(['say', '-v', cfg['voice'], '-r', cfg['rate'], '-o', aiff, line], check=True)
                    subprocess.run([
                        'ffmpeg', '-y', '-i', aiff,
                        '-af', cfg['filter'],
                        mp3_path
                    ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
                    if os.path.exists(aiff): os.remove(aiff)
                    print(f"  [OK] {filename}")
                except Exception as e:
                    print(f"  [ERROR] {filename}: {e}")
            else:
                print(f"  [EXISTS] {filename}")

    # Generate special lines
    for s_idx, s_line in enumerate(SPECIAL_LINES):
        filename = f"{char_id}_special_{s_idx}.mp3"
        mp3_path = os.path.join('public/audio/characters', filename)
        web_url = f"/audio/characters/{filename}"
        manifest[f"{char_id}::{s_line.strip()}"] = web_url
        if not os.path.exists(mp3_path) or os.path.getsize(mp3_path) < 1000:
            aiff = f"/tmp/{char_id}_spec_{s_idx}.aiff"
            try:
                subprocess.run(['say', '-v', cfg['voice'], '-r', cfg['rate'], '-o', aiff, s_line], check=True)
                subprocess.run([
                    'ffmpeg', '-y', '-i', aiff,
                    '-af', cfg['filter'],
                    mp3_path
                ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
                if os.path.exists(aiff): os.remove(aiff)
                print(f"  [OK SPECIAL] {filename}")
            except Exception as e:
                print(f"  [ERROR SPECIAL] {filename}: {e}")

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

print(f"\nManifest generated with {len(manifest)} mapped audio tracks in src/data/characterVoicesManifest.ts")
