import json,copy,random,requests,re
from wp import A
B='https://shepower.in/wp-json/wp/v2/elementor_library'
used=set()
def nid(n=8):
    while True:
        i='%0*x'%(n,random.getrandbits(4*n))
        if i not in used: used.add(i); return i
S=lambda v:{'$$type':'string','value':v}
H=lambda v:{'$$type':'escaped-html','value':v}
def walk(e):
    yield e
    for c in e.get('elements',[]): yield from walk(c)
def find(root,title):
    for x in root if isinstance(root,list) else [root]:
        for e in walk(x):
            if (e.get('editor_settings') or {}).get('title')==title: return e
def reid(e,rename=None):
    """deep-clone with fresh element ids and fresh local style ids"""
    e=copy.deepcopy(e)
    for x in walk(e):
        x['id']=nid(7 if random.random()<.3 else 8)
        st=x.get('styles') or {}
        new={}
        for sid,s in st.items():
            ns='e-%s-%s'%(nid(8),nid(4)); s['id']=ns; new[ns]=s
            cl=x['settings'].get('classes')
            if cl: cl['value']=[ns if c==sid else c for c in cl['value']]
        if st: x['styles']=new
        t=(x.get('editor_settings') or {}).get('title')
        if rename and t: x['editor_settings']['title']=rename(t)
    return e

def create(src,title,data):
    body={'title':title,'status':'draft','meta':{'_elementor_edit_mode':'builder','_elementor_template_type':'popup','_elementor_data':json.dumps(data)}}
    r=requests.post(B,headers=A,json=body); j=r.json(); print(r.status_code,j.get('id'),j.get('status'),title); return j['id']

# ---------- popup 69 draft: Delegate / Partner / Media ----------
p=json.load(open('reg/backup/popup-69.json')); d=json.loads(p['meta']['_elementor_data'])
for x in d:
    for e in walk(x): used.add(e['id'])
find(d,'tab-delegate-label')['settings']['paragraph']=H('Delegate')
find(d,'tab-partner-label')['settings']['paragraph']=H('Partner')
menu=find(d,'mode-tabs-menu'); area=find(d,'mode-content-area')
tab=reid(find(d,'tab-partner'),lambda t:t.replace('partner','media'))
tab['elements'][0]['settings']['paragraph']=H('Media')
menu['elements'].append(tab)
cont=reid(find(d,'content-partner'),lambda t:re.sub(r'^p-','md-',t).replace('partner','media'))
form=cont['elements'][0]; form['editor_settings']['title']='media-form'
form['settings']['form-name']=S('She Power 2027 - Media Registration')
els=form['elements']; byt={(x.get('editor_settings') or {}).get('title'):x for x in els}
def lab(t,text,inp): byt[t]['settings']['text']=H(text) if byt[t]['settings']['text'].get('$$type')=='escaped-html' else S(text); byt[t]['settings']['input-id']=S(inp)
def inp(t,ph,typ,req,desc):
    s=byt[t]['settings']; s['placeholder']=S(ph); s['type']=S(typ); s['required']={'$$type':'boolean','value':req}; s['_cssid']=S(t); s['webmcp-param-description']=S(desc)
for k in ('name','email','phone'):
    lab(f'md-{k}-label',byt[f'md-{k}-label']['settings']['text']['value'],f'md-{k}-input'); byt[f'md-{k}-input']['settings']['_cssid']=S(f'md-{k}-input')
byt['md-email-input']['settings']['webmcp-param-description']=S('A valid email address')
byt['md-name-input']['settings']['webmcp-param-description']=S('Full name of the media registrant')
lab('md-org-label','Media Organisation / Publication *','md-org-input'); inp('md-org-input','Publication or channel','text',True,'Media organisation or publication')
# role + portfolio: clones of the org label/input pair
def clone_pair(newbase):
    l=reid(byt['md-org-label'],lambda t:t.replace('md-org',newbase)); i=reid(byt['md-org-input'],lambda t:t.replace('md-org',newbase)); return l,i
rl,ri=clone_pair('md-role'); pl,pi=clone_pair('md-portfolio')
byt.update({'md-role-label':rl,'md-role-input':ri,'md-portfolio-label':pl,'md-portfolio-input':pi})
lab('md-role-label','Role / Designation *','md-role-input'); inp('md-role-input','Editor, reporter, producer…','text',True,'Role or designation')
lab('md-portfolio-label','Portfolio or Press ID Link (Optional)','md-portfolio-input'); inp('md-portfolio-input','https://','url',False,'Optional link to a portfolio or press ID')
# media type select (from track select)
sel=byt['md-track-select']; sel['editor_settings']['title']='md-type-select'; byt['md-track-label']['editor_settings']['title']='md-type-label'
lab('md-track-label','Media Type *','md-type-select')
opts=[('Select media type',''),('Print','print'),('TV','tv'),('Digital','digital'),('Radio','radio'),('Podcast','podcast'),('Freelance','freelance')]
sel['settings']['name']=S('media_type'); sel['settings']['required']={'$$type':'boolean','value':True}
sel['settings']['options']={'$$type':'options','value':[{'$$type':'key-value','value':{'key':S(k),'value':S(v)}} for k,v in opts]}
sel['settings']['webmcp-param-description']=S('Type of media outlet')
sel['settings']['_cssid']=S('md-type-select')
byt['md-notes-label']['editor_settings']['title']='md-coverage-label'; byt['md-notes-textarea']['editor_settings']['title']='md-coverage-textarea'
lab('md-notes-label','Coverage Plans (Optional)','md-coverage-textarea')
t=byt['md-notes-textarea']['settings']; t['placeholder']=S('Tell us what you plan to cover at the summit.'); t['_cssid']=S('md-coverage-textarea'); t['webmcp-param-description']=S('Optional note on coverage plans')
byt['md-submit']['settings']['text']=H('Submit Media Registration') if byt['md-submit']['settings']['text'].get('$$type')=='escaped-html' else S('Submit Media Registration')
find(form,'md-success-text')['settings']['paragraph']=H('Thank you. Our Channeliam summit secretariat in Kochi has recorded your media registration and will be in touch shortly.')
find(form,'md-error-text')['settings']['paragraph']=H('Something went wrong submitting your registration. Please try again.')
order=['md-name-label','md-name-input','md-email-label','md-email-input','md-phone-label','md-phone-input','md-org-label','md-org-input','md-role-label','md-role-input','md-type-label','md-type-select','md-portfolio-label','md-portfolio-input','md-coverage-label','md-coverage-textarea','md-submit','md-success','md-error']
cur={(x.get('editor_settings') or {}).get('title'):x for x in byt.values()}
form['elements']=[cur[o] for o in order]
area['elements'].append(cont)
json.dump(d,open('reg/draft-69-data.json','w'))
id69=create(69,'DRAFT – She Power Inquiry Popup (Delegate / Partner / Media)',d)

# ---------- popup 287 draft: Thrissur ----------
p=json.load(open('reg/backup/popup-287.json')); raw=p['meta']['_elementor_data']
n=raw.count('Kochi'); raw=raw.replace('Kochi','Thrissur'); print('Kochi replaced',n)
id287=create(287,'DRAFT – Masterclass Register - Thrissur',json.loads(raw))
json.dump({'69':id69,'287':id287},open('reg/draft-ids.json','w'))
