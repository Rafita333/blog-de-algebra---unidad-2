# Actividad 28. Regla de Cramer y ecuaciones matriciales
**Instrucciones:** Resolver los ejercicios 53-60 por **Regla de Cramer** y 61-68 resolviendo las **ecuaciones matriciales**

---

# Ejercicio 53 (Cramer)

**Sistema:**

- -3x - 3y + 3z = -12
- 5x + y - z = 8
- 2x = 2

**Matriz de coeficientes y términos independientes:**

| | x | y | z | Término |
|:-:|:-:|:-:|:-:|:-:|
| **R1** | -3 | -3 | 3 | -12 |
| **R2** | 5 | 1 | -1 | 8 |
| **R3** | 2 | 0 | 0 | 2 |

**Determinante del sistema** `D` (regla de Sarrus):

| | x | y | z |
|:-:|:-:|:-:|:-:|
| **F1** | -3 | -3 | 3 |
| **F2** | 5 | 1 | -1 |
| **F3** | 2 | 0 | 0 |

```
D = a11·a22·a33 + a12·a23·a31 + a13·a21·a32 - a13·a22·a31 - a11·a23·a32 - a12·a21·a33
D = (-3)·1·0 + (-3)·(-1)·2 + 3·5·0
  - 3·1·2 - (-3)·(-1)·0 - (-3)·5·0
D = 0 + 6 + 0 - 6 - 0 - 0
D = 0
```

**D = 0** → no se puede aplicar la regla de Cramer (no hay solución única).

**Se analiza el sistema por otro camino** (el sistema puede ser inconsistente o tener infinitas soluciones).

**Análisis:** de la tercera ecuación, 2x = 2, entonces **x = 1**. Sustituyo en las otras dos:

```
-3(1) - 3y + 3z = -12  →  -3y + 3z = -9  →  -y + z = -3  →  y = z + 3
5(1) + y - z = 8       →  y - z = 3      →  y = z + 3
```

Las dos ecuaciones dicen lo mismo (son dependientes), así que z puede valer cualquier número. Si z = t:

**Comprobación (con z = t):**

- -3x - 3y + 3z = -12 → (-3)(1) + (-3)(t + 3) + 3t = -3 - 3t - 9 + 3t = -12 ✔
- 5x + y - z = 8 → (5)(1) + (t + 3) - t = 8 ✔
- 2x = 2 → (2)(1) = 2 ✔

## Resultado del ejercicio 53

**Infinitas soluciones: x = 1, y = t + 3, z = t (t cualquier número real)**

---

# Ejercicio 54 (Cramer)

**Sistema:**

- 5b - 5c = 10
- a - 2c = -13
- -4a + 2b - 6c = 8

**Matriz de coeficientes y términos independientes:**

| | a | b | c | Término |
|:-:|:-:|:-:|:-:|:-:|
| **R1** | 0 | 5 | -5 | 10 |
| **R2** | 1 | 0 | -2 | -13 |
| **R3** | -4 | 2 | -6 | 8 |

**Determinante del sistema** `D` (regla de Sarrus):

| | a | b | c |
|:-:|:-:|:-:|:-:|
| **F1** | 0 | 5 | -5 |
| **F2** | 1 | 0 | -2 |
| **F3** | -4 | 2 | -6 |

```
D = a11·a22·a33 + a12·a23·a31 + a13·a21·a32 - a13·a22·a31 - a11·a23·a32 - a12·a21·a33
D = 0·0·(-6) + 5·(-2)·(-4) + (-5)·1·2
  - (-5)·0·(-4) - 0·(-2)·2 - 5·1·(-6)
D = 0 + 40 + (-10) - 0 - 0 - (-30)
D = 60
```

**D = 60**, como D ≠ 0 el sistema tiene solución única.

**Determinante `Da`** (se reemplaza la columna de **a** por los términos independientes):

| | a | b | c |
|:-:|:-:|:-:|:-:|
| **F1** | 10 | 5 | -5 |
| **F2** | -13 | 0 | -2 |
| **F3** | 8 | 2 | -6 |

```
Da = 10·0·(-6) + 5·(-2)·8 + (-5)·(-13)·2
  - (-5)·0·8 - 10·(-2)·2 - 5·(-13)·(-6)
Da = 0 + (-80) + 130 - 0 - (-40) - 390
Da = -300
```

```
a = Da/D = -300/60 = -5
```

**a = -5**

**Determinante `Db`** (se reemplaza la columna de **b** por los términos independientes):

| | a | b | c |
|:-:|:-:|:-:|:-:|
| **F1** | 0 | 10 | -5 |
| **F2** | 1 | -13 | -2 |
| **F3** | -4 | 8 | -6 |

```
Db = 0·(-13)·(-6) + 10·(-2)·(-4) + (-5)·1·8
  - (-5)·(-13)·(-4) - 0·(-2)·8 - 10·1·(-6)
Db = 0 + 80 + (-40) - (-260) - 0 - (-60)
Db = 360
```

