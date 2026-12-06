'use strict';
const items=Object.values(designs);
const colors=['#8de9d3','#aebafb','#fac391','#d7b6ef'];
const picker=document.querySelector('#page-picker'),cards=document.querySelector('#proposals');
const taskPicker=document.querySelector('#task-picker');
const tasks={
 entry:['进入学习',['sky','goals','bank','pair']],
 knowledge:['找知识点',['catalog','lesson','remedy','compare']],
 practice:['选练习',['drill','verify','similar','pairs']],
 demo:['看推演',['demo','demo','demo','demo']],
 review:['复习整理',['notes','report','review','transfer']]
};
function file(d,p){return encodeURIComponent(d.folder)+'/'+(p[0]===d.entry?'index':p[0])+'.html';}
function rowFor(d,n){
 const p=d.pages[n],target=file(d,p);
 return {p,target,preview:encodeURIComponent(d.folder)+'/index.html?preview=1#'+p[0]};
}
function make(){
 taskPicker.innerHTML=Object.entries(tasks).map(([id,[label]])=>'<a href="#task-'+id+'">'+label+'</a>').join('');
 picker.innerHTML=Array.from({length:8},(_,i)=>`<a href="#p${i+1}" aria-label="对比第 ${i+1} 页">${i+1}</a>`).join('');
 cards.innerHTML=items.map((d,k)=>`<article class="proposal" style="--swatch:${colors[k]}"><div class="proposal-head"><span>${d.code}</span><h2>${d.name}</h2><small>${d.pages.length} 页</small></div><a class="preview" style="display:block" target="_blank" rel="noopener"><iframe title="${d.name}页面预览" tabindex="-1" scrolling="no" inert></iframe></a><div class="proposal-foot"><div class="current-line"><div><h3></h3><p></p></div><a class="btn quiet small enter" target="_blank" rel="noopener">打开这页 ↗</a></div><details class="all-links"><summary>查看八页目录</summary><p>${d.pitch}</p><nav aria-label="${d.name}全部页面">${d.pages.map((p,i)=>`<a href="${file(d,p)}" target="_blank" rel="noopener"><b>${i+1}</b>${p[1]}</a>`).join('')}</nav></details></div></article>`).join('');
}
function refresh(){
 const parsed=/^#p([1-8])$/.exec(location.hash),i=parsed?Number(parsed[1])-1:0;
 const requested=location.hash.replace(/^#task-/,''),task=Object.hasOwn(tasks,requested)?requested:parsed?'':'entry';
 Array.from(picker.children).forEach((el,j)=>!task&&j===i?el.setAttribute('aria-current','page'):el.removeAttribute('aria-current'));
 Array.from(taskPicker.children).forEach(el=>el.hash==='#task-'+task?el.setAttribute('aria-current','page'):el.removeAttribute('aria-current'));
 items.forEach((d,k)=>{
   const row=task?d.pages.findIndex(page=>page[0]===tasks[task][1][k]):i;
   const card=cards.children[k],{p,target,preview}=rowFor(d,row),a=card.querySelector('.preview');
   a.href=target;a.setAttribute('aria-label','打开'+d.name+'的'+p[1]);
   a.querySelector('iframe').src=preview;card.querySelector('.enter').href=target;card.querySelector('.enter').setAttribute('aria-label','打开'+d.name+'的'+p[1]);
   card.querySelector('.current-line h3').textContent=p[1];card.querySelector('.current-line p').textContent=p[2];
 });
 scale();
}
function scale(){for(const box of document.querySelectorAll('.preview'))box.querySelector('iframe').style.transform='scale('+box.clientWidth/1120+')';}
make();refresh();
if(typeof ResizeObserver==='function')new ResizeObserver(scale).observe(cards);
window.addEventListener('resize',scale);
window.addEventListener('hashchange',refresh);
