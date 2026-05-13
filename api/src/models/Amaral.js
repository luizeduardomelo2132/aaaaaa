const mongoose = require('mpngoose'); // importa biblioteca

const Amaral = mongoose.model("Produto", {
    nome: String,
    preco: Number,
    descricao: String
});

module.exports = Amaral;