```
b = Db/D = 360/60 = 6
```

**b = 6**

**Determinante `Dc`** (se reemplaza la columna de **c** por los términos independientes):

| | a | b | c |
|:-:|:-:|:-:|:-:|
| **F1** | 0 | 5 | 10 |
| **F2** | 1 | 0 | -13 |
| **F3** | -4 | 2 | 8 |

```
Dc = 0·0·8 + 5·(-13)·(-4) + 10·1·2
  - 10·0·(-4) - 0·(-13)·2 - 5·1·8
Dc = 0 + 260 + 20 - 0 - 0 - 40
Dc = 240
```

```
c = Dc/D = 240/60 = 4
```

**c = 4**

**Comprobación en las ecuaciones originales:**

- 5b - 5c = 10 → (0)(-5) + (5)(6) + (-5)(4) = 10 ✔
- a - 2c = -13 → (1)(-5) + (0)(6) + (-2)(4) = -13 ✔
- -4a + 2b - 6c = 8 → (-4)(-5) + (2)(6) + (-6)(4) = 8 ✔

## Resultado del ejercicio 54

**a = -5, b = 6, c = 4**

---

# Ejercicio 55 (Cramer)

**Sistema:**

- x - z = 2
- -4x + 6y = -10
- -6x + 5y - z = -21

**Matriz de coeficientes y términos independientes:**

| | x | y | z | Término |
|:-:|:-:|:-:|:-:|:-:|
| **R1** | 1 | 0 | -1 | 2 |
| **R2** | -4 | 6 | 0 | -10 |
| **R3** | -6 | 5 | -1 | -21 |

**Determinante del sistema** `D` (regla de Sarrus):

| | x | y | z |
|:-:|:-:|:-:|:-:|
| **F1** | 1 | 0 | -1 |
| **F2** | -4 | 6 | 0 |
| **F3** | -6 | 5 | -1 |

```
D = a11·a22·a33 + a12·a23·a31 + a13·a21·a32 - a13·a22·a31 - a11·a23·a32 - a12·a21·a33
D = 1·6·(-1) + 0·0·(-6) + (-1)·(-4)·5
  - (-1)·6·(-6) - 1·0·5 - 0·(-4)·(-1)
D = (-6) + 0 + 20 - 36 - 0 - 0
D = -22
```

**D = -22**, como D ≠ 0 el sistema tiene solución única.

**Determinante `Dx`** (se reemplaza la columna de **x** por los términos independientes):

| | x | y | z |
|:-:|:-:|:-:|:-:|
| **F1** | 2 | 0 | -1 |
| **F2** | -10 | 6 | 0 |
| **F3** | -21 | 5 | -1 |

```
Dx = 2·6·(-1) + 0·0·(-21) + (-1)·(-10)·5
  - (-1)·6·(-21) - 2·0·5 - 0·(-10)·(-1)
Dx = (-12) + 0 + 50 - 126 - 0 - 0
Dx = -88
```

```
x = Dx/D = -88/(-22) = 4
```

**x = 4**

**Determinante `Dy`** (se reemplaza la columna de **y** por los términos independientes):

| | x | y | z |
|:-:|:-:|:-:|:-:|
| **F1** | 1 | 2 | -1 |
| **F2** | -4 | -10 | 0 |
| **F3** | -6 | -21 | -1 |

```
Dy = 1·(-10)·(-1) + 2·0·(-6) + (-1)·(-4)·(-21)
  - (-1)·(-10)·(-6) - 1·0·(-21) - 2·(-4)·(-1)
Dy = 10 + 0 + (-84) - (-60) - 0 - 8
Dy = -22
```

```
y = Dy/D = -22/(-22) = 1
```

**y = 1**

**Determinante `Dz`** (se reemplaza la columna de **z** por los términos independientes):

| | x | y | z |
|:-:|:-:|:-:|:-:|
| **F1** | 1 | 0 | 2 |
| **F2** | -4 | 6 | -10 |
| **F3** | -6 | 5 | -21 |

```
Dz = 1·6·(-21) + 0·(-10)·(-6) + 2·(-4)·5
  - 2·6·(-6) - 1·(-10)·5 - 0·(-4)·(-21)
Dz = (-126) + 0 + (-40) - (-72) - (-50) - 0
Dz = -44
```

```
z = Dz/D = -44/(-22) = 2
```

**z = 2**

**Comprobación en las ecuaciones originales:**

- x - z = 2 → (1)(4) + (0)(1) + (-1)(2) = 2 ✔
- -4x + 6y = -10 → (-4)(4) + (6)(1) + (0)(2) = -10 ✔
- -6x + 5y - z = -21 → (-6)(4) + (5)(1) + (-1)(2) = -21 ✔

## Resultado del ejercicio 55

