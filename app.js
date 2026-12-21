const areas=['Food preservation','Microbial biotechnology','Materials & environment','Health & therapeutics']
const lines=`0|2023|3|Active packaging for sapota|Garlic peel cellulose|Reinforced films|Up to 12 days|I developed films from polyvinyl alcohol, clay and cellulose nanocrystals. In the storage trial, selected film treatments with essential oil vapours or a commercial fungicide maintained sapota for up to 12 days.|Film photographs and microscopy;Film surface topography;Fruit firmness during storage
0|2023|9|Edible coatings for fresh fruit|Aloe vera leaves|Oil-enriched gel|Less decay and weight loss|I compared coated and uncoated sapota at ambient temperature. Fruit coated with aloe gel enriched with either oil showed less decay and weight loss. The photographs document the fruit on days 0, 7 and 14.|Sapota storage comparison · days 0, 7 and 14;Firmness and weight loss;Decay incidence
0|2026|14|Off-flavours in fish|Sources of taint|Detection|Prevention and mitigation|This review connects the origins of unwanted flavours in fish with ways to detect them and limit their development before and after harvest.|Published graphical abstract;Pre- and postharvest strategies
1|2026|8|Assessing probiotic potential|35 bacterial isolates|Laboratory screening|16 passed screening|Our study identified Enterococcus faecium strain 2018 as a promising candidate under simulated gastrointestinal conditions. Clinical benefits remain to be established.|Antimicrobial activity across isolates;Aggregation and surface properties
2|2027|1|Dill-derived zinc oxide nanoparticles|Dill leaf extract|Zinc oxide particles|In vitro bioactivity|Electron microscopy revealed clusters of roughly spherical particles. The study also measured dose-dependent antioxidant activity. The journal assigned this article to its 2027 volume after online publication in 2026.|Electron microscopy and elemental analysis;Inhibition zones and measurements;Fluorescence microscopy of stained cells
1|2026|11|An enterocin-like antimicrobial peptide|E. faecium E18|Peptide analysis|Enterocin P-like activity|Our study found evidence of a small antimicrobial peptide. The mass spectrum and genetic evidence support the Enterocin P-like designation, while definitive sequence identification remains open.|Protein gel;Mass spectrum;Agarose gel image
1|2026|5|Bioactive compounds from marine fungi|Marine endophyte|Metabolite profiling|Antioxidant activity|Our study of Penicillium rubens examined how phenolic content and antioxidant activity varied. The timing of peak activity differed from the timing of maximum protein yield.|Total phenolic content;Antioxidant activity
2|2025|-|Microbial production of hydrogen|Microbial activity|Electrolysis cell|Biohydrogen|This work explores biohydrogen production using a single-chamber microbial electrolysis cell.
3|2026|-|The gut microbiome and type 2 diabetes|Gut microbiota|Modulation strategies|Glycaemic outcomes|This systematic review examines microbiota modulation and transplantation in relation to glycaemic outcomes.
1|2018|-|Pigment-producing microbes in marine soil|Marine soil|Microorganisms|Pigment properties|This article examines how pigments from marine soil microorganisms can be characterised.
1|2018|4|Natural colours from marine microbes|Marine microbes|Yellow fabric dye|Pink fabric dye|I studied microorganisms from coastal soils and characterised their pigments using spectroscopy and chromatography. The photographs show two colours applied to fabric.|Yellow pigment on fabric;Pink pigment on fabric;Microplate from the pigment study
2|2026|10|SideroGuard and biofilm prevention|Iron binding|Nanofibre systems|Biofilm control|This review explores how iron-binding molecules can be incorporated into nanofibres and considers the evidence for biofilm prevention.|Electrospinning schematic;Nanofibre morphologies
3|2026|0|Nanoparticles and diabetic wound repair|Bioactive compounds|Metal nanoparticles|Animal evidence|This review examines preclinical evidence on wound repair in diabetic animal models. Its findings concern animal research, with human efficacy still an open question.|Sources of bioactive compounds;Phases of wound healing
3|2026|12|Nanotechnology in vector-borne disease|Nanomaterials|Diagnostics and delivery|Vector management|I reviewed applications of nanomaterials in disease detection, drug delivery and vector control, including questions about environmental safety.
3|2026|7|Plant-derived materials for oral care|Solanum torvum|Zinc oxide mouthwash|Laboratory evaluation|This study assessed a plant-derived zinc oxide mouthwash in laboratory assays of activity and toxicity.|Anti-inflammatory activity;Analytical profile
3|2026|16|Biological activity of Cassia siamea|Leaf extract|Enzyme assays|In vitro activity|The study examined inflammatory markers and enzymes involved in carbohydrate digestion using an aqueous leaf extract.|Leaf extract assay results;Enzyme inhibition results
3|2026|6|Comparing diabetes therapies|Type 2 diabetes|Single or combined therapy|Glycaemic control|The review compares clinical outcomes reported for single-drug and combination treatment strategies.|Combination therapy diagram
3|2025|2|Medicinal plants and metabolic health|Medicinal plants|Metabolic pathways|Obesity research|This review considers traditional Chinese medicinal plants and the evidence linking their constituents to fat metabolism and metabolic dysfunction.|Medicinal plants and fat metabolism
3|2026|15|Microsampling in human biomonitoring|Small samples|Method selection|Biomonitoring|This review brings together sampling methods, regulatory considerations and case studies to examine how researchers choose an appropriate biological sample.|Published graphical abstract
2|2026|13|Visible-light wastewater treatment|Composite material|Visible light|Pollutant degradation|Our study evaluated a tungsten oxide and carbon nitride composite for photocatalytic wastewater treatment, including its performance across repeated uses.|Composite microscopy;Photocatalysis experiment
3|2026|-|Inflammation and metabolic health|Ovarian syndrome|Chronic inflammation|Liver health|This work examines links between low-grade inflammation, metabolic dysregulation and steatotic liver disease.
3|2026|-|Bionanomaterials in diagnostics and delivery|Bionanomaterials|Diagnostic applications|Drug delivery|This chapter in Bionanofactories explores the use of biological nanomaterials in diagnostics and drug delivery.`
files[2]=['plants.png']
const $=s=>document.querySelector(s), pics=[]
const work=lines.split('\n').map((line,i)=>{
let [area,y,k,title,a,b,c,desc,caps]=line.split('|'),images=(files[k]||[]).map((src,n)=>[src,caps.split(';')[n]])
if(i===0)images.push(['slide14.png','Packed and unpacked sapota · viva slide 57'],['slide51.jpeg','Garlic used in the cellulose study · viva slide 43'],['slide48.png','Processed peel material · viva slide 43'])
if(i===1)images.push(['slide38.jpeg','Aloe leaves · viva slide 28'],['slide40.jpeg','Aloe gel sample · viva slide 28'],['slide37.jpeg','Aloe plant · viva slide 28'])
let ids=images.map(([src,cap])=>pics.push({src,cap,i,type:cap.startsWith('Published')?2:/slide|^3-82|^9-174|^4-|^1-|^11-198|^11-237|^13-39/.test(src)?1:3})-1)
const [titleFull,journal,summary,methods,role]=records[i]
return {i,title:titleFull,short:title,journal,methods,role,y,area:areas[area],desc:summary,ids,k,ref:refs[i][0],doi:refs[i][1]}
})
const link=i=>'https://doi.org/'+work[i].doi
const thumb=n=>`<button class=thumb data-pic="${n}"><img loading=lazy src="${pics[n].src}" alt=""><span>${pics[n].cap} ↗</span></button>`
$('#stories').innerHTML=[ [1,'slide38.jpeg'],[0,'slide14.png'],[10,'4-95.jpeg'],[6,'5-111.jpeg'],[5,'11-198.jpeg'],[4,'1-2656.jpeg'] ].map(([i,img])=>`<button class=card data-id="${i}"><img src="${img}" loading=lazy alt=""><small>${work[i].area}</small><h3>${work[i].short} ↗</h3></button>`).join('')
let expanded=false,full=false
for(let a of areas)$('#topic').add(new Option(a,a))
for(let a of [...new Set(work.slice(0,21).map(w=>w.y))].sort().reverse())$('#year').add(new Option(a,a))
function list(){
let matches=work.slice(0,21).filter(w=>(!topic.value||topic.value===w.area)&&(!year.value||year.value===w.y)&&[w.title,w.ref,w.doi,w.desc,w.methods,w.journal,w.short].join(' ').toLowerCase().includes(q.value.toLowerCase().trim()))
$('#count').textContent=matches.length?matches.length+' of 21 journal articles':'No matches. Try a broader term or clear the filters.'
$('#results').innerHTML=matches.slice(0,expanded?21:6).map(w=>`<button class="line pub" data-id="${w.i}"><span>${w.y}</span><div><strong>${w.title}</strong><span>${w.journal} · ${w.i===21?'Book chapter':w.area}</span></div><em>↗</em></button>`).join('')
more.hidden=matches.length<=6;more.style.display=more.hidden?'none':'inline-flex';more.textContent=expanded?'Show fewer ↑':'Show all matches ↓'
}
function gallery(){
let ns=pics.map((p,n)=>n).filter(n=>!kind.selectedIndex||pics[n].type===kind.selectedIndex)
ns.sort((a,b)=>pics[a].type-pics[b].type)
photos.innerHTML=ns.slice(0,full?100:6).map(thumb).join('')
allpics.style.display=ns.length<=6?'none':'inline-flex';allpics.textContent=full?'Show fewer ↑':'Show all '+ns.length+' images ↓'
}
const panels={0:['slide48.png','3-82.jpeg','slide14.png'],1:['slide38.jpeg','slide40.jpeg','9-174.jpeg'],4:[null,'1-2571.jpeg','1-2656.jpeg'],5:[null,'11-198.jpeg','11-211.jpeg'],6:[null,'5-111.jpeg','5-116.jpeg'],10:[null,'4-94.jpeg','4-95.jpeg'],11:[null,'10-174.jpeg',null],12:['0-15.jpeg',null,'0-21.jpeg'],19:['13-39.jpeg',null,'13-52.jpeg']}
function show(i){
let w=work[i],original=[2,18].includes(+i)
detail.innerHTML=`<small>${i===21?'Book chapter':w.area} · ${w.y}</small><h2>${w.title}</h2><div class=journal>${w.journal}</div><h3>Abstract</h3><p>${w.desc}</p><p class=muted>Portfolio summary of the ${w.k==='-'?'published record':'article'}.</p><h3>Graphical abstract</h3>`+(original?thumb(w.ids[0]):diagram(i)+'<p class=muted>Visual summary created for this portfolio.</p>')+`<h3>${[2,8,11,12,13,16,17,18,20,21].includes(i)?'Review methods':'Techniques used in the study'}</h3><p>${w.methods}</p>${w.role?'<h3>My contribution</h3><p>'+w.role+'</p>':''}`+
(w.ids.length>+original?`<h3>Research images</h3><div class=grid>${w.ids.slice(+original).map(thumb).join('')}</div>`:'')+`<h3>Source</h3><p class=muted>${w.journal} · ${w.y}<br>DOI ${w.doi}</p><a class="btn solid" href="${link(i)}" target=_blank rel=noopener>${i===21?'Read chapter':'Read publication'} ↗</a>`
if(!paper.open)paper.showModal();paper.scrollTop=0
}
document.addEventListener('click',e=>{
let b=e.target.closest('button');if(e.target.tagName==='DIALOG')e.target.close()
if(!b)return
if(b.classList.contains('close'))b.closest('dialog').close()
if(b.dataset.id!=null){viewer.close();show(+b.dataset.id)}
if(b.dataset.pic!=null){let p=pics[b.dataset.pic],w=work[p.i];big.innerHTML=`<img class=zoom src="${p.src}" alt="${p.cap}"><h3>${p.cap}</h3><p>${w.short} · ${p.src.startsWith('slide')?'Doctoral viva, 2024':w.doi}</p><button class=btn data-id="${w.i}">View research ↗</button> <a class=btn href="${p.src}" target=_blank>Full size ↗</a>`;viewer.showModal();viewer.scrollTop=0}
})
for(let x of [q,topic,year])x.oninput=()=>{expanded=false;list()}
more.onclick=()=>{expanded=!expanded;list();if(!expanded)$('#publications').scrollIntoView()}
kind.onchange=()=>{full=false;gallery()}
allpics.onclick=()=>{full=!full;gallery();if(!full)$('#gallery').scrollIntoView()}
menu.onclick=()=>menu.setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{$('nav').classList.remove('open');menu.setAttribute('aria-expanded','false')}
list();gallery()
const toggle=$('#theme'),root=document.documentElement
function applyPalette(){
  toggle.title=root.dataset.theme==='dark'?'Switch to light mode':'Switch to dark mode'
  toggle.setAttribute('aria-label',toggle.title)
}
toggle.onclick=()=>{
  root.dataset.theme=root.dataset.theme==='dark'?'light':'dark'
  try{localStorage.setItem('palette',root.dataset.theme)}catch{}
  applyPalette()
}
applyPalette()
const evidence=[['Rhizopus oryzae','KJ417538.1',38],['Lasiodiplodia theobromae','OQ339220.1',96],['Aspergillus niger','NR_111348.1',34]]
evidence.forEach(([species,accession,support],index)=>{
  const button=document.createElement('button'),src='tree'+(index+1)+'.jpeg'
  button.className='tree'
  button.innerHTML=`<img src="${src}" alt=""><div><i>${species}</i><br>${accession} · Node support ${support}</div><span>↗</span>`
  button.onclick=()=>{
    big.innerHTML=`<h3><i>${species}</i></h3><img src="${src}" class=zoom alt="Neighbour-joining tree for ${species}"><p>Highlighted accession ${accession} · Node support ${support}</p><a class=btn href="${src}" target=_blank>Full size ↗</a>`
    viewer.showModal();viewer.scrollTop=0
  }
  $('#trees').append(button)
})
const portraitButton=$('#portrait'),framePicker=$('#frames')
const shapes=['Classic','Arch','Oval','Circle','Rounded']
function setFrame(shape){
  portraitButton.dataset.shape=shape
  for(const item of $('#choices').children)item.setAttribute('aria-pressed',String(item.dataset.shape===shape))
}
for(const shape of shapes){
 const choice=document.createElement('button')
 choice.dataset.shape=shape
 choice.innerHTML=`<span class=holder><span class=sample><img src="portrait.png" alt=""></span></span>${shape}`
 choice.onclick=()=>{
   setFrame(shape)
   try{localStorage.setItem('portraitFrame',shape)}catch{}
   framePicker.close()
 }
 $('#choices').append(choice)
}
let selectedFrame
try{selectedFrame=localStorage.getItem('portraitFrame')}catch{}
setFrame(shapes.includes(selectedFrame)?selectedFrame:'Classic')
portraitButton.onclick=()=>framePicker.showModal()
if(location.hash==='#portrait')framePicker.showModal()
