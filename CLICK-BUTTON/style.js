const counter = document.querySelector(".counter");
const plus = document.querySelector(".plus");
const minus = document.querySelector(".minus");
let count = 0;
function ddd(value) {
    count = count + value;
    counter.textContent = count;
    if (count >= 10) {
        plus.setAttribute("disabled", true);
    } else {
        plus.removeAttribute("disabled", false);
    }
    //minus btn

    if (count <= 0) {
        minus.setAttribute("disabled", true);
    } else {
        minus.removeAttribute("disabled", false);
    }
}
plus.addEventListener("click", () => {
    ddd(1);
});
minus.addEventListener("click", () => {
    ddd(-1);
});
