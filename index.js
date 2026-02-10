let pessoas = [];

// Carrega dados do localStorage ao abrir a página
window.onload = function () {
    const dadosSalvos = localStorage.getItem("pessoasCurtiram");

    if (dadosSalvos) {
        pessoas = JSON.parse(dadosSalvos);
        atualizarTexto();
    }
};

function curtir() {
    const input = document.getElementById("nome");
    const nome = input.value.trim();

    if (nome === "") {
        return;
    }

    if (!pessoas.includes(nome)) {
        pessoas.push(nome);
        localStorage.setItem("pessoasCurtiram", JSON.stringify(pessoas));
    }

    atualizarTexto();
    input.value = "";
}

function limpar() {
    pessoas = [];
    localStorage.removeItem("pessoasCurtiram");
    atualizarTexto();
}

function atualizarTexto() {
    const resultado = document.getElementById("resultado");

    if (pessoas.length === 0) {
        resultado.textContent = "Ninguém curtiu";
    } 
    else if (pessoas.length === 1) {
        resultado.textContent = pessoas[0] + " curtiu";
    } 
    else if (pessoas.length === 2) {
        resultado.textContent = pessoas[0] + " e " + pessoas[1] + " curtiram";
    } 
    else {
        resultado.textContent =
            pessoas[0] + ", " +
            pessoas[1] + " e mais " +
            (pessoas.length - 2) +
            " pessoas curtiram";
    }
}
