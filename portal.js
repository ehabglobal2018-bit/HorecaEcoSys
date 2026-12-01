// Static visual preview only. No real data, authentication or persistence is connected.
document.querySelectorAll(".side-link").forEach(link=>link.addEventListener("click",()=>{
  document.querySelectorAll(".side-link").forEach(x=>x.classList.remove("active"));
  link.classList.add("active");
}));