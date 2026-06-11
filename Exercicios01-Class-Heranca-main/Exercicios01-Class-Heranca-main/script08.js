class Animal {
    constructor(animal) {
        this.nomeAnimal = animal
    }

    Animais(){
        console.log("Esse é o " + this.nomeAnimal)
    } 
}

const animal01 = new Animal("Cachorro")
const animal02 = new Animal("Gato")
const animal03 = new Animal("Pássaro")
animal01.Animais()
animal02.Animais()
animal03.Animais()
