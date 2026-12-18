"""Optional: regenerate the offline gameplay font after editing Chinese text.
python tools/subset.py path/to/NotoSerifSC-VF.ttf  (requires fonttools + brotli)
The source face and this subset are licensed under SIL OFL 1.1, see public/fonts/OFL.txt.
"""
from pathlib import Path
import sys

from fontTools import subset
from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parent.parent
src = root / "src"
target = src / "assets" / "TrainSerifSC.woff2"
font = TTFont(sys.argv[1], recalcTimestamp=False)
name = font["name"]
assert "Noto Serif SC" in name.getDebugName(1)
assert "SIL Open Font License" in name.getDebugName(13)
assert (root / "public/fonts/OFL.txt").is_file()

characters = set(chr(n) for n in range(32, 127))
for file in src.glob("*.ts*"):
    characters.update(file.read_text(encoding="utf-8"))
characters.update("0123456789「」“”。，、‥一二三四五六七八九十〇第号客车ⅠⅡⅢ№·＋−—→")
codes = {ord(c) for c in characters if c.isprintable() or c == "　"}
must_have = {n for n in codes if 0x4e00 <= n <= 0x9fff or 48 <= n <= 57}
assert must_have.issubset(font.getBestCmap())
opt = subset.Options()
opt.name_IDs = ["*"]
opt.name_languages = ["*"]
opt.layout_features = ["kern", "liga", "tnum", "palt"]
opt.drop_tables += ["DSIG"]
s = subset.Subsetter(options=opt)
s.populate(unicodes=codes)
s.subset(font)

# Give the modified face its own family name, keeping the underlying copyright and OFL entries.
for rec in name.names:
    txt = rec.toUnicode()
    for old,new in [("Noto Serif SC", "Train Serif SC"), ("NotoSerifSC", "TrainSerifSC")]:
        txt = txt.replace(old,new)
    if rec.nameID in (1,16):
        txt = "Train Serif SC"
    rec.string = txt.encode(rec.getEncoding())
font.flavor = "woff2"
target.parent.mkdir(parents=True, exist_ok=True)
font.save(str(target))
check = TTFont(target)
assert must_have.issubset(check.getBestCmap())
assert check["name"].getDebugName(1) == "Train Serif SC"
print(f"{target.name}: {len(check.getBestCmap())} code points, {target.stat().st_size:,} bytes")
print([(a.axisTag,a.minValue,a.maxValue) for a in check["fvar"].axes])
