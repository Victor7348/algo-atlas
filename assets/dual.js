'use strict';
function pairSummary(r,side){
  return `<section class="pair-summary ${side}"><span class="caption">${side==='left'?'左侧':'右侧'}路线</span><h2>${esc(nameOf(r))}</h2><p>${esc(nodeOf(r,r.target).description)}</p><div class="dock-stats">${stat(r.nodes.length,'知识点')}${stat(routeProblems(r).length,'原题')}</div></section>`;
}
views.pair=()=>{
  const a=R(),b=B();
  return titleBlock('并排看两条路线','选择两个目标，看看哪些基础可以沿用，哪些内容需要另学。')+pairControls()+`<div class="dual-hero">${pairSummary(a,'left')}${pairGraphic(a,b)}${pairSummary(b,'right')}</div><div class="dual-actions">${link('overlap','查看共享基础 →',{},'btn primary')}${link('branches','并排读两条分支',{},'btn quiet')}</div>`;
};
views.overlap=()=>{
  const a=R(),b=B();
  return titleBlock('共享基础','共用节点按课程知识点 ID 合并，跨路线边保留方向和教学理由。')+pairControls()+
  `<div class="intersect-layout">${pairGraphic(a,b)}<div>${intersectionPanel(a,b,(r,id)=>link('compare',r===a?'在左栏看':'在右栏看',r===a?{n:id}:{m:id}))}${bridgePanel(a,b)}</div></div><div class="actions">${link('transfer','查看迁移计划 →',{},'btn primary')}</div>`;
};
function branchColumn(r,side){
  const every=s.mode==='all',parts=layers(r).map((nodes,i)=>({i,nodes:nodes.filter(n=>every||!known(n.id))})).filter(group=>group.nodes.length);
  return `<section class="branch ${side}">${smallTitle(nameOf(r))}${meter(r)}${parts.length?parts.map(({i,nodes})=>`<div class="branch-level"><span>${String(i+1).padStart(2,'0')}</span><div class="chips">${nodes.map(n=>link('compare',n.name+(known(n.id)?' ✓':''),side==='left'?{n:n.id}:{m:n.id},'chip')).join('')}</div></div>`).join(''):'<p class="muted">这条路线已全部标记为掌握。</p>'}</section>`;
}
views.branches=()=>titleBlock('分支并读','每侧独立按依赖层阅读。点击知识点可与另一侧的节点对照。')+pairControls()+`<div class="segmented">${link('branches','只看待学',{mode:''},s.mode==='all'?'':'on')}${link('branches','全部节点',{mode:'all'},s.mode==='all'?'on':'')}</div><div class="two-up">${branchColumn(R(),'left')}${branchColumn(B(),'right')}</div>`;
function nodeColumn(r,id,side){
  const n=nodeOf(r,id),key=side==='left'?'n':'m';
  return `<article class="node-column ${side}"><span class="caption">${esc(nameOf(r))}</span>${nodeChoices(r,key,id,side==='left'?'左栏知识点':'右栏知识点')}<h2>${esc(n.name)}</h2><p>${esc(n.description)}</p>${markButton(id)}${smallTitle('直接前置')}${pre(r,id).length?`<ul class="reason-list">${pre(r,id).map(e=>`<li>${link('compare',nodeOf(r,e.from).name,{[key]:e.from})}<p>${esc(e.reason)}</p></li>`).join('')}</ul>`:'<p class="muted">这是本路线的起点。</p>'}<div class="actions">${external(r.source[1],'参考资料 · '+r.source[0])}</div></article>`;
}
views.compare=()=>titleBlock('节点对照',s.n===s.m?'两侧正在查看同一个知识点，自评掌握状态共用。':'独立切换两栏的知识点，比较概念与先修理由。')+pairControls()+`<div class="two-up">${nodeColumn(R(),s.n,'left')}${nodeColumn(B(),s.m,'right')}</div>`;
views.pairs=()=>{
  const a=R(),b=B(),ap=routeProblems(a),bp=routeProblems(b),aid=new Set(ap.map(p=>p.id)),bid=new Set(bp.map(p=>p.id));
  const subsets={both:ap.filter(p=>bid.has(p.id)),left:ap.filter(p=>!bid.has(p.id)),right:bp.filter(p=>!aid.has(p.id))};
  const mode=Object.hasOwn(subsets,s.mode)?s.mode:'both';
  return titleBlock('练习配对','同一个 CSES 题号只算一道，可比较它在两条路线里的训练目标。')+pairControls()+
  `<div class="segmented">${[['both','共同原题'],['left','仅左线'],['right','仅右线']].map(([id,label])=>link('pairs',label+' '+subsets[id].length,{mode:id,i:0},id===mode?'on':'')).join('')}</div><section class="list-surface pair-problems">${subsets[mode].length?pagesFor(subsets[mode],p=>`<article class="pair-problem"><div><span class="problem-number">#${p.id}</span><h3>${external(p.url,p.title,'row-title')}</h3></div><div class="two-notes">${[a,b].map(r=>{const uses=p.uses.filter(u=>u.route===r);return `<div><small>${esc(nameOf(r))}</small>${uses.length?uses.map(u=>`<p>${link('compare',u.node.name,r===a?{n:u.node.id}:{m:u.node.id},'inline-node')} ${esc(u.objective)}</p>`).join(''):'<p class="muted">未挂载此题</p>'}</div>`;}).join('')}</div></article>`):empty('这两条路线没有共同原题','可以查看各自的独有题，或换一对路线。',link('pairs','查看左线独有题 →',{mode:'left',i:0}))}</section>`;
};
views.demo=()=>{
  const a=R(),b=B(),total=Math.max(examples[a.target].steps.length,examples[b.target].steps.length);
  return titleBlock('推演对照','同步翻步查看两种算法的状态。步数较少的一侧会停在最终结果。')+pairControls()+
  `<div class="two-up">${[a,b].map((r,k)=>{const ex=examples[r.target];return `<article class="paired-demo ${k?'right':'left'}"><span class="caption">${esc(nameOf(r))}</span><h2>${esc(ex.title)}</h2><p class="demo-data">${esc(ex.input)}</p>${exampleFrame(r,s.i)}</article>`;}).join('')}</div>${exampleControls(s.i,total)}`;
};
views.check=()=>titleBlock('对照自查','每条路线各有两道概念题，选完即显示判断理由。')+pairControls()+`<div class="two-up">${[R(),B()].map((r,k)=>`<section class="quiz-column ${k?'right':'left'}">${smallTitle(nameOf(r))}${examples[r.target].quiz.map((_,i)=>quizCard(r,i)).join('')}</section>`).join('')}</div>`;
views.transfer=()=>{
  const a=R(),b=B(),shared=commonNodes(a,b),ready=shared.filter(n=>known(n.id)),remaining=ordered(b).filter(n=>!known(n.id));
  return titleBlock('从一条路线迁移到另一条','左线是已有基础，右线是新目标。交换两侧可以反向查看。')+pairControls()+
  `<section class="transfer-band"><div>${stat(ready.length,'可带入的共用基础')}</div><span aria-hidden="true">→</span><div>${stat(remaining.length,'右线仍待学习')}</div>${meter(b)}</section><div class="two-up"><section class="branch left">${smallTitle('能带到右线的基础')}${shared.length?shared.map(n=>`<div class="transfer-row"><b>${esc(n.name)}</b>${markButton(n.id,true)}</div>`).join(''):'<p class="muted">这两条路线没有共用节点。</p>'}</section><section class="branch right">${smallTitle(nameOf(b)+' · 待补顺序')}${remaining.length?`<ol class="pending-list">${remaining.map(n=>`<li>${link('compare',n.name+' →',{m:n.id})}</li>`).join('')}</ol>`:'<p>这条路线的知识点均已标为掌握。</p>'}</section></div>`;
};
