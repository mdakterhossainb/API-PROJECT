let currentinput = "";
let operator = "";
let firstvalue = "";
function appendnumber(num) {
    currentinput = currentinput + num;
    document.getElementById("display").value = currentinput;
}
function setoperator(op) {
    if (currentinput === "") return;
    firstvalue = currentinput;
    operator = op;
    currentinput == "";
    {
    }
}
function calculate() {}
