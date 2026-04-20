function changeGlow() {
    const images = document.querySelectorAll('.card img');
    const btn = document.querySelector('button');
    

    const afterHeresyPhotos = [
        "img/emperor_her.png",
        "img/khorn.png",
        "img/Death-Guard-Kalgaro.png",
        "img/40k_tsfaction-masthead-qtp7x9d05j.png"
    ];

    const beforeHeresyPhotos = [
        "img/Pre_heresy_emperor_s_children_by_ilqar.png",
        "img/faction-focus-world-eaters-v0-vt7ku51r61e81.png",
        "img/pre-heresy-deathguard-by-adeptus-celeng-v0-3xa65w38n6a71.png",
        "img/GUNN7FWW0AAuAVp.png"
    ];

    const isAfter = btn.textContent === "Show before heresy";

    images.forEach((img, index) => {
        img.src = isAfter ? beforeHeresyPhotos[index] : afterHeresyPhotos[index];
        img.classList.toggle('glow');
    });

    btn.textContent = isAfter ? "Show after heresy" : "Show before heresy";
}