// ==========================================
// RAJ BOUTIQUE
// script.js
// ==========================================

// ------------------------------
// Mobile Menu
// ------------------------------

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// ------------------------------
// Navbar Shadow on Scroll
// ------------------------------

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 30) {

        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.08)";
        navbar.style.background = "rgba(255,255,255,.95)";

    } else {

        navbar.style.boxShadow = "none";
        navbar.style.background = "rgba(255,255,255,.75)";

    }

});

// ------------------------------
// Fade In Animation
// ------------------------------

const observer = new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},

{

threshold:0.2

}

);

document.querySelectorAll(
".collection-card,.product-card,.about,.contact"
).forEach(el=>{

el.classList.add("hidden");

observer.observe(el);

});

// ------------------------------
// Scroll To Top Button
// ------------------------------

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.className = "top-btn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.classList.add("show-top");

}

else{

topBtn.classList.remove("show-top");

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

// ------------------------------
// Active Navigation
// ------------------------------

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current = "";

sections.forEach(section=>{

const top = section.offsetTop - 120;

const height = section.clientHeight;

if(pageYOffset >= top){

current = section.getAttribute("id");

}

});

navItems.forEach(link=>{

link.classList.remove("active-link");

if(link.getAttribute("href") === "#" + current){

link.classList.add("active-link");

}

});

});

// ------------------------------
// Contact Form Demo
// ------------------------------

const form = document.querySelector("form");

form.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Thank you for contacting Raj Boutique! We will get back to you soon.");

form.reset();

});

// ------------------------------
// Simple Product Hover Effect
// ------------------------------

document.querySelectorAll(".product-card").forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-10px) scale(1.02)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0) scale(1)";

});

});