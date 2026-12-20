"""Recompute the reported contrasts from the exported tables. Python 3, stdlib."""
from pathlib import Path
import csv,statistics as st,math
base=Path(__file__).resolve().parent/'data'
def table(name):
    with (base/(name+'.csv')).open(encoding='utf-8') as f:return list(csv.DictReader(f))
def numbers(rows,col):return [float(r[col]) for r in rows]
def practice_recall():
    """Check all archived practice copies and both pre-redesign exercises."""
    def bank(r):
        return tuple(float(r[f'site{i}']) for i in range(1,8))
    def hold(r):
        played = [tuple(map(int, e.split('/'))) for e in r['events'].split()]
        assert [x[0] for x in played] == {'edc':[2,1,0], 'gcd':[4,0,1]}[r['exercise']]
        return next(off-on for key,on,off in played if key == 0)
    a, b = table('acquisition'), table('recall')
    p = {r['mode']:r for r in a}
    assert len(a)==5 and set(p)=={'active','frozen','chart','air','borrow'}
    assert all(r['stream']=='63103' and r['exercise']=='edc' and r['t']=='2' for r in a)
    assert [int(p[k]['writes']) for k in ('active','frozen','chart','air','borrow')] == [61,0,61,41,41]
    assert p['chart']['chart_arrays']=='24' and p['chart']['chart_mismatches']=='0'
    assert all(p[k]['same_actuation']=='True' and hold(p[k])==638 for k in ('active','frozen','chart'))
    assert p['air']['events']=='' and float(p['air']['pad_peak'])==0 and float(p['borrow']['pad_peak'])>0
    assert hold(p['borrow'])==690 and p['borrow']['admit']=='True' and p['borrow']['deadline']=='False'
    learned, prior = bank(p['active']), bank(p['frozen'])
    assert learned==bank(p['chart']) and [i+1 for i in range(7) if learned[i]!=prior[i]]==[5,6,7]
    assert learned[4:] == tuple(float(table('practice')[-1][f'site{i}']) for i in (5,6,7))
    print('Practice, last three angles (rad)',learned[4:])
    print('Air vs borrowed, peak absolute angle difference (rad)',
          max(abs(x-y) for x,y in zip(bank(p['air']),bank(p['borrow']))))
    settings = {k:bank(p[k]) for k in ('active','frozen','air','borrow')}
    settings['common'] = (prior[3],)*7
    settings['moved'] = learned[:4] + (learned[6],learned[4],learned[5])
    assert len(b)==16 and all(r['writes']=='0' and bank(r)==settings[r['mode']] for r in b)
    for t in ('2','5'):
        for ex in ('edc','gcd'):
            rows = {r['mode']:r for r in b if r['t']==t and r['exercise']==ex}
            assert set(rows)==({'active','frozen'} if ex=='edc' else set(settings))
            assert all(r['stream']==('63103' if ex=='edc' else '63106') for r in rows.values())
            assert {k for k,r in rows.items() if r['admit']=='True'}==({'active'} if ex=='edc' else set())
            holds = {k:hold(r) for k,r in rows.items()}
            if ex=='gcd':
                assert holds['active']==holds['moved']==holds['common']
                assert holds['frozen']==holds['air']==holds['borrow']
            print('Before release redesign', ex, t, 'ms grid, C holds (ms)', holds,
                  'active minus prior', holds['active']-holds['frozen'])

