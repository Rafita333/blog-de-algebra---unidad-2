contenidoEntrada3 = `
<section>
<h1>Determinantes por el Método de Cofactores (2x2, 3x3 y 5x5)</h1>

<p>
En esta entrada aprenderemos a calcular el determinante de una matriz utilizando el método de expansión por cofactores. 
Comenzaremos con ejemplos sencillos de matrices de 2x2 (regla directa) y 3x3 (regla de Sarrus) para entender la lógica, y luego aplicaremos el mismo procedimiento a una matriz de 5x5.
Al final, resolveremos un ejemplo completo paso a paso y un problema de planteamiento propio.
</p>

<h2>1. ¿Qué es el método de cofactores?</h2>

<p>
El método de cofactores (o expansión de Laplace) permite calcular el determinante de una matriz de cualquier tamaño. 
Consiste en elegir una fila o columna, y multiplicar cada elemento de esa fila/columna por el determinante de la submatriz que queda al eliminar su fila y columna, aplicando un signo alternado (+, -, +, -, +) según la posición del elemento.
</p>

<h2>2. Ejemplo básico: Matriz de 2x2</h2>

<h3>¿Cómo se resuelve?</h3>

<p>
Para una matriz de 2x2, el determinante se calcula multiplicando los elementos de la diagonal principal y restándole el producto de los elementos de la diagonal secundaria.
</p>

<h3>Ejemplo resuelto</h3>

<p>
Calcular el determinante de la matriz A:
</p>

<p>
A = [ 4 &nbsp; 2 ]<br>
&nbsp;&nbsp;&nbsp;&nbsp;[ 3 &nbsp; -1 ]
</p>

<p>
Paso 1. Aplicamos la fórmula general (producto de diagonales):
</p>

<p>
Det(A) = (4 * -1) - (2 * 3)
</p>

<p>
Paso 2. Realizamos las multiplicaciones:
</p>

<p>
Det(A) = -4 - 6
</p>

<p>
Det(A) = -10
</p>

<h2>3. Ejemplo intermedio: Matriz de 3x3 (Regla de Sarrus)</h2>

<h3>¿Cómo se resuelve?</h3>

<p>
Para una matriz de 3x3, utilizamos la <b>Regla de Sarrus</b>. Esta regla consiste en duplicar las dos primeras columnas a la derecha de la matriz, y luego sumar los productos de las diagonales descendentes y restar los productos de las diagonales ascendentes.
</p>

<h3>Ejemplo resuelto</h3>

<p>
Calcular el determinante de la matriz B:
</p>

<p>
B = [ 2 &nbsp; -3 &nbsp; 1 ]<br>
&nbsp;&nbsp;&nbsp;&nbsp;[ 4 &nbsp; 0 &nbsp; 5 ]<br>
&nbsp;&nbsp;&nbsp;&nbsp;[ -1 &nbsp; 6 &nbsp; 2 ]
</p>

<p>
Paso 1. Duplicamos las dos primeras columnas a la derecha:
</p>

<p>
[ 2 &nbsp; -3 &nbsp; 1 ] | [ 2 &nbsp; -3 ]<br>
[ 4 &nbsp; 0 &nbsp; 5 ] &nbsp;| [ 4 &nbsp; 0 ]<br>
[ -1 &nbsp; 6 &nbsp; 2 ] | [ -1 &nbsp; 6 ]
</p>

<p>
Paso 2. Sumamos los productos de las diagonales descendentes (de izquierda a derecha):
</p>

<p>
D1 = (2 * 0 * 2) + (-3 * 5 * -1) + (1 * 4 * 6)
</p>
<p>
D1 = 0 + 15 + 24 = 39
</p>

<p>
Paso 3. Restamos los productos de las diagonales ascendentes (de derecha a izquierda):
</p>

<p>
D2 = (1 * 0 * -1) + (-3 * 4 * 2) + (2 * 5 * 6)
</p>
<p>
D2 = 0 - 24 + 60 = 36
</p>

<p>
Paso 4. Restamos ambos resultados:
</p>

<p>
Det(B) = D1 - D2
</p>
<p>
Det(B) = 39 - 36
</p>
<p>
Det(B) = 3
</p>

<h2>4. Procedimiento general para resolver un determinante 5x5</h2>

<h3>¿Cómo se resuelven?</h3>

<p>
Para calcular el determinante de una matriz de 5x5, expandimos por cofactores de la misma forma. 
Elegimos una fila o columna y reducimos la matriz a cinco submatrices de 4x4. Luego, cada una de estas se reduce a 3x3, las cuales se resuelven con la Regla de Sarrus.
</p>

<h3>Pasos generales</h3>

<ul>
<li>
Paso 1. Identificar la matriz original 5x5 y elegir una fila (F) o columna (C) de expansión. 
En nuestro ejemplo, elegiremos la Fila 1 (F1) y la Columna 2 (C2).
</li>
<li>
Paso 2. Aplicar la matriz de signos para una matriz 5x5:
<br>[ + &nbsp; - &nbsp; + &nbsp; - &nbsp; + ]
<br>[ - &nbsp; + &nbsp; - &nbsp; + &nbsp; - ]
<br>[ + &nbsp; - &nbsp; + &nbsp; - &nbsp; + ]
<br>[ - &nbsp; + &nbsp; - &nbsp; + &nbsp; - ]
<br>[ + &nbsp; - &nbsp; + &nbsp; - &nbsp; + ]
</li>
<li>
Paso 3. Para cada elemento de la fila elegida, "tachar" su fila y columna para formar una submatriz 4x4.
</li>
<li>
Paso 4. Calcular los determinantes de las submatrices 4x4 usando el mismo método (reduciéndolos a 3x3).
</li>
<li>
Paso 5. Resolver los determinantes 3x3 aplicando la Regla de Sarrus.
</li>
<li>
Paso 6. Multiplicar cada determinante por su elemento correspondiente y por su signo, y sumar los resultados.
</li>
</ul>

<h2>5. Ejemplo completo: Matriz de 5x5</h2>

<h3>Calcular el determinante usando el método de cofactores</h3>

<p>
Sea la siguiente matriz de 5x5:
</p>

<p>
[ -6 &nbsp; 1 &nbsp; 5 &nbsp; 8 &nbsp; -7 ]<br>
[ 3 &nbsp; 9 &nbsp; 9 &nbsp; -3 &nbsp; -6 ]<br>
[ 6 &nbsp; 5 &nbsp; 0 &nbsp; -10 &nbsp; -5 ]<br>
[ 4 &nbsp; 0 &nbsp; -1 &nbsp; -3 &nbsp; -7 ]<br>
[ 9 &nbsp; 10 &nbsp; 2 &nbsp; -10 &nbsp; -4 ]
</p>

<p>
Vamos a expandir por cofactores utilizando la <b>Fila 1 (F1)</b>. 
El primer elemento es -6, el segundo es 1, el tercero es 5, el cuarto 8 y el quinto -7.
</p>

<p>
Para no hacer la entrada infinitamente larga, desarrollaremos el <b>segundo término</b> (el elemento 1 en la posición F1, C2), que es el que se muestra resaltado en el apunte original.
</p>

<p>
El signo para la posición (1,2) es <b>negativo (-)</b>.
Tachamos la Fila 1 y la Columna 2, obteniendo la siguiente submatriz de 4x4:
</p>

<p>
[ 3 &nbsp; 9 &nbsp; -3 &nbsp; -6 ]<br>
[ 6 &nbsp; 0 &nbsp; -10 &nbsp; -5 ]<br>
[ 4 &nbsp; -1 &nbsp; -3 &nbsp; -7 ]<br>
[ 9 &nbsp; 2 &nbsp; -10 &nbsp; -4 ]
</p>

<p>
Ahora calculamos el determinante de esta submatriz 4x4. Para ello, expandimos por la <b>Columna 1</b> de esta submatriz (elementos 3, 6, 4, 9).
</p>

<p>
<u>Elemento 3 (posición 1,1 de la submatriz):</u> Signo (+). Submatriz 3x3 resultante:
</p>

<p>
[ 0 &nbsp; -10 &nbsp; -5 ]<br>
[ -1 &nbsp; -3 &nbsp; -7 ]<br>
[ 2 &nbsp; -10 &nbsp; -4 ]
</p>

<p>
Calculamos este determinante 3x3 usando la <b>Regla de Sarrus</b>:
</p>
<p>
Duplicamos columnas:
<br>[ 0 &nbsp; -10 &nbsp; -5 ] | [ 0 &nbsp; -10 ]
<br>[ -1 &nbsp; -3 &nbsp; -7 ] &nbsp;| [ -1 &nbsp; -3 ]
<br>[ 2 &nbsp; -10 &nbsp; -4 ] | [ 2 &nbsp; -10 ]
</p>
<p>
Diagonales descendentes: (0 * -3 * -4) + (-10 * -7 * 2) + (-5 * -1 * -10) = 0 + 140 - 50 = 90
</p>
<p>
Diagonales ascendentes: (-5 * -3 * 2) + (0 * -7 * -10) + (-10 * -1 * -4) = 30 + 0 - 40 = -10
</p>
<p>
Determinante = 90 - (-10) = <b>100</b>.
</p>
<p>
Multiplicamos por el elemento 3 y su signo (+): <b>3 * 100 = 300</b>.
</p>

<p>
<u>Elemento 6 (posición 2,1 de la submatriz):</u> Signo (-). Submatriz 3x3 resultante:
</p>

<p>
[ 9 &nbsp; -3 &nbsp; -6 ]<br>
[ -1 &nbsp; -3 &nbsp; -7 ]<br>
[ 2 &nbsp; -10 &nbsp; -4 ]
</p>

<p>
Calculamos este determinante 3x3 usando <b>Sarrus</b>:
</p>
<p>
Duplicamos columnas:
<br>[ 9 &nbsp; -3 &nbsp; -6 ] | [ 9 &nbsp; -3 ]
<br>[ -1 &nbsp; -3 &nbsp; -7 ] &nbsp;| [ -1 &nbsp; -3 ]
<br>[ 2 &nbsp; -10 &nbsp; -4 ] | [ 2 &nbsp; -10 ]
</p>
<p>
Diagonales descendentes: (9 * -3 * -4) + (-3 * -7 * 2) + (-6 * -1 * -10) = 108 + 42 - 60 = 90
</p>
<p>
Diagonales ascendentes: (-6 * -3 * 2) + (9 * -7 * -10) + (-3 * -1 * -4) = 36 + 630 - 12 = 654
</p>
<p>
Determinante = 90 - 654 = <b>-564</b>.
</p>
<p>
Multiplicamos por el elemento 6 y su signo (-): <b>-(6 * -564) = 3384</b>.
</p>

<p>
(Nota: El proceso continúa de manera similar con los elementos 4 y 9 de la submatriz 4x4. Al sumar los cuatro resultados parciales, se obtiene el determinante de la submatriz 4x4, que en este caso es -1896).
</p>

<p>
Finalmente, recordemos que este es el determinante de la submatriz 4x4, y que está multiplicado por el elemento original 1 y su signo negativo en la matriz 5x5.
</p>
<p>
Primer término de la expansión 5x5 = <b>- (1 * -1896) = 1896</b>.
</p>

<h2>6. Problema de planteamiento propio</h2>

<h3>Situación</h3>

<p>
Un ingeniero está analizando un sistema de 3 variables para un proyecto de software. 
Las interacciones entre las variables están representadas por una matriz de 3x3. 
Para saber si el sistema tiene una solución única, necesita calcular el determinante de dicha matriz. 
¿Cómo se aplica el método de Sarrus para resolver este problema?
</p>

<h3>Paso 1. Incógnita</h3>

<p>
Representamos con Det(M) el determinante de la matriz de 3x3.
</p>

<h3>Paso 2. Traducción</h3>

<p>
El determinante se calcula aplicando la regla de Sarrus. 
Si el determinante es diferente de cero, el sistema tiene solución única.
</p>

<h3>Paso 3. Ecuación</h3>

<p>
Sea la matriz M = [ 1 &nbsp; 2 &nbsp; 3 ; 4 &nbsp; 5 &nbsp; 6 ; 7 &nbsp; 8 &nbsp; 10 ].
</p>

<h3>Paso 4. Solución</h3>

<p>
Aplicamos Sarrus:
</p>
<p>
[ 1 &nbsp; 2 &nbsp; 3 ] | [ 1 &nbsp; 2 ]<br>
[ 4 &nbsp; 5 &nbsp; 6 ] &nbsp;| [ 4 &nbsp; 5 ]<br>
[ 7 &nbsp; 8 &nbsp; 10 ]| [ 7 &nbsp; 8 ]
</p>
<p>
Diagonales descendentes: (1*5*10) + (2*6*7) + (3*4*8) = 50 + 84 + 96 = 230
</p>
<p>
Diagonales ascendentes: (3*5*7) + (1*6*8) + (2*4*10) = 105 + 48 + 80 = 233
</p>
<p>
Det(M) = 230 - 233 = -3
</p>

<h3>Paso 5. Validación contra el enunciado</h3>

<p>
Como el determinante es -3 (diferente de cero), el sistema tiene una solución única. 
El cálculo se realizó correctamente aplicando la regla de Sarrus.
</p>

<h2>Conclusión</h2>

<p>
El método de cofactores es una herramienta fundamental para calcular determinantes de matrices de cualquier tamaño. 
Aunque para matrices de 5x5 el proceso es extenso y laborioso, la lógica es la misma que para matrices de 2x2 o 3x3: reducir el problema a submatrices más pequeñas.
</p>

<p>
La organización es clave: elegir la fila o columna con más ceros, aplicar correctamente los signos de la matriz de signos y utilizar la Regla de Sarrus para los determinantes 3x3 permite llegar al resultado correcto sin errores.
</p>

</section>`;
