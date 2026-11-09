# Gera as amostras-modelo de public/samples (PDF de 1 página e EPUB mínimo, sem dependências).
# FICTÍCIO: trocar pelos arquivos reais da edição antes de publicar. Rodar da raiz: python scripts/make-samples.py
# O trecho da Letter I é do texto de 1818 (domínio público).
import os
import zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "samples")
os.makedirs(OUT, exist_ok=True)

TITLE = "Frankenstein; or, The Modern Prometheus"
LETTER = [
    "St. Petersburgh, Dec. 11th, 17-.",
    "TO Mrs. Saville, England.",
    "",
    "You will rejoice to hear that no disaster has accompanied the",
    "commencement of an enterprise which you have regarded with such evil",
    "forebodings. I arrived here yesterday; and my first task is to assure",
    "my dear sister of my welfare, and increasing confidence in the success",
    "of my undertaking. [N.1]",
]
NOTE = 'N.1  "Petersburgh" is the 1818 spelling. We keep it, and say so.'
FOOT = "Placeholder sample. The real edition replaces it before launch. PageVault Press - pagevaultpress.com"


def esc(s):
    return s.replace("\\", "\\\\").replace("(", r"\(").replace(")", r"\)")


def pdf(lines):
    # A5 (420 x 595 pt), como o PDF da edição.
    y, ops = 540, ["BT"]
    for size, text, font in lines:
        if text:
            ops.append(f"/{font} {size} Tf 1 0 0 1 40 {y:.0f} Tm ({esc(text)}) Tj")
        y -= max(size, 8) * 1.5
    ops.append("ET")
    stream = "\n".join(ops).encode("latin-1")
    objs = [
        b"<< /Type /Catalog /Pages 2 0 R >>",
        b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 420 595] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R /F3 7 0 R >> >> >>",
        b"<< /Length %d >>\nstream\n" % len(stream) + stream + b"\nendstream",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman >>",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold >>",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>",
    ]
    out, offs = b"%PDF-1.4\n", []
    for i, o in enumerate(objs, 1):
        offs.append(len(out))
        out += b"%d 0 obj\n" % i + o + b"\nendobj\n"
    x = len(out)
    out += b"xref\n0 %d\n0000000000 65535 f \n" % (len(objs) + 1)
    for o in offs:
        out += b"%010d 00000 n \n" % o
    out += b"trailer\n<< /Size %d /Root 1 0 R >>\nstartxref\n%d\n%%%%EOF\n" % (len(objs) + 1, x)
    return out


lines = [
    (8, "PAGEVAULT EDITION 1.3 - FREE SAMPLE - LETTERS I-IV AND CHAPTER 1", "F3"),
    (20, "Frankenstein", "F2"),
    (11, "or, The Modern Prometheus", "F1"),
    (0, "", "F1"),
    (8, "LETTER I", "F3"),
] + [(10, l, "F1") for l in LETTER] + [
    (0, "", "F1"),
    (8, NOTE, "F3"),
    (0, "", "F1"),
    (7, FOOT, "F1"),
]
with open(os.path.join(OUT, "frankenstein-sample.pdf"), "wb") as f:
    f.write(pdf(lines))

# EPUB 3 mínimo: mimetype sem compressão primeiro, container, OPF, nav e um capítulo.
body = "".join(f"<p>{l}</p>" for l in LETTER if l)
xhtml = f"""<?xml version="1.0" encoding="utf-8"?>
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en" lang="en"><head><title>{TITLE}</title></head>
<body><p>PageVault edition 1.3 - free sample</p><h1>Frankenstein</h1><h2>Letter I</h2>{body}
<p><small>{NOTE}</small></p><p><small>{FOOT}</small></p></body></html>"""
nav = """<?xml version="1.0" encoding="utf-8"?>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>Contents</title></head>
<body><nav epub:type="toc"><ol><li><a href="letter-1.xhtml">Letter I</a></li></ol></nav></body></html>"""
opf = f"""<?xml version="1.0" encoding="utf-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="id">
<metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
<dc:identifier id="id">urn:pagevault:frankenstein-sample-1.3</dc:identifier>
<dc:title>{TITLE} (free sample)</dc:title><dc:creator>Mary Shelley</dc:creator><dc:language>en</dc:language>
<meta property="dcterms:modified">2026-11-09T00:00:00Z</meta></metadata>
<manifest><item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>
<item id="l1" href="letter-1.xhtml" media-type="application/xhtml+xml"/></manifest>
<spine><itemref idref="l1"/></spine></package>"""
container = """<?xml version="1.0"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
<rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>"""
with zipfile.ZipFile(os.path.join(OUT, "frankenstein-sample.epub"), "w") as z:
    z.writestr(zipfile.ZipInfo("mimetype"), "application/epub+zip", compress_type=zipfile.ZIP_STORED)
    z.writestr("META-INF/container.xml", container, compress_type=zipfile.ZIP_DEFLATED)
    z.writestr("OEBPS/content.opf", opf, compress_type=zipfile.ZIP_DEFLATED)
    z.writestr("OEBPS/nav.xhtml", nav, compress_type=zipfile.ZIP_DEFLATED)
    z.writestr("OEBPS/letter-1.xhtml", xhtml, compress_type=zipfile.ZIP_DEFLATED)
print(sorted(os.listdir(OUT)))