def wave_control():
    """Compare recorded outcomes. The two integration grids share the same conditions."""
    trials,contrasts,paths,signals=map(table,['bulb','contrasts','response','fingertips'])
    assert len(trials)==10 and len(contrasts)==6
    live=[v for v in trials if v['mode']=='live' and v['layout']!='reference']
    assert len(live)==6 and sum(int(v['aligned_to_end']) for v in live)==1
    assert all(v[f]=='1' for v in live for f in ('grasp','lift','carry','entry','ridge'))
    assert all(v[f]=='0' for v in live for f in ('catch','seated','released','complete'))
    print('Wave live visits, entry / catch / complete',*[sum(int(v[k]) for v in live) for k in ('entry','catch','complete')])
    print('Above 5 ms wall p95, above 1e-9 heat limit',sum(x>5 for x in numbers(live,'wall_p95_ms')),sum(x>=1e-9 for x in numbers(live,'heat_excess')))
    for t in (2,5):
        h=[v for v in trials if int(v['grid_ms'])==t]
        a={v['layout']:v for v in h if v['mode']=='live'}
        replay,=[v for v in h if v['mode']=='replay']
        assert replay['stop']=='overlap' and replay['grasp']==replay['lift']=='0'
        assert int(replay['score_ms'])+t==int(replay['duration_ms']) and float(replay['overlap_mm'])>2.5
        print('Grid, live peak rise mm, replay stop ms',t,a['fresh']['peak_rise_mm'],replay['duration_ms'])
        for c in (v for v in contrasts if int(v['grid_ms'])==t):
            x,y=a[c['prior']],a[c['next']]
            change=c['moved']
            assert int(c['measure_ms'])<min(int(x['touch_ms']),int(y['touch_ms']))
            assert (x['sensor']!=y['sensor'])==(change=='noise')
            def shift(what):
                return [float(y[what+'_'+j])-float(x[what+'_'+j])for j in 'xy']
            def delta(key):
                return [float(c[key+'_'+j])for j in 'xy']
            bulb,socket=shift('bulb'),shift('socket')
            assert (math.hypot(*bulb)>0)==(change=='bulb')
            assert (math.hypot(*socket)>0)==(change=='socket')
            er=math.dist(delta('palm'),bulb);ec=math.dist(delta('base'),socket)
            assert abs(er-float(c['reach_error']))<1e-8 and abs(ec-float(c['carry_error']))<1e-8
            print(change, 'bulb and socket shifts, palm shift, reach/carry residuals (mm)',
                  *(round(k,6) for k in (math.hypot(*bulb),math.hypot(*socket),math.hypot(*delta('palm')),er,ec)))
            if change=='noise':continue
            assert int(c['light_ms'])==50 and int(c['command_ms'])==100
            assert int(c['joint_ms'])==100+t<min(int(c['skin_ms']),int(c['angles_ms']))
            trace=[p for p in paths if int(p['grid_ms'])==t and p['moved']==change]
            target,stop,err,dt=(bulb,c['measure_ms'],er,50) if change=='bulb' else (socket,c['before_socket_ms'],ec,100)
            assert numbers(trace,'ms')==sorted(set(range(0,int(stop)+1,dt))|{int(stop)})
            assert abs(float(trace[-1]['error_mm'])-err)<1e-6
            assert all(abs(math.dist([float(p['dx_mm']),float(p['dy_mm'])],target)-float(p['error_mm']))<2e-7 for p in trace)
    assert numbers(signals,'ms')==list(range(0,29750,50))
    spikes=[sum(int(r[d+'_spikes']) for d in ('thumb','index','middle','ring','little')) for r in signals]
    assert all(float(v)>=0 for r in signals for k,v in r.items() if k.endswith('_N'))
    print('Fresh 2 ms, first active tactile packet (ms), total spikes',next(i*50 for i,v in enumerate(spikes) if v),sum(spikes))


