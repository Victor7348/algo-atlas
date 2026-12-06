'use strict';
const KnowledgeSpace = (function knowledgeSpaceRuntime() {
  'use strict';
  const layouts = new Map();
  const defaultYaw = .75, defaultPitch = .55;
  const clamp = (value,lo,hi) => Math.min(hi,Math.max(lo,value));
  const colors = {normal:'#90b6cd',chosen:'#8aecd8',before:'#ffc695',after:'#9cc9ff',bridge:'#d9b6ff'};
  function noise(id, axis) {
    let hash=2166136261;
    for (const char of id+'|'+axis) hash=Math.imul(hash^char.charCodeAt(0),16777619);
    hash=Math.imul(hash^(hash>>>16),2246822507);
    return ((hash^(hash>>>13))>>>0)/4294967296-.5;
  }
  function viewVector(x,y,z,camera) {
    const dx=x*camera.cy+z*camera.sy, dz=-x*camera.sy+z*camera.cy;
    return [dx,y*camera.cp-dz*camera.sp,y*camera.sp+dz*camera.cp];
  }
  function cameraAxes(yaw,pitch) {
    return {cy:Math.cos(yaw),sy:Math.sin(yaw),cp:Math.cos(pitch),sp:Math.sin(pitch)};
  }
  let noiseField,cachedSky;
  const blackHoleCache=new Map();
  function spaceNoise(x,y) {
    if(!noiseField){
      noiseField=new Float32Array(128*128);
      let seed=16031;
      for(let i=0;i<noiseField.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;noiseField[i]=seed/4294967296;}
    }
    const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy;
    const u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);
    const row=(iy&127)*128,next=((iy+1)&127)*128,a=ix&127,b=(ix+1)&127;
    return (noiseField[row+a]*(1-u)+noiseField[row+b]*u)*(1-v)+(noiseField[next+a]*(1-u)+noiseField[next+b]*u)*v;
  }

  function cosmicCloud(x,y) {
    return spaceNoise(x,y)*.49+spaceNoise(x*2.07+17,y*2.07-9)*.27+
      spaceNoise(x*4.23-13,y*4.23+23)*.16+spaceNoise(x*8.61+8,y*8.61+8)*.08;
  }

  function skyLayers() {
    if(cachedSky)return cachedSky;
    const width=832,height=464;
    function plate(){
      const c=document.createElement('canvas');c.width=width;c.height=height;return c;
    }
    const cloud=plate(),near=plate(),bg=cloud.getContext('2d'),stars=near.getContext('2d');
    const pixels=bg.createImageData(width,height);
    for(let y=0;y<height;y++)for(let x=0;x<width;x++){
      const u=x/width,v=y/height,warp=cosmicCloud(u*4+7,v*4+31);
      const f=cosmicCloud(u*7.4+2.8*warp,v*6.6-2*warp);
      const fine=spaceNoise(u*106,v*73);
      const curve=.82-.70*u+.095*Math.sin(7.3*u+.7)+.33*(warp-.5);
      const belt=Math.exp(-Math.pow((v-curve)/.22,2));
      const darkLane=Math.exp(-Math.pow((v-curve+.19*(f-.50))/.04,2))*.53;
      const plume=belt*(1-darkLane)*Math.pow(clamp((f-.27)*2.65,0,1),1.8);
      const threads=belt*Math.exp(-Math.pow((f-.57)/.042,2))*(.10+.16*fine);
      const glow=plume+threads;
      const violet=clamp((u-.28)*1.85+.28*(warp-.5),0,1);
      const p=(y*width+x)*4;
      pixels.data[p]=4+(19+57*violet)*glow+4*warp;
      pixels.data[p+1]=8+(49-14*violet)*glow+5*warp;
      pixels.data[p+2]=20+(84+18*violet)*glow+8*warp;
      pixels.data[p+3]=255;
    }
    bg.putImageData(pixels,0,0);
    const tones=['#d2e2ff','#a7c7fb','#f7dac3','#d9c9ee'];
    for(let i=0;i<1250;i++){
      const id='dust'+i,x=(noise(id,1)+.5)*width,y=(noise(id,2)+.5)*height,rank=noise(id,3)+.5;
      const ctx=i<930?bg:stars,r=i<930 ? .3+rank*.48:.45+rank*1.0;
      const color=tones[i%tones.length];
      ctx.globalAlpha=.16+.63*rank*rank;ctx.fillStyle=color;
      ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
      if(i>=930&&rank>.965){
        const halo=ctx.createRadialGradient(x,y,0,x,y,7);
        halo.addColorStop(0,color+'9c');halo.addColorStop(.35,color+'29');halo.addColorStop(1,color+'00');
        ctx.fillStyle=halo;ctx.fillRect(x-7,y-7,14,14);
        ctx.strokeStyle=color;ctx.lineWidth=.55;ctx.beginPath();ctx.moveTo(x-3.3,y);ctx.lineTo(x+3.3,y);
        ctx.moveTo(x,y-4);ctx.lineTo(x,y+4);ctx.stroke();
      }
    }
    cachedSky=[cloud,near];
    return cachedSky;
  }

  function paintSky(ctx,width,height,world,camera) {
    const layers=skyLayers();
    const yaw=Math.sin(camera.yaw-defaultYaw),pitch=Math.sin(camera.pitch-defaultPitch);
    const panX=clamp((camera.x-world.center.x)/world.radius,-1,1),panY=clamp((camera.y-world.center.y)/world.radius,-1,1);
    for(let i=0;i<layers.length;i++){
      const layer=layers[i],scale=Math.max(width/layer.width,height/layer.height)*(1.19+.013*Math.log1p(camera.zoom));
      const w=layer.width*scale,h=layer.height*scale,depth=i===0 ? .35 : 1;
      const x=(width-w)*.5+width*(yaw*.045+panX*.017)*depth;
      const y=(height-h)*.5+height*(pitch*.04+panY*.019)*depth;
      ctx.drawImage(layer,x,y,w,h);
    }
  }

  // One cached emission profile per disk colour and viewing angle. The central shadow stays opaque.
  function blackHoleImage(color,inclination,shared) {
    const key=color+'/'+inclination+'/'+shared;
    if(blackHoleCache.has(key))return blackHoleCache.get(key);
    const size=144,canvas=document.createElement('canvas');
    canvas.width=canvas.height=size;
    const ctx=canvas.getContext('2d'),image=ctx.createImageData(size,size);
    const tint=parseInt(color.slice(1),16),rgb=[tint>>16,(tint>>8)&255,tint&255];
    const core=.67,outer=shared?1.60:1.48,opening=.16+inclination*.032,extent=1.83;
    for(let row=0;row<size;row++)for(let col=0;col<size;col++){
      const x=((col+.5)*2/size-1)*extent,y=((row+.5)*2/size-1)*extent;
      const distance=Math.hypot(x,y),rim=distance-core;
      // The back of the disk appears as an arch above the shadow. The nearer rim crosses below centre.
      const arch=Math.hypot(x*.98,(y+.018)*.92)-.75;
      const curl=spaceNoise(9*x+42,12*y+13);
      const upper=clamp((-y+.09)*3.8,0,1),lower=clamp((y+.03)*3,0,1);
      const arcLight=Math.exp(-arch*arch/.0062)*(upper*.90+lower*.19)*(.61+.39*curl);
      const photon=Math.exp(-Math.pow(rim/.027,2))*.76;
      const diskY=(y-.12)/opening,diskR=Math.hypot(x,diskY),angle=Math.atan2(diskY,x);
      const inner=clamp((diskR-.76)/.16,0,1),edge=clamp((outer-diskR)/.19,0,1);
      const front=clamp(diskY*6+.5,0,1),visible=distance>core?1:front;
      const lanes=.57+.25*Math.cos(52*diskR+1.8*Math.sin(2*angle)+curl*2)+.18*Math.cos(100*diskR+angle*3);
      const boosted=.92-.31*x/outer+.09*Math.cos(angle+.7);
      const disk=inner*edge*visible*(.30+.75*lanes)*boosted;
      const haze=(.22*Math.exp(-Math.pow(arch/.20,2))*(upper+.30*lower)
        +.16*Math.exp(-Math.pow((y-.12)/.16,2))*clamp((1.70-Math.abs(x))/.35,0,1))*clamp((rim+.02)/.12,0,1);
      const extra=shared ? .32*Math.exp(-Math.pow((distance-.97)/.030,2)):0;
      const energy=photon+arcLight+disk+extra,shadow=clamp((core-distance)*size*.39+.5,0,1);
      const alpha=Math.max(shadow,clamp(haze+energy*1.18,0,1));
      if(alpha<.006)continue;
      const light=clamp((haze+energy)/alpha,0,1),hot=clamp((energy-.41)*.68,0,.70);
      const i=(row*size+col)*4;
      for(let c=0;c<3;c++)image.data[i+c]=(4*(1-light)+(rgb[c]+(255-rgb[c])*hot)*light);
      image.data[i+3]=255*alpha;
    }
    ctx.putImageData(image,0,0);
    blackHoleCache.set(key,canvas);
    return canvas;
  }

  function paintBlackHole(ctx,p,focused,hovered) {
    const {px,py,r,role,info}=p,muted=focused&&role==='normal';
    const lit=focused&&!muted;
    ctx.save();
    ctx.translate(px,py);
    if(lit||(!muted&&(info.target||hovered===p.id))){
      const outer=r*(lit?2.26:1.72),halo=ctx.createRadialGradient(0,0,r*.57,0,0,outer);
      halo.addColorStop(0,p.color+'60');halo.addColorStop(.47,p.color+'22');halo.addColorStop(1,p.color+'00');
      ctx.fillStyle=halo;ctx.fillRect(-outer,-outer,outer*2,outer*2);
    }
    ctx.rotate(p.tilt);
    const half=r*1.83;
    ctx.drawImage(p.sprite,-half,-half,2*half,2*half);
    if(lit&&role==='chosen'){
      ctx.strokeStyle=colors.chosen;ctx.lineWidth=1.15;
      for(const start of [-1.90,.52]){
        ctx.beginPath();ctx.arc(0,0,r*1.18,start,start+.56);ctx.stroke();
      }
    }
    ctx.restore();
  }

  function blackHoleRadius(p,focused,width,perspective,zoom) {
    const compact=width<480;
    const base=focused?(p.role==='chosen'?18:p.role==='normal'?6.1:12):(p.info.target?13:p.info.shared?9.7:7.5);
    return clamp(base*(compact ? .79 : 1)*perspective*Math.pow(zoom,.42),3.3,compact?23:33);
  }

  function blackHoleHit(p,r,width) {
    return Math.max(width<480?24:20,Math.ceil(2*r*(p.info.shared?1.6:1.48)+4));
  }

  function cameraForGroup(world,points,width,height,unit,overview,labelGap) {
    const center={x:0,y:0,z:0};
    for(const p of points){center.x+=p.node.x;center.y+=p.node.y;center.z+=p.node.z;}
    for(const key of ['x','y','z'])center[key]/=points.length;
    const rx=center.x-world.center.x,ry=center.y-world.center.y,rz=center.z-world.center.z;
    const frontYaw=Math.atan2(-rx,rz),frontPitch=clamp(Math.atan2(ry,Math.hypot(rx,rz)),-.95,.95);
    const headings=overview?[0]:[0,-.68,.68,-1.36,1.36,-2.04,2.04],tilts=overview?[0]:[0,-.44,.44];
    const hub=points.findIndex(p=>p.role==='chosen');
    let best,high=-Infinity;
    for(const heading of headings)for(const tilt of tilts){
      const yaw=overview?defaultYaw:frontYaw+heading,pitch=overview?defaultPitch:clamp(frontPitch+tilt,-1.21,1.21);
      const axes=cameraAxes(yaw,pitch);
      const projected=points.map(point=>{
        const [x,y,z]=viewVector(point.node.x-center.x,point.node.y-center.y,point.node.z-center.z,axes);
        return {point,x,y,k:world.distance/Math.max(world.distance*.22,world.distance-z)};
      });
      // Intersect the permissible camera pans. Each label has a fixed offset on the right.
      const centerInsetX=overview?8:Math.min(62,width*.13);
      const centerInsetY=overview?8:Math.min(51,height*.15);
      function panWindow(zoom){
        let left=-Infinity,right=Infinity,top=-Infinity,bottom=Infinity;
        for(const {point,x,y,k} of projected){
          const r=blackHoleRadius(point,!overview,width,k,zoom),scale=unit*k*zoom;
          const radius=blackHoleHit(point,r,width)/2+8,margin=Math.max(radius,centerInsetX);
          const labelEnd=Math.max(margin,labelGap+point.w+7),vertical=Math.max(radius,centerInsetY,point.h/2+7);
          left=Math.max(left,x-(width/2-labelEnd)/scale);
          right=Math.min(right,x+(width/2-margin)/scale);
          top=Math.max(top,y-(height/2-vertical)/scale);
          bottom=Math.min(bottom,y+(height/2-vertical)/scale);
        }
        return {left,right,top,bottom,fits:left<=right&&top<=bottom};
      }
      let zoom=overview?1:4.6,bounds=panWindow(zoom);
      if(!bounds.fits){
        let low=.04,highZoom=zoom;
        for(let i=0;i<12;i++){
          const mid=(low+highZoom)/2;
          if(panWindow(mid).fits)low=mid;else highZoom=mid;
        }
        zoom=low;bounds=panWindow(zoom);
      }
      // Centre the projected group within those limits even when its labels are longer on one side.
      let dx=0,dy=0;
      for(let i=0;i<2;i++){
        let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
        for(const p of projected){
          const x=(p.x-dx)*p.k,y=(p.y-dy)*p.k;
          left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
        }
        dx=clamp(dx+(left+right)/2,bounds.left,bounds.right);
        dy=clamp(dy+(top+bottom)/2,bounds.top,bounds.bottom);
      }
      for(const p of projected){p.u=(p.x-dx)*p.k;p.v=(p.y-dy)*p.k;}
      let separation=110;
      if(!overview)for(let i=0;i<projected.length;i++)for(let j=0;j<i;j++){
        const a=projected[i],b=projected[j];
        separation=Math.min(separation,Math.hypot(a.u-b.u,a.v-b.v)*unit*zoom);
      }
      // Keep other neighbours clear of each projected link from the selected node.
      let clearance=46;
      if(!overview&&points.length>2){
        const origin=projected[hub];
        for(let i=0;i<projected.length;i++){
          if(i===hub)continue;
          const dx=projected[i].u-origin.u,dy=projected[i].v-origin.v,length=Math.hypot(dx,dy)||1;
          for(let j=0;j<projected.length;j++){
            if(j===i||j===hub)continue;
            const x=projected[j].u-origin.u,y=projected[j].v-origin.v;
            const along=(dx*x+dy*y)/(length*length);
            if(along>0&&along<1)clearance=Math.min(clearance,Math.abs(dx*y-dy*x)/length*unit*zoom);
          }
        }
      }
      const score=separation+clearance*.85-Math.abs(heading)*3.6-Math.abs(tilt)*2;
      if(score<=high)continue;
      high=score;
      best={x:center.x+dx*axes.cy+dy*axes.sp*axes.sy,y:center.y+dy*axes.cp,z:center.z+dx*axes.sy-dy*axes.sp*axes.cy,
        yaw,pitch,zoom};
    }
    return best;
  }

  function routeAnchor(groups,count) {
    if(!groups?.length)return [0,0,0];
    const {cy,sy,cp,sp}=cameraAxes(defaultYaw,defaultPitch);
    let u=0,v=0,w=0;
    for(const group of groups) {
      const angle=(group-2.35)*Math.PI*2/count;
      u+=154*Math.cos(angle);v+=89*Math.sin(angle);w+=50*Math.sin(2*angle+.4);
    }
    // The default camera sees an ellipse. Shared points are pulled towards the mean of their routes.
    const depth=w*cp-v*sp, n=groups.length;
    return [(u*cy-depth*sy)/n,(v*cp+w*sp)/n,(u*sy+depth*cy)/n];
  }
  function step(world,heat,held=null) {
    const ns=world.nodes;
    for (const a of ns) {
      a.fx=(a.ax-a.x)*world.centering; a.fy=(a.ay-a.y)*world.centering; a.fz=(a.az-a.z)*world.centering;
    }
    for(let i=0;i<ns.length;i++) {
      const a=ns[i];
      for(let j=i+1;j<ns.length;j++) {
        const b=ns[j], dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z;
        const d2=Math.max(36,dx*dx+dy*dy+dz*dz), repulse=760/(d2*Math.sqrt(d2));
        a.fx-=repulse*dx; a.fy-=repulse*dy; a.fz-=repulse*dz;
        b.fx+=repulse*dx; b.fy+=repulse*dy; b.fz+=repulse*dz;
      }
    }
    for(const {a,b,bridge} of world.edges) {
      const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z, d=Math.hypot(dx,dy,dz)||1;
      const spring=bridge?(d-85)*.022/d:(d-42)*.055/d;
      a.fx+=spring*dx; a.fy+=spring*dy; a.fz+=spring*dz;
      b.fx-=spring*dx; b.fy-=spring*dy; b.fz-=spring*dz;
    }
    for(const a of ns) {
      if(a===held) { a.vx=0; a.vy=0; a.vz=0; continue; }
      a.vx=(a.vx+a.fx*heat)*.77; a.vy=(a.vy+a.fy*heat)*.77; a.vz=(a.vz+a.fz*heat)*.77;
      a.x+=a.vx; a.y+=a.vy; a.z+=a.vz;
    }
  }
  function worldFor(model) {
    const signature=model.nodes.map(n=>n.id).join('|')+';'+model.edges.map(e=>e.from+(e.bridge?'~':'>')+e.to).join('|');
    const cached=layouts.get(model.key);
    if(cached?.signature===signature) return cached;
    const ns=model.nodes.map(n=>{
      const [ax,ay,az]=routeAnchor(n.groups,model.groupCount);
      return {id:n.id,ax,ay,az,x:ax+noise(n.id,1)*88,y:ay+noise(n.id,2)*85,z:az+noise(n.id,3)*91,vx:0,vy:0,vz:0};
    });
    const byId=new Map(ns.map(n=>[n.id,n]));
    const edges=model.edges.map(e=>({a:byId.get(e.from),b:byId.get(e.to),bridge:e.bridge,color:e.color}));
    const world={signature,nodes:ns,edges,byId,heat:0,centering:model.groupCount ? .009 : .003};
    // Relax the full 3D system before first paint so the overview starts at a readable scale.
    for(let i=0;i<180;i++) step(world,1-i*.0038);
    const center={x:0,y:0,z:0};
    for(const n of ns) { center.x+=n.x/ns.length; center.y+=n.y/ns.length; center.z+=n.z/ns.length; }
    Object.assign(world,{center,radius:Math.max(28,...ns.map(n=>Math.hypot(n.x-center.x,n.y-center.y,n.z-center.z)))});
    world.distance=world.radius*3.7;
    const axes=cameraAxes(defaultYaw,defaultPitch);
    world.extent=[25,25];
    for(const n of ns) {
      const [x,y,z]=viewVector(n.x-center.x,n.y-center.y,n.z-center.z,axes), perspective=world.distance/(world.distance-z);
      world.extent[0]=Math.max(world.extent[0],Math.abs(x)*perspective);
      world.extent[1]=Math.max(world.extent[1],Math.abs(y)*perspective);
    }
    world.camera={...center,yaw:defaultYaw,pitch:defaultPitch,zoom:1};
    if(!layouts.has(model.key)&&layouts.size>=20) layouts.delete(layouts.keys().next().value);
    layouts.set(model.key,world);
    return world;
  }

  function mount(stage,model,changeFocus) {
    const world=worldFor(model),camera=world.camera,universe=!!model.universe;
    const canvas=stage.querySelector('.kg-canvas'), g=canvas.getContext('2d');
    const sky=stage.querySelector('.kg-sky'),skyContext=sky?.getContext('2d');
    if(universe)stage.dataset.spotlight=String(model.focused);
    if(!g) { stage.classList.add('kg-no-canvas'); return ()=>{}; }
    const consoleEl=stage.closest('.kg-console'), zoomOutput=consoleEl.querySelector('[data-space-zoom]');
    const before=new Set(), after=new Set(), across=new Set();
    for(const e of model.edges) {
      if(e.to===model.selected)(e.bridge?across:before).add(e.from);
      if(e.from===model.selected)(e.bridge?across:after).add(e.to);
    }
    const touchesSelection=e=>e.a.id===model.selected||e.b.id===model.selected;
    const paintedEdges=world.edges.slice().sort((e,f)=>Number(touchesSelection(e))-Number(touchesSelection(f)));
    const items=new Map(model.nodes.map(n=>[n.id,n]));
    const points=Array.from(stage.querySelectorAll('[data-space-node]'),el=>{
      const id=el.dataset.spaceNode, node=world.byId.get(id), info=items.get(id),tag=el.firstElementChild;
      const role=id===model.selected?'chosen':before.has(id)?'before':after.has(id)?'after':across.has(id)?'bridge':'normal';
      el.dataset.role=role;
      const p={id,el,tag,node,info,role,w:tag.offsetWidth,h:tag.offsetHeight,px:0,py:0,depth:0,r:0};
      if(universe){
        p.color=model.focused?(role==='normal'?'#797979':colors[role]):info.color;
        const inclination=Math.floor((noise(id,8)+.5)*3);
        p.sprite=blackHoleImage(p.color,inclination,info.shared);
        p.tilt=-.13+noise(id,7)*.76;p.phase=(noise(id,9)+.5)*2*Math.PI;
      }
      return p;
    });
    const flowCanvas=stage.querySelector('.kg-flow'),flow=flowCanvas?.getContext('2d');
    let flowFrame=0,onscreen=true,labelGap=20,foreground=[];
    const stars=universe?[]:Array.from({length:115},(_,i)=>[noise('sky'+i,0)+.5,noise('sky'+i,1)+.5,noise('sky'+i,2)+.5]);
    let width=0,height=0,scale=1,axes=cameraAxes(camera.yaw,camera.pitch),frame=0,closed=false;
    let hovered='',held=null,gesture=null,pinch=null,blockClick=false,pressedNode=null,previousPick=world.selection;
    const pointers=new Map(), listeners=new AbortController(), signal=listeners.signal;
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    const related=points.filter(p=>p.role!=='normal');
    const listen=(target,event,handler,opts={})=>target.addEventListener(event,handler,{...opts,signal});
    listen(stage,'dragstart',e=>e.preventDefault());
    function requestDraw() {
      if(!frame&&!closed&&!document.hidden) frame=requestAnimationFrame(draw);
    }
    function unitScale() {
      return Math.min((width-Math.min(84,width*.16))/(2*world.extent[0]),(height-68)/(2*world.extent[1]));
    }
    function frameGroup(overview,animate) {
      if(!width||!height)return;
      if(!held)while(world.heat>.018){step(world,world.heat);world.heat*=.963;}
      if(!overview){
        const bounds=stage.getBoundingClientRect();
        if(bounds.top < -2 || bounds.bottom > innerHeight+2)stage.scrollIntoView({block:'nearest',inline:'nearest'});
      }
      const to=cameraForGroup(world,overview?points:related,width,height,Math.max(.001,unitScale()),overview,labelGap);
      const turn=to.yaw-camera.yaw;
      to.yaw=camera.yaw+Math.atan2(Math.sin(turn),Math.cos(turn));
      world.autoFit=true;
      if(!animate||motion.matches){
        world.flight=null;Object.assign(camera,to);stage.classList.remove('kg-flying');
      }else{
        world.flight={from:{...camera},to,start:performance.now(),duration:700};
        stage.classList.add('kg-flying');
      }
      requestDraw();
    }
    function advanceCamera(now) {
      const flight=world.flight;
      if(!flight)return;
      const t=motion.matches?1:clamp((now-flight.start)/flight.duration,0,1),ease=t*t*(3-2*t);
      for(const key of ['x','y','z','yaw','pitch'])camera[key]=flight.from[key]+(flight.to[key]-flight.from[key])*ease;
      camera.zoom=flight.from.zoom*Math.pow(flight.to.zoom/flight.from.zoom,ease);
      stage.classList.toggle('kg-flying',t<1);
      if(t===1){Object.assign(camera,flight.to);world.flight=null;}
    }
    function takeCamera() {
      if(!universe)return;
      world.flight=null;world.autoFit=false;stage.classList.remove('kg-flying');
    }
    function resize() {
      if(closed) return;
      const bounds=stage.getBoundingClientRect();width=bounds.width;height=bounds.height;
      const dpr=Math.min(2,window.devicePixelRatio||1);
      canvas.width=Math.max(1,Math.round(width*dpr)); canvas.height=Math.max(1,Math.round(height*dpr));
      g.setTransform(dpr,0,0,dpr,0,0);
      if(skyContext){sky.width=canvas.width;sky.height=canvas.height;skyContext.setTransform(dpr,0,0,dpr,0,0);}
      if(flow){flowCanvas.width=canvas.width;flowCanvas.height=canvas.height;flow.setTransform(dpr,0,0,dpr,0,0);}
      const oldGap=labelGap;
      if(universe)labelGap=parseFloat(getComputedStyle(stage).getPropertyValue('--kg-label-gap'))||20;
      let textChanged=oldGap!==labelGap;
      for(const p of points){
        const w=p.tag.offsetWidth||p.w,h=p.tag.offsetHeight||p.h;
        textChanged||=w!==p.w||h!==p.h;
        p.w=w;p.h=h;
      }
      if(universe&&width&&height){
        const desired=model.focused?model.selected:null,previous=world.framedNode;
        const changed=world.frameSize&&(world.frameSize.width!==width||world.frameSize.height!==height);
        world.frameSize={width,height};
        if(previous!==desired){
          world.framedNode=desired;
          frameGroup(!model.focused,desired!==null||previous!==undefined);
        }else if((changed||textChanged)&&world.autoFit)frameGroup(!model.focused,false);
      }
      requestDraw();
    }
    function dot(x,y,r,color) {
      g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();
    }
    function line(x,y,x2,y2,color,weight=1) {
      g.strokeStyle=color;g.lineWidth=weight;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke();
    }
    function project(node) {
      const [x,y,z]=viewVector(node.x-camera.x,node.y-camera.y,node.z-camera.z,axes);
      const perspective=world.distance/Math.max(world.distance*.22,world.distance-z);
      return {x:width/2+x*scale*perspective,y:height/2+y*scale*perspective,z,perspective};
    }
    function drawReferencePlane() {
      const c=world.center, radius=world.radius*.84, floor=c.y+world.radius*.65;
      function onFloor(x,z) {return project({x:c.x+x*radius,y:floor,z:c.z+z*radius});}
      for(const ring of [.52,1]) {
        g.beginPath();
        for(let i=0;i<=64;i++) {
          const angle=2*Math.PI*i/64, p=onFloor(Math.cos(angle)*ring,Math.sin(angle)*ring);
          if(i===0)g.moveTo(p.x,p.y);else g.lineTo(p.x,p.y);
        }
        g.strokeStyle=ring===1?'#6b9aab36':'#6b9aab20';g.lineWidth=1;g.stroke();
      }
      for(let i=0;i<4;i++){
        const angle=i*Math.PI/4,x=Math.cos(angle),z=Math.sin(angle);
        const a=onFloor(-x,-z),b=onFloor(x,z);
        line(a.x,a.y,b.x,b.y,'#668b9c1e');
      }
    }
    function paintForeground(now) {
      flow.clearRect(0,0,width,height);
      for(const p of foreground)paintBlackHole(flow,p,true,hovered);
      if(motion.matches)return;
      for(const p of points){
        if(p.el.hidden||(model.focused&&p.role==='normal'))continue;
        const angle=p.phase+now*.00065;
        flow.save();flow.translate(p.px,p.py);flow.rotate(p.tilt);
        for(let i=0;i<2;i++){
          const a=(angle+i*2.7)%(2*Math.PI),x=Math.cos(a)*p.r*1.26;
          const y=(.12+.21*Math.sin(a))*p.r;
          if(Math.sin(a)<0&&Math.hypot(x,y)<p.r*.71)continue;
          const size=Math.max(.85,p.r*(i===0 ? .072 : .050));
          flow.beginPath();flow.ellipse(0,p.r*.12,p.r*1.26,p.r*.21,0,a-.25,a);
          flow.strokeStyle=p.color+(i?'77':'b2');flow.lineWidth=Math.max(.50,p.r*.043);flow.stroke();
          flow.beginPath();flow.ellipse(x,y,2*size,.65*size,0,0,Math.PI*2);
          flow.fillStyle=p.color+'df';flow.fill();
        }
        flow.restore();
      }
    }
    function drawFlow(now) {
      flowFrame=0;
      if(closed||!flow||!onscreen||document.hidden||motion.matches)return;
      if(!frame)paintForeground(now);
      flowFrame=requestAnimationFrame(drawFlow);
    }
    function syncFlow() {
      if(!flow)return;
      if(!closed&&onscreen&&!motion.matches&&!document.hidden){
        if(!flowFrame)flowFrame=requestAnimationFrame(drawFlow);
      }else{
        cancelAnimationFrame(flowFrame);flowFrame=0;
      }
    }
    function drawEdges(positions) {
      for(const edge of paintedEdges) {
        const {a,b,bridge}=edge;
        const u=positions.get(a.id),v=positions.get(b.id),dx=v.px-u.px,dy=v.py-u.py,len=Math.hypot(dx,dy);
        if(len<u.r+v.r+3) continue;
        const active=touchesSelection(edge)&&(!universe||model.focused),muted=universe&&model.focused&&!active;
        const color=muted?'#848484':bridge?colors.bridge:active?(b.id===model.selected?colors.before:colors.after):(edge.color||'#76a0bc');
        g.globalAlpha=muted ? .23 : active ? .96 : clamp(.39+(u.depth+v.depth)/(world.radius*8),.20,.61);
        const ux=dx/len,uy=dy/len,endX=v.px-ux*(v.r+2),endY=v.py-uy*(v.r+2);
        if(bridge)g.setLineDash([5,4]);
        if(universe&&active){g.shadowColor=color;g.shadowBlur=5;}
        line(u.px+ux*(u.r+1),u.py+uy*(u.r+1),endX,endY,color,active?1.85:bridge?1.4:1);
        if(bridge)g.setLineDash([]);
        if(universe&&active)g.shadowBlur=0;
        if(active || (len>31 && (points.length<=21 || camera.zoom>1.3))) {
          const arrow=active?7:4.5, wing=arrow*.42;
          g.beginPath();g.moveTo(endX,endY);g.lineTo(endX-ux*arrow-uy*wing,endY-uy*arrow+ux*wing);
          g.lineTo(endX-ux*arrow+uy*wing,endY-uy*arrow-ux*wing);g.closePath();g.fillStyle=color;g.fill();
        }
      }
      g.globalAlpha=1;
    }
    function drawNode(p) {
      const {px:x,py:y,r,role,info,depth}=p,color=role==='normal'&&info.color?info.color:colors[role];
      const lit=role!=='normal'||hovered===p.id;
      if(lit || info.target) {
        const halo=g.createRadialGradient(x,y,0,x,y,r*(role==='chosen'?4.5:3.1));
        halo.addColorStop(0,color+(role==='chosen'?'69':'44'));halo.addColorStop(1,color+'00');
        g.fillStyle=halo;g.fillRect(x-r*4.5,y-r*4.5,r*9,r*9);
      }
      g.globalAlpha=lit?1:clamp(.83+depth/(world.radius*4),.57,1);
      const surface=g.createRadialGradient(x-r*.32,y-r*.32,0,x,y,r);
      surface.addColorStop(0,'#e6f7ff');surface.addColorStop(.32,color);surface.addColorStop(1,role==='chosen'?'#3f9d96':'#304c65');
      dot(x,y,r,surface);
      if(info.shared) {
        const d=r+3.6;g.beginPath();g.moveTo(x,y-d);g.lineTo(x+d,y);g.lineTo(x,y+d);g.lineTo(x-d,y);g.closePath();g.strokeStyle='#cab9e0';g.lineWidth=1.2;g.stroke();
      }
      if(role==='chosen') {
        g.beginPath();g.arc(x,y,r+(info.shared?6:4),0,Math.PI*2);g.strokeStyle=colors.chosen;g.lineWidth=1.6;g.stroke();
      }
      g.globalAlpha=1;
    }
    function placeRouteLabels(ordered) {
      const boxes=[];
      function priority(p) {
        return (p.id===hovered?180:p.role==='chosen'?160:p.role!=='normal'?120:p.info.target?80:p.info.shared?65:0)+p.depth/world.radius;
      }
      const labels=ordered.slice().sort((a,b)=>priority(b)-priority(a));
      for(const p of labels) {
        const {px:x,py:y,w,h,r}=p;
        let chosen=null;
        if(!p.el.hidden) {
          const gap=r+5;
          const choices=[[gap,-h/2],[-gap-w,-h/2],[-w/2,gap],[-w/2,-gap-h],[gap,gap],[-gap-w,-gap-h]];
          for(const [dx,dy] of choices) {
            const xx=clamp(x+dx,3,Math.max(3,width-w-3)),yy=clamp(y+dy,3,Math.max(3,height-h-3));
            const box=[xx-1,yy-1,xx+w+1,yy+h+1];
            if(boxes.some(b=>box[0]<b[2]+2&&box[2]>b[0]-2&&box[1]<b[3]+2&&box[3]>b[1]-2))continue;
            if(ordered.some(o=>o!==p&&!o.el.hidden&&o.px>box[0]-o.r&&o.px<box[2]+o.r&&o.py>box[1]-o.r&&o.py<box[3]+o.r))continue;
            chosen=[xx-x,yy-y,box];break;
          }
          if(!chosen && (p.id===hovered || p.role==='chosen')) {
            const xx=clamp(x+gap,3,width-w-3),yy=clamp(y-h-5,3,height-h-3);
            chosen=[xx-x,yy-y,[xx,yy,xx+w,yy+h]];
          }
        }
        p.tag.style.visibility=chosen?'visible':'hidden';
        if(chosen){p.tag.style.transform=`translate(${chosen[0].toFixed(1)}px,${chosen[1].toFixed(1)}px)`;boxes.push(chosen[2]);}
      }
    }
    function drawAxes() {
      const x=27,y=height-27;
      for(const [v,letter,color] of [[[1,0,0],'X','#b7877c'],[[0,-1,0],'Y','#82b6a8'],[[0,0,1],'Z','#91a9cf']]) {
        const [dx,dy]=viewVector(...v,axes);
        line(x,y,x+dx*15,y+dy*15,color,1.1);
        g.fillStyle=color;g.font='10px Consolas,monospace';g.textAlign='center';g.textBaseline='middle';g.fillText(letter,x+dx*21,y+dy*21);
      }
    }
    function draw(now) {
      frame=0;if(closed||!width||!height)return;
      if(universe)advanceCamera(now);
      if(world.heat>.018) {
        const ticks=motion.matches&&!held?20:2;
        for(let i=0;i<ticks;i++) {step(world,world.heat,held);world.heat*=.963;}
      }
      scale=unitScale()*camera.zoom;
      axes=cameraAxes(camera.yaw,camera.pitch);
      const current=world.byId.get(model.selected);
      if(!universe&&previousPick!==model.selected&&current) {
        const p=project(current);
        if(p.x<15||p.x>width-15||p.y<15||p.y>height-15) {camera.x=current.x;camera.y=current.y;camera.z=current.z;}
        previousPick=model.selected;
      }
      world.selection=model.selected;
      g.clearRect(0,0,width,height);
      if(universe){
        if(skyContext)paintSky(skyContext,width,height,world,camera);
      }else{
        for(const [x,y,k] of stars)dot(x*width,y*height,k>.93?1:.55,k>.83?'#9db5c58c':'#89a4bc4f');
        drawReferencePlane();
        drawAxes();
      }
      const positions=new Map();
      for(const p of points) {
        const v=project(p.node);
        p.px=v.x;p.py=v.y;p.depth=v.z;
        if(universe){
          p.r=blackHoleRadius(p,model.focused,width,v.perspective,camera.zoom);
          const hit=blackHoleHit(p,p.r,width);
          p.el.style.width=p.el.style.height=hit+'px';
        }else p.r=clamp((p.role==='chosen'?6.8:p.info.target||p.info.shared?4.8:3.7)*v.perspective*Math.sqrt(camera.zoom),2.4,12);
        p.el.hidden=v.x<0||v.y<0||v.x>width||v.y>height;
        p.el.style.transform=`translate(${v.x.toFixed(2)}px,${v.y.toFixed(2)}px) translate(-50%,-50%)`;
        positions.set(p.id,p);
      }
      drawEdges(positions);
      const byDepth=(a,b)=>a.depth-b.depth;
      const rank=p=>p.role==='chosen'?2:p.role==='normal'?0:1;
      const spotlight=universe&&model.focused;
      const ordered=points.slice().sort(spotlight?(a,b)=>rank(a)-rank(b)||byDepth(a,b):byDepth);
      foreground=spotlight&&flow?ordered.filter(p=>p.role!=='normal'&&!p.el.hidden):[];
      ordered.forEach((p,i)=>{
        // Stable stacking lets crowded names overlap without shuffling while the camera turns.
        if(!universe)p.el.style.zIndex=String(p.id===hovered?points.length+3:p.role==='chosen'?points.length+2:i+1);
        if(!p.el.hidden){
          if(!universe)drawNode(p);
          else if(!spotlight||!flow||p.role==='normal')paintBlackHole(g,p,model.focused,hovered);
        }
      });
      if(!universe)placeRouteLabels(ordered);
      if(flow){paintForeground(now);syncFlow();}
      zoomOutput.textContent=Math.round(camera.zoom*100)+'%';
      if(world.heat>.018||world.flight)requestDraw();
    }

    function zoomTo(value) {takeCamera();camera.zoom=clamp(value,universe ? .20 : .5,universe?5.5:3.2);requestDraw();}
    function orbit(dx,dy){takeCamera();camera.yaw+=dx;camera.pitch=clamp(camera.pitch+dy,-Math.PI*.47,Math.PI*.47);requestDraw();}
    function control(action) {
      if(universe&&(action==='focus'||action==='reset')){
        const focus=action==='focus';
        if(focus===model.focused)frameGroup(!focus,true);
        else changeFocus(focus);
        return;
      }
      if(action==='in') zoomTo(camera.zoom*1.22);
      else if(action==='out') zoomTo(camera.zoom/1.22);
      else if(action==='focus') {
        const n=world.byId.get(model.selected);
        Object.assign(camera,{x:n.x,y:n.y,z:n.z,zoom:Math.max(1.35,camera.zoom)});requestDraw();
      } else if(action==='reset') {
        Object.assign(camera,world.center,{yaw:defaultYaw,pitch:defaultPitch,zoom:1});requestDraw();
      }
    }
    listen(consoleEl,'click',e=>{
      const b=e.target.closest('[data-space-camera]');if(b){control(b.dataset.spaceCamera);return;}
      const anchor=e.target.closest('a');
      if(universe&&model.focused&&anchor&&(anchor.hash===location.hash||anchor.dataset.spaceNode===model.selected)
        &&!e.defaultPrevented&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
        if(anchor.dataset.spaceNode===model.selected)e.preventDefault();
        frameGroup(false,true);
      }
    });
    listen(stage,'keydown',e=>{
      if(e.ctrlKey||e.metaKey||e.altKey)return;
      switch(e.key) {
        case 'ArrowLeft': orbit(-.15,0);break; case 'ArrowRight':orbit(.15,0);break;
        case 'ArrowUp': orbit(0,.13);break; case 'ArrowDown':orbit(0,-.13);break;
        case '+':case '=':control('in');break;case '-':control('out');break;
        case 'Home':control('reset');break;default:return;
      }
      e.preventDefault();
    });
    listen(stage,'wheel',e=>{
      e.preventDefault();
      const unit=e.deltaMode===1?16:e.deltaMode===2?height:1;
      zoomTo(camera.zoom*Math.exp(-clamp(e.deltaY*unit,-280,280)*.0019));
    },{passive:false});
    const span=()=>{const [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y);};
    function endDrag() {
      if(held){held=null;world.heat=Math.max(world.heat,.58);requestDraw();}
      gesture=null;stage.classList.remove('kg-moving');
    }
    function nodeAt(event,target) {
      const bounds=stage.getBoundingClientRect(),x=event.clientX-bounds.left,y=event.clientY-bounds.top;
      let hit=target,nearest=Infinity;
      // A label can cover another node. A tap on the underlying shadow takes priority.
      for(const p of points){
        if(p.el.hidden)continue;
        const distance=Math.hypot(x-p.px,y-p.py);
        if(distance<=p.r*.80+1&&distance<nearest){hit=p.el;nearest=distance;}
      }
      return hit;
    }
    listen(stage,'pointerdown',e=>{
      if(e.button!==0||e.metaKey||e.ctrlKey||e.altKey)return;
      const target=e.target.closest('[data-space-node]');
      pressedNode=universe?nodeAt(e,target):null;
      pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
      (target||stage).setPointerCapture(e.pointerId);
      if(pointers.size>1) {
        endDrag();blockClick=true;
        if(pointers.size===2)pinch={span:Math.max(1,span()),zoom:camera.zoom};
        return;
      }
      blockClick=false;
      gesture={pointer:e.pointerId,startX:e.clientX,startY:e.clientY,x:e.clientX,y:e.clientY,id:(pressedNode||target)?.dataset.spaceNode,dragging:false};
    });
    listen(stage,'pointermove',e=>{
      if(!pointers.has(e.pointerId)) {
        const target=e.target.closest('[data-space-node]');
        const id=(universe?nodeAt(e,target):target)?.dataset.spaceNode||'';
        if(hovered!==id){hovered=id;requestDraw();}return;
      }
      pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(pinch && pointers.size>=2){zoomTo(pinch.zoom*span()/pinch.span);return;}
      if(!gesture||gesture.pointer!==e.pointerId)return;
      const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
      if(!gesture.dragging) {
        if(Math.hypot(e.clientX-gesture.startX,e.clientY-gesture.startY)<5)return;
        takeCamera();gesture.dragging=true;blockClick=true;held=world.byId.get(gesture.id)||null;
        hovered='';stage.classList.add('kg-moving');
      }
      gesture.x=e.clientX;gesture.y=e.clientY;
      if(held) {
        // Unproject the screen delta onto the camera plane through the dragged node.
        const unit=1/(scale*project(held).perspective),u=dx*unit,v=dy*unit;
        held.x+=u*axes.cy+v*axes.sp*axes.sy;held.y+=v*axes.cp;held.z+=u*axes.sy-v*axes.sp*axes.cy;
        world.heat=.92;requestDraw();
      } else orbit(dx*.008,-dy*.008);
    });
    function release(e) {
      if(!pointers.delete(e.pointerId))return;
      if(pointers.size<2)pinch=null;
      if(!pointers.size||gesture?.pointer===e.pointerId)endDrag();
    }
    for(const type of ['pointerup','pointercancel','lostpointercapture'])listen(stage,type,release);
    listen(stage,'click',e=>{
      if(e.detail===0)return;
      const target=pressedNode;pressedNode=null;
      if(blockClick){e.preventDefault();e.stopPropagation();blockClick=false;return;}
      if(target&&target!==e.target.closest('[data-space-node]')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
        e.preventDefault();e.stopPropagation();target.click();
      }
    },{capture:true});
    listen(stage,'pointerleave',()=>{if(hovered){hovered='';requestDraw();}});
    listen(document,'visibilitychange',()=>{if(!document.hidden)requestDraw();syncFlow();});
    if(universe)listen(motion,'change',()=>{requestDraw();syncFlow();});
    const viewportWatcher=flow&&typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
      onscreen=entries[0].isIntersecting;syncFlow();
    }):null;
    viewportWatcher?.observe(stage);
    const resizeWatcher=typeof ResizeObserver==='function'?new ResizeObserver(resize):null;
    resizeWatcher?.observe(stage);listen(window,'resize',resize);
    if(document.fonts)document.fonts.ready.then(()=>{if(!closed)resize();});
    resize();
    return ()=>{closed=true;listeners.abort();resizeWatcher?.disconnect();viewportWatcher?.disconnect();cancelAnimationFrame(frame);cancelAnimationFrame(flowFrame);};
  }
  return {mount};
})();
