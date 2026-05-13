import { useState } from "react";

export default function Listaprodutos(){

    const [produtos, setProdutos] useState([
        {
            nome: "Subnautica 2",
            preco: 111,
            decricao: "pre-venda"
        }
    ])

    return(
        <h1>Lista Produtos</h1>
    )
}