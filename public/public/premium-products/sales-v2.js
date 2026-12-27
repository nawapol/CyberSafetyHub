/* Public sales controls. No purchase credentials or customer information. */
(function(){
"use strict";
const origin="https://learnworkhub.com";
const placements=new Set(["store","detail","guide","home"]);
const th=document.documentElement.lang.toLowerCase().startsWith("th");
function validUrl(raw){
 try{
  const u=new URL(raw);
  return typeof raw==="string" && u.origin==="https://shop.learnworkhub.com" && !u.username && !u.password && !u.search && !u.hash && /^\/b\/[A-Za-z0-9_-]+$/.test(u.pathname)?u.href:null;
 }catch{return null}
}
function ready(row){
 return row && row.enabled===true && row.deliveryVerified===true && row.ownerApproved===true && Number.isInteger(row.priceTHB) && row.priceTHB>0 && validUrl(row.productUrl);
}
function apply(config){
 if(config?.version!==2 || config.paidCheckoutVerified!==true || config.launchApproved!==true || !Array.isArray(config.products))return;
 for(const card of document.querySelectorAll("[data-p474-sku]")){
  const sku=card.dataset.p474Sku, place=card.dataset.p474Placement;
  if(!/^[A-Z]+-[A-Z]+$/.test(sku)||!placements.has(place))continue;
  const matches=config.products.filter(x=>x?.sku===sku);
  if(matches.length!==1||!ready(matches[0]))continue;
  const row=matches[0], slot=card.querySelector("[data-p474-buy]");
  if(!slot)continue;
  const a=document.createElement("a");
  a.className=place==="guide"?"r1-link":"p474-btn";
  a.href=validUrl(row.productUrl);
  a.textContent=th?"ซื้อที่ Payhip · ฿"+row.priceTHB:"Buy on Payhip · THB "+row.priceTHB;
  a.addEventListener("click",e=>{
   if(!e.isTrusted||navigator.globalPrivacyControl===true||navigator.doNotTrack==="1"||window.doNotTrack==="1")return;
   try{fetch(origin+"/premium-products/clicks/"+sku.toLowerCase()+"-"+place+".txt",{method:"GET",mode:"no-cors",cache:"no-store",credentials:"omit",referrerPolicy:"no-referrer",keepalive:true}).catch(()=>{});}catch{}
  });
  slot.replaceWith(a);
  const state=card.querySelector("[data-p474-state]");
  if(state){state.textContent=th?"เปิดจำหน่าย — ตรวจสอบราคาสุทธิและเงื่อนไขที่ Payhip":"Available — confirm final price and terms on Payhip";state.dataset.ready="true";}
  const note=card.querySelector("[data-p474-note]");
  if(note)note.hidden=false;
 }
}
const search=document.querySelector("#p474-search");
if(search)search.addEventListener("input",()=>{
 const q=search.value.trim().toLowerCase();let count=0;
 for(const card of document.querySelectorAll('[data-p474-placement="store"]')){card.hidden=!card.textContent.toLowerCase().includes(q);if(!card.hidden)count++;}
 const result=document.querySelector("#p474-count");if(result)result.textContent=count+" / 11";
});
if(document.querySelector("[data-p474-sku]"))fetch(origin+"/store/sales-config-v1.json",{cache:"no-store",credentials:"omit",referrerPolicy:"no-referrer"}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(apply).catch(()=>{});
})();
