/* Fixed rotating wireframe sphere background (canvas 2D, ~30fps, DPR capped) */
(function(){
"use strict";
var canvas=document.getElementById("bgSphere");
if(!canvas||!canvas.getContext)return;
var ctx=canvas.getContext("2d");
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
var light=document.documentElement.getAttribute("data-theme")==="light";
var W=0,H=0,CX=0,CY=0,R=0;

/* --- geometry: icosahedron, outer subdivided once (geodesic), inner plain --- */
function norm(v){var l=Math.sqrt(v[0]*v[0]+v[1]*v[1]+v[2]*v[2]);return[v[0]/l,v[1]/l,v[2]/l]}
var T=(1+Math.sqrt(5))/2;
var baseVerts=[[-1,T,0],[1,T,0],[-1,-T,0],[1,-T,0],[0,-1,T],[0,1,T],[0,-1,-T],[0,1,-T],[T,0,-1],[T,0,1],[-T,0,-1],[-T,0,1]].map(norm);
var baseFaces=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];
function subdivide(verts,faces){
  var cache={},out=verts.slice(),newFaces=[];
  function mid(a,b){
    var k=a<b?a+"_"+b:b+"_"+a;
    if(cache[k]!=null)return cache[k];
    var m=norm([(verts[a][0]+verts[b][0])/2,(verts[a][1]+verts[b][1])/2,(verts[a][2]+verts[b][2])/2]);
    out.push(m);cache[k]=out.length-1;return cache[k];
  }
  faces.forEach(function(f){
    var ab=mid(f[0],f[1]),bc=mid(f[1],f[2]),ca=mid(f[2],f[0]);
    newFaces.push([f[0],ab,ca],[f[1],bc,ab],[f[2],ca,bc],[ab,bc,ca]);
  });
  return{verts:out,faces:newFaces};
}
function edgesOf(faces){
  var seen={},edges=[];
  faces.forEach(function(f){
    [[f[0],f[1]],[f[1],f[2]],[f[2],f[0]]].forEach(function(e){
      var k=e[0]<e[1]?e[0]+"_"+e[1]:e[1]+"_"+e[0];
      if(!seen[k]){seen[k]=1;edges.push(e)}
    });
  });
  return edges;
}
var outer=subdivide(baseVerts,baseFaces);
var outerEdges=edgesOf(outer.faces),innerEdges=edgesOf(baseFaces);

/* small floating square particles, deterministic positions around the sphere */
var particles=[];
(function(){
  var seed=42;
  function rnd(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
  for(var i=0;i<16;i++){
    particles.push({x:(rnd()*2.3-1.15),y:(rnd()*2.3-1.15),s:3+rnd()*5,v:0.008+rnd()*0.02,ph:rnd()*6.28,mag:rnd()>0.45});
  }
})();

function resize(){
  var dpr=Math.min(window.devicePixelRatio||1,1.5);
  W=window.innerWidth;H=window.innerHeight;
  canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  CX=W*(W<640?0.60:0.58);CY=H*0.54;
  R=Math.min(Math.min(W,H)*0.46,540);
}

function project(verts,rotY,rotX,radius){
  var cy=Math.cos(rotY),sy=Math.sin(rotY),cx=Math.cos(rotX),sx=Math.sin(rotX),out=[];
  for(var i=0;i<verts.length;i++){
    var v=verts[i];
    var x=v[0]*cy+v[2]*sy, z=-v[0]*sy+v[2]*cy, y=v[1];
    var y2=y*cx-z*sx, z2=y*sx+z*cx;
    out.push([CX+x*radius,CY+y2*radius,z2]);
  }
  return out;
}
function drawEdges(pts,edges,rgb,baseAlpha,width){
  ctx.lineWidth=width;ctx.lineCap="round";
  for(var i=0;i<edges.length;i++){
    var a=pts[edges[i][0]],b=pts[edges[i][1]];
    var depth=((a[2]+b[2])/2+1)/2; /* 0 back, 1 front */
    var alpha=baseAlpha*(0.3+0.7*depth);
    ctx.strokeStyle="rgba("+rgb+","+alpha.toFixed(3)+")";
    ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();
  }
}

var angle=0.6,elapsed=0;
/* scroll spin: scrolling adds rotation, faster scroll = faster spin, then it eases back to normal */
var spin=0,lastScrollY=window.scrollY||0;
window.addEventListener("scroll",function(){
  var y=window.scrollY||0,dy=y-lastScrollY;lastScrollY=y;
  spin+=dy*0.00055;
  if(spin>0.12)spin=0.12;if(spin<-0.12)spin=-0.12;
},{passive:true});
function draw(){
  ctx.clearRect(0,0,W,H);
  var aScale=light?0.55:1;
  /* soft core glow */
  var glow=ctx.createRadialGradient(CX,CY,0,CX,CY,R*0.55);
  glow.addColorStop(0,"rgba(250,250,250,"+(0.16*aScale)+")");
  glow.addColorStop(0.55,"rgba(250,250,250,"+(0.05*aScale)+")");
  glow.addColorStop(1,"rgba(250,250,250,0)");
  ctx.fillStyle=glow;
  ctx.beginPath();ctx.arc(CX,CY,R*0.55,0,6.2832);ctx.fill();
  /* floating squares */
  for(var i=0;i<particles.length;i++){
    var p=particles[i];
    var py=p.y-((elapsed*p.v)%2.3);if(py<-1.15)py+=2.3;
    var px=p.x+Math.sin(elapsed*0.25+p.ph)*0.03;
    ctx.fillStyle=p.mag?"rgba(192,198,206,"+(0.35*aScale)+")":"rgba(250,250,250,"+(0.3*aScale)+")";
    ctx.fillRect(CX+px*R,CY+py*R,p.s,p.s);
  }
  /* outer geodesic sphere */
  var outerPts=project(outer.verts,angle,0.45+Math.sin(elapsed*0.06)*0.07,R);
  drawEdges(outerPts,outerEdges,light?"82,82,91":"229,231,235",0.38*aScale,1);
  /* inner polyhedron, counter-rotating */
  var innerPts=project(baseVerts,-angle*1.35+0.8,-0.32,R*0.47);
  drawEdges(innerPts,innerEdges,light?"113,113,122":"156,163,175",0.5*aScale,1.1);
  /* pale core disc */
  ctx.fillStyle="rgba(229,231,235,"+(0.26*aScale)+")";
  ctx.beginPath();ctx.arc(CX,CY,R*0.085,0,6.2832);ctx.fill();
  ctx.fillStyle="rgba(249,250,251,"+(0.3*aScale)+")";
  ctx.beginPath();ctx.arc(CX,CY,R*0.04,0,6.2832);ctx.fill();
}

var rafId=null,lastTs=0,lastDraw=0;
function frame(ts){
  rafId=requestAnimationFrame(frame);
  if(ts-lastDraw<33)return; /* ~30fps cap */
  var dt=lastTs?Math.min((ts-lastTs)/1000,0.1):0;
  lastTs=ts;lastDraw=ts;
  angle+=dt*0.14+spin;elapsed+=dt+Math.abs(spin)*2;spin*=Math.pow(0.015,dt);if(Math.abs(spin)<0.00001)spin=0;
  draw();
}
function start(){
  if(reduced.matches){draw();return}
  if(rafId==null){lastTs=0;lastDraw=0;rafId=requestAnimationFrame(frame)}
}
function stop(){
  if(rafId!=null){cancelAnimationFrame(rafId);rafId=null}
}
document.addEventListener("visibilitychange",function(){
  if(document.hidden)stop();else start();
});
var resizeQueued=false;
window.addEventListener("resize",function(){
  if(resizeQueued)return;resizeQueued=true;
  requestAnimationFrame(function(){resizeQueued=false;resize();if(reduced.matches)draw()});
});
if(reduced.addEventListener)reduced.addEventListener("change",function(){
  stop();draw();start();
});
new MutationObserver(function(){
  light=document.documentElement.getAttribute("data-theme")==="light";
  if(reduced.matches)draw();
}).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});

resize();
draw();
start();
})();
