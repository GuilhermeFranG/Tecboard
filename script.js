var imgLogo = document.getElementById('tec-logo');
var modeImg = document.getElementById('mode-img');
var modeBtn = document.getElementById('mode-btn');
var demoBtn = document.getElementById('demo-btn');
var mainTitle = document.getElementById('main-title');
var titleStrong = document.querySelector('.title-strong');
var mainText = document.getElementById('main-text');
var body = document.body;

let lightMode = false;

modeBtn.addEventListener('click', function () {
    if (!lightMode) {
        imgLogo.src = "imgs/logo-tecboard-light.png";
        modeImg.src = "imgs/darkmode-button.png";
        modeBtn.style.backgroundColor = "var(--fundo-light)";
        body.style.color = "var(--preto-grafite)";
        body.style.backgroundColor = "var(--fundo-light)";
        demoBtn.classList.remove('dark-demo');
        demoBtn.classList.add('light-demo');
        mainTitle.classList.remove('h1-dark');
        mainTitle.classList.add('h1-light');
        titleStrong.classList.remove('strong-dark');
        titleStrong.classList.add('strong-light');
        mainText.style.textShadow = "10px 10px 30px var(--ciano-destaque)";

        lightMode = true;
    } else {
        imgLogo.src = "imgs/logo-tecboard-dark.png";
        modeImg.src = "imgs/lightmode-button.png";
        modeBtn.style.backgroundColor = "var(--fundo-dark)";
        body.style.color = "var(--fundo-light)";
        body.style.backgroundColor = "var(--fundo-dark)"
        demoBtn.classList.remove('light-demo');
        demoBtn.classList.add('dark-demo');
        mainTitle.classList.remove('h1-light');
        mainTitle.classList.add('h1-dark');
        titleStrong.classList.remove('strong-light');
        titleStrong.classList.add('strong-dark');
        mainText.style.textShadow = "10px 10px 30px var(--amarelo-destaque)";

        lightMode = false;
    }
})

var celularesImg = document.getElementById("main-img");

if (window.innerWidth <= 375) {
    celularesImg.src = "imgs/celulares-moblie.png";
}