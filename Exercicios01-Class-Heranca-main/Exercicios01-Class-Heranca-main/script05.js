class Produto{
    constructor(valor, desconto, porcentagem){
    this.valorProduto = valor
    this.valorDesconto = desconto
    this.valorPorcentagem = desconto / 100 * valor
    }

    aplicarDesconto(){
        console.log("Produto com desconto: " + (produto01.valorProduto - produto01.valorPorcentagem))
    }
}

const produto01 = new Produto(1000, 5)
produto01.aplicarDesconto()