"""Generate the six vector figures for the manuscript. Matplotlib 3.11.2."""
from analyze import table,base
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
plt.rcParams.update({'font.size':7.6,'text.color':'#192e3d','axes.labelcolor':'#192e3d','axes.spines.right':False,'axes.spines.top':False,'axes.edgecolor':'#9dafb5','axes.linewidth':.6,'xtick.color':'#415969','ytick.color':'#415969','xtick.major.size':2,'ytick.major.size':2,'pdf.fonttype':42,'legend.frameon':False})
blue='#15539c';o='#c04e22';teal='#117b74';slate='#637486';figs=base.parent/'paper'/'figures'
figs.mkdir(parents=True,exist_ok=True)
def save(f,name):f.savefig(figs/(name+'.pdf'),bbox_inches='tight',pad_inches=.024,metadata={'CreationDate':None});plt.close(f)
def grid(ax):
 ax.set_axisbelow(True);ax.grid(axis='y',color='#dfe6e9',linewidth=.5)
a=table('commands')
f,(left,right)=plt.subplots(1,2,figsize=(5.6,1.58),gridspec_kw={'width_ratios':[1.8,1],'wspace':.39})
grid(left);grid(right)
for j,(w,t,col,marker) in enumerate([(496,2,blue,'o'),(496,5,blue,'s'),(497,2,o,'o'),(497,5,o,'s')]):
 v=sorted([r for r in a if int(r['wiring'])==w and int(r['source_ms'])==t],key=lambda r:int(r['device']))
 left.scatter([i+(-.27+.18*j) for i in range(len(v))],[float(r['shift_cmd']) for r in v],s=9,edgecolors=col,linewidths=.65,marker=marker,facecolors='none' if t==5 else col,label=f'{w} / {t} ms')
left.set(xticks=range(0,19,3),xticklabels=[r['device'] for r in v][::3],ylim=(.039,.056),yticks=[.04,.045,.05,.055],ylabel='Peak command change',xlabel='Archived device ID')
left.legend(loc='upper left',ncol=2,fontsize=6.7,handletextpad=.1,columnspacing=.5,borderpad=.05)
right.bar([0,1,2],[0,304,0],width=.53,color=[slate,blue,teal]);right.set(ylim=(0,365),yticks=[0,100,200,300],xticks=[0,1,2],xticklabels=['Relabel','Shift','Cut +\nshift'],ylabel='Changed packets')
for k,h in enumerate([0,304,0]):right.text(k,h+6,str(h),ha='center',weight='bold')
for x,name in [(left,'A   Intact circuit, physical shift'),(right,'B   Matched contrasts')]:x.set_title(name,loc='left',size=8,weight='bold',pad=5)
save(f,'contrast')
f,(left,right)=plt.subplots(1,2,figsize=(5.64,1.32),gridspec_kw={'wspace':.35})
p=table('practice')
for x,items,title in [(left,[('motor7','Motor',blue),('touch7','Pressure',o)],'A   Signals at terminal 7'),(right,[('site5','5',blue),('site6','6',teal),('site7','7',o)],'B   Three acquired angles')]:
 grid(x)
 for k,label,c in items:x.step([float(r['ms'])/1000 for r in p],[float(r[k])for r in p],where='post',color=c,label=label,lw=1.15)
 x.set(xlim=(0,4),xticks=range(5),ylim=(-.13,1.35),yticks=[0,.5,1],xlabel='Practice time (s)',ylabel='Activity' if x==left else 'Angle (rad)')
 x.set_title(title,loc='left',size=8,weight='bold',pad=4)
 x.legend(ncol=len(items),loc='upper left',borderpad=.04,columnspacing=.9,fontsize=7)
save(f,'practice')
f,(left,right)=plt.subplots(1,2,figsize=(5.67,1.53),sharey=True,gridspec_kw={'wspace':.16})
for x,title,name in [(left,'A   Development reset','development'),(right,'B   New reset, shifted keyboard','panel')]:
 tab=table(name);x.axvspan(1300,1600,color='#e7f2ef',zorder=-5);x.axvline(1450,c=teal,lw=.7,ls='--')
 for j,k in enumerate(['active','frozen','inactive','common','moved']):
  for t,d,c in [('2',.11,blue),('5',-.11,o)]:
   r=next(r for r in tab if r['mode']==k and r['t']==t)
   _,start,end=map(int,r['events'].split()[1].split('/'))
   x.plot([start,end],[4-j+d]*2,c=c,lw=1.5,solid_capstyle='butt');x.scatter(start,4-j+d,c=c,s=8)
 x.set(xticks=[1300,1600,1900,2200],xlim=(1280,2240),xlabel='C key down (ms from start)',ylim=(-.58,4.58),yticks=range(5),yticklabels=['Relocated','Uniform','Read off','Prior','Acquired'])
 x.set_title(title,loc='left',size=8,weight='bold',pad=4)
