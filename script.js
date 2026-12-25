/* ===== ADD YOUR WHATSAPP NUMBER HERE (10 digits, no +91 or spaces), e.g. var PHONE="98XXXXXXXX"; ===== */
var PHONE="8739885246";
/* ===================================================================================================== */
function wa(m){return PHONE?"https://wa.me/91"+PHONE+"?text="+encodeURIComponent("Hello, I would like a confidential consultation."):"contact.html"}
document.querySelectorAll("[data-wa]").forEach(function(a){a.href=wa(a.dataset.wa)});
document.querySelectorAll("[data-phone]").forEach(function(e){if(PHONE)e.textContent="+91 "+PHONE.replace(/(\d{5})(\d{5})/,"$1 $2");else e.classList.add("hide")});
if(!PHONE)document.querySelectorAll(".fab").forEach(function(e){e.classList.add("hide")});
document.getElementById("tg").onclick=function(){document.getElementById("menu").classList.toggle("on")};
var p=document.getElementById("pop");document.getElementById("x").onclick=function(){p.classList.remove("on")};
p.onclick=function(e){if(e.target===p)p.classList.remove("on")};
setTimeout(function(){try{if(!sessionStorage.getItem("pp")){p.classList.add("on");sessionStorage.setItem("pp","1")}}catch(e){p.classList.add("on")}},8000);