def projected_motion():
    """Check the display samples against the reduced outcomes and the live pad log."""
    rows, trials, pads = map(table, ['motion', 'bulb', 'fingertips'])
    assert len(rows) == 510
    for key, layout in zip('ABCDR', ['reference', 'socket', 'both', 'fresh', 'fresh']):
        mode = 'replay' if key == 'R' else 'live'
        trial, = [v for v in trials if v['mode'] == mode and v['grid_ms'] == '2'
                  and v['layout'] == layout]
        poses = [r for r in rows if r['scene'] == key]
        end = int(trial['score_ms'])
        times = set(range(0, end+1, 250)) | {3850, 3930, end}
        if mode == 'live':
            times.add(21802)
        assert numbers(poses, 'ms') == sorted(times)
        assert all(math.isfinite(float(x)) for r in poses for k, x in r.items() if k != 'scene')
        assert len({(r['x23'], r['y23']) for r in poses}) == 1
        for r in poses:
            t = int(r['ms'])
            for k, finger in enumerate(['thumb', 'index', 'middle', 'ring', 'little']):
                value = float(r[f'f{k}'])
                assert value >= 0
                if key == 'D':
                    ref = float(pads[t//50-1][finger+'_N']) if t >= 50 else 0
                    assert abs(value-ref) <= .000501
    print('Projected poses, including the truncated replay', len(rows))


def summary():
    wave_control()
    projected_motion()
    practice_recall()
    a=table('commands')
    assert len(a)==76 and len({(i['device'],i['wiring'],i['source_ms']) for i in a})==76
    assert {int(i['device'])for i in a}==set(range(20))-{14}
    assert all(int(i['groups'])-int(i['components'])==92 and int(i['edges'])==172 for i in a)
    for k in ['passive','shift','cut','lesion']:
        d=numbers(a,k+'_cmd')
        print(k,'changed packets, count differences, reader differences',*[int(sum(numbers(a,k+'_'+suffix))) for suffix in ['changed','counts','reader']])
        print('  command max per history, min/median/max',min(d),st.median(d),max(d))
    assert all(int(i['shift_changed'])==4 and float(i['cut_cmd'])==float(i['passive_cmd'])==0 and int(i['cut_reader'])>0 for i in a)
    for c in ['loop_err','residual_err','energy_err','passive_bus']:print(c,max(numbers(a,c)))
    b=table('writing')
    assert len(b)==4 and all(float(v)==0 for r in b for k,v in r.items() if k.startswith('compensated_') or k=='floor')
    print('writes',sum(numbers(b,'writes')))
    for k in ['debit','potential','heat']:print('sum',k,math.fsum(numbers(b,k)))
    for k in ['max_write_difference','balance_error','lower_bound_violation','bath_error','round_s','round_store','round_memory','round_roundtrip','physical_memory']:print('max',k,max(numbers(b,k)))
    p=table('practice')
    assert [int(r['ms'])for r in p]==list(range(0,4001,50))
    print('last practice packet',p[-1])
    for name in ['development','panel']:
        g=table(name)
        for t in ['2','5']:
            runs={r['mode']:r for r in g if r['t']==t}
            assert len(runs)==(6 if name=='panel' else 5)
            if name=='panel':
                assert all(i['mm']=='-0.6' and i['admit']=='False' and float(i['nonpad'])>0 for i in runs.values())
                assert runs['chart']['chart_mismatches']=='0' and runs['chart']['chart_arrays']=='33'
            for mode,r in sorted(runs.items()):
                events=[tuple(map(int,e.split('/'))) for e in r['events'].split()]
                assert [e[0] for e in events]==[4,0,1]
                print(name,t,mode,'C onset, hold ms, nonpad, pass',events[1][1],events[1][2]-events[1][1],r['nonpad'],r['admit'])
    print('worst p95 and K26 audit',max(numbers(g,'p95')),max(numbers(g,'maxerr')))
def c_event(name, t, mode, exercise=None):
    rows = [r for r in table(name) if int(r["t"]) == t and r["mode"] == mode
            and (exercise is None or r["exercise"] == exercise)]
    assert len(rows) == 1
    notes = [tuple(map(int, e.split("/"))) for e in rows[0]["events"].split()]
    [(key, onset, release)] = [e for e in notes if e[0] == 0]
    return onset, release


def changes(name, t, first, second, exercise=None):
    a, b = c_event(name, t, first, exercise)
    x, y = c_event(name, t, second, exercise)
    return x-a, y-b, (y-x)-(b-a)


def timing_contrasts():
    for t in (2, 5):
        for name in ("development", "panel"):
            for a, b in (("frozen", "active"), ("inactive", "active")):
                print(name, t, a, "to", b, "onset/release/hold change (ms)", changes(name,t,a,b))
        # Descriptive, chosen after inspection. This is not a new simulated controller.
        for name, exercise in (("recall","edc"), ("recall","gcd"), ("panel", None)):
            onset, release, hold = changes(name,t,"frozen","active",exercise)
            print(name, exercise or "gcd", t, "residual vs +100 ms release",
                  (onset, release-100, hold-100))
    # Both contrasts end at acquired/on. Prior/off was never recorded here.
    assert changes("development",2,"frozen","active") == (-172,102,274)
    assert changes("panel",2,"frozen","active") == (0,108,108)
    assert changes("panel",2,"inactive","active") == (0,4,4)
    assert changes("panel",5,"frozen","active") == (5,115,110)
    assert changes("panel",5,"inactive","active") == (5,15,10)
    assert changes("development",2,"inactive","active") == (-172,-2,170)
    assert changes("development",5,"frozen","active") == (-175,85,260)
    assert changes("development",5,"inactive","active") == (-175,-15,160)


if __name__ == "__main__":
    summary()
    timing_contrasts()
