class Conversor {
    constructor(celsius) {
        this.grausCelsius = celsius
    }

    paraFahrenheit(){
        console.log("Temperatura em Fahrenheit: " + (this.grausCelsius * 9/5 + 32))
    }
}

const temperatura01 = new Conversor(25)

temperatura01.paraFahrenheit()