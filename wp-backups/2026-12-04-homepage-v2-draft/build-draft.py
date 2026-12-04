import json,copy,random,string,re
P=json.load(open('hp/page-7-published.json')); d=json.loads(P['meta']['_elementor_data'])
rid=lambda n=7:''.join(random.choice('0123456789abcdef') for _ in range(n))
def find(es,id):
    for e in es:
        if e['id']==id: return e
        r=find(e.get('elements',[]),id)
        if r: return r
def name(e,n): e.setdefault('editor_settings',{}); 
S=lambda v:{'$$type':'escaped-html','value':v}
def setname(e,n):
    if not isinstance(e.get('editor_settings'),dict): e['editor_settings']={}
    e['editor_settings']['title']=n
# 1. section names
for sid,n in zip(['563dd5ab','4f4c8267','b9084dd','4e527456','3e927bd9','2ed884b','6e3e798f'],['01 Hero','02 Summit Statistics','03 About ShePower','04 Masterclasses','05 Focus Areas','06 Speakers','07 Historical Editions']):
    setname(find(d,sid),n)
for im,n in (('9e12beb','mc-card-1-img'),('2e2e77a','mc-card-2-img'),('5f365fb','mc-card-3-img')): setname(find(d,im),n)
# 2. editions: static cards
leg=find(d,'6e3e798f'); loop=find(d,'75e90fc9'); layout=find(d,'57a09f06'); item=find(d,'135d0013')
def fresh(e,smap):
    e['id']=rid()
    st=e.get('styles') or {}
    if isinstance(st,dict) and st:
        new={}
        for k,v in st.items():
            nk=f'e-{e["id"]}-{rid(7)}'; smap[k]=nk; v=copy.deepcopy(v); v['id']=nk; new[nk]=v
        e['styles']=new
        cl=e.get('settings',{}).get('classes')
        if isinstance(cl,dict): cl['value']=[smap.get(c,c) for c in cl['value']]
    for c in e.get('elements',[]): fresh(c,smap)
grid=copy.deepcopy(layout); grid['elType']='e-div-block'; grid['elements']=[]; fresh(grid,{}); setname(grid,'edition-cards')
grid['isInner']=False
E=[('01','2020','She Power 1.0','Virtual · Pan-India Online','Virtual Hackathon & Summit','she-power-1-0',504),
   ('02','2021','She Power 2.0','Three Kerala Cities · Hybrid','Hybrid Training Program','she-power-2-0',511),
   ('03','2022','She Power 3.0','Kinfra Hitech Park, Kochi','Evolution of Women Post-Pandemic','she-power-3-0',517),
   ('04','2025','She Power 4.0','The Renai Cochin, Kochi','Inspire, Empower & Connect','she-power-2025',509)]
for n,(num,yr,title,loc,desc,slug,img) in enumerate(E,1):
    c=copy.deepcopy(item); c['elType']='e-div-block'; fresh(c,{}); setname(c,f'edition-card-{num}')
    def tw(e):
        t=(e.get('editor_settings') or {}).get('title'); s=e['settings']
        if t=='legacy-card-link': s['link']={'$$type':'link','value':{'destination':{'$$type':'url','value':f'/{slug}/'},'tag':{'$$type':'string','value':'a'}}}
        if t=='legacy-img': s['image']={'$$type':'image','value':{'src':{'$$type':'image-src','value':{'id':{'$$type':'image-attachment-id','value':img},'url':None}},'size':{'$$type':'string','value':'large'}}}
        if t=='legacy-edition-num': s['paragraph']=S(f'Edition {num}')
        if t in ('legacy-attendance','legacy-year'): s['paragraph']=S(yr); setname(e,'legacy-year')
        if t=='legacy-title': s['title']=S(title)
        if t=='legacy-location': s['paragraph']=S(loc)
        if t=='legacy-bottom-row':
            for v in e['styles'].values():
                for var in v['variants']:
                    if var['meta']['breakpoint']=='desktop': var['props']['width']={'$$type':'string','value':'auto'}
        for ch in e.get('elements',[]): tw(ch)
        if t=='legacy-text-block':
            locel=[x for x in e['elements'] if (x.get('editor_settings') or {}).get('title')=='legacy-location'][0]
            de=copy.deepcopy(locel); fresh(de,{}); setname(de,'legacy-description'); de['settings']['paragraph']=S(desc)
            for v in de['styles'].values():
                p=v['variants'][0]['props']; p['text-transform']={'$$type':'string','value':'none'}; p['letter-spacing']={'$$type':'size','value':{'size':0,'unit':'em'}}
                p['font-size']={'$$type':'size','value':{'size':13,'unit':'px'}}; p['line-height']={'$$type':'size','value':{'size':1.55,'unit':'em'}}; p['color']={'$$type':'color','value':'rgba(233,242,249,0.72)'}
                p['margin']={'$$type':'dimensions','value':{'block-start':{'$$type':'size','value':{'size':0.5,'unit':'rem'}}}}
            e['elements'].insert(e['elements'].index(locel)+1,de)
    tw(c); grid['elements'].append(c)
i=leg['elements'].index(loop); leg['elements'][i]=grid
s=json.dumps(d)
assert 'post-url' not in json.dumps(grid) and 'acf-' not in json.dumps(grid)
json.dump(d,open('hp/draft-data.json','w')); print('legacy children:',[ (x.get('editor_settings') or {}).get('title') for x in leg['elements']],'| cards',len(grid['elements']))
