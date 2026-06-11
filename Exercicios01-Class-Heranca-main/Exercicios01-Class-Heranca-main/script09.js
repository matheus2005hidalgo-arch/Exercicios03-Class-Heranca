class Filme {
    constructor(titulo, anoLancamento) {
        this.tituloFilme = titulo
        this.LancamentoFilme = anoLancamento
    }

    verificarLancamento(){
        (this.LancamentoFilme <= 10) 
        ? console.log(this.tituloFilme + " - lançado nos ultimos 10 anos")
        : console.log(this.tituloFilme + " - lançado há mais de 10 anos")
    }
}

const filme01 = new Filme("Shark Boy e Lava Girl", 30)
const filme02 = new Filme("O Telefone Preto 2", 2)
const filme03 = new Filme("Vingadores Guerra Infinita", 10)

filme01.verificarLancamento()
filme02.verificarLancamento()
filme03.verificarLancamento()