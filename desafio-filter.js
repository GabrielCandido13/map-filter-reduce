const produtos = [
    { nome: "Teclado", preco: 120 },
    { nome: "Mouse", preco: 40 },
    { nome: "Fone de Ouvido", preco: 85 },
    { nome: "Monitor", preco: 800 },
    { nome: "Mousepad", preco: 30 }
];

const promocoes = produtos.filter((produto) => produto.preco < 100);

console.log(promocoes);