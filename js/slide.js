const slideWrapper = document.querySelector(".slide-wrapper");
const slides = document.querySelectorAll(".slide");

let currentIndex = 0;

function changeSlide() {
    currentIndex++;

    if (currentIndex >= slides.length) {
        currentIndex = 0;
    }

    slideWrapper.style.transform =
        `translateX(-${currentIndex * 100}%)`;
}

slideWrapper.style.transition = "transform 1s ease";

setInterval(changeSlide, 5000);