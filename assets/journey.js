'use strict';
views.goals=()=>{
  const r=R(),ex=examples[r.target];
  return titleBlock('设定学习目标','选一条路线，再用已经掌握的知识缩短学习清单。')+
  `<div class="goal-layout"><section class="destination"><div class="destination-copy"><span class="caption">当前目标</span><h2>${esc(nameOf(r))}</h2><p>${esc(nodeOf(r,r.target).description)}</p></div><div class="landscape"><canvas data-draw="terrain" data-route="${r.target}" aria-hidden="true"></canvas></div><div class="destination-foot"><div class="dock-stats">${stat(layers(r).length,'依赖层')}${stat(r.nodes.length,'知识点')}</div>${link('audit','盘点我的基础 →',{},'btn primary')}</div></section><aside class="goal-list">${smallTitle('选择路线')}${atlasRoutes.map(x=>`<a class="goal-row${r===x?' current':''}" href="${esc(address('goals',{r:x.target}))}" ${r===x?'aria-current="true"':''}><i style="--star:${tintOf(x)}" aria-hidden="true"></i><b>${esc(nameOf(x))}</b><span>${layers(x).length} 层</span></a>`).join('')}</aside></div><div class="prompt-strip"><span>这条路线可以练什么</span>${link('demo',ex.ask+' →')}</div>`;
};
views.audit=()=>{
  const r=R();
  return titleBlock('基础盘点','勾选你能独立解释或实现的知识点，这份自评会用于生成待学清单。',routeSelect())+
  `<div class="audit-layout"><aside class="score-slab"><span class="caption">${esc(nameOf(r))}</span><div class="big-score">${countKnown(r)}<small> / ${r.nodes.length}</small></div>${meter(r)}<div class="actions">${link('journey','生成我的路线 →',{},'btn primary')}</div></aside><section class="ledger">${layers(r).map((row,i)=>`<div class="ledger-row"><span>第 ${i+1} 层</span><div>${row.map(n=>`<button data-action="mark" data-id="${n.id}" aria-pressed="${known(n.id)}" class="check-node${known(n.id)?' checked':''}"><i aria-hidden="true">${known(n.id)?'✓':'+'}</i><span><b>${esc(n.name)}</b><small>${esc(n.description)}</small></span></button>`).join('')}</div></div>`).join('')}</section></div>`;
};
views.journey=()=>{
  const r=R(),all=s.mode==='all',next=nextNode(r);
  const stages=layers(r).map((g,i)=>({nodes:g.filter(n=>all||!known(n.id)),i})).filter(g=>g.nodes.length);
  return titleBlock('我的分层路线','从最早尚未掌握的一层开始，同一层的知识点可并行学习。',routeSelect())+`<div class="graph-toolbar"><div class="segmented">${link('journey','只看待学',{mode:''},all?'':'on')}${link('journey','所有知识点',{mode:'all'},all?'on':'')}</div>${meter(r)}</div>`+
  (stages.length?`<ol class="journey-trail">${stages.map(({nodes,i})=>`<li class="trail-stop"><span class="milestone">${String(i+1).padStart(2,'0')}</span><div><h2>第 ${i+1} 层</h2><div class="trail-nodes">${nodes.map(n=>link('lesson',n.name+(known(n.id)?' · 已掌握':' →'),{n:n.id},'trail-node')).join('')}</div></div></li>`).join('')}</ol>`:empty('这条路线已全部标为掌握','进入随堂练习，检验能否把知识点用到原题中。',link('verify','去做随堂练习',{},'btn primary')))+
  (next?`<div class="prompt-strip"><span>下一项待学</span>${link('lesson',next.name+' →',{n:next.id})}</div>`:'');
};
views.lesson=()=>{
  const r=R(),n=N(),row=layers(r).findIndex(g=>g.some(x=>x.id===n.id));
  return titleBlock('单点学习',nameOf(r)+' · 第 '+(row+1)+' 层',nodeChoices(r,'n',n.id))+
  `<div class="lesson-layout"><section class="lesson-page"><span class="caption">知识点</span><h2>${esc(n.name)}</h2><p class="lesson-definition">${esc(n.description)}</p>${smallTitle('先修基础')}${studyReasons(r,n.id,'lesson')}<div class="actions">${known(n.id)?markButton(n.id):button('advance','掌握并继续 →',{id:n.id},'btn primary')}${link('verify','练这个知识点 →',{n:n.id},'btn quiet')}</div></section><aside class="lesson-side">${meter(r)}${smallTitle('同层知识点')}<div class="resource-links">${layers(r)[row].map(x=>link('lesson',x.name,{n:x.id},x.id===n.id?'selected-text':'text-link')).join('')}</div>${smallTitle('参考资料')}${external(r.source[1],r.source[0])}<div class="actions">${link('journey','回到分层路线 ←')}</div></aside></div>`;
};
actions.advance=btn=>{const id=btn.dataset.id;updateBook(b=>{if(!b.known.includes(id))b.known.push(id);});const next=nextNode(R());if(next)go('lesson',{n:next.id});else go('verify',{n:id,i:0});announce('已记录掌握状态');};
views.verify=()=>{
  const r=R(),n=N(),i=Math.min(s.i,n.problems.length-1),p=n.problems[i];
  return titleBlock('随堂练习',nameOf(r)+' · 围绕一个知识点逐题练习。',nodeChoices(r,'n',n.id))+
   (p?`<div class="flash-layout"><aside class="flash-rail">${smallTitle('本组练习')}${n.problems.map((q,j)=>link('verify',q.title,{i:j},j===i?'flash-item current':'flash-item')).join('')}</aside><article class="flash-card"><span class="caption">CSES #${p.id} · ${i+1} / ${n.problems.length}</span><h2>${esc(p.title)}</h2><span class="caption">训练目标 · ${esc(n.name)}</span><p>${esc(p.objective)}</p><div class="actions">${external(p.url,'打开 CSES 原题','btn primary')}${link('lesson','复习知识点',{n:n.id},'btn quiet')}</div><div class="flash-bottom">${i?link('verify','← 上一题',{i:i-1}):'<span></span>'}${i<n.problems.length-1?link('verify','下一题 →',{i:i+1}):link('report','查看学习回顾 →')}</div></article></div>`:empty('这个知识点没有配套原题','可切换知识点或回到学习路线。'));
};
views.demo=()=>singleDemo('check','做两道易错自查 →');
views.check=()=>titleBlock('易错自查',nameOf(R())+' · 选择答案，查看判断理由。',routeSelect())+
  `<div class="quiz-grid">${examples[R().target].quiz.map((_,i)=>quizCard(R(),i)).join('')}</div><div class="actions">${link('demo','回看例子推演')}${link('report','查看学习回顾 →',{},'btn primary')}</div>`;
views.report=()=>{
  const r=R(),n=nextNode(r),correct=examples[r.target].quiz.filter((p,i)=>book.answers[r.target]?.[i]===p[2]).length;
  return titleBlock('学习回顾','共用知识点只记录一次，切换目标时会带入已有基础。',routeSelect())+
  `<section class="report-focus"><div><span class="caption">${esc(nameOf(r))}</span><h2>${n?'下一项 · '+esc(n.name):'这条路线已标为掌握'}</h2><p>${esc(n?n.description:'可以用配套练习检查实际应用。')}</p>${link(n?'lesson':'verify',n?'继续学习 →':'进入练习 →',n?{n:n.id}:{},'btn primary')}</div><div class="report-stats">${stat(book.known.length+' / '+spots.size,'全图自评掌握')}${stat(correct+' / 2','本路线自查答对')}</div></section>${smallTitle('七条路线的进度')}<div class="progress-ledger">${atlasRoutes.map(x=>`<div><b>${link('journey',nameOf(x),{r:x.target})}</b>${meter(x)}</div>`).join('')}</div>`;
};
