// v6 W-2: native lesson title + goal for locale es.
// Authored by hand (no machine translation), filled in batches of 5-10 lessons per commit.
// Shape: { [lessonId]: { t: <native title>, g: <native goal> } }
export const TITLES = {
 "mpl-01-what-is-matplotlib": {
  "g": "Al final de esta lección sabes qué es Matplotlib y qué significa una librería, y dibujas tu primer gráfico con unas pocas líneas de código.",
  "t": "Conociendo Matplotlib"
 },
 "mpl-02-line-chart": {
  "g": "Conviertes una semana de temperaturas en un gráfico de líneas y entiendes a fondo el papel de los ejes horizontal y vertical.",
  "t": "El gráfico de líneas simple"
 },
 "mpl-03-labels-legend": {
  "g": "Conviertes un gráfico desnudo en uno completo y legible: título, etiquetas de eje, leyenda y cuadrícula.",
  "t": "Título, etiquetas, leyenda y cuadrícula"
 },
 "mpl-04-bar-chart": {
  "g": "Dibujas gráficos de barras para comparar cosas separadas como las ventas mensuales y entiendes dónde las barras ganan a las líneas.",
  "t": "El gráfico de barras"
 },
 "mpl-05-scatter": {
  "g": "Usas un diagrama de dispersión para encontrar la relación entre dos cantidades, como horas de estudio y notas.",
  "t": "El diagrama de dispersión"
 },
 "mpl-06-histogram": {
  "g": "Entiendes en qué se diferencia un histograma de un gráfico de barras y dibujas la distribución de las notas de la clase.",
  "t": "El histograma"
 },
 "mpl-07-pie-chart": {
  "g": "Muestras la parte de cada porción del todo con un gráfico de pastel, como repartir las 24 horas de un día.",
  "t": "El gráfico de pastel"
 },
 "mpl-08-subplots": {
  "g": "Organizas varios gráficos en una página con subplots y diriges cada celda por separado a través de ax.",
  "t": "Varios gráficos con subplots"
 },
 "mpl-09-styles-colormap": {
  "g": "Haces que tus gráficos luzcan profesionales con estilos y colores y aprendes cómo un colormap traduce números en colores.",
  "t": "Estilos, colores y colormaps"
 },
 "mpl-10-project-dashboard": {
  "g": "Reunes todo lo del curso en un proyecto real: un panel con cuatro gráficos en una sola página.",
  "t": "Proyecto: un panel 2x2 con subplots"
 },
 "mpl-11-3d-plots": {
  "g": "Con el módulo mpl_toolkits.mplot3d añades el tercer eje y plantas tus puntos en el espacio 3D.",
  "t": "Gráficos 3D con mpl_toolkits.mplot3d"
 },
 "mpl-12-animation": {
  "g": "Entiendes cómo se construye una animación y con FuncAnimation creas una de verdad e imprimes su número de fotogramas.",
  "t": "Animación con FuncAnimation"
 },
 "mpl-13-box-violin": {
  "g": "Al final de esta lección ves cuartiles y atípicos con boxplot, calculas cuartiles con percentile y muestras la forma de una distribución con violinplot.",
  "t": "Diagramas de caja y violín"
 },
 "mpl-14-errorbar": {
  "g": "Al final de esta lección dibujas incertidumbre con errorbar, calculas límites superior/inferior con NumPy y entiendes por qué un gráfico sin errores a veces miente.",
  "t": "Barras de error: sé honesto"
 },
 "mpl-15-imshow-contour": {
  "g": "Al final de esta lección ves un array 2-D como una imagen con imshow, dibujas líneas de nivel con contour y entiendes qué es un píxel.",
  "t": "Imágenes y curvas de nivel"
 },
 "mpl-16-grid-spines": {
  "g": "Al final de esta lección añades líneas guía con grid, apagas los ejes sobrantes y fijas los ejes con set_xlim.",
  "t": "Cuadrícula y ejes (spines)"
 },
 "mpl-17-annotate": {
  "g": "Al final de esta lección marcas el punto clave de un gráfico con annotate y una flecha, y colocas texto sencillo con ax.text.",
  "t": "Anotaciones y flechas"
 },
 "mpl-18-savefig": {
  "g": "Al final de esta lección guardas un gráfico en PNG y SVG con savefig, ajustas el dpi y conoces bbox_inches='tight' para recortar el blanco sobrante.",
  "t": "Guardar gráficos en archivos"
 },
 "mpl-19-twinx": {
  "g": "Al final de esta lección construyes un segundo eje con twinx, comparas dos unidades distintas en un mismo gráfico y das a cada línea su propio color.",
  "t": "Dos ejes y con twinx"
 },
 "mpl-20-project-scientific-figure": {
  "g": "Al final de este proyecto construyes una figura científica de tres paneles: línea, barras y dispersión con subplots, un título común con suptitle, ajuste de espaciado y un guardado final con dpi — lista para enviar a un profesor o a un equipo.",
  "t": "Proyecto: una figura científica multipanel"
 },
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
 "numpy-14-vectorization": {
  "g": "Sustituye un bucle for por operaciones sobre el array completo y percibe la diferencia de velocidad.",
  "t": "Vectorización y optimización"
 },
 "numpy-15-project-monte-carlo": {
  "g": "Estima el número pi lanzando al azar miles de dardos contra un cuadrado.",
  "t": "Proyecto: estimar pi con Monte Carlo"
 },
 "numpy-16-dtype": {
  "g": "Al final de esta lección entiendes que cada array tiene un dtype uniforme, sabes elegirlo al crearlo y cambiarlo con astype, y puedes calcular cuántos bytes consume un array.",
  "t": "dtype: tipos de datos y memoria"
 },
 "numpy-17-where": {
  "g": "Al final de esta lección manejas las tres caras de np.where: construir un array nuevo desde dos ramas, hallar los índices donde se cumple una condición y localizar el miembro más grande.",
  "t": "np.where: selección condicional"
 },
 "numpy-18-fancy-indexing": {
  "g": "Al final de esta lección puedes tomar varios miembros elegidos de una vez con una lista de índices, reordenarlos y apuntar a filas y columnas a la vez en arrays 2-D.",
  "t": "Indexación de lujo (fancy indexing)"
 },
 "numpy-19-transpose": {
  "g": "Al final de esta lección puedes intercambiar filas y columnas con .T, predecir la forma del resultado y convertir un vector 1-D en una verdadera columna.",
  "t": "Transponer y crear columnas"
 },
 "numpy-20-concat-stack": {
  "g": "Al final de esta lección pegas arrays con concatenate en cualquier eje, conoces la diferencia entre vstack y hstack y reconoces la regla de compatibilidad de formas.",
  "t": "Concatenar y apilar arrays"
 },
 "numpy-21-axis": {
  "g": "Al final de esta lección recuerdas axis=0 frente a axis=1 en una frase y eliges la dirección correcta para cualquier pregunta (¿por columna? ¿por fila?).",
  "t": "axis: la dirección del cálculo"
 },
 "numpy-22-compare-logic": {
  "g": "Al final de esta lección conviertes comparaciones posición a posición en arrays bool, resumes con all/any y construyes condiciones combinadas con & y |.",
  "t": "Comparación y lógica vectorizadas"
 },
 "numpy-23-sort-search": {
  "g": "Al final de esta lección ordenas arrays con np.sort y np.argsort (obteniendo el orden de índices) y encuentras dónde insertaría un número en un array ordenado con np.searchsorted.",
  "t": "Ordenar y buscar"
 },
 "numpy-24-unique-sets": {
  "g": "Al final de esta lección extraes los miembros únicos CON sus recuentos y construyes unión/intersección/diferencia de dos conjuntos de números con las funciones 1d.",
  "t": "unique y operaciones de conjuntos"
 },
 "numpy-25-random": {
  "g": "Al final de esta lección tiras dados con default_rng, extraes decimales y entiendes por qué una semilla hace reproducibles los resultados — la clave de la prueba científica y la simulación.",
  "t": "Números aleatorios con semilla"
 },
 "numpy-26-save-load": {
  "g": "Al final de esta lección guardas un array en el archivo binario npy con np.save, lo recuperas con np.load y usas np.savetxt/np.loadtxt para compartir con el mundo exterior.",
  "t": "Guardar y cargar arrays"
 },
 "numpy-27-linalg": {
  "g": "Al final de esta lección resuelves un sistema 2x2 con np.linalg.solve, obtienes la longitud de un vector con norm y entiendes el vector desconocido en la ecuación matricial Ax=b.",
  "t": "Álgebra lineal: resolver sistemas de ecuaciones"
 },
 "numpy-28-einsum": {
  "g": "Al final de esta lección conoces tres patrones einsum muy usados: multiplicación de matrices, matriz por vector y traza; y entiendes la lógica de «índice repetido significa suma».",
  "t": "einsum: un lenguaje compacto para calcular"
 },
 "numpy-29-project-grades": {
  "g": "Al final de este proyecto procesas por completo la boleta de dos estudiantes: la media de cada persona, el máximo de cada materia, el promedio general y una curva justa con axis y keepdims — todo en pocas líneas y sin ningún bucle.",
  "t": "Proyecto: boletas de notas con NumPy"
 },
 "pandas-01-what-is-pandas": {
  "g": "Conoce la librería Pandas y entiende por qué la usamos para datos tabulares.",
  "t": "¿Qué es Pandas?"
 },
 "pandas-02-series": {
  "g": "Construye una Series desde una lista y reconoce sus partes: índice, nombre y dtype.",
  "t": "Series: una columna de datos en Pandas"
 },
 "pandas-03-dataframe": {
  "g": "Construye un DataFrame desde un diccionario y examina su tamaño con shape y len.",
  "t": "DataFrame: una tabla de datos completa"
 },
 "pandas-04-read-csv": {
  "g": "Entiende el formato CSV y convierte datos en un DataFrame con read_csv y StringIO.",
  "t": "Leer datos de un CSV"
 },
 "pandas-05-select-columns": {
  "g": "Selecciona una columna como Series y varias columnas como un DataFrame más pequeño.",
  "t": "Seleccionar columnas"
 },
 "pandas-06-loc-iloc": {
  "g": "Entiende la diferencia entre etiqueta de índice y número de posición, y toma cualquier fila o celda con loc e iloc.",
  "t": "Seleccionar filas con loc e iloc"
 },
 "pandas-07-filter-rows": {
  "g": "Elige las filas que cumplen una condición y combina dos condiciones con &.",
  "t": "Filtrar filas con una condición"
 },
 "pandas-08-sorting": {
  "g": "Ordena una tabla por una columna en cualquier dirección y reconstruye el índice después.",
  "t": "Ordenar con sort_values"
 },
 "pandas-09-groupby": {
  "g": "Agrupa filas por una columna y calcula una suma o media para cada grupo.",
  "t": "Agrupar con groupby"
 },
 "pandas-10-aggregation": {
  "g": "Entiende la agregación y consigue varios resúmenes de una vez con funciones listas y agg.",
  "t": "Funciones de agregación: sum, mean, count y agg"
 },
 "pandas-11-missing-data": {
  "g": "Encuentra las celdas vacías y elige entre rellenarlas con fillna o borrar filas con dropna.",
  "t": "Valores faltantes: isna, fillna y dropna"
 },
 "pandas-12-project-sales": {
  "g": "Aplica cada habilidad del curso a una tabla de ventas realista y construye un informe de tres líneas.",
  "t": "Proyecto: analizando datos de ventas"
 },
 "pandas-13-merge-join": {
  "g": "Cose dos tablas por una columna compartida con merge y apila varias tablas con concat.",
  "t": "Combinar tablas con merge y concat"
 },
 "pandas-14-pivot-table": {
  "g": "Convierte datos largos en un resumen compacto filas-contra-columnas y maneja celdas vacías con fill_value.",
  "t": "Tablas dinámicas con pivot_table"
 },
 "pandas-15-project-real-data": {
  "g": "Construye un dataset determinista de 20 filas y extrae resúmenes reales de él con groupby y pivot_table.",
  "t": "Proyecto: analizando un conjunto de datos simulado"
 },
 "pandas-16-excel": {
  "g": "Al final de esta lección puedes escribir una tabla en un archivo xlsx y leerla de vuelta, elegir el nombre de la hoja y saber cuándo Excel es el formato adecuado para intercambiar datos.",
  "t": "Leer y escribir Excel"
 },
 "pandas-17-json-sql": {
  "g": "Al final de esta lección vas y vienes con JSON, construyes una base de datos real con sqlite3 y ves el resultado de una consulta SQL aterrizar directamente en un DataFrame.",
  "t": "JSON y SQL: dos puertas más"
 },
 "pandas-18-index-reset": {
  "g": "Al final de esta lección conviertes una columna en el índice, traes un valor por etiqueta con loc y devuelves todo a números planos con reset_index.",
  "t": "El índice: set_index y reset_index"
 },
 "pandas-19-dupes-dtypes": {
  "g": "Al final de esta lección encuentras y eliminas filas duplicadas, inspeccionas los dtypes de las columnas y conviertes tipos para preparar los datos.",
  "t": "Duplicados y dtypes"
 },
 "pandas-20-strings": {
  "g": "Al final de esta lección trabajas una columna entera de texto con el accesor .str: mayúsculas, longitud, slicing, reemplazo y búsqueda — sin un solo bucle.",
  "t": "str: la caja de herramientas de texto"
 },
 "pandas-21-apply-map": {
  "g": "Al final de esta lección ejecutas tu propia función sobre una columna con map, sobre filas con apply, y construyes columnas nuevas de forma segura con assign.",
  "t": "apply y map: tu función sobre los datos"
 },
 "pandas-22-groupby-transform": {
  "g": "Al final de esta lección entiendes agg frente a transform, difundes la media de cada grupo sobre todas sus filas y calculas la «desviación respecto a la media del grupo».",
  "t": "groupby + transform"
 },
 "pandas-23-melt-crosstab": {
  "g": "Al final de esta lección pasas una tabla ancha a formato largo con melt, construyes una tabla de frecuencias de dos columnas con crosstab y sabes para qué sirve cada formato.",
  "t": "melt y crosstab: largo y ancho"
 },
 "pandas-24-concat": {
  "g": "Al final de esta lección pegas tablas una debajo de otra (axis=0) y lado a lado (axis=1), usas ignore_index en el momento justo y gestionas columnas que no coinciden.",
  "t": "concat: pegando tablas"
 },
 "pandas-25-datetime": {
  "g": "Al final de esta lección conviertes texto de fecha con to_datetime en datetime64, extraes mes y día de la semana vía dt y calculas el hueco entre dos fechas en días.",
  "t": "Fechas y horas en pandas"
 },
 "pandas-26-timeseries": {
  "g": "Al final de esta lección construyes un calendario con date_range, agregas datos diarios a semanales con resample y tomas una media móvil con rolling.",
  "t": "Series temporales: resample y rolling"
 },
 "pandas-27-window-rank": {
  "g": "Al final de esta lección clasificas miembros con rank, coges el máximo de una ventana con rolling y lees el cambio porcentual con pct_change.",
  "t": "Rangos y ventanas"
 },
 "pandas-28-pandas-plot": {
  "g": "Al final de esta lección construyes gráficos en una línea con df.plot, conoces los tipos populares y entiendes qué ocurre entre bambalinas.",
  "t": "Gráficos de una línea con pandas"
 },
 "pandas-29-options": {
  "g": "Al final de esta lección ajustas unas cuantas opciones de visualización: filas/columnas visibles, decimales y ancho de tabla — y sabes que son solo cosméticas.",
  "t": "Opciones de visualización de pandas"
 },
 "pandas-30-multiindex": {
  "g": "Al final de esta lección construyes un índice de dos niveles, llegas al nivel uno con loc y al nivel dos con xs, y predices la salida de cada nivel.",
  "t": "MultiIndex: indexación multinivel"
 },
 "pandas-31-chaining-pipe": {
  "g": "Al final de esta lección construyes una línea legible con assign/query/sort_values, insertas una función propia a mitad de cadena con pipe y entiendes por qué este estilo reduce errores.",
  "t": "Encadenar y pipe"
 },
 "pandas-32-performance": {
  "g": "Al final de esta lección sabes por qué un bucle for sobre un DataFrame es lento, cuándo usar .values/.to_numpy y tres reglas de velocidad de pandas.",
  "t": "Rendimiento: vectoriza, no hagas bucles"
 },
 "pandas-33-project-cleaning": {
  "g": "Al final de este proyecto construyes una canalización completa de limpieza: descartar filas vacías, quitar duplicados, convertir tipos y reiniciar el índice — midiendo el número de filas en cada paso.",
  "t": "Proyecto: limpiando datos crudos"
 },
 "pandas-34-project-weather": {
  "g": "Al final de este proyecto construyes un informe semanal completo del tiempo: un índice de fechas, la temperatura media, el máximo de la media móvil, los días calurosos y el día más cálido vía argsort — todas las habilidades de pandas juntas.",
  "t": "Proyecto: informe del tiempo"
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
