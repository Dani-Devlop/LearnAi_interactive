// v6 W-2: native lesson title + goal for locale pt.
// Authored by hand (no machine translation), filled in batches of 5-10 lessons per commit.
// Shape: { [lessonId]: { t: <native title>, g: <native goal> } }
export const TITLES = {
 "numpy-01-what-is-numpy": {
  "g": "Entenda o que é o NumPy e por que seus arrays lidam com números muito mais rápido que as listas do Python.",
  "t": "O que é NumPy?"
 },
 "numpy-02-create-array": {
  "g": "Aprenda a transformar uma lista simples do Python em um array NumPy e inspecionar o seu tipo.",
  "t": "Criando um array com np.array"
 },
 "numpy-03-2d-arrays": {
  "g": "Construa um array 2-D e leia a shape e o dtype dele.",
  "t": "Arrays bidimensionais e matrizes"
 },
 "numpy-04-indexing-slicing": {
  "g": "Chegue a elementos individuais com indexação e pegue um pedaço contínuo do array com slicing.",
  "t": "Indexação e slicing"
 },
 "numpy-05-math-operations": {
  "g": "Faça soma, multiplicação e potência em um array inteiro e entenda em que isso difere das listas do Python.",
  "t": "Operações matemáticas elemento a elemento"
 },
 "numpy-06-reshape": {
  "g": "Transforme um array 1-D em matriz com reshape e aprenda a regra de ouro das dimensões.",
  "t": "Mudando a forma com reshape"
 },
 "numpy-07-special-arrays": {
  "g": "Use quatro fábricas de arrays prontas para construir arrays sem digitar uma lista.",
  "t": "Arrays especiais: zeros, ones, arange, linspace"
 },
 "numpy-08-copy-view": {
  "g": "Entenda por que editar um slice pode mudar o array original e como a copy evita isso.",
  "t": "Cópia versus view"
 },
 "numpy-09-broadcasting": {
  "g": "Faça operações entre arrays de formas diferentes usando broadcasting.",
  "t": "Broadcasting: operações entre formas diferentes"
 },
 "numpy-10-boolean-masks": {
  "g": "Construa uma máscara com uma condição como a > 5 e filtre só os elementos que quiser.",
  "t": "Filtrando com máscaras booleanas"
 },
 "numpy-11-statistics": {
  "g": "Calcule média, mínimo, máximo, desvio padrão e argmax em um array.",
  "t": "Funções estatísticas no NumPy"
 },
 "numpy-12-ufuncs": {
  "g": "Entenda o que é uma ufunc e por que funções como np.sqrt e np.floor vencem os laços do Python.",
  "t": "Funções universais (ufuncs)"
 },
 "numpy-13-structured-arrays": {
  "g": "Use um dtype personalizado para construir um array cujos elementos são registros com vários campos.",
  "t": "Arrays estruturados"
 },
 "python-00-think": {
  "g": "Ao final desta lição você entenderá que programar é dividir uma tarefa grande em passos pequenos e ordenados, e escreverá e executará um algoritmo simples de quatro passos.",
  "t": "Pense como um computador"
 },
 "python-01-variables": {
  "g": "Ao final desta lição você será capaz de criar uma variável, descobrir o tipo dela com o comando type e imprimir uma frase simpática com um f-string.",
  "t": "Variáveis e tipos de dados"
 },
 "python-02-operators": {
  "g": "Ao final desta lição você usará as quatro operações básicas, a divisão inteira e o resto, as potências e a comparação de números em Python.",
  "t": "Operadores"
 },
 "python-03-conditionals": {
  "g": "Ao final desta lição você ensinará o seu programa a tomar decisões como você, usando if, elif e else.",
  "t": "Condicionais"
 },
 "python-04-loops": {
  "g": "Ao final desta lição você reunirá o trabalho repetitivo em um só lugar com for e range, e continuará até uma meta com while.",
  "t": "Laços: for e while"
 },
 "python-05-functions": {
  "g": "Ao final desta lição você criará a sua própria função com def, dará entradas a ela e receberá respostas com return.",
  "t": "Funções"
 },
 "python-06-lists": {
  "g": "Ao final desta lição você guardará vários valores em uma lista, escolherá por índice, adicionará membros, fará fatias e calculará uma média.",
  "t": "Listas"
 },
 "python-07-dictionaries": {
  "g": "Ao final desta lição você armazenará e recuperará dados por chave, adicionará novos membros e usará get para ficar protegido de erros.",
  "t": "Dicionários"
 },
 "python-08-files": {
  "g": "Ao final desta lição você criará um arquivo de texto, escreverá nele e depois lerá o conteúdo de volta.",
  "t": "Trabalhando com arquivos"
 },
 "python-09-modules": {
  "g": "Ao final desta lição você abrirá as caixas de ferramentas prontas math e random com import, e usará raízes quadradas, pi e um dado aleatório.",
  "t": "Módulos"
 },
 "python-10-project-calculator": {
  "g": "Ao final desta lição você reunirá tudo o que aprendeu e construirá uma função calc que faz as quatro operações básicas.",
  "t": "Projeto: Calculadora simples"
 },
 "python-11-while": {
  "g": "Ao final desta lição você pode repetir trabalho com while, definir uma condição de parada e reconhecer laços infinitos antes que eles travem o seu programa.",
  "t": "Laços while: enquanto…"
 },
 "python-12-for-range": {
  "g": "Ao final desta lição você pode percorrer uma sequência de números com for e range, construir uma tabuada e somar de 1 a 100 em duas linhas.",
  "t": "Laços for e range"
 },
 "python-13-strings": {
  "g": "Ao final desta lição você pode escolher letras de uma string pelo índice, medir seu comprimento, deixá-la em maiúsculas e construir frases com f-strings.",
  "t": "Strings: trabalhando com texto"
 },
 "python-14-print-input": {
  "g": "Ao final desta lição você pode embelezar a saída com print, receber dados do usuário com input e converter texto em números.",
  "t": "print e input: conversando com o seu programa"
 },
 "python-15-tuples-sets": {
  "g": "Ao final desta lição você pode construir e desempacotar tuplas, saber quando uma tupla vence uma lista e remover duplicatas com set.",
  "t": "Tuplas e conjuntos"
 },
 "python-16-project-game": {
  "g": "Ao final desta lição você constrói um jogo completo de adivinhar o número que usa condições, laços, listas e conversão de tipos juntos, e calcula a pontuação do jogador.",
  "t": "Projeto: jogo de adivinhar o número"
 }
}
