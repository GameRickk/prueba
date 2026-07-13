document.addEventListener("DOMContentLoaded", () => {


    /* ========================= */
    /* HEADER AL HACER SCROLL */
    /* ========================= */

    const header = document.querySelector(".header");


    window.addEventListener("scroll", () => {

        if(window.scrollY > 80){

            header.classList.add("scrolled");

        }else{

            header.classList.remove("scrolled");

        }

    });



    /* ========================= */
    /* ANIMACIONES AL SCROLL */
    /* ========================= */

    const elementos = document.querySelectorAll(
        ".card, .nosotros-imagen, .nosotros-texto, .contacto"
    );


    const observer = new IntersectionObserver((entradas) => {


        entradas.forEach((entrada)=>{


            if(entrada.isIntersecting){

                entrada.target.classList.add("mostrar");

            }


        });


    },{
        threshold:0.15
    });



    elementos.forEach((elemento)=>{

        elemento.classList.add("oculto");

        observer.observe(elemento);

    });



    /* ========================= */
    /* SCROLL SUAVE EN MENU */
    /* ========================= */

    const enlaces = document.querySelectorAll(
        'a[href^="#"]'
    );


    enlaces.forEach((enlace)=>{


        enlace.addEventListener("click",(e)=>{


            const destino = document.querySelector(
                enlace.getAttribute("href")
            );


            if(destino){

                e.preventDefault();

                destino.scrollIntoView({

                    behavior:"smooth"

                });

            }


        });


    });


});