**x = 4, y = 1, z = 2**

---

# Ejercicio 56 (Cramer)

**Sistema:**

- 4x - 6y + z = -3
- 2x = -6
- 3x - 4y - 2z = 5

**Matriz de coeficientes y términos independientes:**

| | x | y | z | Término |
|:-:|:-:|:-:|:-:|:-:|
| **R1** | 4 | -6 | 1 | -3 |
| **R2** | 2 | 0 | 0 | -6 |
| **R3** | 3 | -4 | -2 | 5 |

**Determinante del sistema** `D` (regla de Sarrus):

| | x | y | z |
|:-:|:-:|:-:|:-:|
| **F1** | 4 | -6 | 1 |
| **F2** | 2 | 0 | 0 |
| **F3** | 3 | -4 | -2 |

```
D = a11·a22·a33 + a12·a23·a31 + a13·a21·a32 - a13·a22·a31 - a11·a23·a32 - a12·a21·a33
D = 4·0·(-2) + (-6)·0·3 + 1·2·(-4)
  - 1·0·3 - 4·0·(-4) - (-6)·2·(-2)
D = 0 + 0 + (-8) - 0 - 0 - 24
D = -32
```

**D = -32**, como D ≠ 0 el sistema tiene solución única.

**Determinante `Dx`** (se reemplaza la columna de **x** por los términos independientes):

| | x | y | z |
|:-:|:-:|:-:|:-:|
| **F1** | -3 | -6 | 1 |
| **F2** | -6 | 0 | 0 |
| **F3** | 5 | -4 | -2 |

```
Dx = (-3)·0·(-2) + (-6)·0·5 + 1·(-6)·(-4)
  - 1·0·5 - (-3)·0·(-4) - (-6)·(-6)·(-2)
Dx = 0 + 0 + 24 - 0 - 0 - (-72)
Dx = 96
```

```
x = Dx/D = 96/(-32) = -3
```

**x = -3**

**Determinante `Dy`** (se reemplaza la columna de **y** por los términos independientes):

| | x | y | z |
|:-:|:-:|:-:|:-:|
| **F1** | 4 | -3 | 1 |
| **F2** | 2 | -6 | 0 |
| **F3** | 3 | 5 | -2 |

```
Dy = 4·(-6)·(-2) + (-3)·0·3 + 1·2·5
  - 1·(-6)·3 - 4·0·5 - (-3)·2·(-2)
Dy = 48 + 0 + 10 - (-18) - 0 - 12
Dy = 64
```

```
y = Dy/D = 64/(-32) = -2
```

**y = -2**

**Determinante `Dz`** (se reemplaza la columna de **z** por los términos independientes):

| | x | y | z |
|:-:|:-:|:-:|:-:|
| **F1** | 4 | -6 | -3 |
| **F2** | 2 | 0 | -6 |
| **F3** | 3 | -4 | 5 |

```
Dz = 4·0·5 + (-6)·(-6)·3 + (-3)·2·(-4)
  - (-3)·0·3 - 4·(-6)·(-4) - (-6)·2·5
Dz = 0 + 108 + 24 - 0 - 96 - (-60)
Dz = 96
```

```
z = Dz/D = 96/(-32) = -3
```

**z = -3**

**Comprobación en las ecuaciones originales:**

- 4x - 6y + z = -3 → (4)(-3) + (-6)(-2) + (1)(-3) = -3 ✔
- 2x = -6 → (2)(-3) + (0)(-2) + (0)(-3) = -6 ✔
- 3x - 4y - 2z = 5 → (3)(-3) + (-4)(-2) + (-2)(-3) = 5 ✔

## Resultado del ejercicio 56

**x = -3, y = -2, z = -3**

---

# Ejercicio 57 (Cramer)

**Sistema:**

- -x + 2y - 5z = 26
- -x - 4y + z = -16
- -y + z = -7

**Matriz de coeficientes y términos independientes:**

| | x | y | z | Término |
|:-:|:-:|:-:|:-:|:-:|
| **R1** | -1 | 2 | -5 | 26 |
| **R2** | -1 | -4 | 1 | -16 |
| **R3** | 0 | -1 | 1 | -7 |

**Determinante del sistema** `D` (regla de Sarrus):

| | x | y | z |
|:-:|:-:|:-:|:-:|
| **F1** | -1 | 2 | -5 |
| **F2** | -1 | -4 | 1 |
| **F3** | 0 | -1 | 1 |

```
D = a11·a22·a33 + a12·a23·a31 + a13·a21·a32 - a13·a22·a31 - a11·a23·a32 - a12·a21·a33
D = (-1)·(-4)·1 + 2·1·0 + (-5)·(-1)·(-1)
  - (-5)·(-4)·0 - (-1)·1·(-1) - 2·(-1)·1
D = 4 + 0 + (-5) - 0 - 1 - (-2)
D = 0
```

