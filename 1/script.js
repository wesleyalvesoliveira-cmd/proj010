// Criando um vetor com espaço para 10 elementos
const numeros = new Array(10);
let somaPares = 0;

// Lendo os 10 números inteiros
for (let i = 0; i < 10; i++) {
    numeros[i] = parseInt(prompt(`Digite o ${i + 1}º número inteiro:`));
}

// Calculando a soma apenas dos números pares
for (let i = 0; i < 10; i++) {
    if (numeros[i] % 2 === 0) {
    somaPares += numeros[i];
    }
}

// Exibindo o resultado
console.log("Vetor preenchido:", numeros);
console.log("A soma dos números pares é:", somaPares);