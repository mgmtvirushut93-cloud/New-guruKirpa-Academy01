// ===========================================
// NEW GURUKIRPA ACADEMY
// Premium Landing Page JavaScript
// ===========================================

// ---------------------------
// CONFIGURATION
// ---------------------------

const PHONE = "919415959054";

const WHATSAPP_LINK =
`https://wa.me/${PHONE}?text=Hello%20New%20Gurukirpa%20Academy!%20I%20want%20to%20know%20more%20about%20your%20courses.`;

const MAP_LINK =
"https://maps.google.com/?q=Thapak+Baag+Jhansi+Uttar+Pradesh";


// ===========================================
// MOBILE MENU
// ===========================================

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

if(menuBtn && navbar){

menuBtn.addEventListener("click",()=>{

navbar.classList.toggle("show");

});

}


// ===========================================
// HEADER SHADOW
// ===========================================

const header = document.querySelector(".header");

window.addEventListener("scroll",()=>{

if(window.scrollY>20){

header.style.boxShadow="0 15px 35px rgba(0,0,0,.08)";

}else{

header.style.boxShadow="none";

}

});


// ===========================================
// SMOOTH SCROLL
// ===========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

const target=document.querySelector(this.getAttribute("href"));

if(target){

e.preventDefault();

target.scrollIntoView({

behavior:"smooth"

});

navbar?.classList.remove("show");

}

});

});


// ===========================================
// ACTIVE NAVIGATION
// ===========================================

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll(".navbar a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-150;
const sectionHeight=section.clientHeight;

if(window.scrollY>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});


// ===========================================
// HERO BUTTON
// SEND QUERY
// ===========================================

document.querySelectorAll(".primary-btn").forEach(btn=>{

btn.addEventListener("click",(e)=>{

e.preventDefault();

document.querySelector("#contact").scrollIntoView({

behavior:"smooth"

});

});

});


// ===========================================
// WHATSAPP BUTTONS
// ===========================================

document.querySelectorAll(".secondary-btn,.nav-btn,.cta-btn").forEach(btn=>{

btn.addEventListener("click",(e)=>{

e.preventDefault();

window.open(WHATSAPP_LINK,"_blank");

});

});


// ===========================================
// PHONE CLICK
// ===========================================

document.querySelectorAll(".fa-phone").forEach(icon=>{

const parent=icon.parentElement;

parent.style.cursor="pointer";

parent.addEventListener("click",()=>{

window.location.href="tel:+919415959054";

});

});


// ===========================================
// WHATSAPP CLICK
// ===========================================

document.querySelectorAll(".fa-whatsapp").forEach(icon=>{

const parent=icon.parentElement;

parent.style.cursor="pointer";

parent.addEventListener("click",()=>{

window.open(WHATSAPP_LINK,"_blank");

});

});


// ===========================================
// LOCATION CLICK
// ===========================================

document.querySelectorAll(".fa-location-dot").forEach(icon=>{

const parent=icon.parentElement;

parent.style.cursor="pointer";

parent.addEventListener("click",()=>{

window.open(MAP_LINK,"_blank");

});

});


// ===========================================
// CONTACT FORM
// ===========================================

const enquiryForm=document.getElementById("enquiryForm");

if(enquiryForm){

enquiryForm.addEventListener("submit",function(e){

e.preventDefault();

const name=document.getElementById("name").value.trim();

const email=document.getElementById("email").value.trim();

const message=document.getElementById("message").value.trim();

const whatsappMessage=

`Hello New Gurukirpa Academy!

Name : ${name}

Email : ${email}

Enquiry :

${message}`;

const url=

`https://wa.me/${PHONE}?text=${encodeURIComponent(whatsappMessage)}`;

window.open(url,"_blank");

this.reset();

});

}


// ===========================================
// FOOTER LINKS
// ===========================================

document.querySelectorAll(".footer-links a").forEach(link=>{

link.addEventListener("click",function(e){

const id=this.getAttribute("href");

if(id.startsWith("#")){

e.preventDefault();

document.querySelector(id).scrollIntoView({

behavior:"smooth"

});

}

});

});


// ===========================================
// SCROLL REVEAL
// ===========================================

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},

{

threshold:0.15

});

document.querySelectorAll(

".hero,.why-card,.subject-card,.cta-banner,.contact-section,.footer"

).forEach(el=>{

el.classList.add("hidden");

observer.observe(el);

});


// ===========================================
// CARD HOVER EFFECT
// ===========================================

document.querySelectorAll(".why-card,.subject-card").forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-10px)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px)";

});

});


// ===========================================
// BUTTON RIPPLE EFFECT
// ===========================================

document.querySelectorAll("button,.nav-btn,.primary-btn,.secondary-btn,.cta-btn").forEach(btn=>{

btn.addEventListener("click",function(e){

const ripple=document.createElement("span");

const rect=this.getBoundingClientRect();

const size=Math.max(rect.width,rect.height);

ripple.style.width=size+"px";
ripple.style.height=size+"px";
ripple.style.position="absolute";
ripple.style.left=(e.clientX-rect.left-size/2)+"px";
ripple.style.top=(e.clientY-rect.top-size/2)+"px";
ripple.style.borderRadius="50%";
ripple.style.background="rgba(255,255,255,.4)";
ripple.style.pointerEvents="none";
ripple.style.transform="scale(0)";
ripple.style.transition=".6s";

this.style.position="relative";
this.style.overflow="hidden";

this.appendChild(ripple);

setTimeout(()=>{

ripple.style.transform="scale(4)";
ripple.style.opacity="0";

},10);

setTimeout(()=>{

ripple.remove();

},600);

});

});