**D = 0** → no se puede aplicar la regla de Cramer (no hay solución única).

**Se analiza el sistema por otro camino** (el sistema puede ser inconsistente o tener infinitas soluciones).

**Análisis:** resto la ecuación 1 menos la ecuación 2:

```
(-x + 2y - 5z) - (-x - 4y + z) = 26 - (-16)
6y - 6z = 42
y - z = 7
```

La ecuación 3 (-y + z = -7) es lo mismo que y - z = 7, así que hay una ecuación de más (dependiente). Con z = t:

```
y = t + 7
-x + 2(t + 7) - 5t = 26
-x - 3t + 14 = 26
x = -3t - 12
```

**Comprobación (con z = t):**

- -x + 2y - 5z = 26 → -(-3t - 12) + 2(t + 7) - 5t = 3t + 12 + 2t + 14 - 5t = 26 ✔
- -x - 4y + z = -16 → -(-3t - 12) - 4(t + 7) + t = 3t + 12 - 4t - 28 + t = -16 ✔
- -y + z = -7 → -(t + 7) + t = -7 ✔

## Resultado del ejercicio 57

**Infinitas soluciones: x = -3t - 12, y = t + 7, z = t (t cualquier número real)**

---

# Ejercicio 58 (Cramer)

**Sistema:**

- -3x - 5y - z = 11
- -4z = -12
- 5x - y + z = 17

**Matriz de coeficientes y términos independientes:**

| | x | y | z | Término |
|:-:|:-:|:-:|:-:|:-:|
| **R1** | -3 | -5 | -1 | 11 |
| **R2** | 0 | 0 | -4 | -12 |
| **R3** | 5 | -1 | 1 | 17 |

**Determinante del sistema** `D` (regla de Sarrus):

| | x | y | z |
|:-:|:-:|:-:|:-:|
| **F1** | -3 | -5 | -1 |
| **F2** | 0 | 0 | -4 |
| **F3** | 5 | -1 | 1 |

```
D = a11·a22·a33 + a12·a23·a31 + a13·a21·a32 - a13·a22·a31 - a11·a23·a32 - a12·a21·a33
D = (-3)·0·1 + (-5)·(-4)·5 + (-1)·0·(-1)
  - (-1)·0·5 - (-3)·(-4)·(-1) - (-5)·0·1
D = 0 + 100 + 0 - 0 - (-12) - 0
D = 112
```

**D = 112**, como D ≠ 0 el sistema tiene solución única.

**Determinante `Dx`** (se reemplaza la columna de **x** por los términos independientes):

| | x | y | z |
|:-:|:-:|:-:|:-:|
| **F1** | 11 | -5 | -1 |
| **F2** | -12 | 0 | -4 |
| **F3** | 17 | -1 | 1 |

```
Dx = 11·0·1 + (-5)·(-4)·17 + (-1)·(-12)·(-1)
  - (-1)·0·17 - 11·(-4)·(-1) - (-5)·(-12)·1
Dx = 0 + 340 + (-12) - 0 - 44 - 60
Dx = 224
```

```
x = Dx/D = 224/112 = 2
```

**x = 2**

**Determinante `Dy`** (se reemplaza la columna de **y** por los términos independientes):

| | x | y | z |
|:-:|:-:|:-:|:-:|
| **F1** | -3 | 11 | -1 |
| **F2** | 0 | -12 | -4 |
| **F3** | 5 | 17 | 1 |

```
Dy = (-3)·(-12)·1 + 11·(-4)·5 + (-1)·0·17
  - (-1)·(-12)·5 - (-3)·(-4)·17 - 11·0·1
Dy = 36 + (-220) + 0 - 60 - 204 - 0
Dy = -448
```

```
y = Dy/D = -448/112 = -4
```

**y = -4**

**Determinante `Dz`** (se reemplaza la columna de **z** por los términos independientes):

| | x | y | z |
|:-:|:-:|:-:|:-:|
| **F1** | -3 | -5 | 11 |
| **F2** | 0 | 0 | -12 |
| **F3** | 5 | -1 | 17 |

```
Dz = (-3)·0·17 + (-5)·(-12)·5 + 11·0·(-1)
  - 11·0·5 - (-3)·(-12)·(-1) - (-5)·0·17
Dz = 0 + 300 + 0 - 0 - (-36) - 0
Dz = 336
```

```
z = Dz/D = 336/112 = 3
```

**z = 3**

**Comprobación en las ecuaciones originales:**

- -3x - 5y - z = 11 → (-3)(2) + (-5)(-4) + (-1)(3) = 11 ✔
- -4z = -12 → (0)(2) + (0)(-4) + (-4)(3) = -12 ✔
- 5x - y + z = 17 → (5)(2) + (-1)(-4) + (1)(3) = 17 ✔

## Resultado del ejercicio 58

**x = 2, y = -4, z = 3**

---

# Ejercicio 59 (Cramer)

