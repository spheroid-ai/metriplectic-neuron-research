"""Figure of the lifting studies: every network alone, its twin, and the same hand led by the trainer. Matplotlib 3.11.2."""
import csv
from pathlib import Path
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
base=Path(__file__).resolve().parent
plt.rcParams.update({'font.size':7.6,'text.color':'#192e3d','axes.labelcolor':'#192e3d','axes.spines.right':False,'axes.spines.top':False,'axes.edgecolor':'#9dafb5','axes.linewidth':.6,'xtick.color':'#192e3d','ytick.color':'#192e3d','pdf.fonttype':42})
rows={}
for r in csv.DictReader(open(base/'lifting'/'brains.csv')):rows[r['study'],r['condition']]=[100*int(r[f'brain_{i}'] or 0)/int(r['new_bulbs_per_brain']) for i in range(1,17)]
f,A=plt.subplots(1,2,figsize=(5.6,1.8),sharey=True,gridspec_kw={'wspace':.06})
for a,s,title in zip(A,'12',('First study','Second study')):
    alone,same,led=(rows[s,k] for k in ('after practising alone','same learning time without practising alone','not a brain: trainer leads the same hand'))
    a.set_axisbelow(True);a.grid(axis='y',color='#dfe6e9',linewidth=.5);a.set_title(title,fontsize=7.6,loc='left',pad=4)
    for i in range(16):
        a.bar(i-.2,alone[i],.36,color='#117b74',label=None if i else 'After practising alone')
        a.bar(i+.2,same[i],.36,color='#a9cfca',label=None if i else 'Same time, without practising alone')
        a.plot([i-.4,i+.4],[led[i]]*2,color='#c04e22',lw=1.1,label=None if i else 'Same hand, led by the trainer')
    a.set(xticks=range(0,16,3),xticklabels=range(1,17,3),ylim=(0,100),yticks=[0,25,50,75,100],xlabel='Network',xlim=(-.7,15.7));a.tick_params(length=2)
    print(title,round(sum(alone)/16,1),round(sum(same)/16,1),round(sum(led)/16,1))
A[0].set_ylabel('Lifted (%)');h,l=A[0].get_legend_handles_labels()
f.legend(h,l,ncol=3,loc='upper center',bbox_to_anchor=(.5,1.09),frameon=False,fontsize=6.8,handlelength=1.4,columnspacing=1.2)
f.savefig(base/'paper'/'figures'/'lifts.pdf',bbox_inches='tight',pad_inches=.024,metadata={'CreationDate':None})