// ===========================================
// PRELOADER FINISH
// ===========================================

window.addEventListener("load",()=>{

document.body.classList.add("loaded");

});


// ===========================================
// END
// ===========================================


/*=====================================
      GURUKIRPA ACADEMY
      PREMIUM WEBSITE JS
======================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*==========================
        MOBILE MENU
    ==========================*/

    const menuBtn = document.querySelector(".menu-btn");
    const navbar = document.querySelector(".navbar");

    if(menuBtn && navbar){

        menuBtn.addEventListener("click",()=>{

            navbar.classList.toggle("active");

        });

    }

    /*==========================
        HEADER SCROLL EFFECT
    ==========================*/

    const header=document.querySelector(".header");

    window.addEventListener("scroll",()=>{

        if(window.scrollY>40){

            header.style.boxShadow="0 10px 35px rgba(0,0,0,.08)";
            header.style.background="rgba(255,255,255,.98)";

        }else{

            header.style.boxShadow="none";
            header.style.background="rgba(255,255,255,.94)";

        }

    });

    /*==========================
        SCROLL REVEAL
    ==========================*/

    const revealItems=document.querySelectorAll(
        ".hero-left,.section-title,.why-card,.subject-card,.cta-content,.contact-info,.contact-form,.footer-container,.footer-bottom,.marquee"
    );

    revealItems.forEach(item=>{

        item.style.opacity="0";
        item.style.transform="translateY(60px)";
        item.style.transition="all .8s cubic-bezier(.2,.8,.2,1)";

    });

    const reveal=()=>{

        revealItems.forEach(item=>{

            const top=item.getBoundingClientRect().top;

            if(top<window.innerHeight-80){

                item.style.opacity="1";
                item.style.transform="translateY(0)";

            }

        });

    }

    reveal();

    window.addEventListener("scroll",reveal);

    /*==========================
      STAGGER CARD ANIMATION
    ==========================*/

    const cards=document.querySelectorAll(".why-card,.subject-card");

    cards.forEach((card,index)=>{

        card.style.transitionDelay=(index*80)+"ms";

    });

    /*==========================
      FLOATING CTA
    ==========================*/

    const cta=document.querySelector(".cta-content");

    if(cta){

        let direction=1;

        setInterval(()=>{

            cta.style.transform=`translateY(${direction*5}px)`;

            direction*=-1;

        },2200);

    }

    /*==========================
      MAGNETIC BUTTONS
    ==========================*/

    document.querySelectorAll(".primary-btn,.secondary-btn,.nav-btn,.cta-btn,.contact-form button").forEach(btn=>{

        btn.addEventListener("mousemove",(e)=>{

            const rect=btn.getBoundingClientRect();

            const x=e.clientX-rect.left-rect.width/2;

            const y=e.clientY-rect.top-rect.height/2;

            btn.style.transform=`translate(${x*0.15}px,${y*0.15}px)`;

        });

        btn.addEventListener("mouseleave",()=>{

            btn.style.transform="translate(0,0)";

        });

    });

    /*==========================
      SMOOTH SECTION SCROLL
    ==========================*/

    document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

        anchor.addEventListener("click",function(e){

            e.preventDefault();

            const target=document.querySelector(this.getAttribute("href"));

            if(target){

                target.scrollIntoView({

                    behavior:"smooth"

                });

            }

        });

    });

    /*==========================
        CONTACT LINKS
    ==========================*/

    const phone="9415959054";

    const whatsapp="919415959054";

    const message=encodeURIComponent(
        "Hello New Gurukirpa Academy! I would like to know more about your coaching classes."
    );

    /* Phone */

    document.querySelectorAll(".phone-link").forEach(el=>{

        el.addEventListener("click",()=>{

            window.location.href=`tel:${phone}`;

        });

    });

    /* WhatsApp */

    document.querySelectorAll(".whatsapp-link").forEach(el=>{

        el.addEventListener("click",()=>{

            window.open(
                `https://wa.me/${whatsapp}?text=${message}`,
                "_blank"
            );

        });

    });

    /* Location */

    document.querySelectorAll(".location-link").forEach(el=>{

        el.addEventListener("click",()=>{

            window.open(
                "https://maps.google.com/?q=Thapak+Bagh+Jhansi",
                "_blank"
            );

        });

    });

    /*==========================
      CONTACT FORM
    ==========================*/

    const form=document.getElementById("enquiryForm");

    if(form){

        form.addEventListener("submit",(e)=>{

            e.preventDefault();

            const name=document.getElementById("name").value;

            const email=document.getElementById("email").value;

            const msg=document.getElementById("message").value;

            const text=`Hello New Gurukirpa Academy!

Name : ${name}

Email : ${email}

Message :
${msg}`;

            window.open(

                `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`,

                "_blank"

            );

            form.reset();

        });

    }

});