// Navbar Scroll Effect

const header = document.querySelector("header");

if(header){

    window.addEventListener("scroll", function(){

        if(window.scrollY > 50){

            header.classList.add("scrolled");

        }else{

            header.classList.remove("scrolled");

        }

    });

}



// Scroll Top Button

const scrollBtn = document.querySelector(".scroll-top");


if(scrollBtn){

    window.addEventListener("scroll", function(){

        if(window.scrollY > 300){

            scrollBtn.classList.add("show");

        }else{

            scrollBtn.classList.remove("show");

        }

    });


    scrollBtn.addEventListener("click", function(){

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}
const glow = document.querySelector(".cursor-glow");

if(glow){

    document.addEventListener("mousemove",(e)=>{

        glow.style.left = e.clientX + "px";
        glow.style.top  = e.clientY + "px";

    });

}
const textList=[
"Premium Web Development",
"Modern UI / UX Design",
"SEO & Digital Growth"
];

let i=0;
let j=0;

const typing=document.getElementById("typing");

function write(){

if(!typing) return;

if(j<textList[i].length){

typing.innerHTML+=textList[i][j];

j++;

setTimeout(write,70);

}

else{

setTimeout(remove,1500);

}

}

function remove(){

if(j>0){

typing.innerHTML=textList[i].substring(0,j-1);

j--;

setTimeout(remove,40);

}

else{

i=(i+1)%textList.length;

setTimeout(write,300);

}

}

write();