**Sistema:**

- -6r + s - 3t = -2
- 3r - t = -15
- 6r - 5s = -8

**Matriz de coeficientes y términos independientes:**

| | r | s | t | Término |
|:-:|:-:|:-:|:-:|:-:|
| **R1** | -6 | 1 | -3 | -2 |
| **R2** | 3 | 0 | -1 | -15 |
| **R3** | 6 | -5 | 0 | -8 |

**Determinante del sistema** `D` (regla de Sarrus):

| | r | s | t |
|:-:|:-:|:-:|:-:|
| **F1** | -6 | 1 | -3 |
| **F2** | 3 | 0 | -1 |
| **F3** | 6 | -5 | 0 |

```
D = a11·a22·a33 + a12·a23·a31 + a13·a21·a32 - a13·a22·a31 - a11·a23·a32 - a12·a21·a33
D = (-6)·0·0 + 1·(-1)·6 + (-3)·3·(-5)
  - (-3)·0·6 - (-6)·(-1)·(-5) - 1·3·0
D = 0 + (-6) + 45 - 0 - (-30) - 0
D = 69
```

**D = 69**, como D ≠ 0 el sistema tiene solución única.

**Determinante `Dr`** (se reemplaza la columna de **r** por los términos independientes):

| | r | s | t |
|:-:|:-:|:-:|:-:|
| **F1** | -2 | 1 | -3 |
| **F2** | -15 | 0 | -1 |
| **F3** | -8 | -5 | 0 |

```
Dr = (-2)·0·0 + 1·(-1)·(-8) + (-3)·(-15)·(-5)
  - (-3)·0·(-8) - (-2)·(-1)·(-5) - 1·(-15)·0
Dr = 0 + 8 + (-225) - 0 - (-10) - 0
Dr = -207
```

```
r = Dr/D = -207/69 = -3
```

**r = -3**

**Determinante `Ds`** (se reemplaza la columna de **s** por los términos independientes):

| | r | s | t |
|:-:|:-:|:-:|:-:|
| **F1** | -6 | -2 | -3 |
| **F2** | 3 | -15 | -1 |
| **F3** | 6 | -8 | 0 |

```
Ds = (-6)·(-15)·0 + (-2)·(-1)·6 + (-3)·3·(-8)
  - (-3)·(-15)·6 - (-6)·(-1)·(-8) - (-2)·3·0
Ds = 0 + 12 + 72 - 270 - (-48) - 0
Ds = -138
```

```
s = Ds/D = -138/69 = -2
```

**s = -2**

**Determinante `Dt`** (se reemplaza la columna de **t** por los términos independientes):

| | r | s | t |
|:-:|:-:|:-:|:-:|
| **F1** | -6 | 1 | -2 |
| **F2** | 3 | 0 | -15 |
| **F3** | 6 | -5 | -8 |

```
Dt = (-6)·0·(-8) + 1·(-15)·6 + (-2)·3·(-5)
  - (-2)·0·6 - (-6)·(-15)·(-5) - 1·3·(-8)
Dt = 0 + (-90) + 30 - 0 - (-450) - (-24)
Dt = 414
```

```
t = Dt/D = 414/69 = 6
```

**t = 6**

**Comprobación en las ecuaciones originales:**

- -6r + s - 3t = -2 → (-6)(-3) + (1)(-2) + (-3)(6) = -2 ✔
- 3r - t = -15 → (3)(-3) + (0)(-2) + (-1)(6) = -15 ✔
- 6r - 5s = -8 → (6)(-3) + (-5)(-2) + (0)(6) = -8 ✔

## Resultado del ejercicio 59

**r = -3, s = -2, t = 6**

---

# Ejercicio 60 (Cramer)

**Sistema:**

- 5a + 4b = -16
- 2a + 4b + 4c = -24
- 6a + c = -2

**Matriz de coeficientes y términos independientes:**

| | a | b | c | Término |
|:-:|:-:|:-:|:-:|:-:|
| **R1** | 5 | 4 | 0 | -16 |
| **R2** | 2 | 4 | 4 | -24 |
| **R3** | 6 | 0 | 1 | -2 |

**Determinante del sistema** `D` (regla de Sarrus):

| | a | b | c |
|:-:|:-:|:-:|:-:|
| **F1** | 5 | 4 | 0 |
| **F2** | 2 | 4 | 4 |
| **F3** | 6 | 0 | 1 |

```
D = a11·a22·a33 + a12·a23·a31 + a13·a21·a32 - a13·a22·a31 - a11·a23·a32 - a12·a21·a33
D = 5·4·1 + 4·4·6 + 0·2·0
  - 0·4·6 - 5·4·0 - 4·2·1
D = 20 + 96 + 0 - 0 - 0 - 8
D = 108
```

**D = 108**, como D ≠ 0 el sistema tiene solución única.

