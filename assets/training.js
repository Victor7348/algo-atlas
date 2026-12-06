'use strict';
function chosenUses(){return P().uses.filter(u=>u.route===R());}
function chosenUse(){return chosenUses().find(u=>u.node.id===s.n)||chosenUses()[0];}
function trainingContext(){
  const rs=[...new Set(P().uses.map(u=>u.route))];
  return `<div class="training-context">${routeSelect(R(),'r','题目所属路线',rs)}${selector('n','训练知识点',chosenUses().map(u=>[u.node.id,u.node.name]),s.n)}</div>`;
}
function problemLink(p,label=p.title,cls='row-title',uses=p.uses){
  const u=uses.find(x=>x.node.id===x.route.target)||uses[0];
  return link('brief',label,{p:p.id,r:u.route.target,n:u.node.id},cls);
}
function bankResults(){
  const needle=s.q.trim().toLowerCase();
  const filtered=[...bank.values()].map(p=>({p,uses:p.uses.filter(u=>(!s.scope||u.route.target===s.scope)&&(!s.t||u.node.id===s.t))})).filter(({p,uses})=>uses.length&&[p.id,p.title,...uses.flatMap(u=>[u.node.name,u.node.id,nameOf(u.route)])].join(' ').toLowerCase().includes(needle));
  return pagesFor(filtered,({p,uses})=>{
    const names=[...new Set(uses.map(u=>u.node.name))],status=statusOf(p.id);
    return `<article class="bank-row"><span class="problem-number">#${p.id}</span><div><h3>${problemLink(p,p.title,'row-title',uses)}</h3><p class="muted">${esc(names.slice(0,3).join(' · '))}${names.length>3?` 等 ${names.length} 项`:''}</p></div><span class="bank-out">${status==='未标记'?'':esc(status)+' '}${problemLink(p,'拆题 →','text-link',uses)}</span></article>`;
  });
}
liveLists.bank=bankResults;
views.bank=()=>`<div class="bank-head"><div><span class="caption">CSES Problem Set</span><h1>从一道题开始</h1><p>搜题名、题号或知识点，再沿训练目标找需要补的基础。</p></div><div class="bank-figure">${stat(bank.size,'道不同原题')}</div></div><section class="list-surface bank-table"><div class="filter-line">${searchBox('搜索原题，例如 Tree Matching 或 1130')}${selector('scope','路线',[['','全部路线'],...atlasRoutes.map(r=>[r.target,nameOf(r)])],s.scope)}</div>${s.t?`<div class="underlinks"><span>知识点筛选：${esc(spots.get(s.t)[0].node.name)}</span>${link('bank','清除',{t:'',i:0})}</div>`:''}<div id="live-list">${bankResults()}</div></section>`;
views.brief=()=>{
  const p=P(),u=chosenUse();
  return titleBlock('拆解题目','同一道题可以对应多个知识点。选一个训练目标，继续查看它的前置。')+
  `<div class="case-layout"><article class="case-cover"><span class="caption">CSES #${p.id}</span><h2>${esc(p.title)}</h2><div class="case-rule"></div>${external(p.url,'打开 CSES 原题','btn primary')}<p class="muted">我的记录 · ${esc(statusOf(p.id))}</p></article><section class="case-objective">${trainingContext()}${smallTitle('这次练什么')}<blockquote>${esc(u.objective)}</blockquote><p>${esc(u.node.description)}</p><div class="actions">${link('remedy','补这个知识点的前置 →',{},'btn primary')}${link('log','记录一次尝试',{},'btn quiet')}</div></section></div>${smallTitle('同题的其他训练角度')}<div class="use-ledger">${p.uses.map(x=>`<div>${link('brief',x.node.name,{r:x.route.target,n:x.node.id},'chip')}<span>${esc(nameOf(x.route))}</span><p>${esc(x.objective)}</p></div>`).join('')}</div>`;
};
function prerequisiteSet(r,id){
  const found=new Set();
  function visit(target){for(const e of pre(r,target)){if(found.has(e.from))continue;found.add(e.from);visit(e.from);}}
  visit(id);return found;
}
views.remedy=()=>{
  const r=R(),u=chosenUse(),id=u.node.id,anc=prerequisiteSet(r,id);
  const orderedNodes=ordered(r).filter(n=>anc.has(n.id));
  return titleBlock('补前置',P().title+' · 从当前训练目标回溯。')+trainingContext()+
  `<div class="remedy-layout"><article class="target-slab"><span class="caption">本题训练点</span><h2>${esc(u.node.name)}</h2><p>${esc(u.objective)}</p>${markButton(id)}<div class="actions">${external(r.source[1],'路线参考 · '+r.source[0])}</div></article><section class="dependency-list">${smallTitle('从基础向目标补',`<span class="count">${anc.size} 个前置</span>`)}${orderedNodes.length?orderedNodes.map(n=>{
    const why=children(r,n.id).filter(e=>e.to===id||anc.has(e.to));
    return `<details class="chain-entry"${pre(r,id).some(e=>e.from===n.id)?' open':''}><summary><span>${esc(n.name)}</span><small>${known(n.id)?'已掌握':'待学习'}</small></summary><p>${esc(n.description)}</p><ul>${why.map(e=>`<li><b>→ ${esc(nodeOf(r,e.to).name)}</b> ${esc(e.reason)}</li>`).join('')}</ul>${markButton(n.id,true)}</details>`;
  }).join(''):'<p class="muted">这个知识点是路线起点，可以直接练习。若换一个训练角度，前置链也会随之变化。</p>'}<div class="actions">${link('log','回到题目并记录 →',{},'btn primary')}${link('demo','看一个方法推演')}</div></section></div>`;
};
views.log=()=>{
  const p=P(),v=book.logs[p.id]||{},selected=v.status||'retry';
  return titleBlock('练习记录','记下这次卡在哪里，以及下次准备怎样验证。')+
  `<div class="log-layout"><aside class="problem-summary"><span class="caption">CSES #${p.id}</span><h2>${esc(p.title)}</h2><p>${esc(chosenUse().objective)}</p><div class="resource-links">${external(p.url,'打开原题')}${link('remedy','回看前置知识 →')}${link('similar','找同类题 →')}</div></aside><form class="paper log-form" data-form="log"><fieldset><legend>这次的结果</legend><div class="radio-row">${[['retry','待复练'],['done','已独立完成']].map(([id,label])=>`<label><input type="radio" name="status" value="${id}" ${id===selected?'checked':''}>${label}</label>`).join('')}</div></fieldset><label class="form-field">解题笔记<textarea name="note" maxlength="4000" placeholder="哪一步卡住了？写下一条下次能直接使用的提示。">${esc(v.note||'')}</textarea></label><p class="muted">本次关联知识点 · ${esc(N().name)}</p><div class="actions"><button class="btn primary">保存到复练记录 →</button>${v.status?button('delete-log','移除记录',{},'btn quiet'):''}</div></form></div>`;
};
forms.log=form=>{
  const f=new FormData(form),status=f.get('status');if(!['retry','done'].includes(status))return;
  updateBook(b=>{b.logs[s.p]={status,note:String(f.get('note')||'').trim().slice(0,4000),r:s.r,n:s.n,at:Date.now()};});
  go('review',{mode:status});announce('已保存练习记录');
};
actions['delete-log']=()=>{if(!confirm('移除这道题的练习记录？'))return;updateBook(b=>delete b.logs[s.p]);go('review');};
views.review=()=>{
  const all=Object.entries(book.logs).filter(([id,v])=>bank.has(id)&&['done','retry'].includes(v.status)).sort((a,b)=>b[1].at-a[1].at);
  const mode=s.mode||'retry',selected=all.filter(([,v])=>mode==='all'||v.status===mode);
  return titleBlock('复练清单','按最近保存时间排列，点开一条记录继续练习。')+
  `<div class="segmented">${[['retry','待复练'],['done','已完成'],['all','全部记录']].map(([k,t])=>link('review',t+' '+(k==='all'?all.length:all.filter(([,v])=>v.status===k).length),{mode:k,i:0},mode===k?'on':'')).join('')}</div><div class="records">${selected.length?pagesFor(selected,([id,v])=>{const p=bank.get(id);return `<article class="record"><div><span class="caption">CSES #${id} · ${esc(statusOf(id))}</span><h3>${link('log',p.title,{p:id,r:v.r,n:v.n},'row-title')}</h3><p>${esc(v.note||'本题尚未填写笔记。')}</p></div>${link('brief','重新拆题 →',{p:id,r:v.r,n:v.n},'btn quiet')}</article>`;}):empty(mode==='retry'?'目前没有待复练的题':'这里还没有练习记录','完成一次尝试后保存结果，就能在这里接着练。',link('bank','去选一道题 →',{},'btn primary'))}</div>`;
};
views.similar=()=>{
  const p=P(),topics=new Set(p.uses.map(u=>u.node.id));
  const pool=Array.from(bank.values()).filter(x=>x.id!==p.id).map(item=>{
    const uses=item.uses.filter(u=>topics.has(u.node.id)&&(!s.t||u.node.id===s.t)),ids=[...new Set(uses.map(u=>u.node.id))];
    return {item,uses,ids};
  }).filter(v=>v.ids.length).sort((a,b)=>b.ids.length-a.ids.length||a.item.title.localeCompare(b.item.title));
  return titleBlock('同类题','与 '+p.title+' 共用课程知识点的练习，按重合数从多到少排列。',
  selector('t','共用知识点',[['','全部关联点'],...[...topics].map(id=>[id,spots.get(id)[0].node.name])],s.t))+
  `<section class="list-surface">${pool.length?pagesFor(pool,({item,uses,ids})=>`<article class="catalog-row"><div><span class="caption">CSES #${item.id}</span><h3>${problemLink(item,item.title,'row-title',uses)}</h3><p>共用 ${ids.length} 个知识点 · ${esc(ids.map(id=>spots.get(id)[0].node.name).join('、'))}</p></div>${problemLink(item,'查看训练角度 →','text-link',uses)}</article>`):empty('没有其他匹配题','换一个知识点，或回到完整题库。',link('bank','打开题库 →'))}</section>`;
};
views.demo=()=>singleDemo('remedy','回到本题的前置 →',routeSelect(R(),'r','题目所属路线',[...new Set(P().uses.map(u=>u.route))]));
views.weak=()=>{
  const groups=new Map();
  for(const [id,log] of Object.entries(book.logs)){
    if(log.status!=='retry'||!bank.has(id)||!spots.has(log.n))continue;
    if(!groups.has(log.n))groups.set(log.n,[]);
    groups.get(log.n).push({id,log});
  }
  const ranked=[...groups].sort((a,b)=>b[1].length-a[1].length);
  return titleBlock('薄弱知识点','按你保存为“待复练”的题目归集，每题归到记录时选定的训练知识点。')+
  (ranked.length?`<div class="weak-list">${ranked.map(([id,items])=>`<section class="inset">${smallTitle(spots.get(id)[0].node.name,`<span class="count">${items.length} 道待复练</span>`)}<div class="resource-links">${items.map(({id:p,log})=>link('remedy',bank.get(p).title+' · 回看前置 →',{p,r:log.r,n:id})).join('')}</div>${link('bank','按这个知识点找更多题 →',{t:id})}</section>`).join('')}</div>`:empty('还没有记录薄弱点','在一道题的练习记录中选择“待复练”，它的训练知识点便会出现在这里。',link('log','记录当前题 →',{},'btn primary')));
};
