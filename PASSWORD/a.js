// function GENERATEPASSWORD() {
//     const lengthpass = document.querySelector(".lengthpass").value;

//     const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=``~";
//     let randompassword = "";
//     for (let i = 0; i < lengthpass; i++) {
//         const randomIndex = Math.round(Math.random() * charset.length);

//         const randomchar = charset[randomIndex];
//         randompassword += randomchar;
//     }
//     document.querySelector(".showpass").textContent = randompassword;
// }
// function GENERATEPASSWORD() {
//     const lengthpass = document.getElementById("lengthpass").value;
//     const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=``~";

//     let randompassword = "";
//     for (let i = 0; i < lengthpass; i++) {
//         const randomIndex = Math.round(Math.random() * charset.length);

//         const randomchar = charset[randomIndex];
//         randompassword += randomchar;
//     }
//     document.querySelector(".showpass").textContent = randompassword;
// }
function GENERATEPASSWORD() {
    const lengthpass = document.querySelector(".lengthpass").value;

    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=``~";
    let randompassword = "";
    for (let i = 0; i < lengthpass; i++) {
        const randomIndex = Math.round(Math.random() * charset.length);
        const randomchar = charset[randomIndex];
        randompassword += randomchar;
    }
    document.querySelector(".showpass").textContent = randompassword;
}
