const basicSearch=document.querySelector("#basicSearch");
const basicInput=document.querySelector("#basicInput");
const basicTrigger=document.querySelector("#basicTrigger");
const basicClear=document.querySelector("#basicClear");
const premiumSearch=document.querySelector("#premiumSearch");
const premiumWrap=document.querySelector("#premiumWrap");
const premiumInput=document.querySelector("#premiumInput");
const premiumTrigger=document.querySelector("#premiumTrigger");
const premiumClear=document.querySelector("#premiumClear");
const result=document.querySelector("#searchResult");

function openBasic(){
 basicSearch.classList.add("open");
 window.setTimeout(()=>basicInput.focus(),360);
}
function closeBasic(){
 basicSearch.classList.remove("open");
 basicInput.value="";
 basicTrigger.focus();
}
function openPremium(){
 if(premiumSearch.classList.contains("open"))return;
 premiumSearch.classList.add("open");
 premiumWrap.classList.add("open");
 window.setTimeout(()=>premiumInput.focus(),650);
}
function closePremium(){
 premiumSearch.classList.remove("open");
 premiumWrap.classList.remove("open");
 premiumInput.value="";
 premiumTrigger.focus();
}
basicTrigger.addEventListener("click",()=>{
 if(basicSearch.classList.contains("open"))basicInput.focus();
 else openBasic();
});
basicClear.addEventListener("click",()=>{
 if(basicInput.value){basicInput.value="";basicInput.focus();}
 else closeBasic();
});
premiumTrigger.addEventListener("click",openPremium);
premiumSearch.addEventListener("click",event=>{
 if(!premiumSearch.classList.contains("open"))openPremium();
});
premiumClear.addEventListener("click",()=>{
 if(premiumInput.value){premiumInput.value="";premiumInput.focus();}
 else closePremium();
});
document.addEventListener("keydown",event=>{
 if(event.key==="Escape"){
  if(premiumSearch.classList.contains("open"))closePremium();
  else if(basicSearch.classList.contains("open"))closeBasic();
 }
 if(event.key==="Enter" && (document.activeElement===basicInput||document.activeElement===premiumInput)){
  const query=document.activeElement.value.trim();
  result.textContent=query?`Search ready for: ${query}`:"Enter a search term";
 }
});
basicInput.addEventListener("keydown",event=>{
 if(event.key==="Enter"){event.preventDefault();result.textContent=basicInput.value.trim()?`Basic search: ${basicInput.value.trim()}`:"Enter a search term";}
});
premiumInput.addEventListener("keydown",event=>{
 if(event.key==="Enter"){event.preventDefault();result.textContent=premiumInput.value.trim()?`Premium search: ${premiumInput.value.trim()}`:"Enter a search term";}
});
