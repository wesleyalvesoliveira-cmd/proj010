const vetorNumeros = new Array(10);

// Solicitando os 10 números ao usuário
for (let i = 0; i < 10; i++) {
    vetorNumeros[i] = parseInt(prompt(`Digite o ${i + 1}º número:`));
}

// Solicitando o número a ser pesquisado
const numeroPesquisado = parseInt(prompt("Digite um número para verificar quantas vezes ele aparece:"));
let contador = 0;

// Verificando as ocorrências manualmente
for (let i = 0; i < 10; i++) {
    if (vetorNumeros[i] === numeroPesquisado) {
    contador++;
    }
}

// Exibindo o resultado
console.log("Vetor digitado:", vetorNumeros);
console.log(`O número ${numeroPesquisado} aparece ${contador} vez(es) no vetor.`);