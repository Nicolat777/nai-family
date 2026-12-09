"use strict";

const finder=document.querySelector(".finder"), input=document.getElementById("find"), matches=document.getElementById("matches");
const searchAliases = {founder:["奶娃"],little:["小奶娃"],sigma:["奶格玛","西格玛奶蛙"]};
function searchEntries() {
  const query=input.value.trim();
  const items=members.filter(member=>
    [member.name,...(searchAliases[member.id] || [])].some(name=>name.includes(query))
  );
  matches.innerHTML=items.map(m=>'<a href="wiki.html?entry='+m.id+'"><img alt="" src="'+m.portrait+'">'+m.name+'</a>').join("") || '<p>没有找到这个条目</p>';
  matches.hidden=false;
}
input.addEventListener("focus",searchEntries);
input.addEventListener("input",searchEntries);
input.addEventListener("click",searchEntries);
finder.addEventListener("focusout",e=>{if (!finder.contains(e.relatedTarget)) matches.hidden=true;});
document.addEventListener("pointerdown",e=>{if(!finder.contains(e.target)) matches.hidden=true;});
document.addEventListener("keydown",e=>{
  if(e.isComposing || document.querySelector("dialog[open]")) return;
  if(e.key==="/" && e.target!==input && !e.metaKey && !e.ctrlKey && !e.altKey) {
    e.preventDefault();input.focus();input.select();return;
  }
  if(matches.hidden || !finder.contains(e.target)) return;
  const items=[...matches.querySelectorAll("a")];
  if(e.key==="Escape") {e.preventDefault();input.focus();matches.hidden=true;}
  if(e.key==="Enter" && e.target===input && items.length) {e.preventDefault();items[0].click();}
  if(["ArrowDown","ArrowUp"].includes(e.key) && items.length) {
    e.preventDefault();
    const index=items.indexOf(document.activeElement);
    const next=e.key==="ArrowDown"?index+1:index<0?items.length-1:index-1;
    items[(next+items.length)%items.length].focus();
  }
});
