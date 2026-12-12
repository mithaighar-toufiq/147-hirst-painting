"use strict";
var PALETTES={
"Classic Spots":["#e63946","#f2c94c","#2a9d8f","#457b9d","#f4845f","#6a994e","#bc4749","#1d3557","#e9c46a","#9b5de5"],
"Ocean":["#023047","#126782","#219ebc","#8ecae6","#ffb703","#fb8500","#606c38"],
"Sunset":["#370617","#6a040f","#9d0208","#dc2f02","#e85d04","#f48c06","#faa307","#ffba08"],
"Forest":["#081c15","#1b4332","#2d6a4f","#40916c","#74c69d","#b7e4c7","#d8f3dc"],
"Mono Ink":["#111111","#333333","#555555","#888888","#bbbbbb","#e63946"],
"Candy":["#ff70a6","#ff9770","#ffd670","#e9ff70","#70d6ff","#ff70a6","#6a4c93"]
};
var seed=Math.floor(Math.random()*1000000);
function el(id){return document.getElementById(id)}
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
Object.keys(PALETTES).forEach(function(name){var o=document.createElement("option");o.value=name;o.textContent=name;el("palette").appendChild(o)});
function draw(){
  var grid=Number(el("grid").value),dotPct=Number(el("dot").value),rand=Number(el("rand").value);
  el("gridVal").textContent=grid+" x "+grid;el("dotVal").textContent=dotPct+"%";el("randVal").textContent=rand+"%";
  var colors=PALETTES[el("palette").value];
  el("swatches").innerHTML=colors.map(function(c){return '<span class="sw" style="background:'+c+'"></span>'}).join("");
  var cv=el("canvas"),ctx=cv.getContext("2d"),S=cv.width,cell=S/grid,randFn=rng(seed);
  ctx.fillStyle=el("bg").value;ctx.fillRect(0,0,S,S);
  var last=null,count=0;
  for(var r=0;r<grid;r++)for(var c=0;c<grid;c++){
    if(randFn()<rand/100*0.35)continue;
    var color=colors[Math.floor(randFn()*colors.length)];
    if(color===last)color=colors[(colors.indexOf(color)+1)%colors.length];
    last=color;
    var jitter=(rand/100)*cell*0.28;
    var x=c*cell+cell/2+(randFn()*2-1)*jitter;
    var y=r*cell+cell/2+(randFn()*2-1)*jitter;
    var radius=cell/2*(dotPct/100)*(1+(randFn()*2-1)*(rand/100)*0.35);
    ctx.beginPath();ctx.arc(x,y,Math.max(2,radius),0,Math.PI*2);ctx.fillStyle=color;ctx.fill();count++;
  }
  el("caption").textContent="Spot Painting No. "+seed+" - "+count+" dots, "+el("palette").value+" palette";
  el("seedLine").textContent="Seed: "+seed+" (same seed + settings = same painting)";
}
["grid","dot","rand","palette","bg"].forEach(function(id){el(id).addEventListener("input",draw)});
el("regen").onclick=function(){seed=Math.floor(Math.random()*1000000);draw()};
el("download").onclick=function(){
  var a=document.createElement("a");a.download="hirst-painting-"+seed+".png";
  a.href=el("canvas").toDataURL("image/png");a.click();
};
draw();
