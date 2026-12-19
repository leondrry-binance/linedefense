# -*- coding: utf-8 -*-
"""Pisahkan Vlog Stage 1 + 2 dari genre simulation ke genre sendiri 'Vlog Simulator' di bot Telegram; ganti nama + folder GitHub. Idempoten, GAGAL tanpa mengubah apa pun bila titik sisip tidak cocok."""
import re, sys, shutil, pathlib
f = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "tg_status_bot.py")
s = f.read_text(encoding="utf-8")
if "genre_vlog" in s:
    print("sudah terpasang"); sys.exit(0)
bad = []
def rep(o, n, cnt=1):
    global s
    c = s.count(o)
    if c != cnt:
        bad.append((c, o[:70])); return
    s = s.replace(o, n)
rep('"vlog_desa": "simulation", "vlog_istana": "simulation"', '"vlog_desa": "vlog_sim", "vlog_istana": "vlog_sim"')
rep('Vlog di Desa Tertinggal (Horor LIVE)', 'Vlog Simulator: Stage 1 Desa Tertinggal')
rep('Vlog Stage 2: Istana (Tangkap Penampakan)', 'Vlog Simulator: Stage 2 Istana Terlantar')
rep('"path": "vlog_desa"', '"path": "vlog_simulator/stage1"')
rep('"path": "vlog_istana"', '"path": "vlog_simulator/stage2"')
rep('"title": "Vlog di Desa Tertinggal"', '"title": "Vlog Simulator Stage 1 (Desa Tertinggal)"')
rep('"title": "Vlog di Istana Terlantar"', '"title": "Vlog Simulator Stage 2 (Istana Terlantar)"')
rep('elif path in ("/vlog_desa", "/vlog_desa/"):', 'elif path in ("/vlog_desa", "/vlog_desa/", "/vlog_simulator/stage1", "/vlog_simulator/stage1/"):')
rep('elif path in ("/vlog_istana", "/vlog_istana/"):', 'elif path in ("/vlog_istana", "/vlog_istana/", "/vlog_simulator/stage2", "/vlog_simulator/stage2/"):')
rep('else "Simulation: " + gm["title"])', 'else gm["title"] if GENRE_OF[genre] == "vlog_sim" else "Simulation: " + gm["title"])')
rep('        rows.append([{"text": "⚓ simulation", "callback_data": "genre_sim"}])\n',
    '        rows.append([{"text": "⚓ simulation", "callback_data": "genre_sim"}])\n    if any(GENRE_OF[k] == "vlog_sim" for k in ok):\n        rows.append([{"text": "📱 vlog simulator", "callback_data": "genre_vlog"}])\n')
rep('def autoreload():', '''def vlog_menu(call, chat):
    ok = [k for k in avail_games() if GENRE_OF[k] == "vlog_sim"]
    if not ok:
        call("sendMessage", chat_id=chat, text="⚠️ Tidak ada game Vlog Simulator yang ditemukan.")
        return
    call("sendMessage", chat_id=chat, text="📱 Vlog Simulator — pilih stage:", reply_markup={"inline_keyboard": [
        [{"text": GAMES[k]["label"], "callback_data": GAMES[k]["cb"]}] for k in ok]})


def autoreload():''')
s, n1 = re.subn(r'^(\s*)(elif d == "sim_vlog":\n)', lambda m: m.group(1) + 'elif d == "genre_vlog":\n' + m.group(1) + '    vlog_menu(call, chat)\n' + m.group(0), s, count=1, flags=re.M)
s, n2 = re.subn(r'^(\s*)(elif d == "g_gh_vlog":\n\s*)(github_\w+)\(call, chat, "vlog_desa"\)\n', lambda m: m.group(0) + m.group(1) + 'elif d == "g_gh_vlog2":\n' + m.group(1) + '    ' + m.group(3) + '(call, chat, "vlog_istana")\n', s, count=1, flags=re.M)
if bad or not (n1 and n2):
    print("GAGAL, file tidak diubah:", bad, n1, n2); sys.exit(1)
shutil.copy2(f, f.with_name(f.name + ".bak_vlog_sim"))
f.write_text(s, encoding="utf-8"); print("OK")