**Determinante `Da`** (se reemplaza la columna de **a** por los términos independientes):

| | a | b | c |
|:-:|:-:|:-:|:-:|
| **F1** | -16 | 4 | 0 |
| **F2** | -24 | 4 | 4 |
| **F3** | -2 | 0 | 1 |

```
Da = (-16)·4·1 + 4·4·(-2) + 0·(-24)·0
  - 0·4·(-2) - (-16)·4·0 - 4·(-24)·1
Da = (-64) + (-32) + 0 - 0 - 0 - (-96)
Da = 0
```

```
a = Da/D = 0/108 = 0
```

**a = 0**

**Determinante `Db`** (se reemplaza la columna de **b** por los términos independientes):

| | a | b | c |
|:-:|:-:|:-:|:-:|
| **F1** | 5 | -16 | 0 |
| **F2** | 2 | -24 | 4 |
| **F3** | 6 | -2 | 1 |

```
Db = 5·(-24)·1 + (-16)·4·6 + 0·2·(-2)
  - 0·(-24)·6 - 5·4·(-2) - (-16)·2·1
Db = (-120) + (-384) + 0 - 0 - (-40) - (-32)
Db = -432
```

```
b = Db/D = -432/108 = -4
```

**b = -4**

**Determinante `Dc`** (se reemplaza la columna de **c** por los términos independientes):

| | a | b | c |
|:-:|:-:|:-:|:-:|
| **F1** | 5 | 4 | -16 |
| **F2** | 2 | 4 | -24 |
| **F3** | 6 | 0 | -2 |

```
Dc = 5·4·(-2) + 4·(-24)·6 + (-16)·2·0
  - (-16)·4·6 - 5·(-24)·0 - 4·2·(-2)
Dc = (-40) + (-576) + 0 - (-384) - 0 - (-16)
Dc = -216
```

```
c = Dc/D = -216/108 = -2
```

**c = -2**

**Comprobación en las ecuaciones originales:**

- 5a + 4b = -16 → (5)(0) + (4)(-4) + (0)(-2) = -16 ✔
- 2a + 4b + 4c = -24 → (2)(0) + (4)(-4) + (4)(-2) = -24 ✔
- 6a + c = -2 → (6)(0) + (0)(-4) + (1)(-2) = -2 ✔

## Resultado del ejercicio 60

**a = 0, b = -4, c = -2**

---

# Ejercicio 61 (Ecuación matricial)

**Ecuación:**

```
[0 0 ; 5 -5] · X - [6 ; 2] = [-6 ; 8]
```

**Paso 1: despejar el término con X**

```
[0 0 ; 5 -5] · X = [-6 ; 8] + [6 ; 2]
[0 0 ; 5 -5] · X = [0 ; 10]
```

**Paso 2: determinante de la matriz A**

```
A = [0 0 ; 5 -5]
det(A) = (0)(-5) - (0)(5) = 0
```

**det(A) = 0** → A **no tiene inversa**, así que no se puede hacer X = A⁻¹ · [0 ; 10]. Se resuelve planteando X = [x1 ; x2] y multiplicando:

```
[0 0 ; 5 -5] · [x1 ; x2] = [ 0·x1 + 0·x2 ; 5·x1 - 5·x2 ] = [0 ; 10]

fila 1: 0 = 0          (siempre se cumple)
fila 2: 5x1 - 5x2 = 10
        x1 - x2 = 2
        x1 = x2 + 2
```

Hay una sola ecuación útil para dos incógnitas, entonces x2 puede ser cualquier número t.

**Comprobación (con x2 = t):**

```
[0 0 ; 5 -5] · [t + 2 ; t] - [6 ; 2] = [0 ; 5(t + 2) - 5t] - [6 ; 2]
                                      = [0 ; 10] - [6 ; 2] = [-6 ; 8] ✔
```

## Resultado del ejercicio 61

**Infinitas soluciones: X = [t + 2 ; t] (t cualquier número real)**

---

# Ejercicio 62 (Ecuación matricial)

**Ecuación:**

```
[10 5 ; 2 0] · Z + [-1 1 ; -2 -7] = [29 16 ; 14 -7]
```

**Paso 1: despejar el término con Z**

```
[10 5 ; 2 0] · Z = [29 16 ; 14 -7] - [-1 1 ; -2 -7]
[10 5 ; 2 0] · Z = [30 15 ; 16 0]
```

**Paso 2: determinante de la matriz A y su inversa**

```
A = [10 5 ; 2 0]
det(A) = (10)(0) - (5)(2) = 0 - (10) = -10
```

```
A⁻¹ = (1/det(A)) · [d -b ; -c a]
A⁻¹ = (1/(-10)) · [0 -5 ; -2 10]
A⁻¹ = [0 1/2 ; 1/5 -1]
```

**Paso 3: multiplicar por A⁻¹ a la izquierda**

