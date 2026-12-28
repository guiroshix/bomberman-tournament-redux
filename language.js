// Site language is local to this browser. Game language belongs to cfg().
let englishUI=false
try{englishUI=localStorage.getItem('bt.siteLang')==='en'}catch{}
const originalText=new WeakMap(),attributeSources=new Map()
const term=s=>Object.hasOwn(en,s)?en[s]:s
function logText(s){
 if(!englishUI)return s
 if(term(s)!==s)return term(s)
 for(const [a,b] of Object.entries(parts))s=s.replaceAll(a,b)
 return s
}
function translateText(s){
 if(!englishUI)return s
 if(term(s)!==s)return term(s)
 if(/^\d+ de 35 selecionados$/.test(s))return s.split(' ')[0]+' of 35 selected'
 if(s.startsWith('Convertendo '))return s.replace('Convertendo ','Processing ')
 if(s.startsWith('Randomizer ligado • '))return s.replace('Randomizer ligado','Randomizer on')
 if(s.startsWith('Sorteio da seed ')||s.startsWith('Bomba #'))return s.replace('Sorteio da seed ','Seed roll ').replace(/Bomba (original|#\w+)$/,'Bomb $1')
 if(s.endsWith(' · ROM verificada'))return s.replace('ROM verificada','ROM verified').replace('EUA / Europa','USA / Europe').replace('Japão','Japan')
 if(s.includes('Rota no modelo'))return logText(s.replace('Rota no modelo','Modeled route').replace(' etapas',' stages'))
 if(s.includes('imagem(ns)'))return s.replace('imagem(ns)','image(s)').replace('prévia com a paleta do GBA','GBA palette preview')
 if(/^(Geração interrompida|Sem rota)/.test(s))return logText(s)
 return s
}
function localize(node){
 if(node.nodeType===3){
  if(node.parentElement?.closest('script,style,#results,#seedLog,#nick,#snum,#language,code'))return
  if(!originalText.has(node))originalText.set(node,node.data)
  const src=originalText.get(node),key=src.trim()
  if(!key)return
  const translated=src.replace(key,()=>translateText(key))
  if(node.data!==translated)node.data=translated
 }else if(node.nodeType===1&&!node.matches('script,style,#results')){
  for(const child of node.childNodes)localize(child)
 }
}
function initLanguage(){
 for(const el of document.querySelectorAll('[placeholder],[aria-label],[title],optgroup[label]')){
  const attrs=['placeholder','aria-label','title','label'].filter(k=>el.hasAttribute(k))
  attributeSources.set(el,attrs.map(k=>[k,el.getAttribute(k)]))
 }
 function update(){
  document.documentElement.lang=englishUI?'en':'pt-BR'
  $('siteLang').value=englishUI?'en':'pt'
  for(const [el,attrs] of attributeSources)for(const [k,v] of attrs)el.setAttribute(k,englishUI?term(v):v)
  localize(document.querySelector('main'))
  showLog()
 }
 $('siteLang').onchange=()=>{
  englishUI=$('siteLang').value==='en'
  try{localStorage.setItem('bt.siteLang',$('siteLang').value)}catch{}
  update()
 }
 new MutationObserver(records=>{
  for(const r of records)for(const n of r.addedNodes)localize(n)
 }).observe(document.querySelector('main'),{childList:true,subtree:true})
 update()
}
