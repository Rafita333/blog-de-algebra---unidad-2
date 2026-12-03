contenidoEntrada3 = `
<section>
<h1>Regla de Cramer y Ecuaciones Matriciales (Sistemas 3x3 y Matrices 2x2)</h1>

<p>
En esta entrada aprenderemos a resolver sistemas de ecuaciones lineales de 3x3 utilizando la Regla de Cramer, que se apoya en el cálculo de determinantes. 
También veremos qué hacer cuando el determinante vale cero y no se puede aplicar la regla.
Después resolveremos ecuaciones matriciales despejando la matriz incógnita con ayuda de la matriz inversa.
Al final, resolveremos un problema de planteamiento propio.
</p>

<h2>1. ¿Qué es la Regla de Cramer?</h2>

<p>
La Regla de Cramer permite resolver un sistema de ecuaciones lineales con el mismo número de ecuaciones que de incógnitas, usando únicamente determinantes. 
Se calcula el determinante del sistema (D) y un determinante adicional por cada incógnita, que se obtiene reemplazando la columna de esa incógnita por la columna de los términos independientes.
</p>

<p>
Cada incógnita se obtiene dividiendo su determinante entre D:
</p>

<p>
x = Dx / D &nbsp;&nbsp;&nbsp; y = Dy / D &nbsp;&nbsp;&nbsp; z = Dz / D
</p>

<p>
Condición importante: la regla solo funciona si <b>D es diferente de cero</b>. Si D = 0, el sistema no tiene solución única.
</p>

<h2>2. Ejemplo resuelto: Sistema 3x3 con Cramer</h2>

<h3>¿Cómo se resuelve?</h3>

<p>
Los pasos son: (1) escribir la matriz de coeficientes, (2) calcular D con la Regla de Sarrus, (3) calcular Dx, Dy y Dz reemplazando la columna correspondiente, (4) dividir para obtener cada incógnita y (5) comprobar en las ecuaciones originales.
</p>

<h3>Ejemplo resuelto</h3>

<p>
Resolver el siguiente sistema:
</p>

<p>
x - z = 2<br>
-4x + 6y = -10<br>
-6x + 5y - z = -21
</p>

<p>
Paso 1. Escribimos la matriz de coeficientes (incluyendo los ceros de las variables que no aparecen):
</p>

<p>
A = [ 1 &nbsp; 0 &nbsp; -1 ]<br>
&nbsp;&nbsp;&nbsp;&nbsp;[ -4 &nbsp; 6 &nbsp; 0 ]<br>
&nbsp;&nbsp;&nbsp;&nbsp;[ -6 &nbsp; 5 &nbsp; -1 ]
</p>

<p>
Paso 2. Calculamos el determinante del sistema D con la Regla de Sarrus:
</p>

<p>
[ 1 &nbsp; 0 &nbsp; -1 ] | [ 1 &nbsp; 0 ]<br>
[ -4 &nbsp; 6 &nbsp; 0 ] &nbsp;| [ -4 &nbsp; 6 ]<br>
[ -6 &nbsp; 5 &nbsp; -1 ] | [ -6 &nbsp; 5 ]
</p>

<p>
Diagonales descendentes: (1 * 6 * -1) + (0 * 0 * -6) + (-1 * -4 * 5) = -6 + 0 + 20 = 14
</p>
<p>
Diagonales ascendentes: (-1 * 6 * -6) + (1 * 0 * 5) + (0 * -4 * -1) = 36 + 0 + 0 = 36
</p>
<p>
D = 14 - 36 = <b>-22</b>
</p>

<p>
Como D es diferente de cero, el sistema tiene solución única.
</p>

<p>
Paso 3. Calculamos Dx. Reemplazamos la <b>columna de x</b> por los términos independientes (2, -10, -21):
</p>

<p>
[ 2 &nbsp; 0 &nbsp; -1 ]<br>
[ -10 &nbsp; 6 &nbsp; 0 ]<br>
[ -21 &nbsp; 5 &nbsp; -1 ]
</p>
<p>
Diagonales descendentes: (2 * 6 * -1) + (0 * 0 * -21) + (-1 * -10 * 5) = -12 + 0 + 50 = 38
</p>
<p>
Diagonales ascendentes: (-1 * 6 * -21) + (2 * 0 * 5) + (0 * -10 * -1) = 126 + 0 + 0 = 126
</p>
<p>
Dx = 38 - 126 = <b>-88</b>
</p>

<p>
Paso 4. Calculamos Dy. Reemplazamos la <b>columna de y</b> por los términos independientes:
</p>

<p>
[ 1 &nbsp; 2 &nbsp; -1 ]<br>
[ -4 &nbsp; -10 &nbsp; 0 ]<br>
[ -6 &nbsp; -21 &nbsp; -1 ]
</p>
<p>
Diagonales descendentes: (1 * -10 * -1) + (2 * 0 * -6) + (-1 * -4 * -21) = 10 + 0 - 84 = -74
</p>
<p>
Diagonales ascendentes: (-1 * -10 * -6) + (1 * 0 * -21) + (2 * -4 * -1) = -60 + 0 + 8 = -52
</p>
<p>
Dy = -74 - (-52) = <b>-22</b>
</p>

<p>
Paso 5. Calculamos Dz. Reemplazamos la <b>columna de z</b> por los términos independientes:
</p>

<p>
[ 1 &nbsp; 0 &nbsp; 2 ]<br>
[ -4 &nbsp; 6 &nbsp; -10 ]<br>
[ -6 &nbsp; 5 &nbsp; -21 ]
</p>
<p>
Diagonales descendentes: (1 * 6 * -21) + (0 * -10 * -6) + (2 * -4 * 5) = -126 + 0 - 40 = -166
</p>
<p>
Diagonales ascendentes: (2 * 6 * -6) + (1 * -10 * 5) + (0 * -4 * -21) = -72 - 50 + 0 = -122
</p>
<p>
Dz = -166 - (-122) = <b>-44</b>
</p>

<p>
Paso 6. Dividimos cada determinante entre D:
</p>

<p>
x = Dx / D = -88 / -22 = <b>4</b>
</p>
<p>
y = Dy / D = -22 / -22 = <b>1</b>
</p>
<p>
z = Dz / D = -44 / -22 = <b>2</b>
</p>

<p>
Paso 7. Comprobación en las ecuaciones originales:
</p>

<p>
x - z = 2 → 4 - 2 = 2 ✔<br>
-4x + 6y = -10 → (-4)(4) + (6)(1) = -16 + 6 = -10 ✔<br>
-6x + 5y - z = -21 → (-6)(4) + (5)(1) - 2 = -24 + 5 - 2 = -21 ✔
</p>

<p>
Solución: <b>x = 4, y = 1, z = 2</b>.
</p>

<h2>3. Caso especial: cuando D = 0</h2>

<h3>¿Qué pasa si el determinante vale cero?</h3>

<p>
Si D = 0, la Regla de Cramer no se puede aplicar porque habría que dividir entre cero. En ese caso el sistema o no tiene solución (es inconsistente) o tiene infinitas soluciones (las ecuaciones son dependientes). Hay que analizarlo con otro método, por ejemplo sustitución.
</p>

<h3>Ejemplo resuelto</h3>

<p>
Analizar el sistema:
</p>

<p>
-3x - 3y + 3z = -12<br>
5x + y - z = 8<br>
2x = 2
</p>

<p>
Paso 1. Calculamos D con Sarrus:
</p>

<p>
[ -3 &nbsp; -3 &nbsp; 3 ] | [ -3 &nbsp; -3 ]<br>
[ 5 &nbsp; 1 &nbsp; -1 ] &nbsp;| [ 5 &nbsp; 1 ]<br>
[ 2 &nbsp; 0 &nbsp; 0 ] &nbsp;&nbsp;| [ 2 &nbsp; 0 ]
</p>
<p>
Diagonales descendentes: (-3 * 1 * 0) + (-3 * -1 * 2) + (3 * 5 * 0) = 0 + 6 + 0 = 6
</p>
<p>
Diagonales ascendentes: (3 * 1 * 2) + (-3 * -1 * 0) + (-3 * 5 * 0) = 6 + 0 + 0 = 6
</p>
<p>
D = 6 - 6 = <b>0</b>
</p>

<p>
Paso 2. Como D = 0, analizamos por sustitución. De la tercera ecuación, 2x = 2, obtenemos <b>x = 1</b>.
</p>

<p>
Paso 3. Sustituimos x = 1 en las otras dos ecuaciones:
</p>

<p>
-3(1) - 3y + 3z = -12 → -3y + 3z = -9 → y = z + 3<br>
5(1) + y - z = 8 → y - z = 3 → y = z + 3
</p>

<p>
Las dos ecuaciones dicen lo mismo, así que z puede valer cualquier número. Si z = t:
</p>

<p>
Solución: <b>x = 1, y = t + 3, z = t</b> (infinitas soluciones, con t cualquier número real).
</p>

<h2>4. Procedimiento general para ecuaciones matriciales</h2>

<h3>¿Cómo se resuelven?</h3>

<p>
Una ecuación matricial es una ecuación donde la incógnita es una matriz (por ejemplo A·X + B = C). Se resuelve igual que una ecuación normal: primero se despeja el término que contiene a la incógnita y después se "quita" la matriz A multiplicando por su inversa. 
</p>

<h3>Pasos generales</h3>

<ul>
<li>
Paso 1. Despejar el término con la incógnita, pasando las demás matrices al otro lado con la operación contraria (suma o resta).
</li>
<li>
Paso 2. Calcular el determinante de A. Si det(A) = 0, la matriz no tiene inversa y no se puede continuar por este camino.
</li>
<li>
Paso 3. Calcular la inversa de A. Para una matriz 2x2 = [ a b ; c d ]:
<br>A⁻¹ = (1 / det(A)) * [ d &nbsp; -b ; -c &nbsp; a ]
</li>
<li>
Paso 4. Multiplicar por A⁻¹ <b>del lado izquierdo</b> en ambos lados: A⁻¹ * A * X = A⁻¹ * T, es decir, X = A⁻¹ * T. (El orden importa, porque el producto de matrices no es conmutativo.)
</li>
<li>
Paso 5. Comprobar sustituyendo el resultado en la ecuación original.
</li>
</ul>

<h2>5. Ejemplo completo: Ecuación matricial 2x2</h2>

<h3>Resolver la ecuación para Z</h3>

<p>
Sea la ecuación:
</p>

<p>
[ 10 &nbsp; 5 ] &nbsp;* Z + [ -1 &nbsp; 1 ] &nbsp;= [ 29 &nbsp; 16 ]<br>
[ 2 &nbsp; 0 ] &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[ -2 &nbsp; -7 ] &nbsp;&nbsp;[ 14 &nbsp; -7 ]
</p>

<p>
Paso 1. Despejamos el término con Z, restando la matriz [ -1 1 ; -2 -7 ] en ambos lados:
</p>

<p>
[ 10 &nbsp; 5 ; 2 &nbsp; 0 ] * Z = [ 29 &nbsp; 16 ; 14 &nbsp; -7 ] - [ -1 &nbsp; 1 ; -2 &nbsp; -7 ]
</p>
<p>
[ 10 &nbsp; 5 ; 2 &nbsp; 0 ] * Z = [ 30 &nbsp; 15 ; 16 &nbsp; 0 ]
</p>

<p>
Paso 2. Calculamos el determinante de A = [ 10 5 ; 2 0 ]:
</p>

<p>
det(A) = (10 * 0) - (5 * 2) = 0 - 10 = <b>-10</b>
</p>

<p>
Como det(A) es diferente de cero, A tiene inversa.
</p>

<p>
Paso 3. Calculamos la inversa:
</p>

<p>
A⁻¹ = (1 / -10) * [ 0 &nbsp; -5 ; -2 &nbsp; 10 ]
</p>
<p>
A⁻¹ = [ 0 &nbsp; 1/2 ; 1/5 &nbsp; -1 ]
</p>

<p>
Paso 4. Multiplicamos A⁻¹ por [ 30 15 ; 16 0 ] (fila por columna):
</p>

<p>
Entrada (1,1): (0 * 30) + (1/2 * 16) = 8
</p>
<p>
Entrada (1,2): (0 * 15) + (1/2 * 0) = 0
</p>
<p>
Entrada (2,1): (1/5 * 30) + (-1 * 16) = 6 - 16 = -10
</p>
<p>
Entrada (2,2): (1/5 * 15) + (-1 * 0) = 3
</p>

<p>
Z = [ 8 &nbsp; 0 ; -10 &nbsp; 3 ]
</p>

<p>
Paso 5. Comprobación en la ecuación original:
</p>

<p>
A * Z = [ (10)(8) + (5)(-10) &nbsp; (10)(0) + (5)(3) ; (2)(8) + (0)(-10) &nbsp; (2)(0) + (0)(3) ] = [ 30 &nbsp; 15 ; 16 &nbsp; 0 ]
</p>
<p>
A * Z + [ -1 1 ; -2 -7 ] = [ 29 &nbsp; 16 ; 14 &nbsp; -7 ] ✔
</p>

<p>
Resultado: <b>Z = [ 8 &nbsp; 0 ; -10 &nbsp; 3 ]</b>.
</p>

<h2>6. Caso especial: matriz sin inversa</h2>

<h3>Ejemplo resuelto</h3>

<p>
Resolver:
</p>

<p>
[ 0 &nbsp; 0 ; 5 &nbsp; -5 ] * X - [ 6 ; 2 ] = [ -6 ; 8 ]
</p>

<p>
Paso 1. Despejamos el término con X:
</p>

<p>
[ 0 &nbsp; 0 ; 5 &nbsp; -5 ] * X = [ -6 ; 8 ] + [ 6 ; 2 ] = [ 0 ; 10 ]
</p>

<p>
Paso 2. Calculamos el determinante: det(A) = (0)(-5) - (0)(5) = <b>0</b>. La matriz no tiene inversa, así que no podemos usar A⁻¹.
</p>

<p>
Paso 3. Planteamos X = [ x1 ; x2 ] y multiplicamos directamente:
</p>

<p>
Fila 1: 0 = 0 (siempre se cumple)<br>
Fila 2: 5x1 - 5x2 = 10 → x1 - x2 = 2 → x1 = x2 + 2
</p>

<p>
Hay una sola ecuación útil para dos incógnitas, entonces x2 puede ser cualquier número t.
</p>

<p>
Paso 4. Comprobación: [ 0 0 ; 5 -5 ] * [ t + 2 ; t ] - [ 6 ; 2 ] = [ 0 ; 10 ] - [ 6 ; 2 ] = [ -6 ; 8 ] ✔
</p>

<p>
Resultado: <b>X = [ t + 2 ; t ]</b> (infinitas soluciones).
</p>

<h2>7. Problema de planteamiento propio</h2>

<h3>Situación</h3>

<p>
En una cafetería se sabe lo que pagó cada mesa, pero no el precio de cada producto. 
La mesa 1 pidió 2 cafés, 1 pan y 1 jugo, y pagó $105. 
La mesa 2 pidió 1 café, 3 panes y 2 jugos, y pagó $140. 
La mesa 3 pidió 3 cafés, 2 panes y 1 jugo, y pagó $155. 
¿Cuál es el precio de cada producto?
</p>

<h3>Paso 1. Incógnitas</h3>

<p>
x = precio de un café<br>
y = precio de un pan<br>
z = precio de un jugo
</p>

<h3>Paso 2. Traducción</h3>

<p>
Cada mesa paga la suma de los precios de lo que pidió, multiplicados por la cantidad de cada producto.
</p>

<h3>Paso 3. Ecuaciones</h3>

<p>
2x + y + z = 105<br>
x + 3y + 2z = 140<br>
3x + 2y + z = 155
</p>

<h3>Paso 4. Solución por Cramer</h3>

<p>
Determinante del sistema:
</p>
<p>
[ 2 &nbsp; 1 &nbsp; 1 ]<br>
[ 1 &nbsp; 3 &nbsp; 2 ]<br>
[ 3 &nbsp; 2 &nbsp; 1 ]
</p>
<p>
Diagonales descendentes: (2 * 3 * 1) + (1 * 2 * 3) + (1 * 1 * 2) = 6 + 6 + 2 = 14
</p>
<p>
Diagonales ascendentes: (1 * 3 * 3) + (2 * 2 * 2) + (1 * 1 * 1) = 9 + 8 + 1 = 18
</p>
<p>
D = 14 - 18 = <b>-4</b>
</p>

<p>
Determinante Dx (columna de x reemplazada por 105, 140, 155):
</p>
<p>
Diagonales descendentes: (105 * 3 * 1) + (1 * 2 * 155) + (1 * 140 * 2) = 315 + 310 + 280 = 905
</p>
<p>
Diagonales ascendentes: (1 * 3 * 155) + (105 * 2 * 2) + (1 * 140 * 1) = 465 + 420 + 140 = 1025
</p>
<p>
Dx = 905 - 1025 = <b>-120</b>
</p>

<p>
Determinante Dy (columna de y reemplazada por 105, 140, 155):
</p>
<p>
Diagonales descendentes: (2 * 140 * 1) + (105 * 2 * 3) + (1 * 1 * 155) = 280 + 630 + 155 = 1065
</p>
<p>
Diagonales ascendentes: (1 * 140 * 3) + (2 * 2 * 155) + (105 * 1 * 1) = 420 + 620 + 105 = 1145
</p>
<p>
Dy = 1065 - 1145 = <b>-80</b>
</p>

<p>
Determinante Dz (columna de z reemplazada por 105, 140, 155):
</p>
<p>
Diagonales descendentes: (2 * 3 * 155) + (1 * 140 * 3) + (105 * 1 * 2) = 930 + 420 + 210 = 1560
</p>
<p>
Diagonales ascendentes: (105 * 3 * 3) + (2 * 140 * 2) + (1 * 1 * 155) = 945 + 560 + 155 = 1660
</p>
<p>
Dz = 1560 - 1660 = <b>-100</b>
</p>

<p>
x = -120 / -4 = <b>30</b><br>
y = -80 / -4 = <b>20</b><br>
z = -100 / -4 = <b>25</b>
</p>

<h3>Paso 5. Validación contra el enunciado</h3>

<p>
Mesa 1: 2(30) + 20 + 25 = 60 + 20 + 25 = 105 ✔<br>
Mesa 2: 30 + 3(20) + 2(25) = 30 + 60 + 50 = 140 ✔<br>
Mesa 3: 3(30) + 2(20) + 25 = 90 + 40 + 25 = 155 ✔
</p>

<p>
Un café cuesta $30, un pan $20 y un jugo $25.
</p>

<h2>Conclusión</h2>

<p>
La Regla de Cramer convierte la resolución de un sistema en un conjunto de determinantes, lo que la hace muy ordenada para sistemas 3x3. 
Lo primero que se debe revisar siempre es el determinante del sistema: si D = 0, no hay solución única y hay que analizar el sistema con otro método.
</p>

<p>
En las ecuaciones matriciales la lógica es la misma que en las ecuaciones normales: despejar la incógnita y deshacer la operación. 
La diferencia es que en lugar de dividir se multiplica por la matriz inversa, siempre del mismo lado, y solo es posible cuando el determinante de la matriz es diferente de cero.
</p>

</section>`;
