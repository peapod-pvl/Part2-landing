//burger-menu

const nav =document.querySelector("nav");
const burger=document.querySelector("nav .btn-menu i");
const body=document.querySelector("body");

burger.addEventListener("click",function(){
    nav.classList.toggle("active");
    if(nav.classList.contains("active")){
        burger.classList.remove("fa-bars");
        burger.classList.add("fa-xmark");
        body.style.overflow="hidden";
    }else{
        burger.classList.remove("fa-xmark");
        burger.classList.add("fa-bars");
        body.style.overflow="auto";
    }
});

// scrollTop

const scrollTop=document.querySelector(".scrollTop");
const win=document.querySelector("body");

window.onscroll=function(){
    if(window.scrollY>window.innerHeight){
        scrollTop.style.opacity="1";
    }else if(window.scrollY<700){
        scrollTop.style.opacity="0";
    }
};

scrollTop.onclick=function(){
    window.scrollTo({
        top:0,
        left:0,
        behavior:"smooth",
    });
};

//menu-links

const menuLinks=document.querySelectorAll(".nav__menu-link");

for(let a=0; a<menuLinks.length; a++){
    menuLinks[a].onclick=function(){
        if (nav.classList.contains("active")){
            nav.classList.toggle("active");
            body.style.overflow="auto";
            burger.classList.remove("fa-xmark");
            burger.classList.add("fa-bars");
        }
    }
}

// switch theme

const switchBox = document.querySelector("#switch");
const logo = document.querySelector(".header__logo-img");
let localStoragetheme = localStorage.getItem('theme');

const setTheme = () => {
    localStoragetheme === 'dark'? setDark() : setLight();
} 


const setDark = () => {
    body.classList.replace('light','dark');
    switchBox.checked = true;
    localStorage.setItem('theme', 'dark');
    logo.src = "img/logo2.svg";
}
const setLight = () => {
    body.classList.replace('dark','light');
    switchBox.checked = false;
    localStorage.setItem('theme', 'light');
    logo.src = "img/logo.svg";
}

setTheme();

switchBox.addEventListener('click',() => {
    return switchBox.checked ? setDark() : setLight()
});


// Анымацыя плавної появи при прокрутці сторінки
document.addEventListener("DOMContentLoaded", () => {
    const options = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2,
    };

    const handleIntersect = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    };

    const observer = new IntersectionObserver(handleIntersect, options);

    const elements = document.querySelectorAll('.fade-element');

    elements.forEach(el => observer.observe(el));
});
