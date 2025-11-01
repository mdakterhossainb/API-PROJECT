function CALCULATOR(params) {
    const billamount = parseFloat(document.getElementById("billamount").value);
    const tippercentage = document.getElementById("tippercentage").value;
    if (isNaN(billamount) || isNaN(tippercentage)) {
        document.querySelector(".RESULT").textContent = "please give a number";
        return;
    }
    const tipamount = (billamount * tippercentage) / 100;
    const totalamount = billamount + tipamount;
    document.querySelector(".RESULT").innerHTML = `
    <h1>tip amount : $ ${tipamount} </h1> 
    <h1>total amount : $ ${totalamount} </h1>  `;
}
