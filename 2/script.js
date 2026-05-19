const numerosAleatorios = new Array(7);

// Preenchendo o vetor com números aleatórios entre 1 e 100
for (let i = 0; i < 7; i++) {
  // Math.random() gera um número entre 0 e 1. 
  // Multiplicamos por 100 e usamos Math.floor para arredondar para baixo.
  numerosAleatorios[i] = Math.floor(Math.random() * 100) + 1;
}

// Mostrando os valores gerados
console.log("Valores gerados aleatoriamente:");
for (let i = 0; i < 7; i++) {
    console.log(`Posição [${i}]: ${numerosAleatorios[i]}`);
}