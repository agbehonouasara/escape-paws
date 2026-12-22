"use strict"
window.addEventListener("DOMContentLoaded", () => {
    const music = document.getElementById("bg-music");

    if (!music) return; // sécurité si la page n'a pas d'audio

    if (localStorage.getItem("musicAllowed") === "true") {
        music.volume = 0.5;
        music.play().catch(() => {});
    }
});
