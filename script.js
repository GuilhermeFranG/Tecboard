var imgLogo = document.getElementById('tec-logo');
var modeImg = document.getElementById('mode-img');
var modeBtn = document.getElementById('mode-btn');
var demoBtn = document.getElementById('demo-btn');
var body = document.body;

let lightMode = false;

modeBtn.addEventListener('click', function () {
    if (!lightMode) {
        imgLogo.src = "imgs/logo-tecboard-light.png";
        modeImg.src = "imgs/darkmode-button.png";
        modeBtn.style.backgroundColor = "var(--fundo-light)";
        body.style.color = "var(--preto-grafite)";
        body.style.backgroundColor = "var(--fundo-light)";
        demoBtn.classList.remove('dark');
        demoBtn.classList.add('light');

        lightMode = true;
    } else {
        imgLogo.src = "imgs/logo-tecboard-dark.png";
        modeImg.src = "imgs/lightmode-button.png";
        modeBtn.style.backgroundColor = "var(--fundo-dark)";
        body.style.color = "var(--fundo-light)";
        body.style.backgroundColor = "var(--fundo-dark)"
        demoBtn.classList.remove('light');
        demoBtn.classList.add('dark');

        lightMode = false;
    }
})

var celularesImg = document.getElementById("main-img");

if (window.innerWidth <= 375) {
    celularesImg.src = "imgs/celulares-moblie.png";
}