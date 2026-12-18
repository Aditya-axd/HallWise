const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false");}));
const lightbox=document.querySelector(".lightbox");
const lightboxImage=lightbox.querySelector("img");
document.querySelectorAll(".gallery-item").forEach(item=>item.addEventListener("click",()=>{lightboxImage.src=item.dataset.full;lightboxImage.alt=item.querySelector("img").alt;lightbox.hidden=false;}));
function closeLightbox(){lightbox.hidden=true;lightboxImage.src="";}
lightbox.querySelector(".lightbox-close").addEventListener("click",closeLightbox);
lightbox.addEventListener("click",event=>{if(event.target===lightbox)closeLightbox();});
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!lightbox.hidden)closeLightbox();});
