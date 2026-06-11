class Contador{
    constructor(){
        this.valor = 0;
    }

    incrementar(){
        this.valor ++
    }

    decrementar(){
        this.valor --
    }

}

const contador = new Contador();
contador.incrementar()
contador.decrementar()
console.log(contador.valor)
contador.incrementar()
contador.incrementar()
console.log(contador.valor)