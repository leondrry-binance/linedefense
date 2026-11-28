# -*- coding: utf-8 -*-
"""Baca file Adobe Animate (.fla = zip, atau folder .xfl) dan ringkas isinya ke JSON.
Hanya membaca (tidak menjalankan apa pun dari file itu). Jalankan:  python -I fla_inspect.py "file.fla" [folder_keluar]
Hasil: ringkasan symbol, layer, jumlah frame, nama instance (untuk dipetakan ke kepala/badan/lengan/kaki)."""
import sys, os, zipfile, json, re
import xml.etree.ElementTree as ET

def strip(tag): return tag.split('}')[-1]

def read_all(path):
    files = {}
    if os.path.isdir(path):
        for root, _, fs in os.walk(path):
            for f in fs:
                full = os.path.join(root, f); rel = os.path.relpath(full, path).replace('\\', '/')
                if rel.lower().endswith(('.xml', '.xfl')):
                    with open(full, 'rb') as h: files[rel] = h.read()
    else:
        with zipfile.ZipFile(path) as z:
            for n in z.namelist():
                if n.lower().endswith(('.xml', '.xfl')) and '..' not in n and not n.startswith('/'):
                    files[n] = z.read(n)
    return files

def timeline_info(root):
    out = []
    for layer in root.iter():
        if strip(layer.tag) != 'DOMLayer': continue
        frames = []
        for fr in layer.iter():
            if strip(fr.tag) != 'DOMFrame': continue
            els = []
            for e in fr.iter():
                t = strip(e.tag)
                if t in ('DOMSymbolInstance', 'DOMShape', 'DOMGroup', 'DOMBitmapInstance'):
                    d = {'type': t}
                    for k in ('libraryItemName', 'name'):
                        if e.get(k): d[k] = e.get(k)
                    for m in e.iter():
                        if strip(m.tag) == 'Matrix':
                            d['m'] = [float(m.get(k, v)) for k, v in (('a', 1), ('b', 0), ('c', 0), ('d', 1), ('tx', 0), ('ty', 0))]
                            break
                    els.append(d)
            frames.append({'index': int(fr.get('index', 0)), 'duration': int(fr.get('duration', 1)), 'label': fr.get('name', ''), 'elements': els})
        out.append({'layer': layer.get('name', ''), 'frames': frames})
    return out

def main():
    if len(sys.argv) < 2: print(__doc__); return 1
    files = read_all(sys.argv[1]); res = {'source': os.path.basename(sys.argv[1]), 'symbols': {}, 'main': None, 'files': sorted(files)}
    for name, data in files.items():
        try: root = ET.fromstring(data)
        except ET.ParseError: continue
        t = strip(root.tag)
        if t == 'DOMSymbolItem': res['symbols'][root.get('name', name)] = timeline_info(root)
        elif t == 'DOMDocument': res['main'] = timeline_info(root)
    outdir = sys.argv[2] if len(sys.argv) > 2 else '.'
    os.makedirs(outdir, exist_ok=True)
    p = os.path.join(outdir, os.path.splitext(os.path.basename(sys.argv[1]))[0] + '.ringkasan.json')
    with open(p, 'w', encoding='utf-8') as h: json.dump(res, h, ensure_ascii=False, indent=1)
    print('symbol:', len(res['symbols']), '| layer utama:', len(res['main'] or []), '->', p)
    return 0
if __name__ == '__main__': sys.exit(main())
