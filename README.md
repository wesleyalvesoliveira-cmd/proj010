# Atividade Prática: Manipulação de Arrays, Objetos e Vetores em JavaScript

Este repositório contém a resolução de uma atividade prática de JavaScript dividida em duas partes: a introdução à manipulação de objetos dentro de arrays e o desenvolvimento de algoritmos de estruturas de dados (vetores) utilizando **lógica puramente manual**, ou seja, sem o auxílio de métodos nativos do JavaScript (como `.push()`, `.includes()`, `.filter()`, etc.).

---

## 📋 Conteúdo da Atividade

### Parte 1: Estrutura de Dados com Objetos
Criação de um array chamado `alunos` contendo 5 objetos. Cada objeto armazena `nome`, `idade` e `disciplinaPreferida`.
* **Desafio:** Acessar o nome do primeiro aluno (índice `0`) e a disciplina preferida do último aluno de forma dinâmica utilizando a propriedade `.length`.

### Parte 2: Algoritmos com Vetores (Lógica Manual)
Desenvolvimento de 4 programas estruturados sem utilizar funções prontas de array:

1. **Soma de Pares:** Lê 10 números inteiros, armazena em um vetor e calcula a soma apenas dos elementos pares.
2. **Vetor Aleatório:** Preenche automaticamente um vetor de 7 posições com números gerados aleatoriamente via `Math.random()` e exibe seus valores e índices.
3. **Contador de Ocorrências:** Solicita 10 números ao usuário, depois pede um número de pesquisa e conta manualmente quantas vezes ele aparece no vetor.
4. **Remoção de Duplicados:** Lê 10 números, identifica elementos repetidos através de laços repetitivos aninhados (`for`) e gera um novo vetor contendo apenas valores únicos.

---

## 🛠️ Tecnologias e Conceitos Aplicados

* **Linguagem:** JavaScript (ECMAScript 6+)
* **Estruturas de Repetição:** `for` para varredura e preenchimento de dados.
* **Manipulação de Índices:** Controle rigoroso de ponteiros e posições de memória em arrays (`vetor[i]`).
* **Lógica Algorítmica:** Substituição de métodos de alto nível por checagens manuais e condicionais nativas (`if/else`).

---

## 🚀 Como Executar os Códigos

Os programas utilizam a função `prompt()` para capturar dados do usuário. A forma mais simples de testá-los é pelo navegador:

1. Abra qualquer página web (ex: Google Chrome).
2. Pressione `F12` (ou clique com o botão direito e selecione **Inspecionar**