const reveals = document.querySelectorAll(".reveal");


function revealOnScroll() {

    for (let i = 0; i < reveals.length; i++) {

        let windowHeight = window.innerHeight;

        let elementTop = reveals[i].getBoundingClientRect().top;

        let elementVisible = 100;


        if (elementTop < windowHeight - elementVisible) {

            reveals[i].classList.add("active");

        }

    }

}


window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

const topBtn = document.getElementById("topBtn");


window.addEventListener("scroll", function(){

    if(window.scrollY > 500){

        topBtn.style.display = "block";

    }

    else{

        topBtn.style.display = "none";

    }

});



topBtn.addEventListener("click", function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

const header = document.querySelector("header");


window.addEventListener("scroll", function(){


    if(window.scrollY > 50){


        header.style.background =
        "rgba(0,0,0,0.75)";


    }

    else{


        header.style.background =
        "rgba(0,0,0,0.25)";


    }


});

const menuLinks = document.querySelectorAll("nav a");


menuLinks.forEach(link => {


    link.addEventListener("click", function(){


        window.scrollTo({

            behavior:"smooth"

        });


    });


});