/* class Lampada {
    constructor(ligada) {
        this.lampadaLigada = ligada
    }

    ligarLampada() {
        (this.lampadaLigada === true)
            ? console.log("Lâmpada ligada")
            : console.log("Lâmpada desligada")
    }
}

const lampada01 = new Lampada(false)

lampada01.ligarLampada() */

class Lampada {
    constructor(ligada) {
        this.lampadaLigada = ligada
    }

    ligarLampada(){
        console.log("Lâmpada ligada")
    }

    desligarLampada(){
        console.log("Lâmpada desligada")
    }
}

const lampada01 = new Lampada()

lampada01.ligarLampada()
lampada01.desligarLampada()
lampada01.ligarLampada()
lampada01.desligarLampada()