save(f,'timing')

# Paired displacement response. Each panel ends before the relevant mechanical contact.
def wave_plot():
    curves=table('response')
    f,axes=plt.subplots(1,2,figsize=(5.6,1.97),gridspec_kw={'wspace':.31})
    for i,(tag,title) in enumerate([('bulb','A   Palm follows the bulb'),('socket','B   Carry follows the socket')]):
        a=axes[i];grid(a)
        for t,color,style in [('2',blue,'-'),('5',o,'--')]:
            data=[r for r in curves if r['moved']==tag and r['grid_ms']==t]
            xs=[float(r['ms'])/1000 for r in data]; ys=[float(r['error_mm']) for r in data]
            a.plot(xs,ys,ls=style,lw=1.05,color=color,label=t+' ms')
            a.scatter(xs[-1],ys[-1],s=11,facecolor=color,edgecolor='white',linewidth=.3,zorder=3)
        a.set_ylim(0,None);a.set_xlim(0,4 if i==0 else 22.4)
        a.set_xticks(range(5) if i==0 else range(0,21,5))
        a.set(xlabel='Time from start (s)')
        a.set_title(title,loc='left',size=8,weight='bold',pad=5)
    axes[0].set_ylabel('Displacement error (mm)')
    axes[0].legend(loc='lower left',fontsize=6.9,borderpad=.22)
    save(f,'displacement')
wave_plot()

# A shared shape with distinct physical interpretations. No fitted observations.
from math import cos, sin, pi
from analyze import changes
q = [i/100 for i in range(-310,311)]
f, (left,right) = plt.subplots(1,2,figsize=(5.65,1.42),gridspec_kw={'wspace':.34})
for ax, fn, label, title,color in [
    (left,lambda v:1-cos(v),'Potential / scale','A   Cost of a mismatch',blue),
    (right,sin,'Drive / scale','B   Direction of change',teal)]:
    ax.axhline(0,color=slate,lw=.6)
    ax.axvline(0,color=slate,lw=.6,ls=':')
    ax.plot(q,[fn(v) for v in q],color=color,lw=1.6)
    ax.set(xticks=[-pi,0,pi],xticklabels=['−π','0','π'],xlabel='Relative angle (rad)',ylabel=label)
    ax.set_title(title,loc='left',size=8,weight='bold',pad=5)
    for x in [-1,1]:
        ax.scatter(x,fn(x),color=o,s=13,zorder=4)
        ax.annotate('',xy=(x*.27,fn(x)),xytext=(x*.97,fn(x)),arrowprops={'color':o,'arrowstyle':'->','lw':1.})
left.set(ylim=(-.15,2.1),yticks=[0,1,2])
right.set(ylim=(-1.18,1.18),yticks=[-1,0,1])
save(f,'interaction')

f,(left,right)=plt.subplots(1,2,figsize=(5.67,1.56),sharey=True,gridspec_kw={'wspace':.12})
for ax,title,source in [(left,'A   Centred','development'),(right,'B   Displaced + new noise','panel')]:
    ax.axvline(0,color=slate,lw=.6)
    for j,(a,b) in enumerate([('frozen','active'),('inactive','active')]):
        for i,value in enumerate(changes(source,2,a,b)[:2]):
            row=3-2*j-i
            col=blue if i==0 else o
            ax.plot([0,value],[row,row],color=col,lw=2)
            ax.scatter(value,row,s=17,c=col,zorder=4)
            ax.text(value+(-12 if value<0 else 12),row,f'{value:+d}' if value else '0',
                    va='center',ha='right' if value<0 else 'left',fontsize=7.1,color=col)
    ax.axhline(1.5,color='#ccd6db',lw=.6)
    ax.set(xlim=(-255,190),ylim=(-.45,3.55),xticks=[-200,-100,0,100],yticks=range(4),
           yticklabels=['Read · release','Read · onset','Bank · release','Bank · onset'],
           xlabel='Change in event time (ms)')
    ax.set_title(title,loc='left',size=8,weight='bold',pad=4)
save(f,'events')
