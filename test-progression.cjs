// Run locally with Node.js and a private copy of the supported base ROM.
// Only the web patcher's source is evaluated. ROM data stays in memory.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const read=n=>fs.readFileSync(path.join(__dirname,n+'.js'),'utf8')
const patcher=read('patcher')
const {patch,crc,patches,generate,hooks,art,itemNames,solveRun,passage,bases}=Function(
 patcher.slice(patcher.indexOf('const table='),patcher.indexOf('async function sha'))+';'+
 ['patch-data','assets','market','solver','randomizer'].map(read).join(';')+
 ';return {patch,crc,patches,generate,hooks,art,itemNames,solveRun,passage,bases}')()
const count=Number(process.argv[3]??5000)
assert(process.argv[2]&&Number.isSafeInteger(count)&&count>0,'node test-progression.cjs /path/game.gba [seeds-per-language]')
const src=new Uint8Array(fs.readFileSync(process.argv[2])),entry=patches.find(x=>x.crc===crc(src))
assert(entry,'Unsupported base ROM')
const opts={"player":"Shirobon","bombDye":"original","bombHex":"#1db58b","dyeNonce":0,"inventory":[],"animal":true,"startAnimal":false,"move":1,"traps":1,"globalShop":false,"shiro":false,"speed":0,"skip":false,"outfit":null,"on":true,"retry":false,"seed":"Alpha","world":1,"sandstorm":0,"doors":1,"loot":2,"crystals":1,"hints":1,"kara":1,"stats":1,"shop":1,"prices":1,"bomb":0,"hp":4,"count":3,"fire":2,"money":100,"color":1,"quests":1,"gates":1,"icons":1,"camera":2,"ceed":1,"trade":1,"warp":0,"hideItems":0,"hidePrices":0,"advice":1,"vendor":1}
for(let lang of ['EN','PT']){
 const base=patch(src,Buffer.from(entry.data[lang],'base64'))
 for(let i=0;i<count;i++){
  let o={...opts,seed:'R15-'+lang+'-'+i,world:i%3,move:i%4,doors:i%3,retry:!!(i%2),sandstorm:Math.floor(i/3)%3,traps:i%2,shop:1,bomb:i%7,inventory:[[],[500],[517],[403,404],[500,517]][i%5],money:500,trade:1,ceed:1,quests:1,warp:1}
  const rom=base.slice(); if(i%1000===0)console.log(lang,i)
  try{
   const log=generate(rom,o,lang,hooks,art,itemNames)
   assert(log.progression.ok)
   assert.equal(log.initial.some(x=>x.id===517),o.inventory.includes(517))
   assert.equal(log.skipPommy,!!(o.world||o.inventory.includes(500)))
   assert.equal(rom[0x486004],Number(!!(o.on&&o.shop&&o.traps)))
   if(i<12){
    const cuts=['Sala 19:0',passage('18:43','19:0'),'Max','BrainBomber','Escavar e colocar medalhas',
     ...bases.map(b=>'Porta de '+b),...bases.slice(0,4).map(b=>'Medalha de '+b)]
    for(const id of cuts)assert(solveRun(log,new Set([id])).missing.includes('final previsto'),id)
   }
  }catch(e){console.error(lang,o.seed);throw e}
 }
 console.log(lang,count,'OK')
}
