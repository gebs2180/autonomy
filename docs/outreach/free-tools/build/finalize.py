"""Copy an Excel-recalculated workbook to its final path with neutral document properties."""
import re
import sys
import zipfile

src, dst, title = sys.argv[1], sys.argv[2], sys.argv[3]
with zipfile.ZipFile(src) as zin, zipfile.ZipFile(dst, "w", zipfile.ZIP_DEFLATED) as zout:
    for item in zin.infolist():
        data = zin.read(item.filename)
        if item.filename == "docProps/core.xml":
            xml = data.decode("utf-8")
            xml = re.sub(r"<dc:creator>.*?</dc:creator>", "<dc:creator>Autoshed</dc:creator>", xml)
            xml = re.sub(r"<cp:lastModifiedBy>.*?</cp:lastModifiedBy>",
                         "<cp:lastModifiedBy>Autoshed</cp:lastModifiedBy>", xml)
            if "<dc:title>" not in xml:
                xml = xml.replace("</cp:coreProperties>", f"<dc:title>{title}</dc:title></cp:coreProperties>")
            data = xml.encode("utf-8")
        zout.writestr(item, data)
print("wrote", dst)
