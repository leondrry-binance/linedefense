# -*- coding: utf-8 -*-
"""Mendaftarkan 'Vlog di Desa Tertinggal' ke bot Telegram (genre simulation). Aman dijalankan berulang."""
import re, sys, shutil, pathlib
f = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "tg_status_bot.py")
s = f.read_text(encoding="utf-8")
if '"vlog_desa"' in s:
    print("sudah terdaftar"); sys.exit(0)
shutil.copy2(f, f.with_name(f.name + ".bak_vlog_desa"))
block = '''# Vlog di Desa Tertinggal (simulasi horor 3D, 2 vlogger, LIVE + lampu HP): cari di "Claude game\\\\vlog desa tertinggal" atau "Claude game\\\\games\\\\vlog desa tertinggal"
_VD = [p / "index.html" for p in (_PAR / "Claude game" / "vlog desa tertinggal", _PAR / "Claude game" / "games" / "vlog desa tertinggal", HERE / "vlog desa tertinggal", HERE / "games" / "vlog desa tertinggal")]
VD_FILE = next((p for p in _VD if p.exists()), _VD[0])
GAMES["vlog_desa"] = {"label": "\\U0001f4f1 Vlog di Desa Tertinggal (Horor LIVE)", "file": VD_FILE, "path": "vlog_desa", "cb": "sim_vlog", "title": "Vlog di Desa Tertinggal", "gh": "g_gh_vlog"}
'''
s, n1 = re.subn(r'(^GAMES\["rumah_misteri"\].*\n)', lambda m: m.group(1) + block, s, count=1, flags=re.M)
s, n2 = re.subn(r'"rumah_misteri": "simulation"', '"rumah_misteri": "simulation", "vlog_desa": "simulation"', s, count=1)
s, n3 = re.subn(r'^(\s*)(elif path in \("/rumah_misteri", "/rumah_misteri/"\):\n\s*f = RM_FILE[^\n]*\n)',
    lambda m: m.group(0) + m.group(1) + 'elif path in ("/vlog_desa", "/vlog_desa/"):\n' + m.group(1) + '    f = VD_FILE                         # simulation: Vlog di Desa Tertinggal\n', s, count=1, flags=re.M)
s, n4 = re.subn(r'^(\s*)(elif d == "g_gh_rumah":\n\s*github_flow\(call, chat, "rumah_misteri"\)\n)',
    lambda m: m.group(0) + m.group(1) + 'elif d == "sim_vlog":\n' + m.group(1) + '    game_options(call, chat, "vlog_desa")\n' + m.group(1) + 'elif d == "g_gh_vlog":\n' + m.group(1) + '    github_flow(call, chat, "vlog_desa")\n', s, count=1, flags=re.M)
print("patch:", n1, n2, n3, n4)
if not (n1 and n2 and n3 and n4):
    print("GAGAL: ada titik sisip yang tidak ketemu, file tidak diubah"); sys.exit(1)
f.write_text(s, encoding="utf-8")
print("OK")
