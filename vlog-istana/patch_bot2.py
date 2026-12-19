# -*- coding: utf-8 -*-
"""Mendaftarkan 'Vlog di Istana Terlantar (Stage 2)' ke bot Telegram (genre simulation), di atas pendaftaran vlog_desa. Idempoten."""
import re, sys, shutil, pathlib
f = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "tg_status_bot.py")
s = f.read_text(encoding="utf-8")
if '"vlog_istana"' in s:
    print("sudah terdaftar"); sys.exit(0)
shutil.copy2(f, f.with_name(f.name + ".bak_vlog_istana"))
blk = '''# Vlog di Istana Terlantar (Stage 2): cari di "Claude game\\\\vlog istana"
_VI = [p / "index.html" for p in (_PAR / "Claude game" / "vlog istana", _PAR / "Claude game" / "games" / "vlog istana", HERE / "vlog istana", HERE / "games" / "vlog istana")]
VI_FILE = next((p for p in _VI if p.exists()), _VI[0])
GAMES["vlog_istana"] = {"label": "\\U0001f3f0 Vlog Stage 2: Istana (Tangkap Penampakan)", "file": VI_FILE, "path": "vlog_istana", "cb": "sim_vlog2", "title": "Vlog di Istana Terlantar", "gh": "g_gh_vlog2"}
'''
s, n1 = re.subn(r'(^GAMES\["vlog_desa"\].*\n)', lambda m: m.group(1) + blk, s, count=1, flags=re.M)
s, n2 = re.subn(r'"vlog_desa": "simulation"', '"vlog_desa": "simulation", "vlog_istana": "simulation"', s, count=1)
s, n3 = re.subn(r'^(\s*)(elif path in \("/vlog_desa", "/vlog_desa/"\):\n\s*f = VD_FILE[^\n]*\n)',
    lambda m: m.group(0) + m.group(1) + 'elif path in ("/vlog_istana", "/vlog_istana/"):\n' + m.group(1) + '    f = VI_FILE                         # simulation: Vlog Stage 2 Istana\n', s, count=1, flags=re.M)
s, n4 = re.subn(r'^(\s*)(elif d == "sim_vlog":\n\s*game_options\(call, chat, "vlog_desa"\)\n)',
    lambda m: m.group(0) + m.group(1) + 'elif d == "sim_vlog2":\n' + m.group(1) + '    game_options(call, chat, "vlog_istana")\n', s, count=1, flags=re.M)
print("patch:", n1, n2, n3, n4)
if not (n1 and n2 and n3 and n4):
    print("GAGAL: ada titik sisip yang tidak ketemu, file tidak diubah"); sys.exit(1)
f.write_text(s, encoding="utf-8")
print("OK")
