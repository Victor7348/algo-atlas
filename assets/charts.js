'use strict';
let artFrame=0;
const artResize=typeof ResizeObserver==='function'?new ResizeObserver(queuePaint):null;
function queuePaint(){cancelAnimationFrame(artFrame);artFrame=requestAnimationFrame(()=>$$('canvas[data-draw]').forEach(drawArt));}
function paintAll(){artResize?.disconnect();$$('canvas[data-draw]').forEach(c=>artResize?.observe(c.parentElement));queuePaint();}
window.addEventListener('resize',queuePaint);
if(document.fonts)document.fonts.ready.then(queuePaint);
function drawArt(canvas){
  const box=canvas.getBoundingClientRect(),w=box.width,h=box.height;
  if(!w||!h)return;
  const scale=Math.min(window.devicePixelRatio||1,2);
  canvas.width=Math.round(w*scale); canvas.height=Math.round(h*scale);
  const g=canvas.getContext('2d');if(!g)return;
  g.setTransform(scale,0,0,scale,0,0);
  let seed=911;
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  function dot(x,y,r,color){g.beginPath();g.arc(x,y,r,0,2*Math.PI);g.fillStyle=color;g.fill();}
  function line(x,y,toX,toY,color,lw=1){g.strokeStyle=color;g.lineWidth=lw;g.beginPath();g.moveTo(x,y);g.lineTo(toX,toY);g.stroke();}
  function glow(x,y,r,color){
    const grad=g.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,color+'45');grad.addColorStop(.38,color+'18');grad.addColorStop(1,color+'00');
    g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2);
  }
  const draw=canvas.dataset.draw;
  for(let i=0;i<Math.min(480,Math.floor(w*h/1250));i++){
    const x=random()*w,y=random()*h,r=random(),alpha=Math.round(40+110*random()).toString(16).padStart(2,'0');
    dot(x,y,r>.96?1.35:.45+random()*.45,'#c9d8fa'+alpha);
    if(r>.985){line(x-2.8,y,x+2.8,y,'#c3e0f370');line(x,y-2.8,x,y+2.8,'#c3e0f370');}
  }
  if(draw==='example'){
    drawWorkedCase(g,w,h,canvas.dataset.route,Number(canvas.dataset.step));
  }else if(draw==='sky'){
    g.save();g.strokeStyle='#627da626';g.setLineDash([3,8]);
    for(let i=0;i<3;i++){g.beginPath();g.ellipse(w*.49,h*.72,w*(.37+i*.11),h*(.45+i*.23),-.21,0,Math.PI*2);g.stroke();}
    g.restore();
    for(const anchor of canvas.parentElement.querySelectorAll('[data-star]')){
      const route=routes.get(anchor.dataset.star),active=route===R(),color=tintOf(route),root=anchor.querySelector('i').getBoundingClientRect();
      const cx=root.left+root.width/2-box.left,cy=root.top+root.height/2-box.top,compact=w<650;
      const size=compact?28:Math.min(w*.066,74),vertices=new Map(),groups=layers(route);
      const angle=(atlasRoutes.indexOf(route)%3-1)*.27;
      groups.forEach((group,depth)=>group.forEach((n,j)=>{
        const t=1-depth/Math.max(groups.length-1,1);
        const x=-t*size*1.42, y=(Math.sin(t*6+atlasRoutes.indexOf(route))*.45+(j-(group.length-1)/2)*.62)*size*t;
        vertices.set(n.id,{x:cx+x*Math.cos(angle)-y*Math.sin(angle),y:cy+x*Math.sin(angle)+y*Math.cos(angle)});
      }));
      glow(cx,cy,active?size*1.75:size*.8,color);
      for(const e of needed(route)){const a=vertices.get(e.from),b=vertices.get(e.to);line(a.x,a.y,b.x,b.y,color+(active?'b7':'7b'),active?1.4:1);}
      for(const n of route.nodes){const p=vertices.get(n.id);dot(p.x,p.y,n.id===route.target?4.2:active?2.6:2.1,color);}
      if(active){g.beginPath();g.strokeStyle=color+'9c';g.setLineDash([3,4]);g.arc(cx,cy,16,0,Math.PI*2);g.stroke();g.setLineDash([]);}
    }
  }else if(draw==='graph'){
    const positions=new Map([...canvas.parentElement.querySelectorAll('[data-node-star]')].map(el=>{
      const a=el.querySelector('i').getBoundingClientRect();return [el.dataset.nodeStar,{x:a.left+a.width/2-box.left,y:a.top+a.height/2-box.top}];
    }));
    const selected=canvas.parentElement.querySelector('.graph-star.picked')?.dataset.nodeStar;
    for(const e of needed(R())){
      const a=positions.get(e.from),b=positions.get(e.to);if(!a||!b)continue;
      const active=selected===e.from||selected===e.to,dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);
      if(len<20)continue;
      const ux=dx/len,uy=dy/len,x=b.x-ux*13,y=b.y-uy*13,color=active?'#8be5d6':'#526780';
      line(a.x+ux*9,a.y+uy*9,x,y,color,active?1.8:1.15);
      g.fillStyle=color;g.beginPath();g.moveTo(x,y);g.lineTo(x-ux*7+uy*3,y-uy*7-ux*3);g.lineTo(x-ux*7-uy*3,y-uy*7+ux*3);g.closePath();g.fill();
    }
  }else if(draw==='terrain'){
    const r=routes.get(canvas.dataset.route)||R(),groups=layers(r),color=tintOf(r);
    for(let ridge=0;ridge<3;ridge++){
      const peakY=h*(.31+ridge*.19);g.beginPath();g.moveTo(0,h);
      for(let x=0;x<=w+5;x+=4){
        const f=x/w;const yy=peakY+h*(.055*Math.sin(f*15+ridge)+.07*Math.cos(f*8+ridge*1.9)+.035*Math.sin(f*29+ridge));
        g.lineTo(x,yy);
      }
      g.lineTo(w,h);g.closePath();g.fillStyle=['#34445c92','#202e499e','#142438e8'][ridge];g.fill();
    }
    const locations=groups.map((_,i)=>{const t=i/(groups.length-1||1);return [w*(.09+.82*t), h*(.71-.45*t+.06*Math.sin(t*12))];});
    locations.forEach(([x,y],i)=>{if(i){const prev=locations[i-1];line(prev[0],prev[1],x,y,color+'e0',2);}
      glow(x,y,20,color);dot(x,y,i===locations.length-1?5:3.6,color);g.fillStyle='#d7e6f3';g.font='11px Consolas,monospace';g.textAlign='center';g.fillText(String(i+1),x,y+18);});
  }else if(draw==='dual'){
    const rad=Math.min(w*.255,h*.38),cx=w*.5,cy=h*.50;
    canvas.parentElement.style.setProperty('--pair-span',(rad*1.82+35)+'px');
    for(const [x,col,tilt] of [[cx-rad*.54,'#83e7db',-.45],[cx+rad*.54,'#d8adf1',.45]]){
      glow(x,cy,rad*1.3,col);g.lineWidth=1.6;g.strokeStyle=col+'ae';g.beginPath();g.arc(x,cy,rad,0,Math.PI*2);g.stroke();
      g.lineWidth=1;g.strokeStyle=col+'79';g.beginPath();g.ellipse(x,cy,rad*1.21,rad*.45,tilt,0,Math.PI*2);g.stroke();
      dot(x+rad*.91,cy-rad*.42,3.5,col);
    }
  }
}
 
