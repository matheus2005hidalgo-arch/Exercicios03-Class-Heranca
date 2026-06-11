class Livro {
    constructor(titulo, autor) {
        this.tituloLivro = titulo;
        this.nomeDoAutor = autor;

    }
}

const livro01 = new Livro("Madeira molhada" , "Jailson") 
const livro02 = new Livro("Agua mole e pedra dura", "Pedro Alvares Cabral")

console.log("Titulo do Livro: " + livro01.tituloLivro + ", de: " + livro01.nomeDoAutor)
console.log("Titulo do Livro: " + livro02.tituloLivro + ", de: " + livro02.nomeDoAutor)