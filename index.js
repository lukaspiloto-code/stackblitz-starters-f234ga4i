// Inicializando as variáveis
let notas = [];
let soma = 0;
let maiorNota = -Infinity;
let menorNota = Infinity;
let alunosAcimaDaMediaSete = 0;

// Loop para solicitar a nota de 10 alunos
for (let i = 1; i <= 10; i++) {
    let nota = parseFloat(prompt(`Digite a nota do aluno ${i}:`));
    
    // Validação simples para garantir que o usuário digitou um número válido
    while (isNaN(nota) || nota < 0 || nota > 10) {
        nota = parseFloat(prompt(`Nota inválida! Digite uma nota entre 0 e 10 para o aluno ${i}:`));
    }

    notas.push(nota);
    soma += nota;

    // Verifica a maior e a menor nota
    if (nota > maiorNota) maiorNota = nota;
    if (nota < menorNota) menorNota = nota;

    // Conta quantos alunos ficaram acima da média 7
    if (nota >= 7) {
        alunosAcimaDaMediaSete++;
    }
}

// Calcula a média da turma
let mediaTurma = soma / 10;

// Exibe os resultados no console do StackBlitz
console.log("--- RESULTADOS DA TURMA ---");
console.log(`Média da turma: ${mediaTurma.toFixed(2)}`);
console.log(`Maior nota: ${maiorNota}`);
console.log(`Menor nota: ${menorNota}`);
console.log(`Alunos com nota 7 ou superior: ${alunosAcimaDaMediaSete}`);

// Também exibe um alerta na tela
alert(`Resultados:\n• Média da Turma: ${mediaTurma.toFixed(2)}\n• Maior Nota: ${maiorNota}\n• Menor Nota: ${menorNota}\n• Alunos acima da média 7: ${alunosAcimaDaMediaSete}`);
