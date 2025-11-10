const button = document.getElementsByTagName('button');
let soemValue = true;

button[0].addEventListener("click", () => {
    if (soemValue) {
        document.body.style.backgroundColor = "lightblue";
    } else {
        document.body.style.backgroundColor = "darkcyan";
    }
    soemValue = !soemValue; 
});
