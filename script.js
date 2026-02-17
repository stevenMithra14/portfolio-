/* ===============================
   MATRIX RAIN FULLSCREEN
================================= */
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

let letters = "アァカサタナハマヤャラワン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
letters = letters.split("");

let fontSize = 14;
let columns;
let drops = [];

function initMatrix(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    columns = Math.floor(canvas.width / fontSize);
    drops = [];
    for(let i=0;i<columns;i++){
        drops[i] = Math.random()*canvas.height/fontSize;
    }
}

initMatrix();
window.addEventListener("resize", initMatrix);

function drawMatrix(){
    ctx.fillStyle = "rgba(0,0,0,0.05)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle = "#00ff9c";
    ctx.font = fontSize + "px monospace";

    for(let i=0;i<drops.length;i++){
        let text = letters[Math.floor(Math.random()*letters.length)];
        ctx.fillText(text, i*fontSize, drops[i]*fontSize);

        if(drops[i]*fontSize > canvas.height && Math.random() > 0.975){
            drops[i] = 0;
        }
        drops[i]++;
    }
}

setInterval(drawMatrix, 33);


/* ===============================
   TYPING EFFECT
================================= */
const words = [
    "Cyber Security Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let typingElement = document.getElementById("typing");

function typeEffect(){
    if(charIndex < words[wordIndex].length){
        typingElement.innerHTML += words[wordIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 70);
    }else{
        setTimeout(eraseEffect, 1500);
    }
}

function eraseEffect(){
    if(charIndex > 0){
        typingElement.innerHTML = words[wordIndex].substring(0,charIndex-1);
        charIndex--;
        setTimeout(eraseEffect, 40);
    }else{
        wordIndex = (wordIndex+1) % words.length;
        setTimeout(typeEffect, 500);
    }
}
typeEffect();


/* ===============================
   SMOOTH SCROLL
================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({behavior:"smooth"});
    });
});


/* ===============================
   SCROLL REVEAL ANIMATION
================================= */
const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
});

document.querySelectorAll(".section").forEach(sec=>{
    sec.classList.add("hidden");
    observer.observe(sec);
});


/* ===============================
   GLITCH FLICKER EFFECT
================================= */
setInterval(()=>{
    const title = document.querySelector(".glitch");
    title.style.opacity = Math.random() > 0.1 ? "1" : "0.6";
},120);
