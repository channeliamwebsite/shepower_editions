import json,base64,copy
from wp import get,post
old=json.load(open('fa2/focus-section-before.json'))
cards=old['elements'][1]['elements']
imgs=[c['elements'][0]['settings']['image'] for c in cards]
oldbtn=[c['elements'][1]['elements'][3] for c in cards]
d=json.loads(get(900)['meta']['_elementor_data'])
sec=[s for s in d if s['id']=='3e927bd9'][0]; acc=sec['elements'][-1]
CSS=open('fa2/accordion.css').read()
def lvar(e,bp='desktop'):
    s=list(e['styles'].values())[0]
    return [v for v in s['variants'] if v['meta']['breakpoint']==bp and v['meta']['state'] is None][0]
lvar(acc)['custom_css']={'raw':base64.b64encode(CSS.encode()).decode()}
def find(e,t):
    if e.get('editor_settings',{}).get('title','').endswith(t): return e
    for c in e.get('elements',[]):
        r=find(c,t)
        if r: return r
for i,it in enumerate(acc['elements']):
    img=find(it,'-image'); img['settings']['image']=copy.deepcopy(imgs[i])
    btn=find(it,'-link'); ob=oldbtn[i]
    btn['settings']['link']=copy.deepcopy(ob['settings']['link'])
    cls=btn['settings']['classes']['value']; btn['settings']['classes']['value']=['g-e56270d']+[c for c in cls if c!='g-e56270d']
    panel=find(it,'-panel'); lvar(panel)['props']['width']={'$$type':'size','value':{'size':'calc((100% - 3.5rem) * 5 / 12)','unit':'custom'}}
r=post(900,{'meta':{'_elementor_data':json.dumps(d)}}); print('saved', r['modified'] if isinstance(r,dict) else r)
json.dump(d,open('fa2/900-v1.json','w'))