const workedGraphs={
  'tree-dp':{names:['1','2','3','4'],points:[[.45,.2],[.18,.74],[.64,.51],[.84,.8]],edges:[[0,1],[0,2],[2,3]],bright:[[],[],[],[2],[0,1]]},
  'heap-dijkstra':{names:['A','B','C','D'],points:[[.12,.5],[.53,.22],[.37,.76],[.86,.56]],edges:[[0,1,4],[0,2,1],[2,1,2],[1,3,1],[2,3,7]],directed:true,bright:[[],[0,1],[2,4],[3],[1,2,3]]},
  'mst':{names:['A','B','C','D'],points:[[.13,.51],[.45,.21],[.54,.77],[.88,.43]],edges:[[0,1,1],[1,2,2],[0,2,3],[2,3,4],[1,3,5]],bright:[[],[0],[0,1],[0,1],[0,1,3]]},
  'topo':{names:['A','B','C','D'],points:[[.15,.23],[.15,.77],[.48,.5],[.83,.5]],edges:[[0,2],[1,2],[2,3]],directed:true,bright:[[],[0],[1],[2],[]]}
};
function drawWorkedCase(ctx,w,h,id,index){
  const ex=examples[id],step=ex.steps[Math.min(index,ex.steps.length-1)];
  const active='#8ae7d4',neutral='#61809d',light='#e8f3fc',dim='#a4b8cd',bg='#122236';
  function segment(x,y,x2,y2,color,width=1.5){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();}
  function circle(x,y,rad,fill,stroke){ctx.beginPath();ctx.arc(x,y,rad,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();ctx.lineWidth=1.6;ctx.strokeStyle=stroke;ctx.stroke();}
  function textAt(label,x,y,color,size=13,bold=false){
    ctx.font=(bold?'bold ':'')+size+'px "Microsoft YaHei",system-ui,sans-serif';ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(label),x,y);
  }
  const graph=workedGraphs[id];
  if(graph){
    const points=graph.points.map(([px,py])=>[px*w,py*h]),rad=Math.max(10,Math.min(15,w*.045));
    const lit=graph.bright[Math.min(index,graph.bright.length-1)];
    graph.edges.forEach(([u,v,weight],n)=>{
      const [x,y]=points[u],[x2,y2]=points[v],len=Math.hypot(x2-x,y2-y),dx=(x2-x)/len,dy=(y2-y)/len;
      const omit=id==='mst'&&index===3&&n===2,color=omit?'#efb98f':lit.includes(n)?active:neutral;
      const endX=x2-dx*(rad+2),endY=y2-dy*(rad+2);
      ctx.setLineDash(omit?[4,4]:[]);segment(x+dx*rad,y+dy*rad,endX,endY,color,lit.includes(n)?2.3:1.4);ctx.setLineDash([]);
      if(graph.directed){
        segment(endX,endY,endX-dx*7+dy*3,endY-dy*7-dx*3,color);
        segment(endX,endY,endX-dx*7-dy*3,endY-dy*7+dx*3,color);
      }
      if(weight!==undefined){
        const mx=(x+x2)/2-dy*7,my=(y+y2)/2+dx*7;
        ctx.fillStyle=bg;ctx.fillRect(mx-8,my-8,16,16);textAt(weight,mx,my,color,12,true);
      }
    });
    const mstActive=[[0],[0,1],[1,2],[0,2],[2,3]];
    const current=id==='mst'?mstActive[Math.min(index,4)]:step[3];
    points.forEach(([x,y],i)=>{const yes=current.includes(i);circle(x,y,rad,yes?'#204846':bg,yes?active:neutral);textAt(graph.names[i],x,y,yes?light:dim,13,true);});
    return;
  }
  if(id==='binary-answer'){
    const lo=Number(step[2][0]),hi=Number(step[2][1]),left=w*.09,span=w*.82,y=h*.52,px=n=>left+span*n/10;
    ctx.fillStyle='#234741';ctx.fillRect(px(lo),y-7,px(hi)-px(lo),14);segment(px(0),y,px(10),y,neutral);segment(px(lo),y,px(hi),y,active,2.5);
    for(let i=0;i<=10;i++){segment(px(i),y-3,px(i),y+5,neutral);textAt(i,px(i),y+20,dim,11);}
    circle(px(lo),y,5,bg,'#e4b18f');circle(px(hi),y,5,active,active);
    textAt('不可行',Math.max(21,px(lo)-6),y-23,'#e4b18f',11);textAt('可行',Math.min(w-15,px(hi)+8),y-23,active,11);
    return;
  }
  if(id==='complete'){
    const left=w*.09,unit=w*.82/6,top=h*.38,hh=h*.33,count=Math.min(index,3);
    for(let i=0;i<6;i++){
      ctx.fillStyle='#1b3045';ctx.fillRect(left+unit*i,top,unit-2,hh);
    }
    for(let i=0;i<count;i++){
      const x=left+unit*2*i+2;ctx.fillStyle=i===count-1?'#30665e':'#244d4b';ctx.fillRect(x,top+3,unit*2-6,hh-6);textAt('第 '+(i+1)+' 件',x+unit-3,top+hh/2,light,w<350?10:12,true);
    }
    textAt('已用容量 '+(2*count)+' / 6',w/2,top-17,dim,12);return;
  }
  if(id==='query'){
    const array=[3,1,4,2],left=w*.11,unit=w*.78/4,base=h*.78;
    for(const [i,val] of array.entries()){
      const height=h*.116*val,x=left+unit*i+unit*.16;
      const yes=index===1?i<2:index===2?i>=2:index===3?i>=1:false;
      ctx.fillStyle=yes?'#68beac':'#344d66';ctx.fillRect(x,base-height,unit*.68,height);
      textAt(val,x+unit*.34,base-height-11,yes?active:dim,13,true);textAt('a['+(i+1)+']',x+unit*.34,base+14,dim,11);
    }
    segment(left,base,left+unit*4,base,neutral,1);
  }
}
