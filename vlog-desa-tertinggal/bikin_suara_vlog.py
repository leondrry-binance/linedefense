# -*- coding: utf-8 -*-
"""Membuat suara orang (Gemini TTS, gaya ngobrol santai) untuk game "Vlog di Desa Tertinggal".
Dijalankan LOKAL di mini PC. Kunci Gemini dibaca dari .env di komputer ini (tidak dicetak / disalin).
Hasil: suara_vlog\\*.wav lalu semuanya disisipkan (mp3 kecil) ke index.html game.
Aman dijalankan ulang: yang sudah jadi dilewati; baris yang belum jadi tetap pakai suara browser.
Pemakaian: python bikin_suara_vlog.py "D:\\claude cowork\\Claude game\\vlog desa tertinggal" """
import os, sys, json, time, base64, wave, re, shutil, subprocess, urllib.request, urllib.error

GAME = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.abspath(__file__))
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(GAME, "suara_vlog")
ENVS = [r"D:\# GPT CODEX\GPT auto post konten\.env", r"D:\claude cowork\@autoPost content\.env"]
NAMES = ["GEMINI_API_KEY", "GEMINI_API_KEY_2", "GEMINI_API_KEY_3"]
MODEL = "gemini-2.5-flash-preview-tts"
VOICE = {"arga": "Puck", "tasya": "Aoede", "hantu": "Algenib", "ratih": "Leda"}
BASE = {"arga": "seperti cowok muda yang lagi ngevlog, ngomong santai sehari-hari, bukan narator",
        "tasya": "seperti cewek muda yang lagi ngobrol dengan temannya, santai sehari-hari, bukan narator",
        "hantu": "dengan suara serak, berbisik dan menyeramkan, pelan dan lambat",
        "ratih": "seperti anak perempuan kecil, lirih dan sedih, pelan"}
MOOD = {"scared": "sambil berbisik ketakutan, napas agak tersengal, ada jeda gugup",
        "nervous": "dengan suara gugup dan pelan, ragu-ragu",
        "calm": "dengan tenang dan lembut",
        "joke": "ceria, santai dan akrab seperti sapaan di video",
        "shock": "terengah-engah dan gemetar, hampir tidak percaya"}

def keys():
    for p in ENVS:
        if os.path.exists(p):
            d = {}
            for ln in open(p, encoding="utf-8", errors="ignore"):
                ln = ln.strip()
                if "=" in ln and not ln.startswith("#"):
                    k, v = ln.split("=", 1); d[k.strip()] = v.strip().strip('"').strip("'")
            ks = [d[n] for n in NAMES if d.get(n)]
            if ks: return ks
    return []

def tts(key, who, mood, text):
    style = "Ucapkan dalam bahasa Indonesia %s, intonasi naik turun natural, boleh ada jeda dan tarikan napas %s: %s" % (
        BASE[who], MOOD.get(mood, ""), text)
    body = {"contents": [{"parts": [{"text": style}]}],
            "generationConfig": {"responseModalities": ["AUDIO"],
                                 "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": VOICE[who]}}}}}
    req = urllib.request.Request("https://generativelanguage.googleapis.com/v1beta/models/%s:generateContent" % MODEL,
                                 data=json.dumps(body).encode(), headers={"Content-Type": "application/json", "x-goog-api-key": key})
    with urllib.request.urlopen(req, timeout=90) as r:
        j = json.load(r)
    return base64.b64decode(j["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])

def ffmpeg():
    p = shutil.which("ffmpeg")
    if p: return p
    try:
        import imageio_ffmpeg; return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:
        pass
    try:
        subprocess.run([sys.executable, "-m", "pip", "install", "-q", "imageio-ffmpeg"], check=True, timeout=300)
        import imageio_ffmpeg; return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:
        return None

def main():
    os.makedirs(OUT, exist_ok=True)
    lines = json.load(open(os.path.join(HERE, "vox_lines.json"), encoding="utf-8"))
    ks = keys()
    dpath = os.path.join(OUT, "daftar.json")
    daftar = json.load(open(dpath, encoding="utf-8")) if os.path.exists(dpath) else {}
    if ks:
        print("Kunci gratis ditemukan:", len(ks), "(isi tidak ditampilkan)")
        dead = set(); ki = 0
        for i, (who, text, mood) in enumerate(lines, 1):
            key = who + "|" + text
            if key in daftar and os.path.exists(os.path.join(OUT, daftar[key])): continue
            fn = "%03d.wav" % i
            while True:
                alive = [k for k in range(len(ks)) if k not in dead]
                if not alive: print("Semua kunci habis kuota. Yang sudah jadi disimpan; jalankan lagi nanti."); break
                k = alive[ki % len(alive)]; ki += 1
                try:
                    pcm = tts(ks[k], who, mood, text)
                    with wave.open(os.path.join(OUT, fn), "wb") as w:
                        w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(pcm)
                    daftar[key] = fn
                    json.dump(daftar, open(dpath, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
                    print("OK %d/%d %s: %s" % (i, len(lines), who, text[:40])); time.sleep(7); break
                except urllib.error.HTTPError as e:
                    if e.code in (429, 403): dead.add(k); print("kunci %d kena batas (%s)" % (k + 1, e.code))
                    else: print("gagal", e.code); time.sleep(3); break
                except Exception as e:
                    print("gagal:", e); time.sleep(3); break
            else: continue
            if not [k for k in range(len(ks)) if k not in dead]: break
    else:
        print("Kunci Gemini tidak ditemukan di .env; memakai file yang sudah ada saja.")
    # --- kemas ke index.html ---
    ff = ffmpeg()
    if not ff: print("ffmpeg tidak ada; pengemasan dibatalkan"); return 3
    pack = {}
    for key, fn in daftar.items():
        wp = os.path.join(OUT, fn)
        if not os.path.exists(wp): continue
        with wave.open(wp, "rb") as w: dur = w.getnframes() / float(w.getframerate())
        mp = wp[:-4] + ".mp3"
        if not os.path.exists(mp):
            subprocess.run([ff, "-y", "-loglevel", "error", "-i", wp, "-ac", "1", "-ar", "24000", "-b:a", "40k", "-af", "silenceremove=start_periods=1:start_threshold=-45dB", mp], check=True)
        pack[key] = {"d": round(dur, 2), "u": base64.b64encode(open(mp, "rb").read()).decode()}
    ip = os.path.join(GAME, "index.html")
    html = open(ip, encoding="utf-8").read()
    html = re.sub(r"<!--VOXPACK-->.*?<!--/VOXPACK-->", "", html, flags=re.S)
    shutil.copy2(ip, ip + ".bak_suara")
    blk = "<!--VOXPACK--><script>window.VOXPACK=" + json.dumps(pack, ensure_ascii=False) + ";</script><!--/VOXPACK-->"
    i = html.rindex("</body>")
    open(ip, "w", encoding="utf-8").write(html[:i] + blk + html[i:])
    print("Selesai: %d dari %d baris memakai suara rekaman, ukuran index.html %.1f MB" % (len(pack), len(lines), os.path.getsize(ip) / 1e6))
    return 0

if __name__ == "__main__":
    sys.exit(main() or 0)
