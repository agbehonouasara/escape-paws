"use strict"

 let progress = 0;
    let compteur = document.getElementById("count");
    let remplissage = document.getElementById("progres");

    let temps = setInterval ( function() {
    
    progress++;

        remplissage.style.width = progress +"%";
    
        compteur.textContent = progress; 
    

    if ( progress >= 100){

clearInterval(temps)

window.location.href = "cine1"

    }
}, 30)