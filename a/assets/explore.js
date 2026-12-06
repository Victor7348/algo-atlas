'use strict';
const starPlaces=[[17,23,27,14],[48,22,76,16],[80,24,28,36],[12,65,76,39],[36,68,27,59],[61,62,76,62],[86,66,50,84]];
views.sky=()=>{
  const r=R();
  return titleBlock('算法星图','点选星群，查看这条路线的知识点和练习。',`<div class="sky-facts">${stat(routes.size,'条路线')}${stat(spots.size,'个知识点')}</div>`)+
    `<section class="observatory"><div class="sky-field"><canvas data-draw="sky" aria-hidden="true"></canvas>${atlasRoutes.map((route,i)=>{
      const [x,y,mx,my]=starPlaces[i];
      return `<a data-star="${route.target}" class="sky-target${r===route?' active':''}" aria-label="选择${esc(nameOf(route))}" ${r===route?'aria-current="true"':''} href="${esc(address('sky',{r:route.target}))}" style="--x:${x}%;--y:${y}%;--mx:${mx}%;--my:${my}%;--star:${tintOf(route)}"><i aria-hidden="true"></i><b>${esc(nameOf(route))}</b></a>`;
    }).join('')}</div><div class="sky-dock"><div><span class="caption">当前星群</span><h2>${esc(nameOf(r))}</h2><p>${esc(nodeOf(r,r.target).description)}</p></div><div class="dock-stats">${stat(r.nodes.length,'知识点')}${stat(routeProblems(r).length,'关联原题')}</div>${link('graph','查看依赖图 →',{r:r.target,n:r.target},'btn primary')}</div></section><div class="underlinks">${link('catalog','查找一个知识点 →')}${link('links','比较两条路线 →')}</div>`;
};
let currentGraph;
function routeGraphModel(route,pending) {
  const nodes=ordered(route).filter(n=>!pending||!known(n.id)).map(n=>({
    id:n.id,name:n.name,shared:spots.get(n.id).length>1,target:n.id===route.target
  }));
  const ids=new Set(nodes.map(n=>n.id));
  return {
    key:'graph/'+route.target+(pending?'/pending':''),
    nodes,edges:needed(route).filter(e=>ids.has(e.from)&&ids.has(e.to)),
    selected:ids.has(s.n)?s.n:nodes[0]?.id
  };
}
function adjacentRoute(route,id) {
  let best, high=-1;
  for(const other of atlasRoutes) {
    if(other===route)continue;
    const direct=bridgeEdges(route,other);
    const score=(nodeOf(other,id)?100:0)+(direct.some(e=>e.from===id||e.to===id)?30:0)+commonNodes(route,other).length*4+direct.length;
    if(score>high){best=other;high=score;}
  }
  return best;
}
function atlasGraphModel() {
  const route=R();
  const nodes=Array.from(spots,([id,uses])=>{
    const {node}=uses.find(use=>use.route===route)||uses[0];
    const names=[...new Set(uses.map(use=>use.node.name))];
    return {id,name:node.name,choice:names.join(' / '),target:routes.has(id),shared:uses.length>1,
      groups:uses.map(use=>atlasRoutes.indexOf(use.route)),color:uses.length>1?'#cbb9eb':tintOf(uses[0].route)};
  });
  const edges=new Map();
  function add(edge,owner) {
    if(!spots.has(edge.from)||!spots.has(edge.to))return;
    const bridge=!owner,key=(bridge?'bridge/':'required/')+edge.from+'>'+edge.to;
    if(!edges.has(key))edges.set(key,{from:edge.from,to:edge.to,bridge,reason:edge.reason,
      color:owner?tintOf(owner):undefined,sources:[]});
    const sources=edges.get(key).sources;
    if(!sources.some(s=>s.route===owner&&s.reason===edge.reason))sources.push({route:owner,reason:edge.reason});
  }
  for(const owner of atlasRoutes)for(const edge of needed(owner))add(edge,owner);
  for(const edge of atlasBridges)add(edge,null);
  const relations=[...edges.values()];
  return {key:'links/all',nodes,edges:relations,selected:s.n,groupCount:atlasRoutes.length,universe:true,focused:s.mode==='focus',
    bridgeCount:relations.filter(e=>e.bridge).length};
}
function graphNeighbors(route,edges,incoming) {
  const heading=incoming?'先学什么':'接下来能学';
  const emptyLabel=s.view==='links'?(incoming?'没有直接前置。':'没有后续依赖。'):(incoming?'当前视图中，这是起点。':'当前视图中，这是终点。');
  const content=edges.length?`<ul>${edges.map(edge=>{
    const id=incoming?edge.from:edge.to;
    return `<li><a href="${esc(address(s.view,s.view==='links'?{n:id,mode:'focus'}:{n:id}))}" title="${esc(edge.reason)}">${esc((nodeOf(route,id)||spots.get(id)[0].node).name)}</a></li>`;
  }).join('')}</ul>`:`<p>${emptyLabel}</p>`;
  return `<section class="kg-rel ${incoming?'kg-prior':'kg-next'}"><h3><i aria-hidden="true"></i>${heading}<span>${edges.length}</span></h3>${content}</section>`;
}
function graphInspector(route,model) {
  const id=model.selected,node=nodeOf(route,id);
  const incoming=model.edges.filter(e=>e.to===id),outgoing=model.edges.filter(e=>e.from===id);
  const relations=[...incoming,...outgoing];
  const reasons=relations.length?`<details class="kg-reasons"><summary>查看连线理由</summary><ul>${relations.map(e=>`<li><b>${esc(nodeOf(route,e.from).name)} → ${esc(nodeOf(route,e.to).name)}</b><p>${esc(e.reason)}</p></li>`).join('')}</ul></details>`:'';
  const routeLinks=spots.get(id).map(u=>link('graph',nameOf(u.route),{r:u.route.target,n:id},'kg-route')).join('');
  const other=adjacentRoute(route,id);
  const review=noteSaved(id)?link('notes','复习巩固 · 查看笔记',{n:id},'kg-path'):button('pin','复习巩固 · 收藏写笔记',{id},'kg-path');
  return `<aside id="kg-inspector" class="kg-inspector" aria-label="选中知识点">
    <div class="kg-inspect-head"><div><span class="caption">当前知识点</span><h2 tabindex="-1">${esc(node.name)}</h2></div>${markButton(id,true)}</div>
    <p class="kg-about">${esc(node.description)}</p><div class="kg-route-list" aria-label="所属路线">${routeLinks}</div>
    <div><div class="kg-rels">${graphNeighbors(route,incoming,true)}${graphNeighbors(route,outgoing,false)}</div>${reasons}</div>
    <section class="kg-paths"><h3>从这里开始</h3><div>
    ${link('node','系统学习 ↗',{n:id},'kg-path')}${link('drill','刷题补缺 ↗',{n:id,t:id},'kg-path')}
    ${review}${link('links','跨路线迁移 ↗',{r:route.target,b:other.target,n:id,m:nodeOf(other,id)?id:other.target},'kg-path')}
    </div></section><div class="kg-note">${link('node','读前置理由 →',{n:id},'btn quiet small')}<button type="button" class="kg-return" data-space-return>回到图中 ↑</button></div></aside>`;
}
function graphPlot(model,inspector) {
  const options=model.nodes.map(n=>[n.id,n.choice||n.name]).sort((a,b)=>a[1].localeCompare(b[1],'zh-CN'));
  const selected=model.nodes.find(n=>n.id===model.selected);
  const full=model.bridgeCount!==undefined;
  const relationCount=full?`<b>${model.edges.length-model.bridgeCount}</b> 条前置依赖<span> / </span><b>${model.bridgeCount}</b> 条跨路线连接`:`<b>${model.edges.length}</b> 条依赖`;
  const hits=model.nodes.map(n=>{
    const current=n.id===model.selected,done=known(n.id);
    return `<a class="kg-hit" draggable="false" data-space-node="${esc(n.id)}" href="${esc(address(s.view,full?{n:n.id,mode:'focus'}:{n:n.id}))}"${n.color?` style="--route-color:${esc(n.color)}"`:''} aria-label="选择知识点：${esc(n.name)}${done?'，已掌握':''}" tabindex="${current?'0':'-1'}"${current?' aria-current="true"':''}><span class="kg-tag">${esc(n.name)}${done?' ✓':''}</span></a>`;
  }).join('');
  return `<div class="kg-workspace"><section class="kg-console" aria-label="知识点三维力导向图">
    <div class="kg-toolbar"><div class="kg-selectors"><label><span>定位知识点</span><select data-param="n" data-space-pick>${opts(options,model.selected)}</select></label></div>
    <div class="kg-count"><b>${model.nodes.length}</b> 个知识点<span> / </span>${relationCount}</div></div>${full?atlasRouteKey(model.selected):''}
    <div class="kg-peek"><span>已选 · <b>${esc(selected.name)}</b></span><button type="button" data-space-inspect aria-controls="kg-inspector">查看知识点 ↓</button></div>
    <div class="kg-stage${full?' kg-universe':''}" data-space-stage tabindex="0" role="group" aria-label="可旋转的知识点三维力导向图" aria-describedby="kg-gestures">
      ${full?'<canvas class="kg-sky" aria-hidden="true"></canvas><div class="kg-glint" aria-hidden="true"></div>':''}<canvas class="kg-canvas" aria-hidden="true"></canvas>${full?'<canvas class="kg-flow" aria-hidden="true"></canvas>':''}<div class="kg-hits">${hits}</div>
    </div><div class="kg-console-foot"><div class="kg-legend"><span><i class="kg-solid"></i>前置 → 后续</span>${full&&model.bridgeCount?'<span><i class="kg-dash"></i>跨路线连接</span>':''}${model.nodes.some(n=>n.shared)?`<span><i class="${full?'kg-double-ring':'kg-ring'}"></i>${full?'双环 · 共用知识点':'共用知识点'}</span>`:''}${model.nodes.some(n=>known(n.id))?'<span>✓ 已掌握</span>':''}</div>
    <div class="kg-controls" role="group" aria-label="视角控制"><button type="button" data-space-camera="out" aria-label="缩小">−</button><output data-space-zoom aria-label="缩放比例">100%</output><button type="button" data-space-camera="in" aria-label="放大">＋</button><button type="button" data-space-camera="focus">${full?'聚焦关联':'聚焦'}</button><button type="button" data-space-camera="reset">${full?'看全图':'复位'}</button></div></div>
    <p id="kg-gestures" class="kg-hint">${full?'点选黑洞聚焦直接相连的知识点。拖动空白处或用方向键旋转，滚轮或双指缩放。':'拖动空白处旋转，拖动星点调整位置，滚轮或双指缩放。键盘可用方向键旋转。'}</p>
  </section>${inspector}</div>`;
}
views.graph=()=>{
  const r=R(),pending=s.mode==='pending';
  currentGraph=routeGraphModel(r,pending);
  return titleBlock(nameOf(r),'箭头由前置知识指向后续知识，点击星点查看学习理由。',routeSelect())+
    `<div class="graph-toolbar"><div class="segmented">${link('graph','整条路线',{mode:''},pending?'':'on')}${link('graph','只看待学',{mode:'pending'},pending?'on':'')}</div>${meter(r)}</div>`+
    (currentGraph.nodes.length?graphPlot(currentGraph,graphInspector(r,currentGraph)):empty('这条路线已全部掌握','可直接做配套练习，或切回整条路线撤销标记。',link('drill','进入关联练习',{},'btn primary')));
};
function mountKnowledgeGraph() {
  const stage=$('[data-space-stage]');
  if(!stage)return;
  const heading=$('#kg-inspector h2');
  $('[data-space-inspect]').onclick=()=>{heading.focus({preventScroll:true});heading.scrollIntoView({block:'start'});};
  $('[data-space-return]').onclick=()=>{stage.focus({preventScroll:true});stage.scrollIntoView({block:'center'});};
  if(currentGraph.universe){
    const picker=$('[data-space-pick]');
    picker.onchange=e=>{e.stopPropagation();go('links',{n:picker.value,mode:'focus'});};
  }
  return KnowledgeSpace.mount(stage,currentGraph,focus=>go('links',{mode:focus?'focus':''}));
}
mounts.graph=mountKnowledgeGraph;
views.node=()=>{
  const r=R(),n=N(),next=children(r,n.id),shared=spots.get(n.id);
  return titleBlock(n.name,n.description,nodeChoices(r,'n',n.id))+`<div class="reading-spread"><article class="paper"><div class="reading-top"><span class="caption">${esc(nameOf(r))} · 知识点</span>${markButton(n.id)}</div>${smallTitle('为什么先学这些')}${studyReasons(r,n.id,'node')}${smallTitle('接下来会用到')}${next.length?`<ul class="reason-list">${next.map(edge=>`<li>${link('node',nodeOf(r,edge.to).name,{n:edge.to})}<p>${esc(edge.reason)}</p></li>`).join('')}</ul>`:'<p class="muted">这是本路线的目标节点，可以进入配套练习。</p>'}</article><aside class="side-sheet">${smallTitle('学习入口')}<div class="resource-links">${link('drill',`配套原题 · ${n.problems.length} 道 →`,{t:n.id})}${link('demo','推演目标算法 →')}${external(r.source[1],'参考资料 · '+r.source[0])}</div>${smallTitle('所属路线')}<div class="chips">${shared.map(u=>link('node',nameOf(u.route),{r:u.route.target,n:n.id},'chip')).join('')}</div><div class="actions">${button('pin',noteSaved(n.id)?'查看收藏笔记':'收藏知识点',{id:n.id},'btn quiet')}</div></aside></div>`;
};
actions.pin=el=>{
  const id=el.dataset.id;
  if(!noteSaved(id)){togglePin(id,R());announce('已收藏知识点');}
  go('notes',{n:id});
};
function atlasRouteKey(selected) {
  const entries=atlasRoutes.map(r=>`<a href="${esc(address('links',{r:r.target,n:r.target,mode:'focus'}))}" style="--route-color:${tintOf(r)}"${selected===r.target?' aria-current="true"':''} aria-label="定位${esc(nameOf(r))}"><i aria-hidden="true"></i>${esc(nameOf(r))}</a>`);
  return `<nav class="kg-atlas-routes" aria-label="定位路线目标"><span>路线目标</span>${entries.join('')}</nav>`;
}
function atlasInspector(model) {
  const r=R(),id=model.selected,n=nodeOf(r,id),uses=spots.get(id);
  const name=key=>(nodeOf(r,key)||spots.get(key)[0].node).name;
  const adjacent=model.edges.filter(e=>e.from===id||e.to===id);
  const incoming=adjacent.filter(e=>!e.bridge&&e.to===id),outgoing=adjacent.filter(e=>!e.bridge&&e.from===id);
  const bridges=adjacent.filter(e=>e.bridge);
  const membership=uses.map(u=>`<a class="kg-atlas-chip" href="${esc(address('graph',{r:u.route.target,n:id}))}" style="--route-color:${tintOf(u.route)}" aria-label="在${esc(nameOf(u.route))}的依赖图中查看${esc(u.node.name)}"><i aria-hidden="true"></i>${esc(nameOf(u.route))}<span aria-hidden="true">↗</span></a>`).join('');
  const cross=bridges.length?`<section class="kg-rel kg-cross"><h3><i aria-hidden="true"></i>跨路线连接<span>${bridges.length}</span></h3><ul>${bridges.map(e=>{
    const forward=e.from===id,other=forward?e.to:e.from;
    return `<li>${forward?'指向':'来自'} ${link('links',name(other),{n:other,mode:'focus'},'kg-neighbor')}</li>`;
  }).join('')}</ul></section>`:'';
  const reasons=adjacent.length?`<details class="kg-reasons"><summary>查看连线理由</summary><ul>${adjacent.map(e=>`<li><b>${esc(name(e.from))} → ${esc(name(e.to))}</b>${e.sources.map(source=>`<p><span class="kg-source">${source.route?esc(nameOf(source.route)):'跨路线连接'}</span>${esc(source.reason)}</p>`).join('')}</li>`).join('')}</ul></details>`:'';
  return `<aside id="kg-inspector" class="kg-inspector kg-atlas-inspector" aria-label="选中知识点">
    <div class="kg-inspect-head"><div><span class="caption">当前知识点</span><h2 tabindex="-1">${esc(n.name)}</h2></div>${markButton(id,true)}</div>
    <p class="kg-about">${esc(n.description)}</p><section class="kg-membership"><h3>所属路线</h3><div>${membership}</div></section>
    <div class="kg-connections"><div class="kg-rels">${graphNeighbors(r,incoming,true)}${graphNeighbors(r,outgoing,false)}${cross}</div>${reasons}</div>
    <div class="kg-note">${link('node','知识点详解 →',{r:r.target,n:id},'btn quiet small')}<button type="button" class="kg-return" data-space-return>回到图中 ↑</button></div>
  </aside>`;
}
views.links=()=>{
  currentGraph=atlasGraphModel();
  return titleBlock('知识点三维力导向图',`${atlasRoutes.length} 条算法路线汇入同一片星空。每个黑洞代表一个知识点，点击可查看它的前置、后续和跨路线连接。`)+graphPlot(currentGraph,atlasInspector(currentGraph));
};
mounts.links=mountKnowledgeGraph;
function drillResults(){
  const r=R(),needle=s.q.trim().toLowerCase();
  const filtered=routeProblems(r).map(p=>({p,uses:p.uses.filter(u=>u.route===r&&(!s.t||u.node.id===s.t))})).filter(v=>v.uses.length&&[v.p.id,v.p.title,...v.uses.map(u=>u.node.name)].join(' ').toLowerCase().includes(needle));
  return pagesFor(filtered,({p,uses})=>`<article class="problem-row"><span class="problem-number">#${p.id}</span><div><h3>${external(p.url,p.title,'row-title')}</h3>${uses.map(u=>`<p>${link('node',u.node.name,{n:u.node.id},'inline-node')} ${esc(u.objective)}</p>`).join('')}</div></article>`);
}
liveLists.drill=drillResults;
views.drill=()=>titleBlock('关联练习','按知识点查看训练目标，题名可打开 CSES 原题。',routeSelect())+`<section class="list-surface"><div class="filter-line">${searchBox('搜索题名、题号或知识点')}${selector('t','知识点',[['','全部知识点'],...ordered(R()).map(n=>[n.id,n.name])],s.t)}</div><div id="live-list">${drillResults()}</div></section>`;
views.demo=()=>singleDemo('drill','查看这条路线的练习 →');
function catalogResults(){
  const q=s.q.trim().toLowerCase();
  const items=[...spots.entries()].map(([id,uses])=>[id,uses.filter(u=>!s.scope||u.route.target===s.scope)]).filter(([id,uses])=>uses.length&&[id,...uses.map(u=>u.node.name)].join(' ').toLowerCase().includes(q));
  return pagesFor(items,([id,uses])=>`<article class="catalog-row"><div><h3>${esc(uses[0].node.name)}</h3><p>${esc(uses[0].node.description)}</p></div><div class="chips">${uses.map(u=>link('node',nameOf(u.route)+' ↗',{r:u.route.target,n:id},'chip')).join('')}</div></article>`);
}
liveLists.catalog=catalogResults;
views.catalog=()=>titleBlock('知识索引',`按名称或标识查找 ${spots.size} 个知识点。共用知识点可从不同路线进入。`)+`<section class="list-surface"><div class="filter-line">${searchBox('例如 DFS、数组或前缀和')}${selector('scope','所属路线',[['','全部路线'],...atlasRoutes.map(r=>[r.target,nameOf(r)])],s.scope)}</div><div id="live-list">${catalogResults()}</div></section>`;
views.notes=()=>{
  const saved=Object.entries(book.notes).filter(([id])=>spots.has(id));
  const current=saved.find(([id])=>id===s.n)||saved[0];
  if(!current)return titleBlock('观测笔记','在知识点详解页收藏星点，给自己的理解留一条笔记。')+empty('还没有收藏的知识点','可以先收藏当前路线的目标节点，从这里开始记录。',button('pin','收藏「'+N().name+'」',{id:s.n},'btn primary'));
  const [id,entry]=current,a=routes.get(entry.r)||spots.get(id)[0].route,n=nodeOf(a,id)||spots.get(id)[0].node;
  return titleBlock('观测笔记',`已收藏 ${saved.length} 个知识点。`)+`<div class="notes-layout"><aside class="list-surface bookmark-index">${saved.map(([key,v])=>{const rr=routes.get(v.r)||spots.get(key)[0].route;return link('notes',(nodeOf(rr,key)||spots.get(key)[0].node).name,{r:rr.target,n:key},key===id?'bookmark current':'bookmark');}).join('')}</aside><section class="paper">${smallTitle(n.name,link('node','回到知识点 →',{r:a.target,n:id}))}<p class="muted">${esc(n.description)}</p><form data-form="note"><input type="hidden" name="id" value="${esc(id)}"><label class="form-field">我的笔记<textarea maxlength="4000" name="text" placeholder="这个知识点解决什么问题？哪一步还需要复习？">${esc(entry.text)}</textarea></label><div class="actions"><button class="btn primary">保存笔记</button>${button('remove-note','移除收藏',{id},'btn quiet')}</div></form></section></div>`;
};
forms.note=form=>{
  const f=new FormData(form),id=f.get('id');updateBook(b=>{if(b.notes[id])b.notes[id].text=String(f.get('text')).trim().slice(0,4000);});announce('笔记已保存');
};
actions['remove-note']=el=>{const id=el.dataset.id;if(book.notes[id]?.text&&!confirm('移除这个知识点及其笔记？'))return;updateBook(b=>delete b.notes[id]);render();announce('已移除收藏');};
