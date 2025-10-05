import Prato from "./Prato/Prato.js";
import { cardapio } from "./Cardápio/Cardapio.js";
import { detalhesPrato } from "./Detalhes/detalhes.js";

const apiUrl = "https://tech4japa.fly.dev/produtos";

const pegarPratos = async () => {
    const response = await fetch(apiUrl);
    const pratosJSON = await response.json();

    // filtra apenas os pratos do Kyoto Sushi
    const pratosKyoto = pratosJSON.filter(prato => prato.nome === "GabiV");

    return pratosKyoto.map(prato =>
        new Prato(prato.id, prato.nome, prato.restaurante, prato.imagem, prato.produto, prato.descricao)
    );
};

const pegarPratosPorId = async (id) => {
    const response = await fetch(`${apiUrl}/${id}`);
    const prato = await response.json();

    if (prato.nome === "GabiV") {
        return new Prato(prato.id, prato.nome, prato.restaurante, prato.imagem, prato.produto, prato.descricao);
    }
    return null;
};

// Se for a página do cardápio
if (document.getElementById("Produtos")) {
    document.getElementById("carregando").innerText = "Carregando cardápio...";
    const pratos = await pegarPratos();
    cardapio(pratos);
    document.getElementById("carregando").innerText = "";
}

// Se for a página de detalhes
if (document.getElementById("detalhes-prato")) {
    document.getElementById("carregando").innerText = "Carregando prato...";
    const URLParametros = new URLSearchParams(window.location.search);
    const idPrato = URLParametros.get("pratoId");
    const prato = await pegarPratosPorId(idPrato);

    if (prato) detalhesPrato(prato);
    document.getElementById("carregando").innerText = "";
}

if (document.getElementById("promocoes")){
    const email = document.getElementById("email");
    const botao = document.getElementById("inscrever");
    const TrmUso = document.getElementById("termosdeuso");
    const termosdeusoValue = TrmUso.checked;
    botao.addEventListener("click", () => {
        const emailValor = email.value;
        if (emailValoe === "" || !emailValor.includes("@.") || emailValor.length < 10){
            alert("Por favor, insira um e-mail válido.");
        } else if (!termosdeusoValue){
            alert("Por favor, aceite os termos de uso.");
        } else {
            alert("Inscrição realizada com sucesso!");
        }
    });   
}