```
Z = A⁻¹ · [30 15 ; 16 0]

entrada (1,1): 0·30 + 1/2·16 = 8
entrada (1,2): 0·15 + 1/2·0 = 0
entrada (2,1): 1/5·30 + (-1)·16 = -10
entrada (2,2): 1/5·15 + (-1)·0 = 3

Z = [8 0 ; -10 3]
```

**Comprobación en la ecuación original:**

```
A·Z = [30 15 ; 16 0]
A·Z + [-1 1 ; -2 -7] = [29 16 ; 14 -7] = [29 16 ; 14 -7] ✔
```

## Resultado del ejercicio 62

**Z = [8 0 ; -10 3]**

---

# Ejercicio 63 (Ecuación matricial)

**Ecuación:**

```
[6 ; 0] = [-3 -2 ; 7 8] · C + [5 ; -11]
```

**Paso 1: despejar el término con C**

```
[-3 -2 ; 7 8] · C = [6 ; 0] - [5 ; -11]
[-3 -2 ; 7 8] · C = [1 ; 11]
```

**Paso 2: determinante de la matriz A y su inversa**

```
A = [-3 -2 ; 7 8]
det(A) = (-3)(8) - (-2)(7) = -24 - (-14) = -10
```

```
A⁻¹ = (1/det(A)) · [d -b ; -c a]
A⁻¹ = (1/(-10)) · [8 2 ; -7 -3]
A⁻¹ = [-4/5 -1/5 ; 7/10 3/10]
```

**Paso 3: multiplicar por A⁻¹ a la izquierda**

```
C = A⁻¹ · [1 ; 11]

entrada (1,1): (-4/5)·1 + (-1/5)·11 = -3
entrada (2,1): 7/10·1 + 3/10·11 = 4

C = [-3 ; 4]
```

**Comprobación en la ecuación original:**

```
A·C = [1 ; 11]
A·C + [5 ; -11] = [6 ; 0] = [6 ; 0] ✔
```

## Resultado del ejercicio 63

**C = [-3 ; 4]**

---

# Ejercicio 64 (Ecuación matricial)

**Ecuación:**

```
[6 -37 ; -4 -47] = [11 -2 ; 5 -2] - ([-2 3 ; -3 3] · Y)
```

**Paso 1: despejar el término con Y**

```
[-2 3 ; -3 3] · Y = [11 -2 ; 5 -2] - [6 -37 ; -4 -47]
[-2 3 ; -3 3] · Y = [5 35 ; 9 45]
```

**Paso 2: determinante de la matriz A y su inversa**

```
A = [-2 3 ; -3 3]
det(A) = (-2)(3) - (3)(-3) = -6 - (-9) = 3
```

```
A⁻¹ = (1/det(A)) · [d -b ; -c a]
A⁻¹ = (1/3) · [3 -3 ; 3 -2]
A⁻¹ = [1 -1 ; 1 -2/3]
```

**Paso 3: multiplicar por A⁻¹ a la izquierda**

```
Y = A⁻¹ · [5 35 ; 9 45]

entrada (1,1): 1·5 + (-1)·9 = -4
entrada (1,2): 1·35 + (-1)·45 = -10
entrada (2,1): 1·5 + (-2/3)·9 = -1
entrada (2,2): 1·35 + (-2/3)·45 = 5

Y = [-4 -10 ; -1 5]
```

**Comprobación en la ecuación original:**

```
A·Y = [5 35 ; 9 45]
[11 -2 ; 5 -2] - A·Y = [6 -37 ; -4 -47] = [6 -37 ; -4 -47] ✔
```

## Resultado del ejercicio 64

**Y = [-4 -10 ; -1 5]**

---

# Ejercicio 65 (Ecuación matricial)

**Ecuación:**

```
[-23 -5 ; 31 -5] = [-2 5 ; 2 -6] · C - [-3 -2 ; 3 9]
```

**Paso 1: despejar el término con C**

```
[-2 5 ; 2 -6] · C = [-23 -5 ; 31 -5] + [-3 -2 ; 3 9]
[-2 5 ; 2 -6] · C = [-26 -7 ; 34 4]
```

**Paso 2: determinante de la matriz A y su inversa**

```
A = [-2 5 ; 2 -6]
det(A) = (-2)(-6) - (5)(2) = 12 - (10) = 2
```

```
A⁻¹ = (1/det(A)) · [d -b ; -c a]
A⁻¹ = (1/2) · [-6 -5 ; -2 -2]
A⁻¹ = [-3 -5/2 ; -1 -1]
```

**Paso 3: multiplicar por A⁻¹ a la izquierda**

```
C = A⁻¹ · [-26 -7 ; 34 4]

entrada (1,1): (-3)·(-26) + (-5/2)·34 = -7
entrada (1,2): (-3)·(-7) + (-5/2)·4 = 11
entrada (2,1): (-1)·(-26) + (-1)·34 = -8
entrada (2,2): (-1)·(-7) + (-1)·4 = 3

C = [-7 11 ; -8 3]
```

