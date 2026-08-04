const titulo = document.getElementById("titulo");
const botao = document.getElementById("botao");

botao.addEventListener("click", () => {
    if (titulo.textContent === "titulo") {
        titulo.textContent = "titulo novo";
    } else {
        titulo.textContent = "titulo";
    }
});