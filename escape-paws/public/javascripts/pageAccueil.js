"use strict"

    const music = document.getElementById("bg-music");
    music.volume = 0.5;

    document.getElementById("startbtn").addEventListener("click", () => {
    // mémorise que le son est autorisé
    localStorage.setItem("musicAllowed", "true");

    // lance le son
    music.play();

    // redirection
    window.location.href = "login";
});