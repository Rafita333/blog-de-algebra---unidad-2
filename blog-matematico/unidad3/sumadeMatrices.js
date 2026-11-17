contenidoEntrada3 = `
<section>
<h1>Operaciones con Matrices</h1>

<p>
En esta entrada aprenderemos a resolver operaciones con matrices, incluyendo multiplicación por un escalar y multiplicación entre matrices. 
Veremos el procedimiento general y ejemplos de matrices con diferentes dimensiones. 
Al final, resolveremos una serie de ejercicios aplicando los pasos correspondientes.
</p>

<h2>1. ¿Qué es una matriz?</h2>

<p>
Una matriz es un arreglo rectangular de números, símbolos o expresiones, organizados en filas y columnas. 
Cada número dentro de la matriz se llama elemento. Las matrices se utilizan para representar datos y resolver sistemas de ecuaciones, entre otras aplicaciones.
</p>

<p>
Por ejemplo, una matriz de 2x2 tiene 2 filas y 2 columnas:
</p>

<table border="1" cellpadding="5" cellspacing="0" style="border-collapse: collapse; text-align: center;">
    <tr>
        <td>0</td>
        <td>5</td>
    </tr>
    <tr>
        <td>2</td>
        <td>-4</td>
    </tr>
</table>

<p>
Resolver operaciones con matrices significa aplicar las reglas de suma, resta o multiplicación según corresponda.
</p>

<h2>2. Procedimiento general para resolver operaciones con matrices</h2>

<h3>¿Cómo se resuelven?</h3>

<p>
Para resolver operaciones con matrices, debemos respetar las dimensiones de cada una. 
Para la multiplicación por un escalar, multiplicamos el escalar por cada elemento. 
Para la multiplicación entre matrices, multiplicamos las filas de la primera por las columnas de la segunda.
</p>

<h3>Pasos generales</h3>

<ul>
<li>
Paso 1. Identificar las dimensiones de las matrices involucradas.
</li>
<li>
Paso 2. Si hay multiplicación por un escalar, multiplicar dicho número por cada elemento de la matriz.
</li>
<li>
Paso 3. Si hay operaciones agrupadas (paréntesis), resolver primero lo que está dentro.
</li>
<li>
Paso 4. Para multiplicar dos matrices, multiplicar los elementos de la fila de la primera matriz por los de la columna de la segunda y sumar los productos.
</li>
<li>
Paso 5. Verificar que las dimensiones sean compatibles para la multiplicación (columnas de la primera = filas de la segunda).
</li>
<li>
Paso 6. Comprobar los resultados realizando las operaciones paso a paso.
</li>
</ul>

<p>
Es importante recordar que la multiplicación de matrices no es conmutativa, es decir, el orden de los factores altera el producto.
</p>

<h2>3. Multiplicación por un escalar (Matrices de una fila)</h2>

<h3>¿Cómo reconocerlas?</h3>

<p>
Son operaciones donde un número (escalar) multiplica a una matriz. 
En estos casos, simplemente se multiplica el escalar por cada uno de los elementos de la matriz.
</p>

<h3>Ejemplo resuelto 1</h3>

<p>
Resolver: -3 &middot; ( -2 [ -5 &nbsp; 2 &nbsp; 2 &nbsp; -5 ] )
</p>

<p>
Paso 1. Multiplicamos el -2 por cada elemento de la matriz interior:
</p>

<p>
-3 &middot; ( [ 10 &nbsp; -4 &nbsp; -4 &nbsp; 10 ] )
</p>

<p>
Paso 2. Multiplicamos el -3 por cada elemento resultante:
</p>

<p>
[ -30 &nbsp; 12 &nbsp; 12 &nbsp; -30 ]
</p>

<h3>Comprobación</h3>

<p>
El resultado final es la matriz de una fila con los valores obtenidos.
</p>

<h3>Ejemplo resuelto 2</h3>

<p>
Resolver: 5 &middot; ( -4 [ 2 &nbsp; -2 &nbsp; 0 ] )
</p>

<p>
Paso 1. Multiplicamos el -4 por cada elemento:
</p>

<p>
5 &middot; [ -8 &nbsp; 8 &nbsp; 0 ]
</p>

<p>
Paso 2. Multiplicamos el 5 por cada elemento:
</p>

<p>
[ -40 &nbsp; 40 &nbsp; 0 ]
</p>

<h2>4. Multiplicación por un escalar (Matrices de varias filas)</h2>

<h3>¿Cómo reconocerlas?</h3>

<p>
Son operaciones que contienen matrices con más de una fila. Se aplica el mismo procedimiento: multiplicar el escalar por cada elemento.
</p>

<h3>Ejemplo resuelto 3</h3>

<p>
Resolver: 5 &middot; ( 2 &middot; [ -2 &nbsp; -4 ; -1 &nbsp; -5 ; -1 &nbsp; -5 ] )
</p>

<p>
Paso 1. Multiplicamos el 2 por cada elemento de la matriz:
</p>

<p>
5 &middot; [ -4 &nbsp; -8 ; -2 &nbsp; -10 ; -2 &nbsp; -10 ]
</p>

<p>
Paso 2. Multiplicamos el 5 por cada elemento:
</p>

<p>
[ -20 &nbsp; -40 ; -10 &nbsp; -50 ; -10 &nbsp; -50 ]
</p>

<h3>Ejemplo resuelto 4</h3>

<p>
Resolver: -3 &middot; ( 3 &middot; [ 6 ; -1 ] )
</p>

<p>
Paso 1. Multiplicamos el 3 por cada elemento de la matriz columna:
</p>

<p>
-3 &middot; [ 18 ; -3 ]
</p>

<p>
Paso 2. Multiplicamos el -3 por cada elemento:
</p>

<p>
[ -54 ; 9 ]
</p>

<h2>5. Multiplicación entre matrices</h2>

<h3>¿Cómo reconocerlas?</h3>

<p>
Son operaciones donde se multiplican dos o más matrices. Para ello, el número de columnas de la primera matriz debe ser igual al número de filas de la segunda matriz.
</p>

<h3>Ejemplo resuelto 5</h3>

<p>
Resolver: [ 0 &nbsp; 5 ; 2 &nbsp; -4 ] &middot; ( [ 4 &nbsp; 0 ; 2 &nbsp; 1 ] &middot; [ -2 &nbsp; 1 &nbsp; 2 &nbsp; -3 ; 4 &nbsp; -2 &nbsp; 3 &nbsp; 2 ] )
</p>

<p>
Paso 1. Resolvemos primero la multiplicación dentro del paréntesis:
</p>

<p>
[ 4 &nbsp; 0 ; 2 &nbsp; 1 ] &middot; [ -2 &nbsp; 1 &nbsp; 2 &nbsp; -3 ; 4 &nbsp; -2 &nbsp; 3 &nbsp; 2 ] = [ -8 &nbsp; 4 &nbsp; 8 &nbsp; -12 ; 0 &nbsp; 0 &nbsp; 7 &nbsp; -4 ]
</p>

<p>
Paso 2. Multiplicamos la primera matriz por el resultado obtenido:
</p>

<p>
[ 0 &nbsp; 5 ; 2 &nbsp; -4 ] &middot; [ -8 &nbsp; 4 &nbsp; 8 &nbsp; -12 ; 0 &nbsp; 0 &nbsp; 7 &nbsp; -4 ]
</p>

<p>
Paso 3. Realizamos la multiplicación de filas por columnas:
</p>

<p>
= [ 0 &nbsp; 0 &nbsp; 35 &nbsp; -20 ; -16 &nbsp; 8 &nbsp; -12 &nbsp; -8 ]
</p>

<h3>Ejemplo resuelto 6</h3>

<p>
Resolver: [ 1 &nbsp; 2 ; 3 &nbsp; -4 ; 2 &nbsp; -4 ] &middot; ( [ 4 &nbsp; 2 ; 2 &nbsp; -5 ] &middot; [ -1 &nbsp; 3 ; 1 &nbsp; 2 ] )
</p>

<p>
Paso 1. Resolvemos la multiplicación dentro del paréntesis:
</p>

<p>
[ 4 &nbsp; 2 ; 2 &nbsp; -5 ] &middot; [ -1 &nbsp; 3 ; 1 &nbsp; 2 ] = [ -2 &nbsp; 16 ; -7 &nbsp; -4 ]
</p>

<p>
Paso 2. Multiplicamos la primera matriz por el resultado:
</p>

<p>
[ 1 &nbsp; 2 ; 3 &nbsp; -4 ; 2 &nbsp; -4 ] &middot; [ -2 &nbsp; 16 ; -7 &nbsp; -4 ]
</p>

<p>
Paso 3. Realizamos la multiplicación de filas por columnas:
</p>

<p>
= [ -16 &nbsp; 8 ; 22 &nbsp; 64 ; 24 &nbsp; 48 ]
</p>

<h2>6. Problema de planteamiento propio</h2>

<h3>Situación</h3>

<p>
Un estudiante está organizando sus calificaciones en una matriz. Tiene una matriz de promedios y necesita multiplicarla por un factor de ponderación para obtener su calificación final. 
¿Cómo se aplica la multiplicación por un escalar en este contexto?
</p>

<h3>Paso 1. Incógnita</h3>

<p>
Representamos con M la matriz de promedios y con k el factor de ponderación.
</p>

<p>
M = matriz de calificaciones.
k = factor de ponderación.
</p>

<h3>Paso 2. Traducción</h3>

<p>
La operación consiste en multiplicar cada elemento de la matriz M por el escalar k.
</p>

<p>
Resultado = k &middot; M.
</p>

<h3>Paso 3. Ecuación</h3>

<p>
Si M = [ 80 &nbsp; 90 ; 70 &nbsp; 85 ] y k = 1.2, entonces:
</p>

<p>
Resultado = 1.2 &middot; [ 80 &nbsp; 90 ; 70 &nbsp; 85 ]
</p>

<h3>Paso 4. Solución</h3>

<p>
Multiplicamos el escalar por cada elemento:
</p>

<p>
= [ 96 &nbsp; 108 ; 84 &nbsp; 102 ]
</p>

<p>
El estudiante obtiene una matriz con sus calificaciones ponderadas.
</p>

<h3>Paso 5. Validación contra el enunciado</h3>

<p>
Comprobamos que cada elemento de la matriz original fue multiplicado por el factor 1.2, lo cual es correcto según el procedimiento de multiplicación por un escalar.
</p>

<h2>Conclusión</h2>

<p>
Las operaciones con matrices permiten organizar y transformar datos de manera eficiente. Aunque pueden presentarse con diferentes dimensiones y operaciones, la idea principal es la misma: respetar las reglas de compatibilidad, realizar las operaciones elemento a elemento o fila por columna, y comprobar los resultados.
</p>

<p>
La verificación es importante porque nos permite saber si las dimensiones y los cálculos son correctos, evitando errores en aplicaciones prácticas.
</p>
</section>`;