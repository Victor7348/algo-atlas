'use strict';
function bridgeDescription(edge){
  const name=id=>spots.get(id)[0].node.name;
  return `<li><b>${esc(name(edge.from))} <span aria-label="指向">→</span> ${esc(name(edge.to))}</b><p>${esc(edge.reason)}</p></li>`;
}
function bridgePanel(a,b){
  const edges=bridgeEdges(a,b);
  return `<section class="inset">${smallTitle('跨路线连接',`<span class="count">${edges.length} 条</span>`)}${edges.length?`<ul class="reason-list">${edges.map(bridgeDescription).join('')}</ul>`:'<p class="muted">课程数据没有记录这两条路线之间的跨路线边。</p>'}</section>`;
}
function intersectionPanel(a,b,open){
  const shared=commonNodes(a,b);
  return `<section class="inset">${smallTitle('共用知识点',`<span class="count">${shared.length} 个</span>`)}${shared.length?`<div class="shared-items">${shared.map(n=>`<div><b>${esc(n.name)}</b><div class="inline-links">${open(a,n.id,'看左线')}${open(b,n.id,'看右线')}</div></div>`).join('')}</div>`:'<p class="muted">两条路线的节点没有重合，可分别查看各自的前置链。</p>'}</section>`;
}
function pairGraphic(a,b){
  const common=commonNodes(a,b).length;
  return `<div class="pair-graphic"><canvas data-draw="dual" aria-hidden="true"></canvas><div class="pair-stats"><div><b>${a.nodes.length-common}</b><span>仅左线</span></div><div><b>${common}</b><span>共用点</span></div><div><b>${b.nodes.length-common}</b><span>仅右线</span></div></div></div>`;
}
