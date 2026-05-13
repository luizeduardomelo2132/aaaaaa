const Amaral = require('../models/Produto');

class AmaralController {
    static async create(req, res) {
        try {
            const { nome, preco, descricao } = req.body;
            if (!nome || !preco || !descricao) {
                return res.status(400).json({ message: "Dados inválidos." });
            }

            const amaralData = { nome, preco, descricao };
            const newAmaral = await Amaral.create(amaralData);
            return res.status(201).json({ message: 'Amaral criado com sucesso', data: newAmaral });

        } catch (error) {
            return res.status(500).json({ message: 'Erro ao criar produto', error: error.message });
        }
    }

    static async getAll(req, res) {
        try {
            const amarals = await Amaral.find();
            return res.status(200).json({ data: amarals });
        } catch (error) {
            return res.status(500).json({ message: 'Erro ao encontrar produtos', error: error.message });
        }
    }

    static async getById(req, res) {
        try {
            const { id } = req.params;
            const amaral = await Amaral.findById(id);
            if (!amaral) {
                return res.status(404).json({ message: 'Amaral não encontrado' });
            }
            return res.status(200).json({ data: amaral });
        } catch (error) {
            return res.status(500).json({ message: 'Erro ao encontrar produto', error: error.message });
        }
    }

    static async update(req, res) {
        try {
            const { id } = req.params;
            const { nome, preco, descricao } = req.body;
            const updatedData = { nome, preco, descricao };
            const updatedProduct = await Amaral.findByIdAndUpdate(id, updatedData, { new: true });
            if (!updatedProduct) {
                return res.status(404).json({ message: 'Produto não encontrado' });
            }
            return res.status(200).json({ message: 'Produto atualizado com sucesso', data: updatedProduct });
        } catch (error) {
            return res.status(500).json({ message: 'Erro ao atualizar produto', error: error.message });
        }
    }

    static async delete(req, res) {
        try {
            const { id } = req.params;
            const deletedProduct = await Amaral.findByIdAndDelete(id);
            if (!deletedProduct) {
                return res.status(404).json({ message: 'Produto não encontrado' });
            }
            return res.status(200).json({ message: 'Produto deletado com sucesso' });
        } catch (error) {
            return res.status(500).json({ message: 'Erro ao deletar produto', error: error.message });
        }
    }
}

module.exports = AmaralController;