from mcp import call
import json,sys
T=json.load(open('fa2/repo-tracks.json'))
x='<e-accordion configuration-id="focus-accordion">'
ec={'focus-accordion':{'default_state':'first_expanded','max_expanded':'one','show_icon':True,'icon_closed_rotation':0,'icon_rotation':180}}
st={'focus-accordion':'margin-top: 1.5rem; @media(--tablet){ margin-top: 1rem; }'}
cl={'focus-accordion':['js-focus-accordion']}
S={
'item':'border-width: 0px 0px 1px 0px; border-style: solid; border-color: rgba(169,197,223,0.45);',
'header':'padding: 1.75rem 0rem; gap: 1.5rem; justify-content: space-between; align-items: center; @media(--tablet){ padding: 1.25rem 0rem; }',
'title':'display: flex; align-items: baseline; gap: 1.75rem; @media(--tablet){ gap: 1rem; }',
'listnum':'font-family: var(--font-serif); font-size: 1.5rem; line-height: 1; color: var(--steel); @media(--tablet){ font-size: 1.125rem; color: var(--royal); }',
'group':'display: flex; flex-direction: column; gap: 0.375rem; min-width: 0px;',
'heading':'font-family: var(--font-serif); font-weight: 500; font-size: 2.25rem; line-height: 1.1; letter-spacing: -0.02em; color: var(--ocean); margin: 0px; @media(--tablet){ font-size: 1.5rem; }',
'subtitle':'font-family: var(--font-sans); font-size: 0.875rem; line-height: 1.5; color: rgba(102,139,175,0.85); margin: 0px; @media(--tablet){ display: none; }',
'icon':'width: 20px; height: 20px; color: var(--ocean); @media(--tablet){ color: var(--royal); }',
'chev':'width: 18px; height: 18px; display: none; @media(--tablet){ display: block; }',
'arrow':'width: 18px; height: 18px; display: block; transform: rotate(-45deg); @media(--tablet){ display: none; }',
'panel':'position: absolute; top: 1rem; right: 0px; width: 41%; background-color: var(--ice); padding: 2rem; border: 1px solid rgba(169,197,223,0.5); @media(--tablet){ position: static; width: 100%; background-color: transparent; padding: 0rem 0rem 1.5rem 0rem; border-width: 0px; }',
'image':'display: block; width: 100%; height: auto; aspect-ratio: 4/3; object-fit: cover; background-color: rgba(169,197,223,0.3);',
'body':'display: flex; flex-direction: column; gap: 1rem; margin-top: 1.5rem; @media(--tablet){ margin-top: 1rem; }',
'meta':'display: flex; flex-direction: row; justify-content: space-between; align-items: center; gap: 1rem; @media(--tablet){ justify-content: flex-start; }',
'num':'font-family: var(--font-sans); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.18em; color: var(--royal); margin: 0px; @media(--tablet){ display: none; }',
'sess':'font-family: var(--font-sans); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.18em; color: var(--royal); margin: 0px;',
'question':'font-family: var(--font-serif); font-style: italic; font-size: 1.25rem; line-height: 1.375; color: var(--ocean); margin: 0px; @media(--tablet){ display: none; }',
'desc':'font-family: var(--font-sans); font-size: 0.875rem; line-height: 1.65; color: rgba(23,59,104,0.8); margin: 0px;',
'link':'font-family: var(--font-sans); font-weight: 600; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.18em; color: var(--ocean); background-color: transparent; padding: 0.875rem 0rem 0rem 0rem; border-width: 1px 0px 0px 0px; border-style: solid; border-color: rgba(169,197,223,0.6); width: 100%; text-align: left; &:hover { color: var(--royal); } @media(--tablet){ width: auto; border-width: 0px; padding: 0.25rem 0rem 0rem 0rem; text-decoration: underline; }',
}
for t in T:
    n=t['number']; p=f'track-{n}'
    x+=f'''<e-accordion-item configuration-id="focus-track-{n}"><e-accordion-item-header configuration-id="{p}-header"><e-accordion-item-title configuration-id="{p}-title-slot"><e-paragraph configuration-id="{p}-list-number"></e-paragraph><e-div-block configuration-id="{p}-title-group"><e-heading configuration-id="{p}-heading"></e-heading><e-paragraph configuration-id="{p}-subtitle"></e-paragraph></e-div-block></e-accordion-item-title><e-accordion-item-icon configuration-id="{p}-icon"><e-svg configuration-id="{p}-icon-chevron"></e-svg><e-svg configuration-id="{p}-icon-arrow"></e-svg></e-accordion-item-icon></e-accordion-item-header><e-accordion-item-content configuration-id="{p}-panel"><e-image configuration-id="{p}-image"></e-image><e-div-block configuration-id="{p}-panel-body"><e-flexbox configuration-id="{p}-meta"><e-paragraph configuration-id="{p}-number"></e-paragraph><e-paragraph configuration-id="{p}-sessions"></e-paragraph></e-flexbox><e-paragraph configuration-id="{p}-question"></e-paragraph><e-paragraph configuration-id="{p}-description"></e-paragraph><e-button configuration-id="{p}-link"></e-button></e-div-block></e-accordion-item-content></e-accordion-item>'''
    ec.update({f'{p}-list-number':{'paragraph':n,'tag':'span'},f'{p}-heading':{'title':t['title'],'tag':'h3'},f'{p}-subtitle':{'paragraph':t['subtitle']},
      f'{p}-icon-chevron':{'svg':{'value':'fa-solid fa-chevron-down','library':'fa-solid'}},f'{p}-icon-arrow':{'svg':{'value':'fa-solid fa-arrow-right','library':'fa-solid'}},
      f'{p}-number':{'paragraph':f'Track {n}'},f'{p}-sessions':{'paragraph':t['sessionCount']},f'{p}-question':{'paragraph':'“'+t['leadQuestion']+'”'},
      f'{p}-description':{'paragraph':t['description']},f'{p}-link':{'text':'Register for this track'}})
    for k,v in {'item':f'focus-track-{n}','header':f'{p}-header','title':f'{p}-title-slot','listnum':f'{p}-list-number','group':f'{p}-title-group','heading':f'{p}-heading','subtitle':f'{p}-subtitle','icon':f'{p}-icon','chev':f'{p}-icon-chevron','arrow':f'{p}-icon-arrow','panel':f'{p}-panel','image':f'{p}-image','body':f'{p}-panel-body','meta':f'{p}-meta','num':f'{p}-number','sess':f'{p}-sessions','question':f'{p}-question','desc':f'{p}-description','link':f'{p}-link'}.items(): st[v]=S[k]
x+='</e-accordion>'
r=call('elementor-build-composition',{'post_id':900,'parent_id':'3e927bd9','xml_structure':x,'element_config':ec,'style':st,'classes':cl,'dry_run':len(sys.argv)>1})
json.dump(r,open('fa2/compose-result.json','w'))
print({k:v for k,v in r.items() if k not in('resolved_xml',)})
