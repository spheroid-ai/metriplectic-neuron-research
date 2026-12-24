"""Package an explicit set of source and reanalysis files, with no simulator dependencies."""
from pathlib import Path
import tarfile,zipfile,io,gzip,hashlib
root=Path(__file__).resolve().parent
out=root/'downloads'
out.mkdir(exist_ok=True)
def get(f):
 p=root/f
 assert p.resolve()==p and p.is_file()
 return p.read_bytes()
files=['main.tex','neurips_2025.sty','main.bbl','references.bib','figures/contrast.pdf','figures/practice.pdf','figures/timing.pdf','figures/displacement.pdf','figures/interaction.pdf','figures/events.pdf','figures/lifts.pdf']
data=['analyze.py','plots.py','interaction.py','data/README.md']+['data/'+s+'.csv' for s in ['commands','writing','practice','acquisition','recall','development','panel','bulb','contrasts','response','fingertips','motion']]
buf=io.BytesIO()
with tarfile.open(fileobj=buf,mode='w',format=tarfile.USTAR_FORMAT) as tar:
 for f in files:
  content=get('paper/'+f)
  obj=tarfile.TarInfo(f);obj.size=len(content);obj.mode=0o644
  tar.addfile(obj,io.BytesIO(content))
(out/'paper-source.tar.gz').write_bytes(gzip.compress(buf.getvalue(),mtime=0))
with zipfile.ZipFile(out/'analysis.zip','w') as archive:
 for f in data:archive.writestr(zipfile.ZipInfo(f),get(f),compress_type=zipfile.ZIP_DEFLATED)
(out/'SHA256SUMS').write_text(''.join(hashlib.sha256(get(n)).hexdigest()+'  '+n+'\n'for n in ['paper/main.pdf','downloads/paper-source.tar.gz','downloads/analysis.zip',*data,'assets/practice.mp4','assets/reach.mp4','assets/reach.jpg','assets/hand.mp4','assets/hand.jpg','assets/LICENSE_SHARPA.txt','assets/LICENSE_UR5E.txt']))
