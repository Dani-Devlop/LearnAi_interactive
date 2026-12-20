// v6 W-2: native lesson title + goal for locale pt.
// Authored by hand (no machine translation), filled in batches of 5-10 lessons per commit.
// Shape: { [lessonId]: { t: <native title>, g: <native goal> } }
export const TITLES = {
 "mpl-01-what-is-matplotlib": {
  "g": "Ao final desta lição você sabe o que é o Matplotlib e o que significa uma biblioteca, e desenha o seu primeiro gráfico com poucas linhas de código.",
  "t": "Conhecendo o Matplotlib"
 },
 "mpl-02-line-chart": {
  "g": "Você transforma uma semana de temperaturas em um gráfico de linha e entende em profundidade o papel dos eixos horizontal e vertical.",
  "t": "O simples gráfico de linha"
 },
 "mpl-03-labels-legend": {
  "g": "Você transforma um gráfico nu em um gráfico completo e legível: título, rótulos dos eixos, legenda e grade.",
  "t": "Título, rótulos, legenda e grade"
 },
 "mpl-04-bar-chart": {
  "g": "Você desenha gráficos de barras para comparar coisas separadas como vendas mensais e entende onde as barras vencem as linhas.",
  "t": "O gráfico de barras"
 },
 "mpl-05-scatter": {
  "g": "Você usa um gráfico de dispersão para achar a relação entre duas quantidades, como horas de estudo e notas.",
  "t": "O gráfico de dispersão"
 },
 "mpl-06-histogram": {
  "g": "Você entende como um histograma difere de um gráfico de barras e desenha a distribuição das notas da turma.",
  "t": "O histograma"
 },
 "mpl-07-pie-chart": {
  "g": "Você mostra a fatia de cada parte do todo com um gráfico de pizza, como dividir as 24 horas de um dia.",
  "t": "O gráfico de pizza"
 },
 "mpl-08-subplots": {
  "g": "Você organiza vários gráficos em uma página com subplots e comanda cada célula separadamente pelo ax.",
  "t": "Vários gráficos com subplots"
 },
 "mpl-09-styles-colormap": {
  "g": "Você deixa seus gráficos com cara de profissional com estilos e cores e aprende como um colormap traduz números em cores.",
  "t": "Estilos, cores e colormaps"
 },
 "mpl-10-project-dashboard": {
  "g": "Você reúne tudo do curso em um projeto real: um painel com quatro gráficos em uma única página.",
  "t": "Projeto: um painel 2x2 com subplots"
 },
 "mpl-11-3d-plots": {
  "g": "Com o módulo mpl_toolkits.mplot3d você adiciona o terceiro eixo e planta os seus pontos no espaço 3D.",
  "t": "Gráficos 3D com mpl_toolkits.mplot3d"
 },
 "mpl-12-animation": {
  "g": "Você entende como uma animação é construída e, com FuncAnimation, cria uma de verdade e imprime a contagem de quadros dela.",
  "t": "Animação com FuncAnimation"
 },
 "mpl-13-box-violin": {
  "g": "Ao final desta lição você vê quartis e discrepantes com boxplot, calcula quartis com percentile e mostra a forma de uma distribuição com violinplot.",
  "t": "Gráficos de caixa e violino"
 },
 "mpl-14-errorbar": {
  "g": "Ao final desta lição você desenha incerteza com errorbar, calcula limites superior/inferior com NumPy e entende por que um gráfico sem erros às vezes mente.",
  "t": "Barras de erro: seja honesto"
 },
 "mpl-15-imshow-contour": {
  "g": "Ao final desta lição você vê um array 2-D como uma imagem com imshow, desenha linhas de nível com contour e entende o que é um pixel.",
  "t": "Imagens e linhas de contorno"
 },
 "mpl-16-grid-spines": {
  "g": "Ao final desta lição você adiciona linhas-guia com grid, desliga espinhos extras e define os eixos com set_xlim.",
  "t": "Grade e espinhos (spines)"
 },
 "mpl-17-annotate": {
  "g": "Ao final desta lição você marca o ponto-chave de um gráfico com annotate e uma seta, e posiciona texto simples com ax.text.",
  "t": "Anotações e setas"
 },
 "mpl-18-savefig": {
  "g": "Ao final desta lição você salva um gráfico em PNG e SVG com savefig, ajusta o dpi e conhece bbox_inches='tight' para aparar o branco sobrando.",
  "t": "Salvando gráficos em arquivos"
 },
 "mpl-19-twinx": {
  "g": "Ao final desta lição você constrói um segundo eixo com twinx, compara duas unidades diferentes em um mesmo gráfico e dá a cada linha a sua própria cor.",
  "t": "Dois eixos y com twinx"
 },
 "mpl-20-project-scientific-figure": {
  "g": "Ao final deste projeto você constrói uma figura científica de três painéis: linha, barras e dispersão com subplots, um título comum via suptitle, ajuste de espaçamento e um salvamento final em dpi — pronta para mandar para um professor ou para a equipe.",
  "t": "Projeto: uma figura científica multipainel"
 },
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
 "numpy-14-vectorization": {
  "g": "Substitua um laço for por operações no array inteiro e perceba a diferença de velocidade.",
  "t": "Vetorização e otimização"
 },
 "numpy-15-project-monte-carlo": {
  "g": "Estime o número pi jogando aleatoriamente milhares de dardos em um quadrado.",
  "t": "Projeto: estimando pi com Monte Carlo"
 },
 "numpy-16-dtype": {
  "g": "Ao final desta lição você entende que todo array tem um dtype uniforme, aprende a escolhê-lo na criação e a trocá-lo com astype, e calcula quantos bytes um array consome.",
  "t": "dtype: tipos de dados e memória"
 },
 "numpy-17-where": {
  "g": "Ao final desta lição você usa as três faces do np.where: construir um novo array a partir de dois ramos, achar os índices onde a condição vale e localizar o maior membro.",
  "t": "np.where: seleção condicional"
 },
 "numpy-18-fancy-indexing": {
  "g": "Ao final desta lição você pega vários membros escolhidos de uma vez com uma lista de índices, reordena e mira linhas e colunas ao mesmo tempo em arrays 2-D.",
  "t": "Indexação avançada (fancy indexing)"
 },
 "numpy-19-transpose": {
  "g": "Ao final desta lição você troca linhas e colunas com .T, prevê a forma do resultado e transforma um vetor 1-D em uma coluna de verdade.",
  "t": "Transposição e criação de colunas"
 },
 "numpy-20-concat-stack": {
  "g": "Ao final desta lição você une arrays com concatenate em qualquer eixo, conhece a diferença entre vstack e hstack e reconhece a regra de compatibilidade de formas.",
  "t": "Concatenando e empilhando arrays"
 },
 "numpy-21-axis": {
  "g": "Ao final desta lição você lembra axis=0 versus axis=1 em uma frase e escolhe a direção certa para qualquer pergunta (por coluna? por linha?).",
  "t": "axis: a direção de um cálculo"
 },
 "numpy-22-compare-logic": {
  "g": "Ao final desta lição você transforma comparações posição a posição em arrays bool, resume com all/any e constrói condições combinadas com & e |.",
  "t": "Comparação e lógica vetorizadas"
 },
 "numpy-23-sort-search": {
  "g": "Ao final desta lição você ordena arrays com np.sort e np.argsort (obtendo a ordem dos índices) e acha onde um número entraria em um array ordenado com np.searchsorted.",
  "t": "Ordenação e busca"
 },
 "numpy-24-unique-sets": {
  "g": "Ao final desta lição você extrai membros únicos COM suas contagens e constrói união/interseção/diferença de dois conjuntos de números com as funções 1d.",
  "t": "unique e operações de conjuntos"
 },
 "numpy-25-random": {
  "g": "Ao final desta lição você joga dados com default_rng, tira decimais e entende por que uma semente torna os resultados reproduzíveis — a chave do teste científico e da simulação.",
  "t": "Números aleatórios com semente"
 },
 "numpy-26-save-load": {
  "g": "Ao final desta lição você guarda um array no arquivo binário npy com np.save, traz de volta com np.load e usa np.savetxt/np.loadtxt para compartilhar com o mundo exterior.",
  "t": "Salvando e carregando arrays"
 },
 "numpy-27-linalg": {
  "g": "Ao final desta lição você resolve um sistema 2x2 com np.linalg.solve, obtém o comprimento de um vetor com norm e entende o vetor incógnito na equação matricial Ax=b.",
  "t": "Álgebra linear: resolvendo sistemas de equações"
 },
 "numpy-28-einsum": {
  "g": "Ao final desta lição você conhece três padrões einsum muito usados: multiplicação de matrizes, matriz vezes vetor e traço; e entende a lógica de «índice repetido significa soma».",
  "t": "einsum: uma linguagem compacta para computar"
 },
 "numpy-29-project-grades": {
  "g": "Ao final deste projeto você processa por completo o boletim de dois estudantes: a média de cada pessoa, o máximo de cada matéria, a média geral e uma curvatura justa com axis e keepdims — tudo em poucas linhas, sem nenhum laço.",
  "t": "Projeto: boletins com NumPy"
 },
 "pandas-01-what-is-pandas": {
  "g": "Conheça a biblioteca Pandas e entenda por que a usamos para dados tabulares.",
  "t": "O que é Pandas?"
 },
 "pandas-02-series": {
  "g": "Construa uma Series a partir de uma lista e reconheça suas partes: índice, nome e dtype.",
  "t": "Series: uma coluna de dados no Pandas"
 },
 "pandas-03-dataframe": {
  "g": "Construa um DataFrame a partir de um dicionário e examine o tamanho dele com shape e len.",
  "t": "DataFrame: uma tabela de dados completa"
 },
 "pandas-04-read-csv": {
  "g": "Entenda o formato CSV e transforme dados em um DataFrame com read_csv e StringIO.",
  "t": "Lendo dados de um CSV"
 },
 "pandas-05-select-columns": {
  "g": "Selecione uma coluna como Series e várias colunas como um DataFrame menor.",
  "t": "Selecionando colunas"
 },
 "pandas-06-loc-iloc": {
  "g": "Entenda a diferença entre rótulo de índice e número de posição, e pegue qualquer linha ou célula com loc e iloc.",
  "t": "Selecionando linhas com loc e iloc"
 },
 "pandas-07-filter-rows": {
  "g": "Escolha as linhas que satisfazem uma condição e combine duas condições com &.",
  "t": "Filtrando linhas com uma condição"
 },
 "pandas-08-sorting": {
  "g": "Ordene uma tabela por uma coluna em qualquer direção e reconstrua o índice depois.",
  "t": "Ordenando com sort_values"
 },
 "pandas-09-groupby": {
  "g": "Agrupe linhas por uma coluna e calcule uma soma ou média para cada grupo.",
  "t": "Agrupando com groupby"
 },
 "pandas-10-aggregation": {
  "g": "Entenda agregação e consiga vários resumos de uma vez com funções prontas e agg.",
  "t": "Funções de agregação: sum, mean, count e agg"
 },
 "pandas-11-missing-data": {
  "g": "Encontre as células vazias e escolha entre preenchê-las com fillna ou descartar linhas com dropna.",
  "t": "Valores ausentes: isna, fillna e dropna"
 },
 "pandas-12-project-sales": {
  "g": "Aplique cada habilidade do curso a uma tabela de vendas realista e construa um relatório de três linhas.",
  "t": "Projeto: analisando dados de vendas"
 },
 "pandas-13-merge-join": {
  "g": "Costure duas tabelas em uma coluna compartilhada com merge e empilhe várias tabelas com concat.",
  "t": "Combinando tabelas com merge e concat"
 },
 "pandas-14-pivot-table": {
  "g": "Transforme dados longos em um resumo compacto de linhas-versus-colunas e trate células vazias com fill_value.",
  "t": "Tabelas dinâmicas com pivot_table"
 },
 "pandas-15-project-real-data": {
  "g": "Construa um dataset determinístico de 20 linhas e extraia resumos reais dele com groupby e pivot_table.",
  "t": "Projeto: analisando um dataset simulado"
 },
 "pandas-16-excel": {
  "g": "Ao final desta lição você escreve uma tabela em um arquivo xlsx e lê de volta, escolhe o nome da planilha e sabe quando Excel é o formato certo de intercâmbio.",
  "t": "Lendo e escrevendo Excel"
 },
 "pandas-17-json-sql": {
  "g": "Ao final desta lição você vai e volta com JSON, constrói um banco de dados real com sqlite3 e vê o resultado de uma consulta SQL pousar direto em um DataFrame.",
  "t": "JSON e SQL: mais duas portas"
 },
 "pandas-18-index-reset": {
  "g": "Ao final desta lição você transforma uma coluna em índice, busca um valor pelo rótulo com loc e devolve tudo a números simples com reset_index.",
  "t": "O índice: set_index e reset_index"
 },
 "pandas-19-dupes-dtypes": {
  "g": "Ao final desta lição você encontra e descarta linhas duplicadas, inspeciona os dtypes das colunas e converte tipos para preparar os dados.",
  "t": "Duplicatas e dtypes"
 },
 "pandas-20-strings": {
  "g": "Ao final desta lição você trabalha uma coluna inteira de texto com o acessador .str: maiúsculas, comprimento, fatias, substituição e busca — sem um único laço.",
  "t": "str: a caixa de ferramentas de texto"
 },
 "pandas-21-apply-map": {
  "g": "Ao final desta lição você roda a sua própria função em uma coluna com map, em linhas com apply, e constrói novas colunas com segurança com assign.",
  "t": "apply e map: a sua função sobre os dados"
 },
 "pandas-22-groupby-transform": {
  "g": "Ao final desta lição você entende agg versus transform, espalha a média de cada grupo sobre todas as linhas dele e calcula o «desvio da média do grupo».",
  "t": "groupby + transform"
 },
 "pandas-23-melt-crosstab": {
  "g": "Ao final desta lição você leva uma tabela larga ao formato longo com melt, constrói uma tabela de frequência de duas colunas com crosstab e sabe para que serve cada formato.",
  "t": "melt e crosstab: longo e largo"
 },
 "pandas-24-concat": {
  "g": "Ao final desta lição você cola tabelas uma embaixo da outra (axis=0) e lado a lado (axis=1), usa ignore_index no momento certo e lida com colunas que não combinam.",
  "t": "concat: colando tabelas"
 },
 "pandas-25-datetime": {
  "g": "Ao final desta lição você converte texto de data com to_datetime em datetime64, extrai mês e dia da semana via dt e calcula a diferença entre duas datas em dias.",
  "t": "Datas e horas no pandas"
 },
 "pandas-26-timeseries": {
  "g": "Ao final desta lição você constrói um calendário com date_range, agrega dados diários em semanais com resample e tira uma média móvel com rolling.",
  "t": "Séries temporais: resample e rolling"
 },
 "pandas-27-window-rank": {
  "g": "Ao final desta lição você classifica membros com rank, pega o máximo de uma janela com rolling e lê a variação percentual com pct_change.",
  "t": "Classificações e janelas"
 },
 "pandas-28-pandas-plot": {
  "g": "Ao final desta lição você constrói gráficos em uma linha com df.plot, conhece os tipos populares e entende o que acontece nos bastidores.",
  "t": "Gráficos de uma linha com pandas"
 },
 "pandas-29-options": {
  "g": "Ao final desta lição você ajusta algumas opções de exibição: linhas/colunas visíveis, casas decimais e largura da tabela — e sabe que são apenas cosméticas.",
  "t": "Opções de exibição do pandas"
 },
 "pandas-30-multiindex": {
  "g": "Ao final desta lição você constrói um índice de dois níveis, chega ao nível um com loc e ao nível dois com xs, e prevê a saída de cada nível.",
  "t": "MultiIndex: indexação multinível"
 },
 "pandas-31-chaining-pipe": {
  "g": "Ao final desta lição você constrói uma linha legível com assign/query/sort_values, insere uma função própria no meio da cadeia com pipe e entende por que esse estilo reduz bugs.",
  "t": "Encadeamento e pipe"
 },
 "pandas-32-performance": {
  "g": "Ao final desta lição você sabe por que um laço for sobre um DataFrame é lento, quando usar .values/.to_numpy e três regras de velocidade do pandas.",
  "t": "Desempenho: vetorize, não faça laços"
 },
 "pandas-33-project-cleaning": {
  "g": "Ao final deste projeto você constrói um pipeline completo de limpeza: descartar linhas vazias, remover duplicatas, converter tipos e redefinir o índice — contando as linhas em cada passo.",
  "t": "Projeto: limpando dados brutos"
 },
 "pandas-34-project-weather": {
  "g": "Ao final deste projeto você constrói um boletim semanal completo do tempo: índice de datas, temperatura média, o máximo da média móvel, os dias quentes e o dia mais quente via argsort — todas as habilidades do pandas juntas.",
  "t": "Projeto: boletim do tempo"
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
