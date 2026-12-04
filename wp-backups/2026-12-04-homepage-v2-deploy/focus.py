import json,copy,random,re
d=json.load(open('hp/895-base.json'))
rid=lambda n=7:''.join(random.choice('0123456789abcdef') for _ in range(n))
def find(es,i):
    for e in es:
        if e['id']==i: return e
        r=find(e.get('elements',[]),i)
        if r: return r
def fresh(e):
    e['id']=rid(); smap={}
    st=e.get('styles') or {}
    if isinstance(st,dict) and st:
        new={}
        for k,v in st.items():
            nk=f'e-{e["id"]}-{rid()}'; smap[k]=nk; v=copy.deepcopy(v); v['id']=nk; new[nk]=v
        e['styles']=new
        cl=e.get('settings',{}).get('classes')
        if isinstance(cl,dict): cl['value']=[smap.get(c,c) for c in cl['value']]
    for c in e.get('elements',[]): fresh(c)
    return e
def nm(e,n): e['editor_settings']={'title':n}; return e
S=lambda v:{'$$type':'string','value':v}
H=lambda v:{'$$type':'escaped-html','value':v}
Z=lambda s,u:{'$$type':'size','value':{'size':s,'unit':u}}
def style(eid,desktop,tablet=None,mobile=None):
    sid=f'e-{eid}-{rid()}'; vs=[{'meta':{'breakpoint':'desktop','state':None},'props':desktop,'custom_css':None}]
    if tablet: vs.append({'meta':{'breakpoint':'tablet','state':None},'props':tablet,'custom_css':None})
    if mobile: vs.append({'meta':{'breakpoint':'mobile','state':None},'props':mobile,'custom_css':None})
    return sid,{sid:{'id':sid,'label':'local','type':'class','variants':vs}}
def props(e):  # desktop props of first style
    return list(e['styles'].values())[0]['variants'][[v['meta']['breakpoint'] for v in list(e['styles'].values())[0]['variants']].index('desktop')]['props']
sec=find(d,'3e927bd9'); eyebrow=find(d,'45a98e1c'); title=find(d,'1bb7d8d3'); desc=find(d,'778e48ab'); btn=find(d,'24242661'); body=find(d,'6dc8f59a')
A=[('01','Women Entrepreneurs',45,'Building enduring enterprises from regional roots to global markets'),
   ('02','Women in Technology',51,'Engineering systems, AI architecture, and ethical product leadership'),
   ('03','Homemakers to Business Owners',43,'Transforming household mastery and community trust into commercial ventures'),
   ('04','Women in Government',46,'Public administration, civic architecture, and institutional reform'),
   ('05','Women Startups',47,'From zero-to-one conviction to institutional venture velocity'),
   ('06','Women Writers',48,'Literature, independent journalism, and cultural narrative authority'),
   ('07','Food & Restaurant Businesses',49,'Culinary heritage, hospitality craft, and modern food enterprise'),
   ('08','Financial Growth & Empowerment',50,'Capital literacy, angel investing, and intergenerational wealth stewardship')]
gid=rid(); sid,st=style(gid,{'display':S('grid'),'grid-template-columns':S('repeat(4, minmax(0, 1fr))'),'gap':Z(1.5,'rem'),'row-gap':Z(2.5,'rem'),'width':Z(100,'%'),'padding':{'$$type':'dimensions','value':{'block-start':Z(1,'rem')}}},
    {'grid-template-columns':S('repeat(2, minmax(0, 1fr))')},{'grid-template-columns':S('minmax(0, 1fr)'),'row-gap':Z(2,'rem')})
grid={'id':gid,'elType':'e-div-block','isInner':False,'settings':{'classes':{'$$type':'classes','value':[sid]}},'styles':st,'elements':[],'editor_settings':{'title':'focus-area-cards'}}
for num,t,img,ex in A:
    cid=rid(); csid,cst=style(cid,{'display':S('flex'),'flex-direction':S('column'),'min-width':Z(0,'px')})
    card={'id':cid,'elType':'e-flexbox','isInner':False,'settings':{'classes':{'$$type':'classes','value':[csid]}},'styles':cst,'elements':[],'editor_settings':{'title':f'focus-area-{num}'}}
    iid=rid(); isid,ist=style(iid,{'display':S('block'),'width':Z(100,'%'),'height':Z('auto','custom'),'aspect-ratio':S('4/3'),'object-fit':S('cover'),'background':{'$$type':'background','value':{'color':{'$$type':'color','value':'rgba(169,197,223,0.35)'}}}})
    image={'id':iid,'elType':'widget','widgetType':'e-image','isInner':False,'settings':{'classes':{'$$type':'classes','value':[isid]},'image':{'$$type':'image','value':{'src':{'$$type':'image-src','value':{'id':{'$$type':'image-attachment-id','value':img},'url':None}},'size':S('large')}}},'styles':ist,'elements':[],'editor_settings':{'title':f'focus-area-{num}-image'}}
    b=nm(fresh(copy.deepcopy(body)),f'focus-area-{num}-body'); b['elements']=[]
    props(b)['padding']={'$$type':'dimensions','value':{'block-start':Z(1.25,'rem')}}
    e1=nm(fresh(copy.deepcopy(eyebrow)),f'focus-area-{num}-number'); e1['settings']['paragraph']=H(f'Track {num}')
    h=nm(fresh(copy.deepcopy(title)),f'focus-area-{num}-heading'); h['settings']['title']=H(t); props(h)['font-size']=Z(1.35,'rem')
    p=nm(fresh(copy.deepcopy(desc)),f'focus-area-{num}-description'); p['settings']['paragraph']=H(ex); props(p).pop('font-style',None)
    bt=nm(fresh(copy.deepcopy(btn)),f'focus-area-{num}-link'); props(bt)['margin']={'$$type':'dimensions','value':{'block-start':Z(0.4,'rem')}}
    b['elements']=[e1,h,p,bt]; card['elements']=[image,b]; grid['elements'].append(card)
ids=[e['id'] for e in sec['elements']]; print('section children before:',[(e['id'],(e.get('editor_settings') or {}).get('title')) for e in sec['elements']])
sec['elements']=[sec['elements'][0],grid]
s=json.dumps(sec); assert 'collection-loop' not in s and 'acf-' not in s and 'post-title' not in s
json.dump(d,open('hp/895-focus.json','w')); print('cards:',len(grid['elements']),'| section children after:',[(e.get('editor_settings') or {}).get('title') for e in sec['elements']])
