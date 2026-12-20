"""Refresh the static browser data and topic index from the CSVs and bibliography."""
from pathlib import Path
import csv,json,re,html
root=Path(__file__).resolve().parent
def get(f):
 def num(x):
  try:return float(x)
  except ValueError:return x
 with f.open(encoding='utf-8') as fp:return [{k:num(v) for k,v in r.items()} for r in csv.DictReader(fp)]
(root/'assets/measured.js').write_text('const data = '+json.dumps({f.stem:get(f) for f in sorted((root/'data').glob('*.csv'))},separators=(',',':'))+';\n')
topics=[
('Geometry, transport and neural gauge theory','critical draft wilson singer sync kenyon gao fujita gauge cohen haan sheaf choi'),
('Oscillators and phase memory','kura2 sakaguchi kuramoto dorfler strogatz hodge hop memory aonishi seliger aoki'),
('Rhythms, synapses and signalling costs','hod spike short bio buzsaki fries womel markram2 bi eligibility attwell howarth fast plastic eprop jaras'),
('Metriplectic dynamics and open systems','metr morrison grmela ottinger guide four mielke port openPort power'),
('Physics and learning','ham lag learning gn scellier wang stern dillavou thermal spin romera hgn liquid physicalrc opu'),
('Motor control, robot hands and piano','cpg johansson pianists xu zakka handel music mujoco sharpa'),
('Integration and numerical precision','integrators gonzalez yoshida two')]
records={}
for r in (root/'paper/references.bib').read_text().split('@')[1:]:
 k=r.split('{')[1].split(',')[0]
 fields={s.strip().split(' = ')[0]:s.split(' = ')[1].strip().rstrip(',').strip('{}').replace('\\&','&') for s in r.splitlines() if ' = ' in s}
 a=fields['author'].split(' and ')
 def family(name):return name.split(',')[0] if ',' in name else name.split()[-1]
 name=family(a[0])+(' et al.' if len(a)>2 else ' & '+family(a[1])if len(a)==2 else '')
 link='https://doi.org/'+fields['doi']if 'doi'in fields else fields.get('url','')
 if 'howpublished' in fields:link=re.search(r'https://[^}]+',fields['howpublished'])[0]
 records[k]=[name,fields.get('year','2018'),fields['title'],link]
assert sorted(k for title,line in topics for k in line.split())==sorted(records)
out=''
for title,line in topics:
 out+='<details><summary>'+title+' · '+str(len(line.split()))+'</summary>'
 for k in line.split():
  n,y,t,url=records[k];name=html.escape(n+' ('+y+') · '+t)
  out+=('<a href="'+html.escape(url)+'">'+name+' ↗</a>' if url else '<p class="caption">'+name+' · Unpublished draft</p>')
 out+='</details>'
p=root/'index.html';src=p.read_text()
p.write_text(src[:src.index('<div id="library">')]+'<div id="library">'+out+'</div>\n'+src[src.index('<div id="downloads">'):])
