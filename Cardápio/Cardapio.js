export function cardapio(pratos) {
    //chamando a div que vai receber os pratos
    const CardapioDiv = document.getElementById("cardapio");

    //limpando a div
    CardapioDiv.innerHTML = "";


    //criando uma div para cada prato
    pratos.forEach(prato => {
        const link = document.createElement("a");
        link.href = `Detalhes.html?pratoId=${prato.id}`;
        link.className = "cartão";

        link.innerHTML = `
            <div>
                <h3>${prato.produto}</h3>
                <img src="${prato.imagem}" alt="${prato.produto}">
                <p>${prato.produto}</p>
                <p>${prato.descricao}</p>
            </div>
        `;

        CardapioDiv.appendChild(link);
    });
}
