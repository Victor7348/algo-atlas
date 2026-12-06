'use strict';
const themeKey = document.body.dataset.theme;
const theme = designs[themeKey];
const views = {};
const mounts = {};
let releaseView;
const actions = {};
const forms = {};
const liveLists = {};
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const esc = val => String(val ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const routes = new Map(atlasRoutes.map(r=>[r.target,r]));
const spots = new Map(), bank = new Map(), plans = new Map();
const needed = r => r.edges.filter(e=>e.type==='required');
const nodeOf = (r,id) => r.nodes.find(n=>n.id===id);
const nameOf = r => nodeOf(r,r.target).name;
const routePalette = ['#83e7db','#acb0ff','#ffc795','#93cafe','#d3aeed','#f6adbf','#b4dba6'];
const tintOf = r => routePalette[atlasRoutes.indexOf(r)%routePalette.length];
for (const route of atlasRoutes) {
  const dependencies = needed(route);
  const depths = new Map();
  function depth(id){
    if (!depths.has(id)){
      const parents=dependencies.filter(e=>e.to===id);
      depths.set(id,parents.length?1+Math.max(...parents.map(e=>depth(e.from))):0);
    }
    return depths.get(id);
  }
  const layers=[];
  for(const n of route.nodes){
    (layers[depth(n.id)]??=[]).push(n);
    if(!spots.has(n.id))spots.set(n.id,[]);
    spots.get(n.id).push({route,node:n});
    for(const p of n.problems){
      if(!bank.has(p.id))bank.set(p.id,{id:p.id,title:p.title,url:p.url,uses:[]});
      bank.get(p.id).uses.push({route,node:n,objective:p.objective});
    }
  }
  plans.set(route.target,layers);
}
const storageKey='algoatlas.page-design.1.'+themeKey;
const preview=new URLSearchParams(location.search).has('preview');
const blank = () => ({known:[],notes:{},logs:{},answers:{}});
let temporary=false, book=readBook(), s;
function readBook(){
  if(preview)return blank();
  try{
    const raw=JSON.parse(localStorage.getItem(storageKey)||'{}')||{};
    const record=value=>value&&typeof value==='object'&&!Array.isArray(value)?value:{};
    return {known:[...new Set((Array.isArray(raw.known)?raw.known:[]).filter(id=>spots.has(id)))],notes:record(raw.notes),logs:record(raw.logs),answers:record(raw.answers)};
  }catch{return blank();}
}
function updateBook(edit){
  if(!temporary&&!preview)book=readBook();
  edit(book);
  if(!preview){try{localStorage.setItem(storageKey,JSON.stringify(book));temporary=false;}catch{temporary=true;}}
}
const known=id=>book.known.includes(id);
const layers=r=>plans.get(r.target);
const countKnown=r=>r.nodes.filter(n=>known(n.id)).length;
const ordered=r=>layers(r).flat();
const nextNode=r=>ordered(r).find(n=>!known(n.id));
const routeProblems=r=>[...new Set(r.nodes.flatMap(n=>n.problems.map(p=>p.id)))].map(id=>bank.get(id));
const pre=(r,id)=>needed(r).filter(e=>e.to===id);
const children=(r,id)=>needed(r).filter(e=>e.from===id);
const R=()=>routes.get(s.r), B=()=>routes.get(s.b), P=()=>bank.get(s.p);
const N=()=>nodeOf(R(),s.n);
function routeForPoint(route,id){
  return nodeOf(route,id)?route:spots.get(id)?.[0].route||route;
}
function readAddress(){
  const hash=location.hash.slice(1), cut=hash.indexOf('?');
  const rawView=cut<0?hash:hash.slice(0,cut);
  const query=new URLSearchParams(cut<0?'':hash.slice(cut+1));
  const validPage=v=>theme.pages.some(p=>p[0]===v);
  const view=validPage(rawView)?rawView:document.body.dataset.start;
  const problem=bank.get(query.get('p'))||bank.get('1130')||bank.values().next().value;
  let route=routes.get(query.get('r'))||atlasRoutes[0];
  if(themeKey==='explore'&&view==='links')route=routeForPoint(route,query.get('n'));
  let candidates=problem.uses.filter(use=>use.route===route);
  if(themeKey==='training'&&!['bank','review','weak'].includes(view)&&!candidates.length){
    route=problem.uses[0].route;candidates=problem.uses.filter(use=>use.route===route);
  }
  let node=nodeOf(route,query.get('n'));
  if(themeKey==='training'&&candidates.length&&!candidates.some(use=>use.node.id===node?.id))
    node=(candidates.find(use=>use.node.id===route.target)||candidates[0]).node;
  if(!node)node=(['lesson','verify'].includes(view)?nextNode(route):null)||nodeOf(route,route.target);
  const other=routes.get(query.get('b'));
  const second=other&&other!==route?other:atlasRoutes.find(r=>r.target==='topo'&&r!==route)||atlasRoutes.find(r=>r!==route);
  const integer=key=>Math.min(999,Math.max(0,Math.trunc(Number(query.get(key)))||0));
  return {view,r:route.target,n:node.id,b:second.target,m:nodeOf(second,query.get('m'))?.id||second.target,
    p:problem.id,q:(query.get('q')||'').slice(0,180),scope:query.get('scope')||'',mode:query.get('mode')||'',
    t:spots.has(query.get('t'))?query.get('t'):'',i:integer('i'),j:integer('j')};
}
function address(view,changes={}){
  const same=view===s.view;
  const v={r:s.r,n:s.n,b:s.b,m:s.m,p:s.p,...(same?{q:s.q,scope:s.scope,mode:s.mode,t:s.t,i:s.i,j:s.j}:{}),...changes};
  if(v.r!==s.r&&!Object.hasOwn(changes,'n'))v.n='';
  if(v.b!==s.b&&!Object.hasOwn(changes,'m'))v.m='';
  if(themeKey==='explore'&&view==='links')v.r=routeForPoint(routes.get(v.r)||atlasRoutes[0],v.n).target;
  const params=new URLSearchParams();
  for(const [key,value] of Object.entries(v))if(value!==''&&value!==null&&value!==undefined&&value!==0)params.set(key,value);
  return '#'+view+(params.size?'?'+params:'');
}
function link(view,label,changes={},cls='text-link'){
  return `<a class="${esc(cls)}" href="${esc(address(view,changes))}">${esc(label)}</a>`;
}
function go(view,changes={}){const h=address(view,changes);if(location.hash===h)render();else location.hash=h;}
function button(action,label,attrs={},cls='btn quiet'){
  const data=Object.entries(attrs).map(([k,v])=>`data-${esc(k)}="${esc(v)}"`).join(' ');
  return `<button type="button" class="${esc(cls)}" data-action="${esc(action)}" ${data}>${esc(label)}</button>`;
}
function external(url,label,cls='text-link'){
  return `<a class="${esc(cls)}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} <span aria-hidden="true">↗</span></a>`;
}
function titleBlock(title,desc='',side=''){
  return `<header class="title-block"><div><h1>${esc(title)}</h1>${desc?`<p>${esc(desc)}</p>`:''}</div>${side}</header>`;
}
function smallTitle(title,side=''){return `<div class="section-title"><h2>${esc(title)}</h2>${side}</div>`;}
function empty(title,body,action=''){return `<div class="empty"><strong>${esc(title)}</strong><p>${esc(body)}</p>${action}</div>`;}
function opts(items,val){return items.map(([v,label])=>`<option value="${esc(v)}"${v===val?' selected':''}>${esc(label)}</option>`).join('');}
function selector(key,label,items,val){
  return `<label class="select-label"><span>${esc(label)}</span><select aria-label="${esc(label)}" data-param="${esc(key)}">${opts(items,val)}</select></label>`;
}
function routeSelect(r=R(),key='r',label='目标路线',list=atlasRoutes){
  return selector(key,label,list.map(x=>[x.target,nameOf(x)]),r.target);
}
function meter(r){
  const done=countKnown(r);
  return `<div class="meter"><div><span>自评掌握</span><b>${done} / ${r.nodes.length}</b></div><progress value="${done}" max="${r.nodes.length}" aria-label="${esc(nameOf(r))}自评掌握"></progress></div>`;
}
function markButton(id,compact=false){
  const yes=known(id);
  return `<button type="button" class="${compact?'mark compact':'btn mark'} ${yes?'is-known':''}" data-action="mark" data-id="${esc(id)}" aria-pressed="${yes}">${compact?(yes?'✓ 已掌握':'＋ 标记掌握'):(yes?'✓ 已掌握 · 撤销':'＋ 标记为已掌握')}</button>`;
}
let noticeTimer;
function announce(msg){
  const el=$('#announce');clearTimeout(noticeTimer);el.textContent='';
  requestAnimationFrame(()=>{el.textContent=msg;el.classList.add('visible');noticeTimer=setTimeout(()=>{el.classList.remove('visible');el.textContent='';},2800);});
}
function refreshFocus(sel){render();if(sel)$(sel)?.focus({preventScroll:true});}
actions.mark=btn=>{
  const id=btn.dataset.id;if(!spots.has(id))return;
  updateBook(b=>{b.known=b.known.includes(id)?b.known.filter(key=>key!==id):[...b.known,id];});
  refreshFocus('[data-action="mark"][data-id="'+CSS.escape(id)+'"]');announce(known(id)?'已标记掌握':'已撤销掌握标记');
};
function searchBox(placeholder){return `<label class="search-box"><i aria-hidden="true"></i><input data-search type="search" aria-label="${esc(placeholder)}" maxlength="180" placeholder="${esc(placeholder)}" value="${esc(s.q)}"></label>`;}
function pagesFor(list,draw,limit=8){
  if(!list.length)return empty('没有匹配项','可更换路线、知识点或搜索词。',link(s.view,'清除筛选',{q:'',scope:'',t:'',mode:'',i:0}));
  const last=Math.ceil(list.length/limit)-1,index=Math.min(s.i,last),offset=index*limit;
  const arrow=(page,label,enabled)=>enabled?link(s.view,label,{i:page},'btn quiet small'):`<button class="btn quiet small" disabled>${label}</button>`;
  return `<div class="results-caption" role="status">显示 ${offset+1}–${Math.min(offset+limit,list.length)} 项，共 ${list.length} 项</div>${list.slice(offset,offset+limit).map(draw).join('')}${last?`<div class="pager">${arrow(index-1,'← 上一页',index>0)}<span>${index+1} / ${last+1}</span>${arrow(index+1,'下一页 →',index<last)}</div>`:''}`;
}
function commonNodes(a,b){return ordered(a).filter(n=>nodeOf(b,n.id));}
function bridgeEdges(a,b){
  return atlasBridges.filter(e=>(nodeOf(a,e.from)&&nodeOf(b,e.to))||(nodeOf(b,e.from)&&nodeOf(a,e.to)));
}
function pairControls(){
  const a=R(),b=B();
  return `<div class="pair-controls">${routeSelect(a,'r','左侧路线',atlasRoutes.filter(r=>r!==b))}${button('swap','交换 ⇄',{},'btn quiet small')}${routeSelect(b,'b','右侧路线',atlasRoutes.filter(r=>r!==a))}</div>`;
}
actions.swap=()=>go(s.view,{r:s.b,n:s.m,b:s.r,m:s.n,i:0,j:0});
function nodeChoices(r,key,current,label='知识点'){return selector(key,label,ordered(r).map(n=>[n.id,n.name]),current);}
function statusOf(id){const v=book.logs[id]?.status;return v==='done'?'已独立完成':v==='retry'?'待复练':'未标记';}
function stat(value,label){return `<div class="stat"><b>${esc(value)}</b><span>${esc(label)}</span></div>`;}
function noteSaved(id){return !!book.notes[id];}
function togglePin(id,r){
  updateBook(b=>{if(b.notes[id])delete b.notes[id];else b.notes[id]={r:r.target,text:''};});
}
function studyReasons(r,id,targetView,key='n'){
  const items=pre(r,id);
  return items.length?`<ul class="reason-list">${items.map(e=>`<li>${link(targetView,nodeOf(r,e.from).name,{r:r.target,[key]:e.from})}<p>${esc(e.reason)}</p></li>`).join('')}</ul>`:`<p class="muted">这是本路线的起点，可以直接学习。</p>`;
}
function exampleFrame(r,requested){
  const ex=examples[r.target],i=Math.min(requested,ex.steps.length-1),[name,why,values,active]=ex.steps[i];
  const figure=`<div class="example-figure"><canvas data-draw="example" data-route="${r.target}" data-step="${i}" role="img" aria-label="${esc(ex.title+'，'+name)}"></canvas></div>`;
  return `<div class="frame-top"><span>第 ${i+1} / ${ex.steps.length} 步</span><b>${esc(name)}</b></div>${figure}<div class="cells" style="--cells:${values.length}" aria-label="当前算法状态">${values.map((v,k)=>`<div class="cell${active.includes(k)?' selected':''}"><small>${esc(ex.labels[k])}</small><strong>${esc(v)}</strong></div>`).join('')}</div><p class="explain">${esc(why)}</p>`;
}
function exampleControls(i,total){
  const last=total-1,k=Math.min(i,last);
  const control=(idx,label,en)=>en?link('demo',label,{i:idx},'btn quiet small'):`<button class="btn quiet small" disabled>${label}</button>`;
  return `<div class="step-controls">${control(k-1,'← 上一步',k>0)}<div class="step-dots">${Array.from({length:total},(_,idx)=>`<a class="step-dot ${idx===k?'current':''}" href="${esc(address('demo',{i:idx}))}" aria-label="第 ${idx+1} 步"${idx===k?' aria-current="step"':''}></a>`).join('')}</div>${control(k+1,'下一步 →',k<last)}</div>`;
}
function singleDemo(after,afterText,selectorMarkup=routeSelect()){
  const r=R(),ex=examples[r.target];
  return titleBlock(ex.title,ex.ask,selectorMarkup)+`<section class="demo-stage"><div class="demo-input"><span class="caption">例子输入</span><p>${esc(ex.input)}</p></div><div class="demo-frame">${exampleFrame(r,s.i)}${exampleControls(s.i,ex.steps.length)}</div></section><div class="actions">${link(after,afterText,{},'btn primary')}${external(r.source[1],'参考资料 · '+r.source[0])}</div>`;
}
function quizCard(route,index){
  const [question,choices,correct,why]=examples[route.target].quiz[index];
  const answer=book.answers[route.target]?.[index];
  return `<article class="quiz-card"><h3>${esc(question)}</h3><div class="choices">${choices.map((c,i)=>`<button type="button" data-action="answer" data-r="${route.target}" data-i="${index}" data-v="${i}" aria-pressed="${answer===i}" class="choice${answer===i?(answer===correct?' correct':' incorrect'):''}"><b>${String.fromCharCode(65+i)}</b>${esc(c)}</button>`).join('')}</div>${Number.isInteger(answer)?`<div class="answer-msg ${answer===correct?'yes':'no'}" role="status"><b>${answer===correct?'答对了':'再想一想'}</b><p>${esc(why)}</p></div>`:''}</article>`;
}
actions.answer=el=>{
  const id=el.dataset.r,idx=Number(el.dataset.i),val=Number(el.dataset.v);
  updateBook(b=>{(b.answers[id]??={})[idx]=val;});
  refreshFocus(`[data-action="answer"][data-r="${id}"][data-i="${idx}"][data-v="${val}"]`);
};
function brand(){return `<a class="brand" href="${esc(address(theme.entry,{}))}"><i class="brand-orbit" aria-hidden="true"></i><strong>AlgoAtlas</strong></a>`;}
function navLink(p,idx){
  const current=s.view===p[0],icons=['◎','⌁','◇','⇄','≋','▷','⊙','▤'];
  return `<a href="${esc(address(p[0]))}" ${current?'aria-current="page"':''}>${themeKey==='training'?`<i aria-hidden="true">${icons[idx]}</i>`:''}${esc(p[1])}</a>`;
}
function shell(){
  const home=`<a class="back-compare" href="../index.html">‹ 方案对比</a>`;
  const nav=theme.pages.map(navLink);
  const idx=theme.pages.findIndex(p=>p[0]===s.view);
  if(themeKey==='training'){
    return `<div class="rail-brand">${brand()}<span>${theme.name}</span></div><nav class="rail-nav" aria-label="页面导航">${nav.slice(0,5).join('')}<div class="nav-rule"></div>${nav.slice(5).join('')}</nav>${home}`;
  }
  return `<div class="mast-inner"><div class="lockup">${brand()}<span class="edition">${esc(theme.name)}</span></div>${home}</div><div class="tab-shell"><nav class="main-nav" aria-label="主导航">${nav.slice(0,5).join('')}</nav><details class="tools-menu"><summary ${idx>=5?'class="active"':''}>${idx>=5?esc(theme.pages[idx][1]):'更多页面'} <span aria-hidden="true">⌄</span></summary><nav aria-label="更多页面">${nav.slice(5).join('')}</nav></details></div>`;
}
function render(){
  releaseView?.();
  $('#mast').innerHTML=shell();
  const p=theme.pages.find(x=>x[0]===s.view);
  $('#main').innerHTML=views[s.view]();
  $('#main').dataset.view=s.view;
  $('#foot').innerHTML=`<span>AlgoAtlas · ${esc(theme.name)}</span><span>${temporary?'本次浏览暂存进度':'掌握状态为自评 · 进度保存在本机'}</span>`;
  document.title=p[1]+' · '+theme.name+' | AlgoAtlas';
  paintAll();
  releaseView=mounts[s.view]?.();
}
function start(){
  s=readAddress();
  // A fixed file URL keeps all eight views on the same localStorage origin in local-file browsers.
  if(location.protocol==='file:'&&document.body.dataset.start!==theme.entry){
    location.replace('index.html'+location.search+(location.hash||'#'+s.view));
    return;
  }
  render();
}
document.addEventListener('DOMContentLoaded',start);
window.addEventListener('hashchange',()=>{
  const old=s?.view,focused=document.activeElement;
  const currentHref=focused?.getAttribute('href'),param=focused?.dataset.param;
  s=readAddress();render();
  if(old!==s.view){window.scrollTo(0,0);$('#main').focus({preventScroll:true});}
  else if(param){$('[data-param="'+CSS.escape(param)+'"]')?.focus({preventScroll:true});}
  else if(currentHref){($$('main a,header a').find(a=>a.getAttribute('href')===currentHref)||$('.step-dot.current'))?.focus({preventScroll:true});}
});
window.addEventListener('storage',e=>{
  if(e.key!==storageKey||temporary||preview)return;
  book=readBook();
  if(!['TEXTAREA','INPUT','SELECT'].includes(document.activeElement?.tagName))render();
});
document.addEventListener('click',e=>{
  if(e.target.closest('.skip')){e.preventDefault();$('#main').focus();return;}
  const btn=e.target.closest('[data-action]');
  if(btn&&!btn.disabled)actions[btn.dataset.action]?.(btn);
  if(!e.target.closest('.tools-menu')){const menu=$('.tools-menu');if(menu)menu.open=false;}
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){const menu=$('.tools-menu[open]');if(menu){menu.open=false;menu.querySelector('summary').focus();}}
});
document.addEventListener('submit',e=>{
  const form=e.target.closest('form[data-form]');if(form){e.preventDefault();forms[form.dataset.form]?.(form);}
});
document.addEventListener('change',e=>{
  const key=e.target.dataset.param;if(!key)return;
  const changes={[key]:e.target.value,i:0,j:0};
  if(key==='r'){changes.n='';changes.t='';}
  if(key==='b')changes.m='';
  go(s.view,changes);
});
document.addEventListener('input',e=>{
  if(!e.target.matches('[data-search]'))return;
  s.q=e.target.value;s.i=0;
  history.replaceState(null,'',address(s.view,{q:s.q,i:0}));
  if(liveLists[s.view])$('#live-list').innerHTML=liveLists[s.view]();
});
