"use strict"
const anim = document.querySelector(".credits")
    const btnReplay = document.getElementById("btn")
    btnReplay.classList.add("hidden")

    anim.addEventListener('animationend',() => {
        btnReplay.classList.remove("hidden");
    }, {once:true} )

    
    btnReplay.addEventListener("click",() => {
        window.location.href = "/pageAccueil"
    })
