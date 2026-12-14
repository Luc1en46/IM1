/*image slider*/
const slider = document.querySelector(".slider");
const next = document.querySelector(".next");
const prev = document.querySelector(".previous");
const imgcontainer = document.querySelector(".img-container");

// Zählt nur Bilder im Haupt-Container (ignoriert Logo & mobile-Container)
const numImg = document.querySelectorAll(".img-container img").length;
let currImg = 1;
let timeoutID;

next.addEventListener("click", () => {
    currImg++;
    clearTimeout(timeoutID);
    updateImage();
});

prev.addEventListener("click", () => {
    currImg--;
    clearTimeout(timeoutID);
    updateImage();
});

function updateImage() {
    if (currImg > numImg) {
        currImg = 1;
    } else if (currImg < 1) {
        currImg = numImg;
    }

    // Berechnet bei jedem Klick die echte aktuelle Breite des Sliders
    const currentWidth = slider.clientWidth;
    imgcontainer.style.transform = `translateX(-${(currImg - 1) * currentWidth}px)`;

    timeoutID = setTimeout(() => {
        currImg++;
        updateImage();
    }, 6000);
}

// Passt die Position auch an, falls das Browserfenster verkleinert/vergrößert wird
window.addEventListener("resize", () => {
    const currentWidth = slider.clientWidth;
    imgcontainer.style.transform = `translateX(-${(currImg - 1) * currentWidth}px)`;
});

updateImage();
