const vetorOriginal = new Array(10);

// Solicitando os 10 números
for (let i = 0; i < 10; i++) {
    vetorOriginal[i] = parseInt(prompt(`Digite o ${i + 1}º número:`));
}

const vetorSemDuplicatas = [];
let tamanhoSemDuplicatas = 0;

// Lógica para remover duplicados sem usar funções prontas
for (let i = 0; i < 10; i++) {
    let jaExiste = false;

  // Verifica se o elemento atual do vetor original já foi adicionado ao novo vetor
    for (let j = 0; j < tamanhoSemDuplicatas; j++) {
    if (vetorOriginal[i] === vetorSemDuplicatas[j]) {
        jaExiste = true;
      break; // Se já achou, interrompe este laço interno
    }
    }

  // Se o número não existir no novo vetor, ele é adicionado manualmente usando o índice atual
    if (!jaExiste) {
    vetorSemDuplicatas[tamanhoSemDuplicatas] = vetorOriginal[i];
    tamanhoSemDuplicatas++; // Aumenta o tamanho do novo vetor para a próxima inserção
    }
}

// Exibindo os resultados
console.log("Vetor Original:", vetorOriginal);
console.log("Vetor sem Duplicatas:", vetorSemDuplicatas);