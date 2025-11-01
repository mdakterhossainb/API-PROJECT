let currentindex = 0;
const showslide = (index) => {
    const slides = document.querySelector(".slides");
    const totalslides = slides.children.length;
    if (index >= totalslides) {
        currentindex = 0;
    } else if (index < 0) {
        currentindex = totalslides - 1;
    } else {
        currentindex = index;
    }
    slides.style.transform = `translateX(${-currentindex * 100}%)`;
};
const nextslide = () => {
    showslide(currentindex + 1);
};
const prevslide = () => {
    showslide(currentindex - 1);
};
