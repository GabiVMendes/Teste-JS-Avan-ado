export function detalhesPrato(prato){
    //chamando a div que vai receber os detalhes do prato
    const detalhesPratoDiv = document.getElementById("detalhes-prato"); 

    //criando a div com os detalhes do prato
    detalhesPratoDiv.innerHTML = `
        <h2>${prato.produto}</h2>
        <img src="${prato.imagem}" alt="${prato.produto}">
        <p>${prato.produto}</p>
        <p>${prato.descricao}</p>
    `;
};


