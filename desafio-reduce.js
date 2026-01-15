const produtos = [
    { nome: "Teclado", preco: 120 },
    { nome: "Mouse", preco: 40 },
    { nome: "Fone de Ouvido", preco: 85 },
    { nome: "Monitor", preco: 800 },
    { nome: "Mousepad", preco: 30 }
];

const totalCarrinho = produtos.reduce((acumulador, produto) => acumulador + produto.preco, 0);

console.log(totalCarrinho);