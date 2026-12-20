// v6 W-2: native lesson title + goal for locale es.
// Authored by hand (no machine translation), filled in batches of 5-10 lessons per commit.
// Shape: { [lessonId]: { t: <native title>, g: <native goal> } }
export const TITLES = {
 "numpy-01-what-is-numpy": {
  "g": "Entiende qué es NumPy y por qué sus arrays manejan números mucho más rápido que las listas de Python.",
  "t": "¿Qué es NumPy?"
 },
 "numpy-02-create-array": {
  "g": "Aprende a convertir una lista de Python en un array de NumPy y a inspeccionar su tipo.",
  "t": "Crear un array con np.array"
 },
 "numpy-03-2d-arrays": {
  "g": "Construye un array 2-D y lee su shape y dtype.",
  "t": "Arrays bidimensionales y matrices"
 },
 "numpy-04-indexing-slicing": {
  "g": "Llega a elementos concretos con indexación y toma una parte continua del array con slicing.",
  "t": "Indexación y slicing"
 },
 "numpy-05-math-operations": {
  "g": "Realiza suma, multiplicación y potencia sobre un array entero y comprende en qué se diferencia de las listas de Python.",
  "t": "Operaciones matemáticas elemento a elemento"
 },
 "numpy-06-reshape": {
  "g": "Convierte un array 1-D en una matriz con reshape y aprende la regla de oro de las dimensiones.",
  "t": "Cambiar la forma con reshape"
 },
 "numpy-07-special-arrays": {
  "g": "Usa cuatro fábricas de arrays listas para construir arrays sin teclear una lista.",
  "t": "Arrays especiales: zeros, ones, arange, linspace"
 },
 "numpy-08-copy-view": {
  "g": "Entiende por qué editar un slice puede cambiar el array original y cómo copy lo evita.",
  "t": "Copia frente a vista"
 },
 "numpy-09-broadcasting": {
  "g": "Realiza operaciones entre arrays de formas diferentes usando broadcasting.",
  "t": "Broadcasting: operaciones entre formas distintas"
 },
 "numpy-10-boolean-masks": {
  "g": "Construye una máscara con una condición como a > 5 y filtra solo los elementos que quieres.",
  "t": "Filtrar con máscaras booleanas"
 },
 "numpy-11-statistics": {
  "g": "Calcula media, mínimo, máximo, desviación estándar y argmax sobre un array.",
  "t": "Funciones estadísticas en NumPy"
 },
 "numpy-12-ufuncs": {
  "g": "Entiende qué es una ufunc y por qué funciones como np.sqrt y np.floor ganan a los bucles de Python.",
  "t": "Funciones universales (ufuncs)"
 },
 "numpy-13-structured-arrays": {
  "g": "Usa un dtype personalizado para construir un array cuyos elementos son registros con varios campos.",
  "t": "Arrays estructurados"
 },
 "python-00-think": {
  "g": "Al final de esta lección entenderás que programar consiste en dividir una tarea grande en pasos pequeños y ordenados, y escribirás y ejecutarás un algoritmo sencillo de cuatro pasos.",
  "t": "Piensa como una computadora"
 },
 "python-01-variables": {
  "g": "Al final de esta lección podrás crear una variable, conocer su tipo con el comando type e imprimir una frase amable con un f-string.",
  "t": "Variables y tipos de datos"
 },
 "python-02-operators": {
  "g": "Al final de esta lección usarás las cuatro operaciones básicas, la división entera y el resto, las potencias y la comparación de números en Python.",
  "t": "Operadores"
 },
 "python-03-conditionals": {
  "g": "Al final de esta lección enseñarás a tu programa a tomar decisiones como tú, usando if, elif y else.",
  "t": "Condicionales"
 },
 "python-04-loops": {
  "g": "Al final de esta lección reunirás el trabajo repetitivo en un solo lugar con for y range, y seguirás avanzando hacia una meta con while.",
  "t": "Bucles: for y while"
 },
 "python-05-functions": {
  "g": "Al final de esta lección crearás tu propia función con def, le darás entradas y recibirás respuestas con return.",
  "t": "Funciones"
 },
 "python-06-lists": {
  "g": "Al final de esta lección guardarás varios valores en una lista, los elegirás por índice, añadirás elementos, harás slices y calcularás un promedio.",
  "t": "Listas"
 },
 "python-07-dictionaries": {
  "g": "Al final de esta lección guardarás y recuperarás datos por clave, añadirás elementos nuevos y usarás get para evitar errores.",
  "t": "Diccionarios"
 },
 "python-08-files": {
  "g": "Al final de esta lección crearás un archivo de texto, escribirás en él y luego volverás a leer su contenido.",
  "t": "Trabajar con archivos"
 },
 "python-09-modules": {
  "g": "Al final de esta lección abrirás las cajas de herramientas listas math y random con import, y usarás raíces cuadradas, pi y un dado aleatorio.",
  "t": "Módulos"
 },
 "python-10-project-calculator": {
  "g": "Al final de esta lección unirás todo lo aprendido y construirás una función calc que realiza las cuatro operaciones básicas.",
  "t": "Proyecto: Calculadora sencilla"
 },
 "python-11-while": {
  "g": "Al final de esta lección puedes repetir trabajo con while, fijar una condición de parada y reconocer los bucles infinitos antes de que congelen tu programa.",
  "t": "Bucles while: mientras…"
 },
 "python-12-for-range": {
  "g": "Al final de esta lección puedes recorrer una secuencia de números con for y range, construir una tabla de multiplicar y sumar de 1 a 100 en dos líneas.",
  "t": "Bucles for y range"
 },
 "python-13-strings": {
  "g": "Al final de esta lección puedes elegir letras de una cadena por su índice, medir su longitud, pasarla a mayúsculas y construir frases con f-strings.",
  "t": "Cadenas: trabajar con texto"
 },
 "python-14-print-input": {
  "g": "Al final de esta lección puedes embellecer la salida con print, recibir datos del usuario con input y convertir texto en números.",
  "t": "print e input: hablar con tu programa"
 },
 "python-15-tuples-sets": {
  "g": "Al final de esta lección puedes construir y desempaquetar tuplas, saber cuándo una tupla gana a una lista y eliminar duplicados con set.",
  "t": "Tuplas y conjuntos"
 },
 "python-16-project-game": {
  "g": "Al final de esta lección construyes un juego completo de adivinar el número que usa condiciones, bucles, listas y conversión de tipos a la vez, y calcula la puntuación del jugador.",
  "t": "Proyecto: juego de adivinar el número"
 }
}
