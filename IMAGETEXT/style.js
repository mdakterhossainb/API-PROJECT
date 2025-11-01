const extracttext = () => {
    const fileinput = document.querySelector(".imageinput");
    const fileoutput = document.querySelector(".output");
    const imagefile = fileinput.files[0];
    if (!imagefile) {
        fileoutput.textContent = "please select an images";
        return;
    }
};
