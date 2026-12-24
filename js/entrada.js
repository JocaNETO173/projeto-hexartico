const overlayTelaEntrada = document.getElementById("tela-entrada");
const overlayIntro = document.getElementById("intro");
const textoBemVindo = document.getElementById("bem-vindo");
const textoEscolha = document.getElementById("escolha");
const gradeCards = document.getElementById("cards");

let introFinalizada = false;
let timerEscolha = null;
let timerSaidaAuto = null;
const tempoIntro = 2500;

function iniciarIntro() {

    timerEscolha = setTimeout(() => { if (introFinalizada) return; textoEscolha.classList.add("visivel"); }, tempoIntro);
    timerSaidaAuto = setTimeout(() => finalizarIntro(), tempoIntro + 2500);
}

function esconderIntro() {
    overlayIntro.classList.add("escondido");
}

function mostrarCards() {
    gradeCards.style.display = "grid";

    setTimeout(() => {
        gradeCards.classList.remove("escondido");
        gradeCards.classList.add("visivel");
    }, 500)

}

function finalizarIntro() {
    if (introFinalizada) return;
    introFinalizada = true;
    esconderIntro();

    setTimeout(() => {
        overlayIntro.style.display = "none";
        mostrarCards();
    }, 800);

}

function pularIntro() {
    if (introFinalizada) return;
    clearTimeout(timerEscolha);
    clearTimeout(timerSaidaAuto);
    finalizarIntro();
}

iniciarIntro();

overlayTelaEntrada.addEventListener("click", pularIntro);
