/* ==========================================
   MOBILE MENU
========================================== */

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("show");

    });

}

/* ==========================================
   STICKY HEADER SHADOW
========================================== */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.10)";

    } else {

        header.style.boxShadow = "none";

    }

});

/* ==========================================
   SCROLL REVEAL ANIMATION
========================================== */

const reveals = document.querySelectorAll(
".impact-card, .project-box, .gallery-card, .story-card, .timeline-box, .value-box, .developer-box"
);

const revealOnScroll = () => {

    reveals.forEach((item) => {

        const top = item.getBoundingClientRect().top;

        const visible = window.innerHeight - 120;

        if (top < visible) {

            item.style.opacity = "1";

            item.style.transform = "translateY(0)";

        }

    });

};

reveals.forEach((item) => {

    item.style.opacity = "0";

    item.style.transform = "translateY(40px)";

    item.style.transition = ".8s ease";

});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

/* ==========================================
   COUNTER ANIMATION
========================================== */

const counters = document.querySelectorAll(".impact-card h3");

const runCounter = () => {

    counters.forEach(counter => {

        const target = counter.innerText.replace(/\D/g,'');

        let count = 0;

        const increment = Math.ceil(target / 100);

        const update = () => {

            count += increment;

            if(count < target){

                counter.innerText = count.toLocaleString()+"+";

                requestAnimationFrame(update);

            }

            else{

                counter.innerText = Number(target).toLocaleString()+"+";

            }

        };

        update();

    });

};

let counterPlayed = false;

window.addEventListener("scroll",()=>{

    const impact = document.querySelector(".impact-grid");

    if(impact){

        const top = impact.getBoundingClientRect().top;

        if(top < window.innerHeight-100 && !counterPlayed){

            counterPlayed = true;

            runCounter();

        }

    }

});

/* ==========================================
   ACTIVE NAVIGATION
========================================== */

const links = document.querySelectorAll(".nav-menu a");

links.forEach(link=>{

    if(link.href===window.location.href){

        link.classList.add("active");

    }

});

/* ==========================================
   BACK TO TOP BUTTON
========================================== */

const topBtn = document.createElement("button");

topBtn.innerHTML="↑";

topBtn.className="top-btn";

document.body.appendChild(topBtn);

topBtn.style.cssText=`
position:fixed;
right:25px;
bottom:25px;
width:50px;
height:50px;
border:none;
border-radius:50%;
background:#0f4c3a;
color:#fff;
font-size:22px;
cursor:pointer;
display:none;
z-index:999;
box-shadow:0 10px 25px rgba(0,0,0,.2);
`;

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

/* ==========================================
   CONTACT FORM
========================================== */

const form = document.querySelector("form");

if(form){

form.addEventListener("submit",(e)=>{

e.preventDefault();

alert("🎉 Thank you! Your message has been received.");

form.reset();

});

}
