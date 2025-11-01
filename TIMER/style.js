const timerdisplay = document.querySelector(".timer");
const start = document.querySelector(".start");
const stop = document.querySelector(".stop");
const starttimer = (duration) => {
    let timer = duration;
    const timerInterval = setInterval(() => {
        const minute = parseInt(timer / 60, 10);
        const second = parseInt(timer % 60, 10);

        timerdisplay.textContent = minute + ":" + second;
        if (--timer < 0) {
            clearInterval(timerInterval);
            timerdisplay.textContent = "breath out";
        }
    }, 2000);
};
start.addEventListener("click", () => {
    const timeleft = 710;
    starttimer(timeleft);
});
stop.addEventListener("click", () => {
    console.log("this is stop");
});
