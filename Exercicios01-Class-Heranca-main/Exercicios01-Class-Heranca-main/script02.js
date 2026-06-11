class Saudacao{
    constructor(nome){
        this.meuNome = nome
    }

    falar(){
        console.log("Olá, meu nome é: " + pessoa01.meuNome)
    }
}

const pessoa01 = new Saudacao("Luiz")
pessoa01.falar()