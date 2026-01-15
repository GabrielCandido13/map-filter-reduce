const produtos = [
    { nome: "Teclado", preco: 120 },
    { nome: "Mouse", preco: 40 },
    { nome: "Fone de Ouvido", preco: 85 },
    { nome: "Monitor", preco: 800 },
    { nome: "Mousepad", preco: 30 }
];

const produtosComDesconto = produtos.map((produto) => ({
    nome: produto.nome,
    preco: produto.preco * 0.9
}));
console.log(produtosComDesconto);