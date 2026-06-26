let somaNotas = 0;
let maiorNota = -Infinity;
let menorNota = Infinity;
let alunosAcimaSete = 0;

for (let i = 1; i <= 10; i++) {
    let nota = parseFloat(prompt(`Digite a nota do aluno ${i}:`));
    
    somaNotas += nota;
    
    if (nota > maiorNota) maiorNota = nota;
    if (nota < menorNota) menorNota = nota;
    if (nota > 7) alunosAcimaSete++;
}

let mediaTurma = somaNotas / 10;

let tempInicial = parseInt(prompt("Digite a temperatura inicial (Celsius):"));
let tempFinal = parseInt(prompt("Digite a temperatura final (Celsius):"));

console.log("Celsius | Fahrenheit");
console.log("--------------------");

for (let c = tempInicial; c <= tempFinal; c++) {
    let f = (c * 9/5) + 32;
    console.log(`${c}°C     | ${f.toFixed(1)}°F`);
}

let totalAno = 0;
let maiorVenda = -Infinity;
let menorVenda = Infinity;
let mesMaior = 0;
let mesMenor = 0;

for (let mes = 1; mes <= 12; mes++) {
    let venda = parseFloat(prompt(`Digite o valor vendido no mês ${mes}:`));
    
    totalAno += venda;
    
    if (venda > maiorVenda) {
        maiorVenda = venda;
        mesMaior = mes;
    }
    if (venda < menorVenda) {
        menorVenda = venda;
        mesMenor = mes;
    }
}

let mediaMensal = totalAno / 12;

console.log(`Total vendido no ano: R$ ${totalAno.toFixed(2)}`);
console.log(`Média mensal: R$ ${mediaMensal.toFixed(2)}`);
console.log(`Mês com maior venda: Mês ${mesMaior} (R$ ${maiorVenda.toFixed(2)})`);
console.log(`Mês com menor venda: Mês ${mesMenor} (R$ ${menorVenda.toFixed(2)})`);

let saldo = 2000;
let opcao = "";

while (opcao !== "3") {
    opcao = prompt(`Saldo Atual: R$ ${saldo.toFixed(2)}\n1. Sacar\n2. Depositar\n3. Sair\nEscolha uma opção:`);
    
    if (opcao === "1") {
        let saque = parseFloat(prompt("Digite o valor do saque:"));
        if (saque > saldo) {
            alert("Operação negada: Saldo insuficiente.");
        } else if (saque <= 0) {
            alert("Valor inválido.");
        } else {
            saldo -= saque;
            alert("Saque realizado com sucesso!");
        }
    } else if (opcao === "2") {
        let deposito = parseFloat(prompt("Digite o valor do depósito:"));
        if (deposito > 0) {
            saldo += deposito;
            alert("Depósito realizado com sucesso!");
        } else {
            alert("Valor inválido.");
        }
    } else if (opcao !== "3") {
        alert("Opção inválida.");
    }
}
alert("Sistema encerrado.");

let totalProdutosCadastrados = 0;
let somaEstoqueItens = 0;
let maiorQuantidade = -Infinity;
let produtoMaiorQtd = "";

let nome = prompt("Digite o nome do produto (ou 'FIM' para encerrar):");

while (nome.toUpperCase() !== "FIM") {
    let qtd = parseInt(prompt(`Digite a quantidade recebida de ${nome}:`));
    
    totalProdutosCadastrados++;
    somaEstoqueItens += qtd;
    
    if (qtd > maiorQuantidade) {
        maiorQuantidade = qtd;
        produtoMaiorQtd = nome;
    }
    
    nome = prompt("Digite o nome do próximo produto (ou 'FIM' para encerrar):");
}

console.log(`Quantidade total de produtos cadastrados: ${totalProdutosCadastrados}`);
console.log(`Soma total de itens no estoque: ${somaEstoqueItens}`);
if (totalProdutosCadastrados > 0) {
    console.log(`Produto com maior quantidade recebida: ${produtoMaiorQtd} (${maiorQuantidade} unidades)`);
}

const senhaCorreta = "1234";
let tentativas = 0;
let senhaDigitada = "";
let acessoLiberado = false;

do {
    senhaDigitada = prompt("Digite a sua senha:");
    tentativas++;
    
    if (senhaDigitada === senhaCorreta) {
        acessoLiberado = true;
        break;
    } else {
        alert(`Senha incorreta! Você tem mais ${3 - tentativas} tentativa(s).`);
    }
} while (tentativas < 3);

if (acessoLiberado) {
    console.log("Acesso liberado");
} else {
    console.log("Conta bloqueada");
}

const senhaCorreta = "1234";
let tentativas = 0;
let senhaDigitada = "";
let acessoLiberado = false;

do {
    senhaDigitada = prompt("Digite a sua senha:");
    tentativas++;
    
    if (senhaDigitada === senhaCorreta) {
        acessoLiberado = true;
        break;
    } else {
        alert(`Senha incorreta! Você tem mais ${3 - tentativas} tentativa(s).`);
    }
} while (tentativas < 3);

if (acessoLiberado) {
    console.log("Acesso liberado");
} else {
    console.log("Conta bloqueada");
}

let qtdProdutos = 0;
let somaPrecos = 0;
let precoMaisCaro = -Infinity;
let precoMaisBarato = Infinity;
let prodMaisCaro = "";
let prodMaisBarato = "";
let continuar = "";

do {
    let nome = prompt("Digite o nome do produto:");
    let preco = parseFloat(prompt(`Digite o preço de ${nome}:`));
    
    qtdProdutos++;
    somaPrecos += preco;
    
    if (preco > precoMaisCaro) {
        precoMaisCaro = preco;
        prodMaisCaro = nome;
    }
    if (preco < precoMaisBarato) {
        precoMaisBarato = preco;
        prodMaisBarato = nome;
    }
    
    do {
        continuar = prompt("Deseja cadastrar outro produto? (S/N)").toUpperCase();
    } while (continuar !== "S" && continuar !== "N");

} while (continuar === "S");

let precoMedio = somaPrecos / qtdProdutos;

console.log(`Quantidade de produtos cadastrados: ${qtdProdutos}`);
console.log(`Valor médio dos produtos: R$ ${precoMedio.toFixed(2)}`);
console.log(`Produto mais caro: ${prodMaisCaro} (R$ ${precoMaisCaro.toFixed(2)})`);
console.log(`Produto mais barato: ${prodMaisBarato} (R$ ${precoMaisBarato.toFixed(2)})`);

let totalVoltas = 0;
let somaTempos = 0;
let melhorTempo = Infinity;
let piorTempo = -Infinity;
let resposta = "";

do {
    totalVoltas++;
    let tempo = parseFloat(prompt(`Digite o tempo da volta ${totalVoltas} (em segundos):`));
    
    somaTempos += tempo;
    
    if (tempo < melhorTempo) melhorTempo = tempo; // Menor tempo = melhor desempenho
    if (tempo > piorTempo) piorTempo = tempo;     // Maior tempo = pior desempenho
    
    do {
        resposta = prompt("Registrar outra volta? (S/N)").toUpperCase();
    } while (resposta !== "S" && resposta !== "N");

} while (resposta === "S");

let tempoMedio = somaTempos / totalVoltas;

console.log(`Número total de voltas: ${totalVoltas}`);
console.log(`Melhor tempo: ${melhorTempo} segundos`);
console.log(`Pior tempo: ${piorTempo} segundos`);
console.log(`Tempo médio das voltas: ${tempoMedio.toFixed(2)} segundos`);