/* =========================
FILE : script.js
========================= */

/* TYPING */
const text = [
    "Pengembang Website",
    "Desainer UI UX",
    "Freelancer",
    "Frontend Developer"
];

let speed = 100;

const typing =
document.querySelector(".typing");

let textIndex = 0;
let charIndex = 0;

function typeWriter(){

    if(charIndex < text[textIndex].length){

        typing.textContent +=
        text[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeWriter,speed);

    }else{

        setTimeout(eraseText,1500);

    }

}

function eraseText(){

    if(typing.textContent.length > 0){

        typing.textContent =
        typing.textContent.slice(0,-1);

        setTimeout(eraseText,50);

    }else{

        textIndex++;

        charIndex = 0;

        if(textIndex >= text.length){

            textIndex = 0;

        }

        setTimeout(typeWriter,500);

    }

}

window.onload = typeWriter;

/* PINDAH SLIDE */
function showSection(sectionId,btn){

    const sections =
    document.querySelectorAll(".page");

    sections.forEach(section => {

        section.classList.remove("active");

    });

    document
    .getElementById(sectionId)
    .classList.add("active");

    /* ACTIVE MENU */
    const buttons =
    document.querySelectorAll(".nav-btn");

    buttons.forEach(button => {

        button.classList.remove("active-btn");

    });

    if(btn){

        btn.classList.add("active-btn");

    }

}