**Comprobación en la ecuación original:**

```
A·C = [-26 -7 ; 34 4]
A·C - [-3 -2 ; 3 9] = [-23 -5 ; 31 -5] = [-23 -5 ; 31 -5] ✔
```

## Resultado del ejercicio 65

**C = [-7 11 ; -8 3]**

---

# Ejercicio 66 (Ecuación matricial)

**Ecuación:**

```
[11 9 ; 4 -8] + [2 6 ; -1 -1] · X = [1 -13 ; 7 -5]
```

**Paso 1: despejar el término con X**

```
[2 6 ; -1 -1] · X = [1 -13 ; 7 -5] - [11 9 ; 4 -8]
[2 6 ; -1 -1] · X = [-10 -22 ; 3 3]
```

**Paso 2: determinante de la matriz A y su inversa**

```
A = [2 6 ; -1 -1]
det(A) = (2)(-1) - (6)(-1) = -2 - (-6) = 4
```

```
A⁻¹ = (1/det(A)) · [d -b ; -c a]
A⁻¹ = (1/4) · [-1 -6 ; 1 2]
A⁻¹ = [-1/4 -3/2 ; 1/4 1/2]
```

**Paso 3: multiplicar por A⁻¹ a la izquierda**

```
X = A⁻¹ · [-10 -22 ; 3 3]

entrada (1,1): (-1/4)·(-10) + (-3/2)·3 = -2
entrada (1,2): (-1/4)·(-22) + (-3/2)·3 = 1
entrada (2,1): 1/4·(-10) + 1/2·3 = -1
entrada (2,2): 1/4·(-22) + 1/2·3 = -4

X = [-2 1 ; -1 -4]
```

**Comprobación en la ecuación original:**

```
A·X = [-10 -22 ; 3 3]
[11 9 ; 4 -8] + A·X = [1 -13 ; 7 -5] = [1 -13 ; 7 -5] ✔
```

## Resultado del ejercicio 66

**X = [-2 1 ; -1 -4]**

---

# Ejercicio 67 (Ecuación matricial)

**Ecuación:**

```
[-25 ; -9] = [-2 ; 10] + [-4 -11 ; -2 -7] · Y
```

**Paso 1: despejar el término con Y**

```
[-4 -11 ; -2 -7] · Y = [-25 ; -9] - [-2 ; 10]
[-4 -11 ; -2 -7] · Y = [-23 ; -19]
```

**Paso 2: determinante de la matriz A y su inversa**

```
A = [-4 -11 ; -2 -7]
det(A) = (-4)(-7) - (-11)(-2) = 28 - (22) = 6
```

```
A⁻¹ = (1/det(A)) · [d -b ; -c a]
A⁻¹ = (1/6) · [-7 11 ; 2 -4]
A⁻¹ = [-7/6 11/6 ; 1/3 -2/3]
```

**Paso 3: multiplicar por A⁻¹ a la izquierda**

```
Y = A⁻¹ · [-23 ; -19]

entrada (1,1): (-7/6)·(-23) + 11/6·(-19) = -8
entrada (2,1): 1/3·(-23) + (-2/3)·(-19) = 5

Y = [-8 ; 5]
```

**Comprobación en la ecuación original:**

```
A·Y = [-23 ; -19]
[-2 ; 10] + A·Y = [-25 ; -9] = [-25 ; -9] ✔
```

## Resultado del ejercicio 67

**Y = [-8 ; 5]**

---

# Ejercicio 68 (Ecuación matricial)

**Ecuación:**

```
[0 ; -4] - ([3 2 ; 1 3] · X) = [9 ; 6]
```

**Paso 1: despejar el término con X**

```
[3 2 ; 1 3] · X = [0 ; -4] - [9 ; 6]
[3 2 ; 1 3] · X = [-9 ; -10]
```

**Paso 2: determinante de la matriz A y su inversa**

```
A = [3 2 ; 1 3]
det(A) = (3)(3) - (2)(1) = 9 - (2) = 7
```

```
A⁻¹ = (1/det(A)) · [d -b ; -c a]
A⁻¹ = (1/7) · [3 -2 ; -1 3]
A⁻¹ = [3/7 -2/7 ; -1/7 3/7]
```

**Paso 3: multiplicar por A⁻¹ a la izquierda**

```
X = A⁻¹ · [-9 ; -10]

entrada (1,1): 3/7·(-9) + (-2/7)·(-10) = -1
entrada (2,1): (-1/7)·(-9) + 3/7·(-10) = -3

X = [-1 ; -3]
```

**Comprobación en la ecuación original:**

```
A·X = [-9 ; -10]
[0 ; -4] - A·X = [9 ; 6] = [9 ; 6] ✔
```

## Resultado del ejercicio 68

**X = [-1 ; -3]**

