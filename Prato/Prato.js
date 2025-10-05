export default class Prato{
    constructor(id, nome, restaurante, imagem, produto, descricao,){
        this.id = id;
        this.nome = nome;
        this.restaurante = restaurante;
        this.imagem = imagem;
        this.produto = produto;
        this.descricao = descricao;
    }
    /*
    LojaCorreta(){
        if(this.restaurante === "Kyoto Sushi"){
            return true;
        } else{
            return false;
        }
    }*/
}