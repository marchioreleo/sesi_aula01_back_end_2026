const produtos = [
    { nome: 'Arroz', preco: 10.99, quantidade: 100 },
    { nome: 'Feijão', preco: 5.49, quantidade: 200 },
    { nome: 'Linguiça', preco: 20.00, quantidade: 50 },
    { nome: 'Farofa', preco: 15.75, quantidade: 75 },
    { nome: 'Estrato Nuclear', preco: 8.99, quantidade: 150 },
];
produtos.forEach(produto => {
    console.log(`Nome: ${produto.nome}, Preço: R$${produto.preco.toFixed(2)}, Quantidade: ${produto.quantidade}`);
    console.log(`Valor Total: R$${(produto.preco * produto.quantidade).toFixed(2)}\n`);
});