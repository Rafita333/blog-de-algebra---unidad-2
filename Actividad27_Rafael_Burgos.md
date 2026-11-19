# Actividad 26. Ejercicios: Sarrus y cofactores
**Instrucciones:** Resolver los ejercicios 13-36

![actividad26_#1.jpeg](img2/act27_1.jpeg)

---

![actividad26_#1.jpeg](img2/act27_2.jpeg)
---

![actividad26_#1.jpeg](img2/act27_3.jpeg)

---

![actividad26_#1.jpeg](img2/act27_4.jpeg)

---

![actividad26_#1.jpeg](img2/act27_5.jpeg)


## Determinantes 5x5 por cofactores (ejercicios 29 a 36)

Convención: signo de cada posición = (−1)^(i+j). Los 3x3 se resuelven **siempre** con Sarrus. Cada resultado se verificó numéricamente.


---

# Ejercicio 29

| | C1 | C2 | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|:-:|
| **F1** | -6 | 1 | 5 | 8 | -7 |
| **F2** | 3 | 9 | 9 | -3 | -6 |
| **F3** | 6 | 5 | 0 | -10 | -5 |
| **F4** | 4 | 0 | -1 | -3 | -7 |
| **F5** | 9 | 10 | 2 | -10 | -4 |

**Elijo la fila F3** (1 cero). Signos de esa línea: `+ − + − +`

## Término a(F3,C1) = 6, signo +
Tacho F3 y C1 → menor 4x4:

| | C2 | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|
| **F1** | 1 | 5 | 8 | -7 |
| **F2** | 9 | 9 | -3 | -6 |
| **F4** | 0 | -1 | -3 | -7 |
| **F5** | 10 | 2 | -10 | -4 |

Expando el 4x4 por la **fila F4** (tiene 1 cero).
Signos de esa línea: `+ − + −`

#### Elemento a(F4,C2) = 0, signo +: contribución = 0 (no se calcula el menor)

#### Elemento a(F4,C3) = -1, signo −
Tacho F4 y C3 → menor 3x3:

| | C2 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F1** | 1 | 8 | -7 |
| **F2** | 9 | -3 | -6 |
| **F5** | 10 | -10 | -4 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 1 | 8 | -7 | 1 | 8 |
| 9 | -3 | -6 | 9 | -3 |
| 10 | -10 | -4 | 10 | -10 |

- Diagonales descendentes (+): (1*(-3)*(-4))+(8*(-6)*10)+((-7)*9*(-10))
  = 12 + (-480) + 630 = **162**
- Diagonales ascendentes (−): ((-7)*(-3)*10)+(1*(-6)*(-10))+(8*9*(-4))
  = 210 + 60 + (-288) = **-18**
- M(F4,C3) = 162 − (-18) = **180**

Cofactor = (−1) · 180 = **-180**
Contribución = (-1) · (-180) = **180**

#### Elemento a(F4,C4) = -3, signo +
Tacho F4 y C4 → menor 3x3:

| | C2 | C3 | C5 |
|:-:|:-:|:-:|:-:|
| **F1** | 1 | 5 | -7 |
| **F2** | 9 | 9 | -6 |
| **F5** | 10 | 2 | -4 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 1 | 5 | -7 | 1 | 5 |
| 9 | 9 | -6 | 9 | 9 |
| 10 | 2 | -4 | 10 | 2 |

- Diagonales descendentes (+): (1*9*(-4))+(5*(-6)*10)+((-7)*9*2)
  = (-36) + (-300) + (-126) = **-462**
- Diagonales ascendentes (−): ((-7)*9*10)+(1*(-6)*2)+(5*9*(-4))
  = (-630) + (-12) + (-180) = **-822**
- M(F4,C4) = -462 − (-822) = **360**

Cofactor = (+1) · 360 = **360**
Contribución = (-3) · 360 = **-1080**

#### Elemento a(F4,C5) = -7, signo −
Tacho F4 y C5 → menor 3x3:

| | C2 | C3 | C4 |
|:-:|:-:|:-:|:-:|
| **F1** | 1 | 5 | 8 |
| **F2** | 9 | 9 | -3 |
| **F5** | 10 | 2 | -10 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 1 | 5 | 8 | 1 | 5 |
| 9 | 9 | -3 | 9 | 9 |
| 10 | 2 | -10 | 10 | 2 |

- Diagonales descendentes (+): (1*9*(-10))+(5*(-3)*10)+(8*9*2)
  = (-90) + (-150) + 144 = **-96**
- Diagonales ascendentes (−): (8*9*10)+(1*(-3)*2)+(5*9*(-10))
  = 720 + (-6) + (-450) = **264**
- M(F4,C5) = -96 − 264 = **-360**

Cofactor = (−1) · (-360) = **360**
Contribución = (-7) · 360 = **-2520**

**Suma de contribuciones:** 0 + 180 + (-1080) + (-2520) = **-3420**

**Cofactor** C(F3,C1) = (+1) · (-3420) = **-3420**
**Contribución** = 6 · (-3420) = **-20520**

## Término a(F3,C2) = 5, signo −
Tacho F3 y C2 → menor 4x4:

| | C1 | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|
| **F1** | -6 | 5 | 8 | -7 |
| **F2** | 3 | 9 | -3 | -6 |
| **F4** | 4 | -1 | -3 | -7 |
| **F5** | 9 | 2 | -10 | -4 |

Expando el 4x4 por la **fila F1** (no hay ceros).
Signos de esa línea: `+ − + −`

#### Elemento a(F1,C1) = -6, signo +
Tacho F1 y C1 → menor 3x3:

| | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F2** | 9 | -3 | -6 |
| **F4** | -1 | -3 | -7 |
| **F5** | 2 | -10 | -4 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 9 | -3 | -6 | 9 | -3 |
| -1 | -3 | -7 | -1 | -3 |
| 2 | -10 | -4 | 2 | -10 |

- Diagonales descendentes (+): (9*(-3)*(-4))+((-3)*(-7)*2)+((-6)*(-1)*(-10))
  = 108 + 42 + (-60) = **90**
- Diagonales ascendentes (−): ((-6)*(-3)*2)+(9*(-7)*(-10))+((-3)*(-1)*(-4))
  = 36 + 630 + (-12) = **654**
- M(F1,C1) = 90 − 654 = **-564**

Cofactor = (+1) · (-564) = **-564**
Contribución = (-6) · (-564) = **3384**

#### Elemento a(F1,C3) = 5, signo −
Tacho F1 y C3 → menor 3x3:

| | C1 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F2** | 3 | -3 | -6 |
| **F4** | 4 | -3 | -7 |
| **F5** | 9 | -10 | -4 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 3 | -3 | -6 | 3 | -3 |
| 4 | -3 | -7 | 4 | -3 |
| 9 | -10 | -4 | 9 | -10 |

- Diagonales descendentes (+): (3*(-3)*(-4))+((-3)*(-7)*9)+((-6)*4*(-10))
  = 36 + 189 + 240 = **465**
- Diagonales ascendentes (−): ((-6)*(-3)*9)+(3*(-7)*(-10))+((-3)*4*(-4))
  = 162 + 210 + 48 = **420**
- M(F1,C3) = 465 − 420 = **45**

Cofactor = (−1) · 45 = **-45**
Contribución = 5 · (-45) = **-225**

#### Elemento a(F1,C4) = 8, signo +
Tacho F1 y C4 → menor 3x3:

| | C1 | C3 | C5 |
|:-:|:-:|:-:|:-:|
| **F2** | 3 | 9 | -6 |
| **F4** | 4 | -1 | -7 |
| **F5** | 9 | 2 | -4 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 3 | 9 | -6 | 3 | 9 |
| 4 | -1 | -7 | 4 | -1 |
| 9 | 2 | -4 | 9 | 2 |

- Diagonales descendentes (+): (3*(-1)*(-4))+(9*(-7)*9)+((-6)*4*2)
  = 12 + (-567) + (-48) = **-603**
- Diagonales ascendentes (−): ((-6)*(-1)*9)+(3*(-7)*2)+(9*4*(-4))
  = 54 + (-42) + (-144) = **-132**
- M(F1,C4) = -603 − (-132) = **-471**

Cofactor = (+1) · (-471) = **-471**
Contribución = 8 · (-471) = **-3768**

#### Elemento a(F1,C5) = -7, signo −
Tacho F1 y C5 → menor 3x3:

| | C1 | C3 | C4 |
|:-:|:-:|:-:|:-:|
| **F2** | 3 | 9 | -3 |
| **F4** | 4 | -1 | -3 |
| **F5** | 9 | 2 | -10 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 3 | 9 | -3 | 3 | 9 |
| 4 | -1 | -3 | 4 | -1 |
| 9 | 2 | -10 | 9 | 2 |

- Diagonales descendentes (+): (3*(-1)*(-10))+(9*(-3)*9)+((-3)*4*2)
  = 30 + (-243) + (-24) = **-237**
- Diagonales ascendentes (−): ((-3)*(-1)*9)+(3*(-3)*2)+(9*4*(-10))
  = 27 + (-18) + (-360) = **-351**
- M(F1,C5) = -237 − (-351) = **114**

Cofactor = (−1) · 114 = **-114**
Contribución = (-7) · (-114) = **798**

**Suma de contribuciones:** 3384 + (-225) + (-3768) + 798 = **189**

**Cofactor** C(F3,C2) = (−1) · 189 = **-189**
**Contribución** = 5 · (-189) = **-945**

## Término a(F3,C3) = 0, signo +
Como el elemento es 0, su contribución es 0 (no se calcula el menor 4x4).

## Término a(F3,C4) = -10, signo −
Tacho F3 y C4 → menor 4x4:

| | C1 | C2 | C3 | C5 |
|:-:|:-:|:-:|:-:|:-:|
| **F1** | -6 | 1 | 5 | -7 |
| **F2** | 3 | 9 | 9 | -6 |
| **F4** | 4 | 0 | -1 | -7 |
| **F5** | 9 | 10 | 2 | -4 |

Expando el 4x4 por la **fila F4** (tiene 1 cero).
Signos de esa línea: `+ − + −`

#### Elemento a(F4,C1) = 4, signo +
Tacho F4 y C1 → menor 3x3:

| | C2 | C3 | C5 |
|:-:|:-:|:-:|:-:|
| **F1** | 1 | 5 | -7 |
| **F2** | 9 | 9 | -6 |
| **F5** | 10 | 2 | -4 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 1 | 5 | -7 | 1 | 5 |
| 9 | 9 | -6 | 9 | 9 |
| 10 | 2 | -4 | 10 | 2 |

- Diagonales descendentes (+): (1*9*(-4))+(5*(-6)*10)+((-7)*9*2)
  = (-36) + (-300) + (-126) = **-462**
- Diagonales ascendentes (−): ((-7)*9*10)+(1*(-6)*2)+(5*9*(-4))
  = (-630) + (-12) + (-180) = **-822**
- M(F4,C1) = -462 − (-822) = **360**

Cofactor = (+1) · 360 = **360**
Contribución = 4 · 360 = **1440**

#### Elemento a(F4,C2) = 0, signo −: contribución = 0 (no se calcula el menor)

#### Elemento a(F4,C3) = -1, signo +
Tacho F4 y C3 → menor 3x3:

| | C1 | C2 | C5 |
|:-:|:-:|:-:|:-:|
| **F1** | -6 | 1 | -7 |
| **F2** | 3 | 9 | -6 |
| **F5** | 9 | 10 | -4 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -6 | 1 | -7 | -6 | 1 |
| 3 | 9 | -6 | 3 | 9 |
| 9 | 10 | -4 | 9 | 10 |

- Diagonales descendentes (+): ((-6)*9*(-4))+(1*(-6)*9)+((-7)*3*10)
  = 216 + (-54) + (-210) = **-48**
- Diagonales ascendentes (−): ((-7)*9*9)+((-6)*(-6)*10)+(1*3*(-4))
  = (-567) + 360 + (-12) = **-219**
- M(F4,C3) = -48 − (-219) = **171**

Cofactor = (+1) · 171 = **171**
Contribución = (-1) · 171 = **-171**

#### Elemento a(F4,C5) = -7, signo −
Tacho F4 y C5 → menor 3x3:

| | C1 | C2 | C3 |
|:-:|:-:|:-:|:-:|
| **F1** | -6 | 1 | 5 |
| **F2** | 3 | 9 | 9 |
| **F5** | 9 | 10 | 2 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -6 | 1 | 5 | -6 | 1 |
| 3 | 9 | 9 | 3 | 9 |
| 9 | 10 | 2 | 9 | 10 |

- Diagonales descendentes (+): ((-6)*9*2)+(1*9*9)+(5*3*10)
  = (-108) + 81 + 150 = **123**
- Diagonales ascendentes (−): (5*9*9)+((-6)*9*10)+(1*3*2)
  = 405 + (-540) + 6 = **-129**
- M(F4,C5) = 123 − (-129) = **252**

Cofactor = (−1) · 252 = **-252**
Contribución = (-7) · (-252) = **1764**

**Suma de contribuciones:** 1440 + 0 + (-171) + 1764 = **3033**

**Cofactor** C(F3,C4) = (−1) · 3033 = **-3033**
**Contribución** = (-10) · (-3033) = **30330**

## Término a(F3,C5) = -5, signo +
Tacho F3 y C5 → menor 4x4:

| | C1 | C2 | C3 | C4 |
|:-:|:-:|:-:|:-:|:-:|
| **F1** | -6 | 1 | 5 | 8 |
| **F2** | 3 | 9 | 9 | -3 |
| **F4** | 4 | 0 | -1 | -3 |
| **F5** | 9 | 10 | 2 | -10 |

Expando el 4x4 por la **fila F4** (tiene 1 cero).
Signos de esa línea: `+ − + −`

#### Elemento a(F4,C1) = 4, signo +
Tacho F4 y C1 → menor 3x3:

| | C2 | C3 | C4 |
|:-:|:-:|:-:|:-:|
| **F1** | 1 | 5 | 8 |
| **F2** | 9 | 9 | -3 |
| **F5** | 10 | 2 | -10 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 1 | 5 | 8 | 1 | 5 |
| 9 | 9 | -3 | 9 | 9 |
| 10 | 2 | -10 | 10 | 2 |

- Diagonales descendentes (+): (1*9*(-10))+(5*(-3)*10)+(8*9*2)
  = (-90) + (-150) + 144 = **-96**
- Diagonales ascendentes (−): (8*9*10)+(1*(-3)*2)+(5*9*(-10))
  = 720 + (-6) + (-450) = **264**
- M(F4,C1) = -96 − 264 = **-360**

Cofactor = (+1) · (-360) = **-360**
Contribución = 4 · (-360) = **-1440**

#### Elemento a(F4,C2) = 0, signo −: contribución = 0 (no se calcula el menor)

#### Elemento a(F4,C3) = -1, signo +
Tacho F4 y C3 → menor 3x3:

| | C1 | C2 | C4 |
|:-:|:-:|:-:|:-:|
| **F1** | -6 | 1 | 8 |
| **F2** | 3 | 9 | -3 |
| **F5** | 9 | 10 | -10 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -6 | 1 | 8 | -6 | 1 |
| 3 | 9 | -3 | 3 | 9 |
| 9 | 10 | -10 | 9 | 10 |

- Diagonales descendentes (+): ((-6)*9*(-10))+(1*(-3)*9)+(8*3*10)
  = 540 + (-27) + 240 = **753**
- Diagonales ascendentes (−): (8*9*9)+((-6)*(-3)*10)+(1*3*(-10))
  = 648 + 180 + (-30) = **798**
- M(F4,C3) = 753 − 798 = **-45**

Cofactor = (+1) · (-45) = **-45**
Contribución = (-1) · (-45) = **45**

#### Elemento a(F4,C4) = -3, signo −
Tacho F4 y C4 → menor 3x3:

| | C1 | C2 | C3 |
|:-:|:-:|:-:|:-:|
| **F1** | -6 | 1 | 5 |
| **F2** | 3 | 9 | 9 |
| **F5** | 9 | 10 | 2 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -6 | 1 | 5 | -6 | 1 |
| 3 | 9 | 9 | 3 | 9 |
| 9 | 10 | 2 | 9 | 10 |

- Diagonales descendentes (+): ((-6)*9*2)+(1*9*9)+(5*3*10)
  = (-108) + 81 + 150 = **123**
- Diagonales ascendentes (−): (5*9*9)+((-6)*9*10)+(1*3*2)
  = 405 + (-540) + 6 = **-129**
- M(F4,C4) = 123 − (-129) = **252**

Cofactor = (−1) · 252 = **-252**
Contribución = (-3) · (-252) = **756**

**Suma de contribuciones:** (-1440) + 0 + 45 + 756 = **-639**

**Cofactor** C(F3,C5) = (+1) · (-639) = **-639**
**Contribución** = (-5) · (-639) = **3195**

## Resultado del ejercicio 29

det(A) = (-20520) + (-945) + 0 + 30330 + 3195 = **12060**


---

# Ejercicio 30

| | C1 | C2 | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|:-:|
| **F1** | -8 | -9 | 9 | 0 | 0 |
| **F2** | 4 | -9 | 4 | -1 | 7 |
| **F3** | 4 | -7 | -3 | 7 | -1 |
| **F4** | 2 | 9 | 5 | 7 | -4 |
| **F5** | -9 | -10 | 5 | -3 | 4 |

**Elijo la fila F1** (2 ceros). Signos de esa línea: `+ − + − +`

## Término a(F1,C1) = -8, signo +
Tacho F1 y C1 → menor 4x4:

| | C2 | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|
| **F2** | -9 | 4 | -1 | 7 |
| **F3** | -7 | -3 | 7 | -1 |
| **F4** | 9 | 5 | 7 | -4 |
| **F5** | -10 | 5 | -3 | 4 |

Expando el 4x4 por la **fila F2** (no hay ceros).
Signos de esa línea: `+ − + −`

#### Elemento a(F2,C2) = -9, signo +
Tacho F2 y C2 → menor 3x3:

| | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | -3 | 7 | -1 |
| **F4** | 5 | 7 | -4 |
| **F5** | 5 | -3 | 4 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -3 | 7 | -1 | -3 | 7 |
| 5 | 7 | -4 | 5 | 7 |
| 5 | -3 | 4 | 5 | -3 |

- Diagonales descendentes (+): ((-3)*7*4)+(7*(-4)*5)+((-1)*5*(-3))
  = (-84) + (-140) + 15 = **-209**
- Diagonales ascendentes (−): ((-1)*7*5)+((-3)*(-4)*(-3))+(7*5*4)
  = (-35) + (-36) + 140 = **69**
- M(F2,C2) = -209 − 69 = **-278**

Cofactor = (+1) · (-278) = **-278**
Contribución = (-9) · (-278) = **2502**

#### Elemento a(F2,C3) = 4, signo −
Tacho F2 y C3 → menor 3x3:

| | C2 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | -7 | 7 | -1 |
| **F4** | 9 | 7 | -4 |
| **F5** | -10 | -3 | 4 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -7 | 7 | -1 | -7 | 7 |
| 9 | 7 | -4 | 9 | 7 |
| -10 | -3 | 4 | -10 | -3 |

- Diagonales descendentes (+): ((-7)*7*4)+(7*(-4)*(-10))+((-1)*9*(-3))
  = (-196) + 280 + 27 = **111**
- Diagonales ascendentes (−): ((-1)*7*(-10))+((-7)*(-4)*(-3))+(7*9*4)
  = 70 + (-84) + 252 = **238**
- M(F2,C3) = 111 − 238 = **-127**

Cofactor = (−1) · (-127) = **127**
Contribución = 4 · 127 = **508**

#### Elemento a(F2,C4) = -1, signo +
Tacho F2 y C4 → menor 3x3:

| | C2 | C3 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | -7 | -3 | -1 |
| **F4** | 9 | 5 | -4 |
| **F5** | -10 | 5 | 4 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -7 | -3 | -1 | -7 | -3 |
| 9 | 5 | -4 | 9 | 5 |
| -10 | 5 | 4 | -10 | 5 |

- Diagonales descendentes (+): ((-7)*5*4)+((-3)*(-4)*(-10))+((-1)*9*5)
  = (-140) + (-120) + (-45) = **-305**
- Diagonales ascendentes (−): ((-1)*5*(-10))+((-7)*(-4)*5)+((-3)*9*4)
  = 50 + 140 + (-108) = **82**
- M(F2,C4) = -305 − 82 = **-387**

Cofactor = (+1) · (-387) = **-387**
Contribución = (-1) · (-387) = **387**

#### Elemento a(F2,C5) = 7, signo −
Tacho F2 y C5 → menor 3x3:

| | C2 | C3 | C4 |
|:-:|:-:|:-:|:-:|
| **F3** | -7 | -3 | 7 |
| **F4** | 9 | 5 | 7 |
| **F5** | -10 | 5 | -3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -7 | -3 | 7 | -7 | -3 |
| 9 | 5 | 7 | 9 | 5 |
| -10 | 5 | -3 | -10 | 5 |

- Diagonales descendentes (+): ((-7)*5*(-3))+((-3)*7*(-10))+(7*9*5)
  = 105 + 210 + 315 = **630**
- Diagonales ascendentes (−): (7*5*(-10))+((-7)*7*5)+((-3)*9*(-3))
  = (-350) + (-245) + 81 = **-514**
- M(F2,C5) = 630 − (-514) = **1144**

Cofactor = (−1) · 1144 = **-1144**
Contribución = 7 · (-1144) = **-8008**

**Suma de contribuciones:** 2502 + 508 + 387 + (-8008) = **-4611**

**Cofactor** C(F1,C1) = (+1) · (-4611) = **-4611**
**Contribución** = (-8) · (-4611) = **36888**

## Término a(F1,C2) = -9, signo −
Tacho F1 y C2 → menor 4x4:

| | C1 | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|
| **F2** | 4 | 4 | -1 | 7 |
| **F3** | 4 | -3 | 7 | -1 |
| **F4** | 2 | 5 | 7 | -4 |
| **F5** | -9 | 5 | -3 | 4 |

Expando el 4x4 por la **fila F2** (no hay ceros).
Signos de esa línea: `+ − + −`

#### Elemento a(F2,C1) = 4, signo +
Tacho F2 y C1 → menor 3x3:

| | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | -3 | 7 | -1 |
| **F4** | 5 | 7 | -4 |
| **F5** | 5 | -3 | 4 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -3 | 7 | -1 | -3 | 7 |
| 5 | 7 | -4 | 5 | 7 |
| 5 | -3 | 4 | 5 | -3 |

- Diagonales descendentes (+): ((-3)*7*4)+(7*(-4)*5)+((-1)*5*(-3))
  = (-84) + (-140) + 15 = **-209**
- Diagonales ascendentes (−): ((-1)*7*5)+((-3)*(-4)*(-3))+(7*5*4)
  = (-35) + (-36) + 140 = **69**
- M(F2,C1) = -209 − 69 = **-278**

Cofactor = (+1) · (-278) = **-278**
Contribución = 4 · (-278) = **-1112**

#### Elemento a(F2,C3) = 4, signo −
Tacho F2 y C3 → menor 3x3:

| | C1 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | 4 | 7 | -1 |
| **F4** | 2 | 7 | -4 |
| **F5** | -9 | -3 | 4 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 4 | 7 | -1 | 4 | 7 |
| 2 | 7 | -4 | 2 | 7 |
| -9 | -3 | 4 | -9 | -3 |

- Diagonales descendentes (+): (4*7*4)+(7*(-4)*(-9))+((-1)*2*(-3))
  = 112 + 252 + 6 = **370**
- Diagonales ascendentes (−): ((-1)*7*(-9))+(4*(-4)*(-3))+(7*2*4)
  = 63 + 48 + 56 = **167**
- M(F2,C3) = 370 − 167 = **203**

Cofactor = (−1) · 203 = **-203**
Contribución = 4 · (-203) = **-812**

#### Elemento a(F2,C4) = -1, signo +
Tacho F2 y C4 → menor 3x3:

| | C1 | C3 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | 4 | -3 | -1 |
| **F4** | 2 | 5 | -4 |
| **F5** | -9 | 5 | 4 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 4 | -3 | -1 | 4 | -3 |
| 2 | 5 | -4 | 2 | 5 |
| -9 | 5 | 4 | -9 | 5 |

- Diagonales descendentes (+): (4*5*4)+((-3)*(-4)*(-9))+((-1)*2*5)
  = 80 + (-108) + (-10) = **-38**
- Diagonales ascendentes (−): ((-1)*5*(-9))+(4*(-4)*5)+((-3)*2*4)
  = 45 + (-80) + (-24) = **-59**
- M(F2,C4) = -38 − (-59) = **21**

Cofactor = (+1) · 21 = **21**
Contribución = (-1) · 21 = **-21**

#### Elemento a(F2,C5) = 7, signo −
Tacho F2 y C5 → menor 3x3:

| | C1 | C3 | C4 |
|:-:|:-:|:-:|:-:|
| **F3** | 4 | -3 | 7 |
| **F4** | 2 | 5 | 7 |
| **F5** | -9 | 5 | -3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 4 | -3 | 7 | 4 | -3 |
| 2 | 5 | 7 | 2 | 5 |
| -9 | 5 | -3 | -9 | 5 |

- Diagonales descendentes (+): (4*5*(-3))+((-3)*7*(-9))+(7*2*5)
  = (-60) + 189 + 70 = **199**
- Diagonales ascendentes (−): (7*5*(-9))+(4*7*5)+((-3)*2*(-3))
  = (-315) + 140 + 18 = **-157**
- M(F2,C5) = 199 − (-157) = **356**

Cofactor = (−1) · 356 = **-356**
Contribución = 7 · (-356) = **-2492**

**Suma de contribuciones:** (-1112) + (-812) + (-21) + (-2492) = **-4437**

**Cofactor** C(F1,C2) = (−1) · (-4437) = **4437**
**Contribución** = (-9) · 4437 = **-39933**

## Término a(F1,C3) = 9, signo +
Tacho F1 y C3 → menor 4x4:

| | C1 | C2 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|
| **F2** | 4 | -9 | -1 | 7 |
| **F3** | 4 | -7 | 7 | -1 |
| **F4** | 2 | 9 | 7 | -4 |
| **F5** | -9 | -10 | -3 | 4 |

Expando el 4x4 por la **fila F2** (no hay ceros).
Signos de esa línea: `+ − + −`

#### Elemento a(F2,C1) = 4, signo +
Tacho F2 y C1 → menor 3x3:

| | C2 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | -7 | 7 | -1 |
| **F4** | 9 | 7 | -4 |
| **F5** | -10 | -3 | 4 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -7 | 7 | -1 | -7 | 7 |
| 9 | 7 | -4 | 9 | 7 |
| -10 | -3 | 4 | -10 | -3 |

- Diagonales descendentes (+): ((-7)*7*4)+(7*(-4)*(-10))+((-1)*9*(-3))
  = (-196) + 280 + 27 = **111**
- Diagonales ascendentes (−): ((-1)*7*(-10))+((-7)*(-4)*(-3))+(7*9*4)
  = 70 + (-84) + 252 = **238**
- M(F2,C1) = 111 − 238 = **-127**

Cofactor = (+1) · (-127) = **-127**
Contribución = 4 · (-127) = **-508**

#### Elemento a(F2,C2) = -9, signo −
Tacho F2 y C2 → menor 3x3:

| | C1 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | 4 | 7 | -1 |
| **F4** | 2 | 7 | -4 |
| **F5** | -9 | -3 | 4 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 4 | 7 | -1 | 4 | 7 |
| 2 | 7 | -4 | 2 | 7 |
| -9 | -3 | 4 | -9 | -3 |

- Diagonales descendentes (+): (4*7*4)+(7*(-4)*(-9))+((-1)*2*(-3))
  = 112 + 252 + 6 = **370**
- Diagonales ascendentes (−): ((-1)*7*(-9))+(4*(-4)*(-3))+(7*2*4)
  = 63 + 48 + 56 = **167**
- M(F2,C2) = 370 − 167 = **203**

Cofactor = (−1) · 203 = **-203**
Contribución = (-9) · (-203) = **1827**

#### Elemento a(F2,C4) = -1, signo +
Tacho F2 y C4 → menor 3x3:

| | C1 | C2 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | 4 | -7 | -1 |
| **F4** | 2 | 9 | -4 |
| **F5** | -9 | -10 | 4 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 4 | -7 | -1 | 4 | -7 |
| 2 | 9 | -4 | 2 | 9 |
| -9 | -10 | 4 | -9 | -10 |

- Diagonales descendentes (+): (4*9*4)+((-7)*(-4)*(-9))+((-1)*2*(-10))
  = 144 + (-252) + 20 = **-88**
- Diagonales ascendentes (−): ((-1)*9*(-9))+(4*(-4)*(-10))+((-7)*2*4)
  = 81 + 160 + (-56) = **185**
- M(F2,C4) = -88 − 185 = **-273**

Cofactor = (+1) · (-273) = **-273**
Contribución = (-1) · (-273) = **273**

#### Elemento a(F2,C5) = 7, signo −
Tacho F2 y C5 → menor 3x3:

| | C1 | C2 | C4 |
|:-:|:-:|:-:|:-:|
| **F3** | 4 | -7 | 7 |
| **F4** | 2 | 9 | 7 |
| **F5** | -9 | -10 | -3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 4 | -7 | 7 | 4 | -7 |
| 2 | 9 | 7 | 2 | 9 |
| -9 | -10 | -3 | -9 | -10 |

- Diagonales descendentes (+): (4*9*(-3))+((-7)*7*(-9))+(7*2*(-10))
  = (-108) + 441 + (-140) = **193**
- Diagonales ascendentes (−): (7*9*(-9))+(4*7*(-10))+((-7)*2*(-3))
  = (-567) + (-280) + 42 = **-805**
- M(F2,C5) = 193 − (-805) = **998**

Cofactor = (−1) · 998 = **-998**
Contribución = 7 · (-998) = **-6986**

**Suma de contribuciones:** (-508) + 1827 + 273 + (-6986) = **-5394**

**Cofactor** C(F1,C3) = (+1) · (-5394) = **-5394**
**Contribución** = 9 · (-5394) = **-48546**

## Término a(F1,C4) = 0, signo −
Como el elemento es 0, su contribución es 0 (no se calcula el menor 4x4).

## Término a(F1,C5) = 0, signo +
Como el elemento es 0, su contribución es 0 (no se calcula el menor 4x4).

## Resultado del ejercicio 30

det(A) = 36888 + (-39933) + (-48546) + 0 + 0 = **-51591**


---

# Ejercicio 31

| | C1 | C2 | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|:-:|
| **F1** | 3 | 2 | 7 | -8 | -10 |
| **F2** | -1 | 6 | 6 | 0 | -2 |
| **F3** | -1 | 5 | 2 | -9 | 2 |
| **F4** | 0 | 3 | 5 | 2 | -7 |
| **F5** | -2 | 8 | 0 | 9 | 10 |

**Elijo la fila F2** (1 cero). Signos de esa línea: `− + − + −`

## Término a(F2,C1) = -1, signo −
Tacho F2 y C1 → menor 4x4:

| | C2 | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|
| **F1** | 2 | 7 | -8 | -10 |
| **F3** | 5 | 2 | -9 | 2 |
| **F4** | 3 | 5 | 2 | -7 |
| **F5** | 8 | 0 | 9 | 10 |

Expando el 4x4 por la **fila F5** (tiene 1 cero).
Signos de esa línea: `− + − +`

#### Elemento a(F5,C2) = 8, signo −
Tacho F5 y C2 → menor 3x3:

| | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F1** | 7 | -8 | -10 |
| **F3** | 2 | -9 | 2 |
| **F4** | 5 | 2 | -7 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 7 | -8 | -10 | 7 | -8 |
| 2 | -9 | 2 | 2 | -9 |
| 5 | 2 | -7 | 5 | 2 |

- Diagonales descendentes (+): (7*(-9)*(-7))+((-8)*2*5)+((-10)*2*2)
  = 441 + (-80) + (-40) = **321**
- Diagonales ascendentes (−): ((-10)*(-9)*5)+(7*2*2)+((-8)*2*(-7))
  = 450 + 28 + 112 = **590**
- M(F5,C2) = 321 − 590 = **-269**

Cofactor = (−1) · (-269) = **269**
Contribución = 8 · 269 = **2152**

#### Elemento a(F5,C3) = 0, signo +: contribución = 0 (no se calcula el menor)

#### Elemento a(F5,C4) = 9, signo −
Tacho F5 y C4 → menor 3x3:

| | C2 | C3 | C5 |
|:-:|:-:|:-:|:-:|
| **F1** | 2 | 7 | -10 |
| **F3** | 5 | 2 | 2 |
| **F4** | 3 | 5 | -7 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 2 | 7 | -10 | 2 | 7 |
| 5 | 2 | 2 | 5 | 2 |
| 3 | 5 | -7 | 3 | 5 |

- Diagonales descendentes (+): (2*2*(-7))+(7*2*3)+((-10)*5*5)
  = (-28) + 42 + (-250) = **-236**
- Diagonales ascendentes (−): ((-10)*2*3)+(2*2*5)+(7*5*(-7))
  = (-60) + 20 + (-245) = **-285**
- M(F5,C4) = -236 − (-285) = **49**

Cofactor = (−1) · 49 = **-49**
Contribución = 9 · (-49) = **-441**

#### Elemento a(F5,C5) = 10, signo +
Tacho F5 y C5 → menor 3x3:

| | C2 | C3 | C4 |
|:-:|:-:|:-:|:-:|
| **F1** | 2 | 7 | -8 |
| **F3** | 5 | 2 | -9 |
| **F4** | 3 | 5 | 2 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 2 | 7 | -8 | 2 | 7 |
| 5 | 2 | -9 | 5 | 2 |
| 3 | 5 | 2 | 3 | 5 |

- Diagonales descendentes (+): (2*2*2)+(7*(-9)*3)+((-8)*5*5)
  = 8 + (-189) + (-200) = **-381**
- Diagonales ascendentes (−): ((-8)*2*3)+(2*(-9)*5)+(7*5*2)
  = (-48) + (-90) + 70 = **-68**
- M(F5,C5) = -381 − (-68) = **-313**

Cofactor = (+1) · (-313) = **-313**
Contribución = 10 · (-313) = **-3130**

**Suma de contribuciones:** 2152 + 0 + (-441) + (-3130) = **-1419**

**Cofactor** C(F2,C1) = (−1) · (-1419) = **1419**
**Contribución** = (-1) · 1419 = **-1419**

## Término a(F2,C2) = 6, signo +
Tacho F2 y C2 → menor 4x4:

| | C1 | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|
| **F1** | 3 | 7 | -8 | -10 |
| **F3** | -1 | 2 | -9 | 2 |
| **F4** | 0 | 5 | 2 | -7 |
| **F5** | -2 | 0 | 9 | 10 |

Expando el 4x4 por la **fila F4** (tiene 1 cero).
Signos de esa línea: `+ − + −`

#### Elemento a(F4,C1) = 0, signo +: contribución = 0 (no se calcula el menor)

#### Elemento a(F4,C3) = 5, signo −
Tacho F4 y C3 → menor 3x3:

| | C1 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F1** | 3 | -8 | -10 |
| **F3** | -1 | -9 | 2 |
| **F5** | -2 | 9 | 10 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 3 | -8 | -10 | 3 | -8 |
| -1 | -9 | 2 | -1 | -9 |
| -2 | 9 | 10 | -2 | 9 |

- Diagonales descendentes (+): (3*(-9)*10)+((-8)*2*(-2))+((-10)*(-1)*9)
  = (-270) + 32 + 90 = **-148**
- Diagonales ascendentes (−): ((-10)*(-9)*(-2))+(3*2*9)+((-8)*(-1)*10)
  = (-180) + 54 + 80 = **-46**
- M(F4,C3) = -148 − (-46) = **-102**

Cofactor = (−1) · (-102) = **102**
Contribución = 5 · 102 = **510**

#### Elemento a(F4,C4) = 2, signo +
Tacho F4 y C4 → menor 3x3:

| | C1 | C3 | C5 |
|:-:|:-:|:-:|:-:|
| **F1** | 3 | 7 | -10 |
| **F3** | -1 | 2 | 2 |
| **F5** | -2 | 0 | 10 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 3 | 7 | -10 | 3 | 7 |
| -1 | 2 | 2 | -1 | 2 |
| -2 | 0 | 10 | -2 | 0 |

- Diagonales descendentes (+): (3*2*10)+(7*2*(-2))+((-10)*(-1)*0)
  = 60 + (-28) + 0 = **32**
- Diagonales ascendentes (−): ((-10)*2*(-2))+(3*2*0)+(7*(-1)*10)
  = 40 + 0 + (-70) = **-30**
- M(F4,C4) = 32 − (-30) = **62**

Cofactor = (+1) · 62 = **62**
Contribución = 2 · 62 = **124**

#### Elemento a(F4,C5) = -7, signo −
Tacho F4 y C5 → menor 3x3:

| | C1 | C3 | C4 |
|:-:|:-:|:-:|:-:|
| **F1** | 3 | 7 | -8 |
| **F3** | -1 | 2 | -9 |
| **F5** | -2 | 0 | 9 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 3 | 7 | -8 | 3 | 7 |
| -1 | 2 | -9 | -1 | 2 |
| -2 | 0 | 9 | -2 | 0 |

- Diagonales descendentes (+): (3*2*9)+(7*(-9)*(-2))+((-8)*(-1)*0)
  = 54 + 126 + 0 = **180**
- Diagonales ascendentes (−): ((-8)*2*(-2))+(3*(-9)*0)+(7*(-1)*9)
  = 32 + 0 + (-63) = **-31**
- M(F4,C5) = 180 − (-31) = **211**

Cofactor = (−1) · 211 = **-211**
Contribución = (-7) · (-211) = **1477**

**Suma de contribuciones:** 0 + 510 + 124 + 1477 = **2111**

**Cofactor** C(F2,C2) = (+1) · 2111 = **2111**
**Contribución** = 6 · 2111 = **12666**

## Término a(F2,C3) = 6, signo −
Tacho F2 y C3 → menor 4x4:

| | C1 | C2 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|
| **F1** | 3 | 2 | -8 | -10 |
| **F3** | -1 | 5 | -9 | 2 |
| **F4** | 0 | 3 | 2 | -7 |
| **F5** | -2 | 8 | 9 | 10 |

Expando el 4x4 por la **fila F4** (tiene 1 cero).
Signos de esa línea: `+ − + −`

#### Elemento a(F4,C1) = 0, signo +: contribución = 0 (no se calcula el menor)

#### Elemento a(F4,C2) = 3, signo −
Tacho F4 y C2 → menor 3x3:

| | C1 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F1** | 3 | -8 | -10 |
| **F3** | -1 | -9 | 2 |
| **F5** | -2 | 9 | 10 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 3 | -8 | -10 | 3 | -8 |
| -1 | -9 | 2 | -1 | -9 |
| -2 | 9 | 10 | -2 | 9 |

- Diagonales descendentes (+): (3*(-9)*10)+((-8)*2*(-2))+((-10)*(-1)*9)
  = (-270) + 32 + 90 = **-148**
- Diagonales ascendentes (−): ((-10)*(-9)*(-2))+(3*2*9)+((-8)*(-1)*10)
  = (-180) + 54 + 80 = **-46**
- M(F4,C2) = -148 − (-46) = **-102**

Cofactor = (−1) · (-102) = **102**
Contribución = 3 · 102 = **306**

#### Elemento a(F4,C4) = 2, signo +
Tacho F4 y C4 → menor 3x3:

| | C1 | C2 | C5 |
|:-:|:-:|:-:|:-:|
| **F1** | 3 | 2 | -10 |
| **F3** | -1 | 5 | 2 |
| **F5** | -2 | 8 | 10 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 3 | 2 | -10 | 3 | 2 |
| -1 | 5 | 2 | -1 | 5 |
| -2 | 8 | 10 | -2 | 8 |

- Diagonales descendentes (+): (3*5*10)+(2*2*(-2))+((-10)*(-1)*8)
  = 150 + (-8) + 80 = **222**
- Diagonales ascendentes (−): ((-10)*5*(-2))+(3*2*8)+(2*(-1)*10)
  = 100 + 48 + (-20) = **128**
- M(F4,C4) = 222 − 128 = **94**

Cofactor = (+1) · 94 = **94**
Contribución = 2 · 94 = **188**

#### Elemento a(F4,C5) = -7, signo −
Tacho F4 y C5 → menor 3x3:

| | C1 | C2 | C4 |
|:-:|:-:|:-:|:-:|
| **F1** | 3 | 2 | -8 |
| **F3** | -1 | 5 | -9 |
| **F5** | -2 | 8 | 9 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 3 | 2 | -8 | 3 | 2 |
| -1 | 5 | -9 | -1 | 5 |
| -2 | 8 | 9 | -2 | 8 |

- Diagonales descendentes (+): (3*5*9)+(2*(-9)*(-2))+((-8)*(-1)*8)
  = 135 + 36 + 64 = **235**
- Diagonales ascendentes (−): ((-8)*5*(-2))+(3*(-9)*8)+(2*(-1)*9)
  = 80 + (-216) + (-18) = **-154**
- M(F4,C5) = 235 − (-154) = **389**

Cofactor = (−1) · 389 = **-389**
Contribución = (-7) · (-389) = **2723**

**Suma de contribuciones:** 0 + 306 + 188 + 2723 = **3217**

**Cofactor** C(F2,C3) = (−1) · 3217 = **-3217**
**Contribución** = 6 · (-3217) = **-19302**

## Término a(F2,C4) = 0, signo +
Como el elemento es 0, su contribución es 0 (no se calcula el menor 4x4).

## Término a(F2,C5) = -2, signo −
Tacho F2 y C5 → menor 4x4:

| | C1 | C2 | C3 | C4 |
|:-:|:-:|:-:|:-:|:-:|
| **F1** | 3 | 2 | 7 | -8 |
| **F3** | -1 | 5 | 2 | -9 |
| **F4** | 0 | 3 | 5 | 2 |
| **F5** | -2 | 8 | 0 | 9 |

Expando el 4x4 por la **fila F4** (tiene 1 cero).
Signos de esa línea: `+ − + −`

#### Elemento a(F4,C1) = 0, signo +: contribución = 0 (no se calcula el menor)

#### Elemento a(F4,C2) = 3, signo −
Tacho F4 y C2 → menor 3x3:

| | C1 | C3 | C4 |
|:-:|:-:|:-:|:-:|
| **F1** | 3 | 7 | -8 |
| **F3** | -1 | 2 | -9 |
| **F5** | -2 | 0 | 9 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 3 | 7 | -8 | 3 | 7 |
| -1 | 2 | -9 | -1 | 2 |
| -2 | 0 | 9 | -2 | 0 |

- Diagonales descendentes (+): (3*2*9)+(7*(-9)*(-2))+((-8)*(-1)*0)
  = 54 + 126 + 0 = **180**
- Diagonales ascendentes (−): ((-8)*2*(-2))+(3*(-9)*0)+(7*(-1)*9)
  = 32 + 0 + (-63) = **-31**
- M(F4,C2) = 180 − (-31) = **211**

Cofactor = (−1) · 211 = **-211**
Contribución = 3 · (-211) = **-633**

#### Elemento a(F4,C3) = 5, signo +
Tacho F4 y C3 → menor 3x3:

| | C1 | C2 | C4 |
|:-:|:-:|:-:|:-:|
| **F1** | 3 | 2 | -8 |
| **F3** | -1 | 5 | -9 |
| **F5** | -2 | 8 | 9 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 3 | 2 | -8 | 3 | 2 |
| -1 | 5 | -9 | -1 | 5 |
| -2 | 8 | 9 | -2 | 8 |

- Diagonales descendentes (+): (3*5*9)+(2*(-9)*(-2))+((-8)*(-1)*8)
  = 135 + 36 + 64 = **235**
- Diagonales ascendentes (−): ((-8)*5*(-2))+(3*(-9)*8)+(2*(-1)*9)
  = 80 + (-216) + (-18) = **-154**
- M(F4,C3) = 235 − (-154) = **389**

Cofactor = (+1) · 389 = **389**
Contribución = 5 · 389 = **1945**

#### Elemento a(F4,C4) = 2, signo −
Tacho F4 y C4 → menor 3x3:

| | C1 | C2 | C3 |
|:-:|:-:|:-:|:-:|
| **F1** | 3 | 2 | 7 |
| **F3** | -1 | 5 | 2 |
| **F5** | -2 | 8 | 0 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 3 | 2 | 7 | 3 | 2 |
| -1 | 5 | 2 | -1 | 5 |
| -2 | 8 | 0 | -2 | 8 |

- Diagonales descendentes (+): (3*5*0)+(2*2*(-2))+(7*(-1)*8)
  = 0 + (-8) + (-56) = **-64**
- Diagonales ascendentes (−): (7*5*(-2))+(3*2*8)+(2*(-1)*0)
  = (-70) + 48 + 0 = **-22**
- M(F4,C4) = -64 − (-22) = **-42**

Cofactor = (−1) · (-42) = **42**
Contribución = 2 · 42 = **84**

**Suma de contribuciones:** 0 + (-633) + 1945 + 84 = **1396**

**Cofactor** C(F2,C5) = (−1) · 1396 = **-1396**
**Contribución** = (-2) · (-1396) = **2792**

## Resultado del ejercicio 31

det(A) = (-1419) + 12666 + (-19302) + 0 + 2792 = **-5263**


---

# Ejercicio 32

| | C1 | C2 | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|:-:|
| **F1** | -1 | -8 | -4 | 6 | -4 |
| **F2** | -1 | -8 | 1 | -10 | 9 |
| **F3** | 6 | -7 | 7 | 8 | 9 |
| **F4** | -9 | 7 | 10 | 8 | 8 |
| **F5** | -5 | 6 | 9 | 0 | 3 |

**Elijo la fila F5** (1 cero). Signos de esa línea: `+ − + − +`

## Término a(F5,C1) = -5, signo +
Tacho F5 y C1 → menor 4x4:

| | C2 | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|
| **F1** | -8 | -4 | 6 | -4 |
| **F2** | -8 | 1 | -10 | 9 |
| **F3** | -7 | 7 | 8 | 9 |
| **F4** | 7 | 10 | 8 | 8 |

Expando el 4x4 por la **fila F1** (no hay ceros).
Signos de esa línea: `+ − + −`

#### Elemento a(F1,C2) = -8, signo +
Tacho F1 y C2 → menor 3x3:

| | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F2** | 1 | -10 | 9 |
| **F3** | 7 | 8 | 9 |
| **F4** | 10 | 8 | 8 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 1 | -10 | 9 | 1 | -10 |
| 7 | 8 | 9 | 7 | 8 |
| 10 | 8 | 8 | 10 | 8 |

- Diagonales descendentes (+): (1*8*8)+((-10)*9*10)+(9*7*8)
  = 64 + (-900) + 504 = **-332**
- Diagonales ascendentes (−): (9*8*10)+(1*9*8)+((-10)*7*8)
  = 720 + 72 + (-560) = **232**
- M(F1,C2) = -332 − 232 = **-564**

Cofactor = (+1) · (-564) = **-564**
Contribución = (-8) · (-564) = **4512**

#### Elemento a(F1,C3) = -4, signo −
Tacho F1 y C3 → menor 3x3:

| | C2 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F2** | -8 | -10 | 9 |
| **F3** | -7 | 8 | 9 |
| **F4** | 7 | 8 | 8 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -8 | -10 | 9 | -8 | -10 |
| -7 | 8 | 9 | -7 | 8 |
| 7 | 8 | 8 | 7 | 8 |

- Diagonales descendentes (+): ((-8)*8*8)+((-10)*9*7)+(9*(-7)*8)
  = (-512) + (-630) + (-504) = **-1646**
- Diagonales ascendentes (−): (9*8*7)+((-8)*9*8)+((-10)*(-7)*8)
  = 504 + (-576) + 560 = **488**
- M(F1,C3) = -1646 − 488 = **-2134**

Cofactor = (−1) · (-2134) = **2134**
Contribución = (-4) · 2134 = **-8536**

#### Elemento a(F1,C4) = 6, signo +
Tacho F1 y C4 → menor 3x3:

| | C2 | C3 | C5 |
|:-:|:-:|:-:|:-:|
| **F2** | -8 | 1 | 9 |
| **F3** | -7 | 7 | 9 |
| **F4** | 7 | 10 | 8 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -8 | 1 | 9 | -8 | 1 |
| -7 | 7 | 9 | -7 | 7 |
| 7 | 10 | 8 | 7 | 10 |

- Diagonales descendentes (+): ((-8)*7*8)+(1*9*7)+(9*(-7)*10)
  = (-448) + 63 + (-630) = **-1015**
- Diagonales ascendentes (−): (9*7*7)+((-8)*9*10)+(1*(-7)*8)
  = 441 + (-720) + (-56) = **-335**
- M(F1,C4) = -1015 − (-335) = **-680**

Cofactor = (+1) · (-680) = **-680**
Contribución = 6 · (-680) = **-4080**

#### Elemento a(F1,C5) = -4, signo −
Tacho F1 y C5 → menor 3x3:

| | C2 | C3 | C4 |
|:-:|:-:|:-:|:-:|
| **F2** | -8 | 1 | -10 |
| **F3** | -7 | 7 | 8 |
| **F4** | 7 | 10 | 8 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -8 | 1 | -10 | -8 | 1 |
| -7 | 7 | 8 | -7 | 7 |
| 7 | 10 | 8 | 7 | 10 |

- Diagonales descendentes (+): ((-8)*7*8)+(1*8*7)+((-10)*(-7)*10)
  = (-448) + 56 + 700 = **308**
- Diagonales ascendentes (−): ((-10)*7*7)+((-8)*8*10)+(1*(-7)*8)
  = (-490) + (-640) + (-56) = **-1186**
- M(F1,C5) = 308 − (-1186) = **1494**

Cofactor = (−1) · 1494 = **-1494**
Contribución = (-4) · (-1494) = **5976**

**Suma de contribuciones:** 4512 + (-8536) + (-4080) + 5976 = **-2128**

**Cofactor** C(F5,C1) = (+1) · (-2128) = **-2128**
**Contribución** = (-5) · (-2128) = **10640**

## Término a(F5,C2) = 6, signo −
Tacho F5 y C2 → menor 4x4:

| | C1 | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|
| **F1** | -1 | -4 | 6 | -4 |
| **F2** | -1 | 1 | -10 | 9 |
| **F3** | 6 | 7 | 8 | 9 |
| **F4** | -9 | 10 | 8 | 8 |

Expando el 4x4 por la **fila F1** (no hay ceros).
Signos de esa línea: `+ − + −`

#### Elemento a(F1,C1) = -1, signo +
Tacho F1 y C1 → menor 3x3:

| | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F2** | 1 | -10 | 9 |
| **F3** | 7 | 8 | 9 |
| **F4** | 10 | 8 | 8 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 1 | -10 | 9 | 1 | -10 |
| 7 | 8 | 9 | 7 | 8 |
| 10 | 8 | 8 | 10 | 8 |

- Diagonales descendentes (+): (1*8*8)+((-10)*9*10)+(9*7*8)
  = 64 + (-900) + 504 = **-332**
- Diagonales ascendentes (−): (9*8*10)+(1*9*8)+((-10)*7*8)
  = 720 + 72 + (-560) = **232**
- M(F1,C1) = -332 − 232 = **-564**

Cofactor = (+1) · (-564) = **-564**
Contribución = (-1) · (-564) = **564**

#### Elemento a(F1,C3) = -4, signo −
Tacho F1 y C3 → menor 3x3:

| | C1 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F2** | -1 | -10 | 9 |
| **F3** | 6 | 8 | 9 |
| **F4** | -9 | 8 | 8 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -1 | -10 | 9 | -1 | -10 |
| 6 | 8 | 9 | 6 | 8 |
| -9 | 8 | 8 | -9 | 8 |

- Diagonales descendentes (+): ((-1)*8*8)+((-10)*9*(-9))+(9*6*8)
  = (-64) + 810 + 432 = **1178**
- Diagonales ascendentes (−): (9*8*(-9))+((-1)*9*8)+((-10)*6*8)
  = (-648) + (-72) + (-480) = **-1200**
- M(F1,C3) = 1178 − (-1200) = **2378**

Cofactor = (−1) · 2378 = **-2378**
Contribución = (-4) · (-2378) = **9512**

#### Elemento a(F1,C4) = 6, signo +
Tacho F1 y C4 → menor 3x3:

| | C1 | C3 | C5 |
|:-:|:-:|:-:|:-:|
| **F2** | -1 | 1 | 9 |
| **F3** | 6 | 7 | 9 |
| **F4** | -9 | 10 | 8 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -1 | 1 | 9 | -1 | 1 |
| 6 | 7 | 9 | 6 | 7 |
| -9 | 10 | 8 | -9 | 10 |

- Diagonales descendentes (+): ((-1)*7*8)+(1*9*(-9))+(9*6*10)
  = (-56) + (-81) + 540 = **403**
- Diagonales ascendentes (−): (9*7*(-9))+((-1)*9*10)+(1*6*8)
  = (-567) + (-90) + 48 = **-609**
- M(F1,C4) = 403 − (-609) = **1012**

Cofactor = (+1) · 1012 = **1012**
Contribución = 6 · 1012 = **6072**

#### Elemento a(F1,C5) = -4, signo −
Tacho F1 y C5 → menor 3x3:

| | C1 | C3 | C4 |
|:-:|:-:|:-:|:-:|
| **F2** | -1 | 1 | -10 |
| **F3** | 6 | 7 | 8 |
| **F4** | -9 | 10 | 8 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -1 | 1 | -10 | -1 | 1 |
| 6 | 7 | 8 | 6 | 7 |
| -9 | 10 | 8 | -9 | 10 |

- Diagonales descendentes (+): ((-1)*7*8)+(1*8*(-9))+((-10)*6*10)
  = (-56) + (-72) + (-600) = **-728**
- Diagonales ascendentes (−): ((-10)*7*(-9))+((-1)*8*10)+(1*6*8)
  = 630 + (-80) + 48 = **598**
- M(F1,C5) = -728 − 598 = **-1326**

Cofactor = (−1) · (-1326) = **1326**
Contribución = (-4) · 1326 = **-5304**

**Suma de contribuciones:** 564 + 9512 + 6072 + (-5304) = **10844**

**Cofactor** C(F5,C2) = (−1) · 10844 = **-10844**
**Contribución** = 6 · (-10844) = **-65064**

## Término a(F5,C3) = 9, signo +
Tacho F5 y C3 → menor 4x4:

| | C1 | C2 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|
| **F1** | -1 | -8 | 6 | -4 |
| **F2** | -1 | -8 | -10 | 9 |
| **F3** | 6 | -7 | 8 | 9 |
| **F4** | -9 | 7 | 8 | 8 |

Expando el 4x4 por la **fila F1** (no hay ceros).
Signos de esa línea: `+ − + −`

#### Elemento a(F1,C1) = -1, signo +
Tacho F1 y C1 → menor 3x3:

| | C2 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F2** | -8 | -10 | 9 |
| **F3** | -7 | 8 | 9 |
| **F4** | 7 | 8 | 8 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -8 | -10 | 9 | -8 | -10 |
| -7 | 8 | 9 | -7 | 8 |
| 7 | 8 | 8 | 7 | 8 |

- Diagonales descendentes (+): ((-8)*8*8)+((-10)*9*7)+(9*(-7)*8)
  = (-512) + (-630) + (-504) = **-1646**
- Diagonales ascendentes (−): (9*8*7)+((-8)*9*8)+((-10)*(-7)*8)
  = 504 + (-576) + 560 = **488**
- M(F1,C1) = -1646 − 488 = **-2134**

Cofactor = (+1) · (-2134) = **-2134**
Contribución = (-1) · (-2134) = **2134**

#### Elemento a(F1,C2) = -8, signo −
Tacho F1 y C2 → menor 3x3:

| | C1 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F2** | -1 | -10 | 9 |
| **F3** | 6 | 8 | 9 |
| **F4** | -9 | 8 | 8 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -1 | -10 | 9 | -1 | -10 |
| 6 | 8 | 9 | 6 | 8 |
| -9 | 8 | 8 | -9 | 8 |

- Diagonales descendentes (+): ((-1)*8*8)+((-10)*9*(-9))+(9*6*8)
  = (-64) + 810 + 432 = **1178**
- Diagonales ascendentes (−): (9*8*(-9))+((-1)*9*8)+((-10)*6*8)
  = (-648) + (-72) + (-480) = **-1200**
- M(F1,C2) = 1178 − (-1200) = **2378**

Cofactor = (−1) · 2378 = **-2378**
Contribución = (-8) · (-2378) = **19024**

#### Elemento a(F1,C4) = 6, signo +
Tacho F1 y C4 → menor 3x3:

| | C1 | C2 | C5 |
|:-:|:-:|:-:|:-:|
| **F2** | -1 | -8 | 9 |
| **F3** | 6 | -7 | 9 |
| **F4** | -9 | 7 | 8 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -1 | -8 | 9 | -1 | -8 |
| 6 | -7 | 9 | 6 | -7 |
| -9 | 7 | 8 | -9 | 7 |

- Diagonales descendentes (+): ((-1)*(-7)*8)+((-8)*9*(-9))+(9*6*7)
  = 56 + 648 + 378 = **1082**
- Diagonales ascendentes (−): (9*(-7)*(-9))+((-1)*9*7)+((-8)*6*8)
  = 567 + (-63) + (-384) = **120**
- M(F1,C4) = 1082 − 120 = **962**

Cofactor = (+1) · 962 = **962**
Contribución = 6 · 962 = **5772**

#### Elemento a(F1,C5) = -4, signo −
Tacho F1 y C5 → menor 3x3:

| | C1 | C2 | C4 |
|:-:|:-:|:-:|:-:|
| **F2** | -1 | -8 | -10 |
| **F3** | 6 | -7 | 8 |
| **F4** | -9 | 7 | 8 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -1 | -8 | -10 | -1 | -8 |
| 6 | -7 | 8 | 6 | -7 |
| -9 | 7 | 8 | -9 | 7 |

- Diagonales descendentes (+): ((-1)*(-7)*8)+((-8)*8*(-9))+((-10)*6*7)
  = 56 + 576 + (-420) = **212**
- Diagonales ascendentes (−): ((-10)*(-7)*(-9))+((-1)*8*7)+((-8)*6*8)
  = (-630) + (-56) + (-384) = **-1070**
- M(F1,C5) = 212 − (-1070) = **1282**

Cofactor = (−1) · 1282 = **-1282**
Contribución = (-4) · (-1282) = **5128**

**Suma de contribuciones:** 2134 + 19024 + 5772 + 5128 = **32058**

**Cofactor** C(F5,C3) = (+1) · 32058 = **32058**
**Contribución** = 9 · 32058 = **288522**

## Término a(F5,C4) = 0, signo −
Como el elemento es 0, su contribución es 0 (no se calcula el menor 4x4).

## Término a(F5,C5) = 3, signo +
Tacho F5 y C5 → menor 4x4:

| | C1 | C2 | C3 | C4 |
|:-:|:-:|:-:|:-:|:-:|
| **F1** | -1 | -8 | -4 | 6 |
| **F2** | -1 | -8 | 1 | -10 |
| **F3** | 6 | -7 | 7 | 8 |
| **F4** | -9 | 7 | 10 | 8 |

Expando el 4x4 por la **fila F1** (no hay ceros).
Signos de esa línea: `+ − + −`

#### Elemento a(F1,C1) = -1, signo +
Tacho F1 y C1 → menor 3x3:

| | C2 | C3 | C4 |
|:-:|:-:|:-:|:-:|
| **F2** | -8 | 1 | -10 |
| **F3** | -7 | 7 | 8 |
| **F4** | 7 | 10 | 8 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -8 | 1 | -10 | -8 | 1 |
| -7 | 7 | 8 | -7 | 7 |
| 7 | 10 | 8 | 7 | 10 |

- Diagonales descendentes (+): ((-8)*7*8)+(1*8*7)+((-10)*(-7)*10)
  = (-448) + 56 + 700 = **308**
- Diagonales ascendentes (−): ((-10)*7*7)+((-8)*8*10)+(1*(-7)*8)
  = (-490) + (-640) + (-56) = **-1186**
- M(F1,C1) = 308 − (-1186) = **1494**

Cofactor = (+1) · 1494 = **1494**
Contribución = (-1) · 1494 = **-1494**

#### Elemento a(F1,C2) = -8, signo −
Tacho F1 y C2 → menor 3x3:

| | C1 | C3 | C4 |
|:-:|:-:|:-:|:-:|
| **F2** | -1 | 1 | -10 |
| **F3** | 6 | 7 | 8 |
| **F4** | -9 | 10 | 8 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -1 | 1 | -10 | -1 | 1 |
| 6 | 7 | 8 | 6 | 7 |
| -9 | 10 | 8 | -9 | 10 |

- Diagonales descendentes (+): ((-1)*7*8)+(1*8*(-9))+((-10)*6*10)
  = (-56) + (-72) + (-600) = **-728**
- Diagonales ascendentes (−): ((-10)*7*(-9))+((-1)*8*10)+(1*6*8)
  = 630 + (-80) + 48 = **598**
- M(F1,C2) = -728 − 598 = **-1326**

Cofactor = (−1) · (-1326) = **1326**
Contribución = (-8) · 1326 = **-10608**

#### Elemento a(F1,C3) = -4, signo +
Tacho F1 y C3 → menor 3x3:

| | C1 | C2 | C4 |
|:-:|:-:|:-:|:-:|
| **F2** | -1 | -8 | -10 |
| **F3** | 6 | -7 | 8 |
| **F4** | -9 | 7 | 8 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -1 | -8 | -10 | -1 | -8 |
| 6 | -7 | 8 | 6 | -7 |
| -9 | 7 | 8 | -9 | 7 |

- Diagonales descendentes (+): ((-1)*(-7)*8)+((-8)*8*(-9))+((-10)*6*7)
  = 56 + 576 + (-420) = **212**
- Diagonales ascendentes (−): ((-10)*(-7)*(-9))+((-1)*8*7)+((-8)*6*8)
  = (-630) + (-56) + (-384) = **-1070**
- M(F1,C3) = 212 − (-1070) = **1282**

Cofactor = (+1) · 1282 = **1282**
Contribución = (-4) · 1282 = **-5128**

#### Elemento a(F1,C4) = 6, signo −
Tacho F1 y C4 → menor 3x3:

| | C1 | C2 | C3 |
|:-:|:-:|:-:|:-:|
| **F2** | -1 | -8 | 1 |
| **F3** | 6 | -7 | 7 |
| **F4** | -9 | 7 | 10 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -1 | -8 | 1 | -1 | -8 |
| 6 | -7 | 7 | 6 | -7 |
| -9 | 7 | 10 | -9 | 7 |

- Diagonales descendentes (+): ((-1)*(-7)*10)+((-8)*7*(-9))+(1*6*7)
  = 70 + 504 + 42 = **616**
- Diagonales ascendentes (−): (1*(-7)*(-9))+((-1)*7*7)+((-8)*6*10)
  = 63 + (-49) + (-480) = **-466**
- M(F1,C4) = 616 − (-466) = **1082**

Cofactor = (−1) · 1082 = **-1082**
Contribución = 6 · (-1082) = **-6492**

**Suma de contribuciones:** (-1494) + (-10608) + (-5128) + (-6492) = **-23722**

**Cofactor** C(F5,C5) = (+1) · (-23722) = **-23722**
**Contribución** = 3 · (-23722) = **-71166**

## Resultado del ejercicio 32

det(A) = 10640 + (-65064) + 288522 + 0 + (-71166) = **162932**


---

# Ejercicio 33

| | C1 | C2 | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|:-:|
| **F1** | 10 | -10 | -2 | 4 | 4 |
| **F2** | 2 | 4 | 9 | 2 | 2 |
| **F3** | 2 | -5 | -3 | 6 | -8 |
| **F4** | 5 | 10 | 6 | -3 | 4 |
| **F5** | 1 | 8 | -4 | 2 | 3 |

**Elijo la fila F1** (0 ceros). Signos de esa línea: `+ − + − +`

## Término a(F1,C1) = 10, signo +
Tacho F1 y C1 → menor 4x4:

| | C2 | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|
| **F2** | 4 | 9 | 2 | 2 |
| **F3** | -5 | -3 | 6 | -8 |
| **F4** | 10 | 6 | -3 | 4 |
| **F5** | 8 | -4 | 2 | 3 |

Expando el 4x4 por la **fila F2** (no hay ceros).
Signos de esa línea: `+ − + −`

#### Elemento a(F2,C2) = 4, signo +
Tacho F2 y C2 → menor 3x3:

| | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | -3 | 6 | -8 |
| **F4** | 6 | -3 | 4 |
| **F5** | -4 | 2 | 3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -3 | 6 | -8 | -3 | 6 |
| 6 | -3 | 4 | 6 | -3 |
| -4 | 2 | 3 | -4 | 2 |

- Diagonales descendentes (+): ((-3)*(-3)*3)+(6*4*(-4))+((-8)*6*2)
  = 27 + (-96) + (-96) = **-165**
- Diagonales ascendentes (−): ((-8)*(-3)*(-4))+((-3)*4*2)+(6*6*3)
  = (-96) + (-24) + 108 = **-12**
- M(F2,C2) = -165 − (-12) = **-153**

Cofactor = (+1) · (-153) = **-153**
Contribución = 4 · (-153) = **-612**

#### Elemento a(F2,C3) = 9, signo −
Tacho F2 y C3 → menor 3x3:

| | C2 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | -5 | 6 | -8 |
| **F4** | 10 | -3 | 4 |
| **F5** | 8 | 2 | 3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -5 | 6 | -8 | -5 | 6 |
| 10 | -3 | 4 | 10 | -3 |
| 8 | 2 | 3 | 8 | 2 |

- Diagonales descendentes (+): ((-5)*(-3)*3)+(6*4*8)+((-8)*10*2)
  = 45 + 192 + (-160) = **77**
- Diagonales ascendentes (−): ((-8)*(-3)*8)+((-5)*4*2)+(6*10*3)
  = 192 + (-40) + 180 = **332**
- M(F2,C3) = 77 − 332 = **-255**

Cofactor = (−1) · (-255) = **255**
Contribución = 9 · 255 = **2295**

#### Elemento a(F2,C4) = 2, signo +
Tacho F2 y C4 → menor 3x3:

| | C2 | C3 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | -5 | -3 | -8 |
| **F4** | 10 | 6 | 4 |
| **F5** | 8 | -4 | 3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -5 | -3 | -8 | -5 | -3 |
| 10 | 6 | 4 | 10 | 6 |
| 8 | -4 | 3 | 8 | -4 |

- Diagonales descendentes (+): ((-5)*6*3)+((-3)*4*8)+((-8)*10*(-4))
  = (-90) + (-96) + 320 = **134**
- Diagonales ascendentes (−): ((-8)*6*8)+((-5)*4*(-4))+((-3)*10*3)
  = (-384) + 80 + (-90) = **-394**
- M(F2,C4) = 134 − (-394) = **528**

Cofactor = (+1) · 528 = **528**
Contribución = 2 · 528 = **1056**

#### Elemento a(F2,C5) = 2, signo −
Tacho F2 y C5 → menor 3x3:

| | C2 | C3 | C4 |
|:-:|:-:|:-:|:-:|
| **F3** | -5 | -3 | 6 |
| **F4** | 10 | 6 | -3 |
| **F5** | 8 | -4 | 2 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -5 | -3 | 6 | -5 | -3 |
| 10 | 6 | -3 | 10 | 6 |
| 8 | -4 | 2 | 8 | -4 |

- Diagonales descendentes (+): ((-5)*6*2)+((-3)*(-3)*8)+(6*10*(-4))
  = (-60) + 72 + (-240) = **-228**
- Diagonales ascendentes (−): (6*6*8)+((-5)*(-3)*(-4))+((-3)*10*2)
  = 288 + (-60) + (-60) = **168**
- M(F2,C5) = -228 − 168 = **-396**

Cofactor = (−1) · (-396) = **396**
Contribución = 2 · 396 = **792**

**Suma de contribuciones:** (-612) + 2295 + 1056 + 792 = **3531**

**Cofactor** C(F1,C1) = (+1) · 3531 = **3531**
**Contribución** = 10 · 3531 = **35310**

## Término a(F1,C2) = -10, signo −
Tacho F1 y C2 → menor 4x4:

| | C1 | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|
| **F2** | 2 | 9 | 2 | 2 |
| **F3** | 2 | -3 | 6 | -8 |
| **F4** | 5 | 6 | -3 | 4 |
| **F5** | 1 | -4 | 2 | 3 |

Expando el 4x4 por la **fila F2** (no hay ceros).
Signos de esa línea: `+ − + −`

#### Elemento a(F2,C1) = 2, signo +
Tacho F2 y C1 → menor 3x3:

| | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | -3 | 6 | -8 |
| **F4** | 6 | -3 | 4 |
| **F5** | -4 | 2 | 3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -3 | 6 | -8 | -3 | 6 |
| 6 | -3 | 4 | 6 | -3 |
| -4 | 2 | 3 | -4 | 2 |

- Diagonales descendentes (+): ((-3)*(-3)*3)+(6*4*(-4))+((-8)*6*2)
  = 27 + (-96) + (-96) = **-165**
- Diagonales ascendentes (−): ((-8)*(-3)*(-4))+((-3)*4*2)+(6*6*3)
  = (-96) + (-24) + 108 = **-12**
- M(F2,C1) = -165 − (-12) = **-153**

Cofactor = (+1) · (-153) = **-153**
Contribución = 2 · (-153) = **-306**

#### Elemento a(F2,C3) = 9, signo −
Tacho F2 y C3 → menor 3x3:

| | C1 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | 2 | 6 | -8 |
| **F4** | 5 | -3 | 4 |
| **F5** | 1 | 2 | 3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 2 | 6 | -8 | 2 | 6 |
| 5 | -3 | 4 | 5 | -3 |
| 1 | 2 | 3 | 1 | 2 |

- Diagonales descendentes (+): (2*(-3)*3)+(6*4*1)+((-8)*5*2)
  = (-18) + 24 + (-80) = **-74**
- Diagonales ascendentes (−): ((-8)*(-3)*1)+(2*4*2)+(6*5*3)
  = 24 + 16 + 90 = **130**
- M(F2,C3) = -74 − 130 = **-204**

Cofactor = (−1) · (-204) = **204**
Contribución = 9 · 204 = **1836**

#### Elemento a(F2,C4) = 2, signo +
Tacho F2 y C4 → menor 3x3:

| | C1 | C3 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | 2 | -3 | -8 |
| **F4** | 5 | 6 | 4 |
| **F5** | 1 | -4 | 3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 2 | -3 | -8 | 2 | -3 |
| 5 | 6 | 4 | 5 | 6 |
| 1 | -4 | 3 | 1 | -4 |

- Diagonales descendentes (+): (2*6*3)+((-3)*4*1)+((-8)*5*(-4))
  = 36 + (-12) + 160 = **184**
- Diagonales ascendentes (−): ((-8)*6*1)+(2*4*(-4))+((-3)*5*3)
  = (-48) + (-32) + (-45) = **-125**
- M(F2,C4) = 184 − (-125) = **309**

Cofactor = (+1) · 309 = **309**
Contribución = 2 · 309 = **618**

#### Elemento a(F2,C5) = 2, signo −
Tacho F2 y C5 → menor 3x3:

| | C1 | C3 | C4 |
|:-:|:-:|:-:|:-:|
| **F3** | 2 | -3 | 6 |
| **F4** | 5 | 6 | -3 |
| **F5** | 1 | -4 | 2 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 2 | -3 | 6 | 2 | -3 |
| 5 | 6 | -3 | 5 | 6 |
| 1 | -4 | 2 | 1 | -4 |

- Diagonales descendentes (+): (2*6*2)+((-3)*(-3)*1)+(6*5*(-4))
  = 24 + 9 + (-120) = **-87**
- Diagonales ascendentes (−): (6*6*1)+(2*(-3)*(-4))+((-3)*5*2)
  = 36 + 24 + (-30) = **30**
- M(F2,C5) = -87 − 30 = **-117**

Cofactor = (−1) · (-117) = **117**
Contribución = 2 · 117 = **234**

**Suma de contribuciones:** (-306) + 1836 + 618 + 234 = **2382**

**Cofactor** C(F1,C2) = (−1) · 2382 = **-2382**
**Contribución** = (-10) · (-2382) = **23820**

## Término a(F1,C3) = -2, signo +
Tacho F1 y C3 → menor 4x4:

| | C1 | C2 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|
| **F2** | 2 | 4 | 2 | 2 |
| **F3** | 2 | -5 | 6 | -8 |
| **F4** | 5 | 10 | -3 | 4 |
| **F5** | 1 | 8 | 2 | 3 |

Expando el 4x4 por la **fila F2** (no hay ceros).
Signos de esa línea: `+ − + −`

#### Elemento a(F2,C1) = 2, signo +
Tacho F2 y C1 → menor 3x3:

| | C2 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | -5 | 6 | -8 |
| **F4** | 10 | -3 | 4 |
| **F5** | 8 | 2 | 3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -5 | 6 | -8 | -5 | 6 |
| 10 | -3 | 4 | 10 | -3 |
| 8 | 2 | 3 | 8 | 2 |

- Diagonales descendentes (+): ((-5)*(-3)*3)+(6*4*8)+((-8)*10*2)
  = 45 + 192 + (-160) = **77**
- Diagonales ascendentes (−): ((-8)*(-3)*8)+((-5)*4*2)+(6*10*3)
  = 192 + (-40) + 180 = **332**
- M(F2,C1) = 77 − 332 = **-255**

Cofactor = (+1) · (-255) = **-255**
Contribución = 2 · (-255) = **-510**

#### Elemento a(F2,C2) = 4, signo −
Tacho F2 y C2 → menor 3x3:

| | C1 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | 2 | 6 | -8 |
| **F4** | 5 | -3 | 4 |
| **F5** | 1 | 2 | 3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 2 | 6 | -8 | 2 | 6 |
| 5 | -3 | 4 | 5 | -3 |
| 1 | 2 | 3 | 1 | 2 |

- Diagonales descendentes (+): (2*(-3)*3)+(6*4*1)+((-8)*5*2)
  = (-18) + 24 + (-80) = **-74**
- Diagonales ascendentes (−): ((-8)*(-3)*1)+(2*4*2)+(6*5*3)
  = 24 + 16 + 90 = **130**
- M(F2,C2) = -74 − 130 = **-204**

Cofactor = (−1) · (-204) = **204**
Contribución = 4 · 204 = **816**

#### Elemento a(F2,C4) = 2, signo +
Tacho F2 y C4 → menor 3x3:

| | C1 | C2 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | 2 | -5 | -8 |
| **F4** | 5 | 10 | 4 |
| **F5** | 1 | 8 | 3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 2 | -5 | -8 | 2 | -5 |
| 5 | 10 | 4 | 5 | 10 |
| 1 | 8 | 3 | 1 | 8 |

- Diagonales descendentes (+): (2*10*3)+((-5)*4*1)+((-8)*5*8)
  = 60 + (-20) + (-320) = **-280**
- Diagonales ascendentes (−): ((-8)*10*1)+(2*4*8)+((-5)*5*3)
  = (-80) + 64 + (-75) = **-91**
- M(F2,C4) = -280 − (-91) = **-189**

Cofactor = (+1) · (-189) = **-189**
Contribución = 2 · (-189) = **-378**

#### Elemento a(F2,C5) = 2, signo −
Tacho F2 y C5 → menor 3x3:

| | C1 | C2 | C4 |
|:-:|:-:|:-:|:-:|
| **F3** | 2 | -5 | 6 |
| **F4** | 5 | 10 | -3 |
| **F5** | 1 | 8 | 2 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 2 | -5 | 6 | 2 | -5 |
| 5 | 10 | -3 | 5 | 10 |
| 1 | 8 | 2 | 1 | 8 |

- Diagonales descendentes (+): (2*10*2)+((-5)*(-3)*1)+(6*5*8)
  = 40 + 15 + 240 = **295**
- Diagonales ascendentes (−): (6*10*1)+(2*(-3)*8)+((-5)*5*2)
  = 60 + (-48) + (-50) = **-38**
- M(F2,C5) = 295 − (-38) = **333**

Cofactor = (−1) · 333 = **-333**
Contribución = 2 · (-333) = **-666**

**Suma de contribuciones:** (-510) + 816 + (-378) + (-666) = **-738**

**Cofactor** C(F1,C3) = (+1) · (-738) = **-738**
**Contribución** = (-2) · (-738) = **1476**

## Término a(F1,C4) = 4, signo −
Tacho F1 y C4 → menor 4x4:

| | C1 | C2 | C3 | C5 |
|:-:|:-:|:-:|:-:|:-:|
| **F2** | 2 | 4 | 9 | 2 |
| **F3** | 2 | -5 | -3 | -8 |
| **F4** | 5 | 10 | 6 | 4 |
| **F5** | 1 | 8 | -4 | 3 |

Expando el 4x4 por la **fila F2** (no hay ceros).
Signos de esa línea: `+ − + −`

#### Elemento a(F2,C1) = 2, signo +
Tacho F2 y C1 → menor 3x3:

| | C2 | C3 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | -5 | -3 | -8 |
| **F4** | 10 | 6 | 4 |
| **F5** | 8 | -4 | 3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -5 | -3 | -8 | -5 | -3 |
| 10 | 6 | 4 | 10 | 6 |
| 8 | -4 | 3 | 8 | -4 |

- Diagonales descendentes (+): ((-5)*6*3)+((-3)*4*8)+((-8)*10*(-4))
  = (-90) + (-96) + 320 = **134**
- Diagonales ascendentes (−): ((-8)*6*8)+((-5)*4*(-4))+((-3)*10*3)
  = (-384) + 80 + (-90) = **-394**
- M(F2,C1) = 134 − (-394) = **528**

Cofactor = (+1) · 528 = **528**
Contribución = 2 · 528 = **1056**

#### Elemento a(F2,C2) = 4, signo −
Tacho F2 y C2 → menor 3x3:

| | C1 | C3 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | 2 | -3 | -8 |
| **F4** | 5 | 6 | 4 |
| **F5** | 1 | -4 | 3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 2 | -3 | -8 | 2 | -3 |
| 5 | 6 | 4 | 5 | 6 |
| 1 | -4 | 3 | 1 | -4 |

- Diagonales descendentes (+): (2*6*3)+((-3)*4*1)+((-8)*5*(-4))
  = 36 + (-12) + 160 = **184**
- Diagonales ascendentes (−): ((-8)*6*1)+(2*4*(-4))+((-3)*5*3)
  = (-48) + (-32) + (-45) = **-125**
- M(F2,C2) = 184 − (-125) = **309**

Cofactor = (−1) · 309 = **-309**
Contribución = 4 · (-309) = **-1236**

#### Elemento a(F2,C3) = 9, signo +
Tacho F2 y C3 → menor 3x3:

| | C1 | C2 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | 2 | -5 | -8 |
| **F4** | 5 | 10 | 4 |
| **F5** | 1 | 8 | 3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 2 | -5 | -8 | 2 | -5 |
| 5 | 10 | 4 | 5 | 10 |
| 1 | 8 | 3 | 1 | 8 |

- Diagonales descendentes (+): (2*10*3)+((-5)*4*1)+((-8)*5*8)
  = 60 + (-20) + (-320) = **-280**
- Diagonales ascendentes (−): ((-8)*10*1)+(2*4*8)+((-5)*5*3)
  = (-80) + 64 + (-75) = **-91**
- M(F2,C3) = -280 − (-91) = **-189**

Cofactor = (+1) · (-189) = **-189**
Contribución = 9 · (-189) = **-1701**

#### Elemento a(F2,C5) = 2, signo −
Tacho F2 y C5 → menor 3x3:

| | C1 | C2 | C3 |
|:-:|:-:|:-:|:-:|
| **F3** | 2 | -5 | -3 |
| **F4** | 5 | 10 | 6 |
| **F5** | 1 | 8 | -4 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 2 | -5 | -3 | 2 | -5 |
| 5 | 10 | 6 | 5 | 10 |
| 1 | 8 | -4 | 1 | 8 |

- Diagonales descendentes (+): (2*10*(-4))+((-5)*6*1)+((-3)*5*8)
  = (-80) + (-30) + (-120) = **-230**
- Diagonales ascendentes (−): ((-3)*10*1)+(2*6*8)+((-5)*5*(-4))
  = (-30) + 96 + 100 = **166**
- M(F2,C5) = -230 − 166 = **-396**

Cofactor = (−1) · (-396) = **396**
Contribución = 2 · 396 = **792**

**Suma de contribuciones:** 1056 + (-1236) + (-1701) + 792 = **-1089**

**Cofactor** C(F1,C4) = (−1) · (-1089) = **1089**
**Contribución** = 4 · 1089 = **4356**

## Término a(F1,C5) = 4, signo +
Tacho F1 y C5 → menor 4x4:

| | C1 | C2 | C3 | C4 |
|:-:|:-:|:-:|:-:|:-:|
| **F2** | 2 | 4 | 9 | 2 |
| **F3** | 2 | -5 | -3 | 6 |
| **F4** | 5 | 10 | 6 | -3 |
| **F5** | 1 | 8 | -4 | 2 |

Expando el 4x4 por la **fila F2** (no hay ceros).
Signos de esa línea: `+ − + −`

#### Elemento a(F2,C1) = 2, signo +
Tacho F2 y C1 → menor 3x3:

| | C2 | C3 | C4 |
|:-:|:-:|:-:|:-:|
| **F3** | -5 | -3 | 6 |
| **F4** | 10 | 6 | -3 |
| **F5** | 8 | -4 | 2 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -5 | -3 | 6 | -5 | -3 |
| 10 | 6 | -3 | 10 | 6 |
| 8 | -4 | 2 | 8 | -4 |

- Diagonales descendentes (+): ((-5)*6*2)+((-3)*(-3)*8)+(6*10*(-4))
  = (-60) + 72 + (-240) = **-228**
- Diagonales ascendentes (−): (6*6*8)+((-5)*(-3)*(-4))+((-3)*10*2)
  = 288 + (-60) + (-60) = **168**
- M(F2,C1) = -228 − 168 = **-396**

Cofactor = (+1) · (-396) = **-396**
Contribución = 2 · (-396) = **-792**

#### Elemento a(F2,C2) = 4, signo −
Tacho F2 y C2 → menor 3x3:

| | C1 | C3 | C4 |
|:-:|:-:|:-:|:-:|
| **F3** | 2 | -3 | 6 |
| **F4** | 5 | 6 | -3 |
| **F5** | 1 | -4 | 2 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 2 | -3 | 6 | 2 | -3 |
| 5 | 6 | -3 | 5 | 6 |
| 1 | -4 | 2 | 1 | -4 |

- Diagonales descendentes (+): (2*6*2)+((-3)*(-3)*1)+(6*5*(-4))
  = 24 + 9 + (-120) = **-87**
- Diagonales ascendentes (−): (6*6*1)+(2*(-3)*(-4))+((-3)*5*2)
  = 36 + 24 + (-30) = **30**
- M(F2,C2) = -87 − 30 = **-117**

Cofactor = (−1) · (-117) = **117**
Contribución = 4 · 117 = **468**

#### Elemento a(F2,C3) = 9, signo +
Tacho F2 y C3 → menor 3x3:

| | C1 | C2 | C4 |
|:-:|:-:|:-:|:-:|
| **F3** | 2 | -5 | 6 |
| **F4** | 5 | 10 | -3 |
| **F5** | 1 | 8 | 2 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 2 | -5 | 6 | 2 | -5 |
| 5 | 10 | -3 | 5 | 10 |
| 1 | 8 | 2 | 1 | 8 |

- Diagonales descendentes (+): (2*10*2)+((-5)*(-3)*1)+(6*5*8)
  = 40 + 15 + 240 = **295**
- Diagonales ascendentes (−): (6*10*1)+(2*(-3)*8)+((-5)*5*2)
  = 60 + (-48) + (-50) = **-38**
- M(F2,C3) = 295 − (-38) = **333**

Cofactor = (+1) · 333 = **333**
Contribución = 9 · 333 = **2997**

#### Elemento a(F2,C4) = 2, signo −
Tacho F2 y C4 → menor 3x3:

| | C1 | C2 | C3 |
|:-:|:-:|:-:|:-:|
| **F3** | 2 | -5 | -3 |
| **F4** | 5 | 10 | 6 |
| **F5** | 1 | 8 | -4 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 2 | -5 | -3 | 2 | -5 |
| 5 | 10 | 6 | 5 | 10 |
| 1 | 8 | -4 | 1 | 8 |

- Diagonales descendentes (+): (2*10*(-4))+((-5)*6*1)+((-3)*5*8)
  = (-80) + (-30) + (-120) = **-230**
- Diagonales ascendentes (−): ((-3)*10*1)+(2*6*8)+((-5)*5*(-4))
  = (-30) + 96 + 100 = **166**
- M(F2,C4) = -230 − 166 = **-396**

Cofactor = (−1) · (-396) = **396**
Contribución = 2 · 396 = **792**

**Suma de contribuciones:** (-792) + 468 + 2997 + 792 = **3465**

**Cofactor** C(F1,C5) = (+1) · 3465 = **3465**
**Contribución** = 4 · 3465 = **13860**

## Resultado del ejercicio 33

det(A) = 35310 + 23820 + 1476 + 4356 + 13860 = **78822**


---

# Ejercicio 34

| | C1 | C2 | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|:-:|
| **F1** | -5 | -9 | 10 | 8 | 0 |
| **F2** | -5 | -9 | -2 | 0 | 10 |
| **F3** | 3 | -4 | -5 | -10 | 2 |
| **F4** | 1 | 8 | -6 | -4 | -6 |
| **F5** | 7 | -3 | 3 | -1 | -3 |

**Elijo la fila F1** (1 cero). Signos de esa línea: `+ − + − +`

## Término a(F1,C1) = -5, signo +
Tacho F1 y C1 → menor 4x4:

| | C2 | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|
| **F2** | -9 | -2 | 0 | 10 |
| **F3** | -4 | -5 | -10 | 2 |
| **F4** | 8 | -6 | -4 | -6 |
| **F5** | -3 | 3 | -1 | -3 |

Expando el 4x4 por la **fila F2** (tiene 1 cero).
Signos de esa línea: `+ − + −`

#### Elemento a(F2,C2) = -9, signo +
Tacho F2 y C2 → menor 3x3:

| | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | -5 | -10 | 2 |
| **F4** | -6 | -4 | -6 |
| **F5** | 3 | -1 | -3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -5 | -10 | 2 | -5 | -10 |
| -6 | -4 | -6 | -6 | -4 |
| 3 | -1 | -3 | 3 | -1 |

- Diagonales descendentes (+): ((-5)*(-4)*(-3))+((-10)*(-6)*3)+(2*(-6)*(-1))
  = (-60) + 180 + 12 = **132**
- Diagonales ascendentes (−): (2*(-4)*3)+((-5)*(-6)*(-1))+((-10)*(-6)*(-3))
  = (-24) + (-30) + (-180) = **-234**
- M(F2,C2) = 132 − (-234) = **366**

Cofactor = (+1) · 366 = **366**
Contribución = (-9) · 366 = **-3294**

#### Elemento a(F2,C3) = -2, signo −
Tacho F2 y C3 → menor 3x3:

| | C2 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | -4 | -10 | 2 |
| **F4** | 8 | -4 | -6 |
| **F5** | -3 | -1 | -3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -4 | -10 | 2 | -4 | -10 |
| 8 | -4 | -6 | 8 | -4 |
| -3 | -1 | -3 | -3 | -1 |

- Diagonales descendentes (+): ((-4)*(-4)*(-3))+((-10)*(-6)*(-3))+(2*8*(-1))
  = (-48) + (-180) + (-16) = **-244**
- Diagonales ascendentes (−): (2*(-4)*(-3))+((-4)*(-6)*(-1))+((-10)*8*(-3))
  = 24 + (-24) + 240 = **240**
- M(F2,C3) = -244 − 240 = **-484**

Cofactor = (−1) · (-484) = **484**
Contribución = (-2) · 484 = **-968**

#### Elemento a(F2,C4) = 0, signo +: contribución = 0 (no se calcula el menor)

#### Elemento a(F2,C5) = 10, signo −
Tacho F2 y C5 → menor 3x3:

| | C2 | C3 | C4 |
|:-:|:-:|:-:|:-:|
| **F3** | -4 | -5 | -10 |
| **F4** | 8 | -6 | -4 |
| **F5** | -3 | 3 | -1 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -4 | -5 | -10 | -4 | -5 |
| 8 | -6 | -4 | 8 | -6 |
| -3 | 3 | -1 | -3 | 3 |

- Diagonales descendentes (+): ((-4)*(-6)*(-1))+((-5)*(-4)*(-3))+((-10)*8*3)
  = (-24) + (-60) + (-240) = **-324**
- Diagonales ascendentes (−): ((-10)*(-6)*(-3))+((-4)*(-4)*3)+((-5)*8*(-1))
  = (-180) + 48 + 40 = **-92**
- M(F2,C5) = -324 − (-92) = **-232**

Cofactor = (−1) · (-232) = **232**
Contribución = 10 · 232 = **2320**

**Suma de contribuciones:** (-3294) + (-968) + 0 + 2320 = **-1942**

**Cofactor** C(F1,C1) = (+1) · (-1942) = **-1942**
**Contribución** = (-5) · (-1942) = **9710**

## Término a(F1,C2) = -9, signo −
Tacho F1 y C2 → menor 4x4:

| | C1 | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|
| **F2** | -5 | -2 | 0 | 10 |
| **F3** | 3 | -5 | -10 | 2 |
| **F4** | 1 | -6 | -4 | -6 |
| **F5** | 7 | 3 | -1 | -3 |

Expando el 4x4 por la **fila F2** (tiene 1 cero).
Signos de esa línea: `+ − + −`

#### Elemento a(F2,C1) = -5, signo +
Tacho F2 y C1 → menor 3x3:

| | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | -5 | -10 | 2 |
| **F4** | -6 | -4 | -6 |
| **F5** | 3 | -1 | -3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -5 | -10 | 2 | -5 | -10 |
| -6 | -4 | -6 | -6 | -4 |
| 3 | -1 | -3 | 3 | -1 |

- Diagonales descendentes (+): ((-5)*(-4)*(-3))+((-10)*(-6)*3)+(2*(-6)*(-1))
  = (-60) + 180 + 12 = **132**
- Diagonales ascendentes (−): (2*(-4)*3)+((-5)*(-6)*(-1))+((-10)*(-6)*(-3))
  = (-24) + (-30) + (-180) = **-234**
- M(F2,C1) = 132 − (-234) = **366**

Cofactor = (+1) · 366 = **366**
Contribución = (-5) · 366 = **-1830**

#### Elemento a(F2,C3) = -2, signo −
Tacho F2 y C3 → menor 3x3:

| | C1 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | 3 | -10 | 2 |
| **F4** | 1 | -4 | -6 |
| **F5** | 7 | -1 | -3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 3 | -10 | 2 | 3 | -10 |
| 1 | -4 | -6 | 1 | -4 |
| 7 | -1 | -3 | 7 | -1 |

- Diagonales descendentes (+): (3*(-4)*(-3))+((-10)*(-6)*7)+(2*1*(-1))
  = 36 + 420 + (-2) = **454**
- Diagonales ascendentes (−): (2*(-4)*7)+(3*(-6)*(-1))+((-10)*1*(-3))
  = (-56) + 18 + 30 = **-8**
- M(F2,C3) = 454 − (-8) = **462**

Cofactor = (−1) · 462 = **-462**
Contribución = (-2) · (-462) = **924**

#### Elemento a(F2,C4) = 0, signo +: contribución = 0 (no se calcula el menor)

#### Elemento a(F2,C5) = 10, signo −
Tacho F2 y C5 → menor 3x3:

| | C1 | C3 | C4 |
|:-:|:-:|:-:|:-:|
| **F3** | 3 | -5 | -10 |
| **F4** | 1 | -6 | -4 |
| **F5** | 7 | 3 | -1 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 3 | -5 | -10 | 3 | -5 |
| 1 | -6 | -4 | 1 | -6 |
| 7 | 3 | -1 | 7 | 3 |

- Diagonales descendentes (+): (3*(-6)*(-1))+((-5)*(-4)*7)+((-10)*1*3)
  = 18 + 140 + (-30) = **128**
- Diagonales ascendentes (−): ((-10)*(-6)*7)+(3*(-4)*3)+((-5)*1*(-1))
  = 420 + (-36) + 5 = **389**
- M(F2,C5) = 128 − 389 = **-261**

Cofactor = (−1) · (-261) = **261**
Contribución = 10 · 261 = **2610**

**Suma de contribuciones:** (-1830) + 924 + 0 + 2610 = **1704**

**Cofactor** C(F1,C2) = (−1) · 1704 = **-1704**
**Contribución** = (-9) · (-1704) = **15336**

## Término a(F1,C3) = 10, signo +
Tacho F1 y C3 → menor 4x4:

| | C1 | C2 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|
| **F2** | -5 | -9 | 0 | 10 |
| **F3** | 3 | -4 | -10 | 2 |
| **F4** | 1 | 8 | -4 | -6 |
| **F5** | 7 | -3 | -1 | -3 |

Expando el 4x4 por la **fila F2** (tiene 1 cero).
Signos de esa línea: `+ − + −`

#### Elemento a(F2,C1) = -5, signo +
Tacho F2 y C1 → menor 3x3:

| | C2 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | -4 | -10 | 2 |
| **F4** | 8 | -4 | -6 |
| **F5** | -3 | -1 | -3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -4 | -10 | 2 | -4 | -10 |
| 8 | -4 | -6 | 8 | -4 |
| -3 | -1 | -3 | -3 | -1 |

- Diagonales descendentes (+): ((-4)*(-4)*(-3))+((-10)*(-6)*(-3))+(2*8*(-1))
  = (-48) + (-180) + (-16) = **-244**
- Diagonales ascendentes (−): (2*(-4)*(-3))+((-4)*(-6)*(-1))+((-10)*8*(-3))
  = 24 + (-24) + 240 = **240**
- M(F2,C1) = -244 − 240 = **-484**

Cofactor = (+1) · (-484) = **-484**
Contribución = (-5) · (-484) = **2420**

#### Elemento a(F2,C2) = -9, signo −
Tacho F2 y C2 → menor 3x3:

| | C1 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | 3 | -10 | 2 |
| **F4** | 1 | -4 | -6 |
| **F5** | 7 | -1 | -3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 3 | -10 | 2 | 3 | -10 |
| 1 | -4 | -6 | 1 | -4 |
| 7 | -1 | -3 | 7 | -1 |

- Diagonales descendentes (+): (3*(-4)*(-3))+((-10)*(-6)*7)+(2*1*(-1))
  = 36 + 420 + (-2) = **454**
- Diagonales ascendentes (−): (2*(-4)*7)+(3*(-6)*(-1))+((-10)*1*(-3))
  = (-56) + 18 + 30 = **-8**
- M(F2,C2) = 454 − (-8) = **462**

Cofactor = (−1) · 462 = **-462**
Contribución = (-9) · (-462) = **4158**

#### Elemento a(F2,C4) = 0, signo +: contribución = 0 (no se calcula el menor)

#### Elemento a(F2,C5) = 10, signo −
Tacho F2 y C5 → menor 3x3:

| | C1 | C2 | C4 |
|:-:|:-:|:-:|:-:|
| **F3** | 3 | -4 | -10 |
| **F4** | 1 | 8 | -4 |
| **F5** | 7 | -3 | -1 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 3 | -4 | -10 | 3 | -4 |
| 1 | 8 | -4 | 1 | 8 |
| 7 | -3 | -1 | 7 | -3 |

- Diagonales descendentes (+): (3*8*(-1))+((-4)*(-4)*7)+((-10)*1*(-3))
  = (-24) + 112 + 30 = **118**
- Diagonales ascendentes (−): ((-10)*8*7)+(3*(-4)*(-3))+((-4)*1*(-1))
  = (-560) + 36 + 4 = **-520**
- M(F2,C5) = 118 − (-520) = **638**

Cofactor = (−1) · 638 = **-638**
Contribución = 10 · (-638) = **-6380**

**Suma de contribuciones:** 2420 + 4158 + 0 + (-6380) = **198**

**Cofactor** C(F1,C3) = (+1) · 198 = **198**
**Contribución** = 10 · 198 = **1980**

## Término a(F1,C4) = 8, signo −
Tacho F1 y C4 → menor 4x4:

| | C1 | C2 | C3 | C5 |
|:-:|:-:|:-:|:-:|:-:|
| **F2** | -5 | -9 | -2 | 10 |
| **F3** | 3 | -4 | -5 | 2 |
| **F4** | 1 | 8 | -6 | -6 |
| **F5** | 7 | -3 | 3 | -3 |

Expando el 4x4 por la **fila F2** (no hay ceros).
Signos de esa línea: `+ − + −`

#### Elemento a(F2,C1) = -5, signo +
Tacho F2 y C1 → menor 3x3:

| | C2 | C3 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | -4 | -5 | 2 |
| **F4** | 8 | -6 | -6 |
| **F5** | -3 | 3 | -3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -4 | -5 | 2 | -4 | -5 |
| 8 | -6 | -6 | 8 | -6 |
| -3 | 3 | -3 | -3 | 3 |

- Diagonales descendentes (+): ((-4)*(-6)*(-3))+((-5)*(-6)*(-3))+(2*8*3)
  = (-72) + (-90) + 48 = **-114**
- Diagonales ascendentes (−): (2*(-6)*(-3))+((-4)*(-6)*3)+((-5)*8*(-3))
  = 36 + 72 + 120 = **228**
- M(F2,C1) = -114 − 228 = **-342**

Cofactor = (+1) · (-342) = **-342**
Contribución = (-5) · (-342) = **1710**

#### Elemento a(F2,C2) = -9, signo −
Tacho F2 y C2 → menor 3x3:

| | C1 | C3 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | 3 | -5 | 2 |
| **F4** | 1 | -6 | -6 |
| **F5** | 7 | 3 | -3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 3 | -5 | 2 | 3 | -5 |
| 1 | -6 | -6 | 1 | -6 |
| 7 | 3 | -3 | 7 | 3 |

- Diagonales descendentes (+): (3*(-6)*(-3))+((-5)*(-6)*7)+(2*1*3)
  = 54 + 210 + 6 = **270**
- Diagonales ascendentes (−): (2*(-6)*7)+(3*(-6)*3)+((-5)*1*(-3))
  = (-84) + (-54) + 15 = **-123**
- M(F2,C2) = 270 − (-123) = **393**

Cofactor = (−1) · 393 = **-393**
Contribución = (-9) · (-393) = **3537**

#### Elemento a(F2,C3) = -2, signo +
Tacho F2 y C3 → menor 3x3:

| | C1 | C2 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | 3 | -4 | 2 |
| **F4** | 1 | 8 | -6 |
| **F5** | 7 | -3 | -3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 3 | -4 | 2 | 3 | -4 |
| 1 | 8 | -6 | 1 | 8 |
| 7 | -3 | -3 | 7 | -3 |

- Diagonales descendentes (+): (3*8*(-3))+((-4)*(-6)*7)+(2*1*(-3))
  = (-72) + 168 + (-6) = **90**
- Diagonales ascendentes (−): (2*8*7)+(3*(-6)*(-3))+((-4)*1*(-3))
  = 112 + 54 + 12 = **178**
- M(F2,C3) = 90 − 178 = **-88**

Cofactor = (+1) · (-88) = **-88**
Contribución = (-2) · (-88) = **176**

#### Elemento a(F2,C5) = 10, signo −
Tacho F2 y C5 → menor 3x3:

| | C1 | C2 | C3 |
|:-:|:-:|:-:|:-:|
| **F3** | 3 | -4 | -5 |
| **F4** | 1 | 8 | -6 |
| **F5** | 7 | -3 | 3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 3 | -4 | -5 | 3 | -4 |
| 1 | 8 | -6 | 1 | 8 |
| 7 | -3 | 3 | 7 | -3 |

- Diagonales descendentes (+): (3*8*3)+((-4)*(-6)*7)+((-5)*1*(-3))
  = 72 + 168 + 15 = **255**
- Diagonales ascendentes (−): ((-5)*8*7)+(3*(-6)*(-3))+((-4)*1*3)
  = (-280) + 54 + (-12) = **-238**
- M(F2,C5) = 255 − (-238) = **493**

Cofactor = (−1) · 493 = **-493**
Contribución = 10 · (-493) = **-4930**

**Suma de contribuciones:** 1710 + 3537 + 176 + (-4930) = **493**

**Cofactor** C(F1,C4) = (−1) · 493 = **-493**
**Contribución** = 8 · (-493) = **-3944**

## Término a(F1,C5) = 0, signo +
Como el elemento es 0, su contribución es 0 (no se calcula el menor 4x4).

## Resultado del ejercicio 34

det(A) = 9710 + 15336 + 1980 + (-3944) + 0 = **23082**


---

# Ejercicio 35

| | C1 | C2 | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|:-:|
| **F1** | 2 | 0 | -5 | -4 | 0 |
| **F2** | 8 | 10 | 8 | 10 | -5 |
| **F3** | 10 | -9 | 3 | -4 | -3 |
| **F4** | -3 | 9 | 4 | -8 | 3 |
| **F5** | 2 | -8 | 2 | -1 | -6 |

**Elijo la fila F1** (2 ceros). Signos de esa línea: `+ − + − +`

## Término a(F1,C1) = 2, signo +
Tacho F1 y C1 → menor 4x4:

| | C2 | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|
| **F2** | 10 | 8 | 10 | -5 |
| **F3** | -9 | 3 | -4 | -3 |
| **F4** | 9 | 4 | -8 | 3 |
| **F5** | -8 | 2 | -1 | -6 |

Expando el 4x4 por la **fila F2** (no hay ceros).
Signos de esa línea: `+ − + −`

#### Elemento a(F2,C2) = 10, signo +
Tacho F2 y C2 → menor 3x3:

| | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | 3 | -4 | -3 |
| **F4** | 4 | -8 | 3 |
| **F5** | 2 | -1 | -6 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 3 | -4 | -3 | 3 | -4 |
| 4 | -8 | 3 | 4 | -8 |
| 2 | -1 | -6 | 2 | -1 |

- Diagonales descendentes (+): (3*(-8)*(-6))+((-4)*3*2)+((-3)*4*(-1))
  = 144 + (-24) + 12 = **132**
- Diagonales ascendentes (−): ((-3)*(-8)*2)+(3*3*(-1))+((-4)*4*(-6))
  = 48 + (-9) + 96 = **135**
- M(F2,C2) = 132 − 135 = **-3**

Cofactor = (+1) · (-3) = **-3**
Contribución = 10 · (-3) = **-30**

#### Elemento a(F2,C3) = 8, signo −
Tacho F2 y C3 → menor 3x3:

| | C2 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | -9 | -4 | -3 |
| **F4** | 9 | -8 | 3 |
| **F5** | -8 | -1 | -6 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -9 | -4 | -3 | -9 | -4 |
| 9 | -8 | 3 | 9 | -8 |
| -8 | -1 | -6 | -8 | -1 |

- Diagonales descendentes (+): ((-9)*(-8)*(-6))+((-4)*3*(-8))+((-3)*9*(-1))
  = (-432) + 96 + 27 = **-309**
- Diagonales ascendentes (−): ((-3)*(-8)*(-8))+((-9)*3*(-1))+((-4)*9*(-6))
  = (-192) + 27 + 216 = **51**
- M(F2,C3) = -309 − 51 = **-360**

Cofactor = (−1) · (-360) = **360**
Contribución = 8 · 360 = **2880**

#### Elemento a(F2,C4) = 10, signo +
Tacho F2 y C4 → menor 3x3:

| | C2 | C3 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | -9 | 3 | -3 |
| **F4** | 9 | 4 | 3 |
| **F5** | -8 | 2 | -6 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -9 | 3 | -3 | -9 | 3 |
| 9 | 4 | 3 | 9 | 4 |
| -8 | 2 | -6 | -8 | 2 |

- Diagonales descendentes (+): ((-9)*4*(-6))+(3*3*(-8))+((-3)*9*2)
  = 216 + (-72) + (-54) = **90**
- Diagonales ascendentes (−): ((-3)*4*(-8))+((-9)*3*2)+(3*9*(-6))
  = 96 + (-54) + (-162) = **-120**
- M(F2,C4) = 90 − (-120) = **210**

Cofactor = (+1) · 210 = **210**
Contribución = 10 · 210 = **2100**

#### Elemento a(F2,C5) = -5, signo −
Tacho F2 y C5 → menor 3x3:

| | C2 | C3 | C4 |
|:-:|:-:|:-:|:-:|
| **F3** | -9 | 3 | -4 |
| **F4** | 9 | 4 | -8 |
| **F5** | -8 | 2 | -1 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -9 | 3 | -4 | -9 | 3 |
| 9 | 4 | -8 | 9 | 4 |
| -8 | 2 | -1 | -8 | 2 |

- Diagonales descendentes (+): ((-9)*4*(-1))+(3*(-8)*(-8))+((-4)*9*2)
  = 36 + 192 + (-72) = **156**
- Diagonales ascendentes (−): ((-4)*4*(-8))+((-9)*(-8)*2)+(3*9*(-1))
  = 128 + 144 + (-27) = **245**
- M(F2,C5) = 156 − 245 = **-89**

Cofactor = (−1) · (-89) = **89**
Contribución = (-5) · 89 = **-445**

**Suma de contribuciones:** (-30) + 2880 + 2100 + (-445) = **4505**

**Cofactor** C(F1,C1) = (+1) · 4505 = **4505**
**Contribución** = 2 · 4505 = **9010**

## Término a(F1,C2) = 0, signo −
Como el elemento es 0, su contribución es 0 (no se calcula el menor 4x4).

## Término a(F1,C3) = -5, signo +
Tacho F1 y C3 → menor 4x4:

| | C1 | C2 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|
| **F2** | 8 | 10 | 10 | -5 |
| **F3** | 10 | -9 | -4 | -3 |
| **F4** | -3 | 9 | -8 | 3 |
| **F5** | 2 | -8 | -1 | -6 |

Expando el 4x4 por la **fila F2** (no hay ceros).
Signos de esa línea: `+ − + −`

#### Elemento a(F2,C1) = 8, signo +
Tacho F2 y C1 → menor 3x3:

| | C2 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | -9 | -4 | -3 |
| **F4** | 9 | -8 | 3 |
| **F5** | -8 | -1 | -6 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -9 | -4 | -3 | -9 | -4 |
| 9 | -8 | 3 | 9 | -8 |
| -8 | -1 | -6 | -8 | -1 |

- Diagonales descendentes (+): ((-9)*(-8)*(-6))+((-4)*3*(-8))+((-3)*9*(-1))
  = (-432) + 96 + 27 = **-309**
- Diagonales ascendentes (−): ((-3)*(-8)*(-8))+((-9)*3*(-1))+((-4)*9*(-6))
  = (-192) + 27 + 216 = **51**
- M(F2,C1) = -309 − 51 = **-360**

Cofactor = (+1) · (-360) = **-360**
Contribución = 8 · (-360) = **-2880**

#### Elemento a(F2,C2) = 10, signo −
Tacho F2 y C2 → menor 3x3:

| | C1 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | 10 | -4 | -3 |
| **F4** | -3 | -8 | 3 |
| **F5** | 2 | -1 | -6 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 10 | -4 | -3 | 10 | -4 |
| -3 | -8 | 3 | -3 | -8 |
| 2 | -1 | -6 | 2 | -1 |

- Diagonales descendentes (+): (10*(-8)*(-6))+((-4)*3*2)+((-3)*(-3)*(-1))
  = 480 + (-24) + (-9) = **447**
- Diagonales ascendentes (−): ((-3)*(-8)*2)+(10*3*(-1))+((-4)*(-3)*(-6))
  = 48 + (-30) + (-72) = **-54**
- M(F2,C2) = 447 − (-54) = **501**

Cofactor = (−1) · 501 = **-501**
Contribución = 10 · (-501) = **-5010**

#### Elemento a(F2,C4) = 10, signo +
Tacho F2 y C4 → menor 3x3:

| | C1 | C2 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | 10 | -9 | -3 |
| **F4** | -3 | 9 | 3 |
| **F5** | 2 | -8 | -6 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 10 | -9 | -3 | 10 | -9 |
| -3 | 9 | 3 | -3 | 9 |
| 2 | -8 | -6 | 2 | -8 |

- Diagonales descendentes (+): (10*9*(-6))+((-9)*3*2)+((-3)*(-3)*(-8))
  = (-540) + (-54) + (-72) = **-666**
- Diagonales ascendentes (−): ((-3)*9*2)+(10*3*(-8))+((-9)*(-3)*(-6))
  = (-54) + (-240) + (-162) = **-456**
- M(F2,C4) = -666 − (-456) = **-210**

Cofactor = (+1) · (-210) = **-210**
Contribución = 10 · (-210) = **-2100**

#### Elemento a(F2,C5) = -5, signo −
Tacho F2 y C5 → menor 3x3:

| | C1 | C2 | C4 |
|:-:|:-:|:-:|:-:|
| **F3** | 10 | -9 | -4 |
| **F4** | -3 | 9 | -8 |
| **F5** | 2 | -8 | -1 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 10 | -9 | -4 | 10 | -9 |
| -3 | 9 | -8 | -3 | 9 |
| 2 | -8 | -1 | 2 | -8 |

- Diagonales descendentes (+): (10*9*(-1))+((-9)*(-8)*2)+((-4)*(-3)*(-8))
  = (-90) + 144 + (-96) = **-42**
- Diagonales ascendentes (−): ((-4)*9*2)+(10*(-8)*(-8))+((-9)*(-3)*(-1))
  = (-72) + 640 + (-27) = **541**
- M(F2,C5) = -42 − 541 = **-583**

Cofactor = (−1) · (-583) = **583**
Contribución = (-5) · 583 = **-2915**

**Suma de contribuciones:** (-2880) + (-5010) + (-2100) + (-2915) = **-12905**

**Cofactor** C(F1,C3) = (+1) · (-12905) = **-12905**
**Contribución** = (-5) · (-12905) = **64525**

## Término a(F1,C4) = -4, signo −
Tacho F1 y C4 → menor 4x4:

| | C1 | C2 | C3 | C5 |
|:-:|:-:|:-:|:-:|:-:|
| **F2** | 8 | 10 | 8 | -5 |
| **F3** | 10 | -9 | 3 | -3 |
| **F4** | -3 | 9 | 4 | 3 |
| **F5** | 2 | -8 | 2 | -6 |

Expando el 4x4 por la **fila F2** (no hay ceros).
Signos de esa línea: `+ − + −`

#### Elemento a(F2,C1) = 8, signo +
Tacho F2 y C1 → menor 3x3:

| | C2 | C3 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | -9 | 3 | -3 |
| **F4** | 9 | 4 | 3 |
| **F5** | -8 | 2 | -6 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -9 | 3 | -3 | -9 | 3 |
| 9 | 4 | 3 | 9 | 4 |
| -8 | 2 | -6 | -8 | 2 |

- Diagonales descendentes (+): ((-9)*4*(-6))+(3*3*(-8))+((-3)*9*2)
  = 216 + (-72) + (-54) = **90**
- Diagonales ascendentes (−): ((-3)*4*(-8))+((-9)*3*2)+(3*9*(-6))
  = 96 + (-54) + (-162) = **-120**
- M(F2,C1) = 90 − (-120) = **210**

Cofactor = (+1) · 210 = **210**
Contribución = 8 · 210 = **1680**

#### Elemento a(F2,C2) = 10, signo −
Tacho F2 y C2 → menor 3x3:

| | C1 | C3 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | 10 | 3 | -3 |
| **F4** | -3 | 4 | 3 |
| **F5** | 2 | 2 | -6 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 10 | 3 | -3 | 10 | 3 |
| -3 | 4 | 3 | -3 | 4 |
| 2 | 2 | -6 | 2 | 2 |

- Diagonales descendentes (+): (10*4*(-6))+(3*3*2)+((-3)*(-3)*2)
  = (-240) + 18 + 18 = **-204**
- Diagonales ascendentes (−): ((-3)*4*2)+(10*3*2)+(3*(-3)*(-6))
  = (-24) + 60 + 54 = **90**
- M(F2,C2) = -204 − 90 = **-294**

Cofactor = (−1) · (-294) = **294**
Contribución = 10 · 294 = **2940**

#### Elemento a(F2,C3) = 8, signo +
Tacho F2 y C3 → menor 3x3:

| | C1 | C2 | C5 |
|:-:|:-:|:-:|:-:|
| **F3** | 10 | -9 | -3 |
| **F4** | -3 | 9 | 3 |
| **F5** | 2 | -8 | -6 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 10 | -9 | -3 | 10 | -9 |
| -3 | 9 | 3 | -3 | 9 |
| 2 | -8 | -6 | 2 | -8 |

- Diagonales descendentes (+): (10*9*(-6))+((-9)*3*2)+((-3)*(-3)*(-8))
  = (-540) + (-54) + (-72) = **-666**
- Diagonales ascendentes (−): ((-3)*9*2)+(10*3*(-8))+((-9)*(-3)*(-6))
  = (-54) + (-240) + (-162) = **-456**
- M(F2,C3) = -666 − (-456) = **-210**

Cofactor = (+1) · (-210) = **-210**
Contribución = 8 · (-210) = **-1680**

#### Elemento a(F2,C5) = -5, signo −
Tacho F2 y C5 → menor 3x3:

| | C1 | C2 | C3 |
|:-:|:-:|:-:|:-:|
| **F3** | 10 | -9 | 3 |
| **F4** | -3 | 9 | 4 |
| **F5** | 2 | -8 | 2 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 10 | -9 | 3 | 10 | -9 |
| -3 | 9 | 4 | -3 | 9 |
| 2 | -8 | 2 | 2 | -8 |

- Diagonales descendentes (+): (10*9*2)+((-9)*4*2)+(3*(-3)*(-8))
  = 180 + (-72) + 72 = **180**
- Diagonales ascendentes (−): (3*9*2)+(10*4*(-8))+((-9)*(-3)*2)
  = 54 + (-320) + 54 = **-212**
- M(F2,C5) = 180 − (-212) = **392**

Cofactor = (−1) · 392 = **-392**
Contribución = (-5) · (-392) = **1960**

**Suma de contribuciones:** 1680 + 2940 + (-1680) + 1960 = **4900**

**Cofactor** C(F1,C4) = (−1) · 4900 = **-4900**
**Contribución** = (-4) · (-4900) = **19600**

## Término a(F1,C5) = 0, signo +
Como el elemento es 0, su contribución es 0 (no se calcula el menor 4x4).

## Resultado del ejercicio 35

det(A) = 9010 + 0 + 64525 + 19600 + 0 = **93135**


---

# Ejercicio 36

| | C1 | C2 | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|:-:|
| **F1** | -5 | -5 | -5 | -9 | -5 |
| **F2** | -9 | 1 | -1 | -2 | -1 |
| **F3** | 3 | 2 | -9 | 0 | 8 |
| **F4** | -9 | -8 | -2 | -4 | -3 |
| **F5** | 4 | 4 | 1 | 3 | 7 |

**Elijo la fila F3** (1 cero). Signos de esa línea: `+ − + − +`

## Término a(F3,C1) = 3, signo +
Tacho F3 y C1 → menor 4x4:

| | C2 | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|
| **F1** | -5 | -5 | -9 | -5 |
| **F2** | 1 | -1 | -2 | -1 |
| **F4** | -8 | -2 | -4 | -3 |
| **F5** | 4 | 1 | 3 | 7 |

Expando el 4x4 por la **fila F1** (no hay ceros).
Signos de esa línea: `+ − + −`

#### Elemento a(F1,C2) = -5, signo +
Tacho F1 y C2 → menor 3x3:

| | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F2** | -1 | -2 | -1 |
| **F4** | -2 | -4 | -3 |
| **F5** | 1 | 3 | 7 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -1 | -2 | -1 | -1 | -2 |
| -2 | -4 | -3 | -2 | -4 |
| 1 | 3 | 7 | 1 | 3 |

- Diagonales descendentes (+): ((-1)*(-4)*7)+((-2)*(-3)*1)+((-1)*(-2)*3)
  = 28 + 6 + 6 = **40**
- Diagonales ascendentes (−): ((-1)*(-4)*1)+((-1)*(-3)*3)+((-2)*(-2)*7)
  = 4 + 9 + 28 = **41**
- M(F1,C2) = 40 − 41 = **-1**

Cofactor = (+1) · (-1) = **-1**
Contribución = (-5) · (-1) = **5**

#### Elemento a(F1,C3) = -5, signo −
Tacho F1 y C3 → menor 3x3:

| | C2 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F2** | 1 | -2 | -1 |
| **F4** | -8 | -4 | -3 |
| **F5** | 4 | 3 | 7 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 1 | -2 | -1 | 1 | -2 |
| -8 | -4 | -3 | -8 | -4 |
| 4 | 3 | 7 | 4 | 3 |

- Diagonales descendentes (+): (1*(-4)*7)+((-2)*(-3)*4)+((-1)*(-8)*3)
  = (-28) + 24 + 24 = **20**
- Diagonales ascendentes (−): ((-1)*(-4)*4)+(1*(-3)*3)+((-2)*(-8)*7)
  = 16 + (-9) + 112 = **119**
- M(F1,C3) = 20 − 119 = **-99**

Cofactor = (−1) · (-99) = **99**
Contribución = (-5) · 99 = **-495**

#### Elemento a(F1,C4) = -9, signo +
Tacho F1 y C4 → menor 3x3:

| | C2 | C3 | C5 |
|:-:|:-:|:-:|:-:|
| **F2** | 1 | -1 | -1 |
| **F4** | -8 | -2 | -3 |
| **F5** | 4 | 1 | 7 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 1 | -1 | -1 | 1 | -1 |
| -8 | -2 | -3 | -8 | -2 |
| 4 | 1 | 7 | 4 | 1 |

- Diagonales descendentes (+): (1*(-2)*7)+((-1)*(-3)*4)+((-1)*(-8)*1)
  = (-14) + 12 + 8 = **6**
- Diagonales ascendentes (−): ((-1)*(-2)*4)+(1*(-3)*1)+((-1)*(-8)*7)
  = 8 + (-3) + 56 = **61**
- M(F1,C4) = 6 − 61 = **-55**

Cofactor = (+1) · (-55) = **-55**
Contribución = (-9) · (-55) = **495**

#### Elemento a(F1,C5) = -5, signo −
Tacho F1 y C5 → menor 3x3:

| | C2 | C3 | C4 |
|:-:|:-:|:-:|:-:|
| **F2** | 1 | -1 | -2 |
| **F4** | -8 | -2 | -4 |
| **F5** | 4 | 1 | 3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 1 | -1 | -2 | 1 | -1 |
| -8 | -2 | -4 | -8 | -2 |
| 4 | 1 | 3 | 4 | 1 |

- Diagonales descendentes (+): (1*(-2)*3)+((-1)*(-4)*4)+((-2)*(-8)*1)
  = (-6) + 16 + 16 = **26**
- Diagonales ascendentes (−): ((-2)*(-2)*4)+(1*(-4)*1)+((-1)*(-8)*3)
  = 16 + (-4) + 24 = **36**
- M(F1,C5) = 26 − 36 = **-10**

Cofactor = (−1) · (-10) = **10**
Contribución = (-5) · 10 = **-50**

**Suma de contribuciones:** 5 + (-495) + 495 + (-50) = **-45**

**Cofactor** C(F3,C1) = (+1) · (-45) = **-45**
**Contribución** = 3 · (-45) = **-135**

## Término a(F3,C2) = 2, signo −
Tacho F3 y C2 → menor 4x4:

| | C1 | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|
| **F1** | -5 | -5 | -9 | -5 |
| **F2** | -9 | -1 | -2 | -1 |
| **F4** | -9 | -2 | -4 | -3 |
| **F5** | 4 | 1 | 3 | 7 |

Expando el 4x4 por la **fila F1** (no hay ceros).
Signos de esa línea: `+ − + −`

#### Elemento a(F1,C1) = -5, signo +
Tacho F1 y C1 → menor 3x3:

| | C3 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F2** | -1 | -2 | -1 |
| **F4** | -2 | -4 | -3 |
| **F5** | 1 | 3 | 7 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -1 | -2 | -1 | -1 | -2 |
| -2 | -4 | -3 | -2 | -4 |
| 1 | 3 | 7 | 1 | 3 |

- Diagonales descendentes (+): ((-1)*(-4)*7)+((-2)*(-3)*1)+((-1)*(-2)*3)
  = 28 + 6 + 6 = **40**
- Diagonales ascendentes (−): ((-1)*(-4)*1)+((-1)*(-3)*3)+((-2)*(-2)*7)
  = 4 + 9 + 28 = **41**
- M(F1,C1) = 40 − 41 = **-1**

Cofactor = (+1) · (-1) = **-1**
Contribución = (-5) · (-1) = **5**

#### Elemento a(F1,C3) = -5, signo −
Tacho F1 y C3 → menor 3x3:

| | C1 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F2** | -9 | -2 | -1 |
| **F4** | -9 | -4 | -3 |
| **F5** | 4 | 3 | 7 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -9 | -2 | -1 | -9 | -2 |
| -9 | -4 | -3 | -9 | -4 |
| 4 | 3 | 7 | 4 | 3 |

- Diagonales descendentes (+): ((-9)*(-4)*7)+((-2)*(-3)*4)+((-1)*(-9)*3)
  = 252 + 24 + 27 = **303**
- Diagonales ascendentes (−): ((-1)*(-4)*4)+((-9)*(-3)*3)+((-2)*(-9)*7)
  = 16 + 81 + 126 = **223**
- M(F1,C3) = 303 − 223 = **80**

Cofactor = (−1) · 80 = **-80**
Contribución = (-5) · (-80) = **400**

#### Elemento a(F1,C4) = -9, signo +
Tacho F1 y C4 → menor 3x3:

| | C1 | C3 | C5 |
|:-:|:-:|:-:|:-:|
| **F2** | -9 | -1 | -1 |
| **F4** | -9 | -2 | -3 |
| **F5** | 4 | 1 | 7 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -9 | -1 | -1 | -9 | -1 |
| -9 | -2 | -3 | -9 | -2 |
| 4 | 1 | 7 | 4 | 1 |

- Diagonales descendentes (+): ((-9)*(-2)*7)+((-1)*(-3)*4)+((-1)*(-9)*1)
  = 126 + 12 + 9 = **147**
- Diagonales ascendentes (−): ((-1)*(-2)*4)+((-9)*(-3)*1)+((-1)*(-9)*7)
  = 8 + 27 + 63 = **98**
- M(F1,C4) = 147 − 98 = **49**

Cofactor = (+1) · 49 = **49**
Contribución = (-9) · 49 = **-441**

#### Elemento a(F1,C5) = -5, signo −
Tacho F1 y C5 → menor 3x3:

| | C1 | C3 | C4 |
|:-:|:-:|:-:|:-:|
| **F2** | -9 | -1 | -2 |
| **F4** | -9 | -2 | -4 |
| **F5** | 4 | 1 | 3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -9 | -1 | -2 | -9 | -1 |
| -9 | -2 | -4 | -9 | -2 |
| 4 | 1 | 3 | 4 | 1 |

- Diagonales descendentes (+): ((-9)*(-2)*3)+((-1)*(-4)*4)+((-2)*(-9)*1)
  = 54 + 16 + 18 = **88**
- Diagonales ascendentes (−): ((-2)*(-2)*4)+((-9)*(-4)*1)+((-1)*(-9)*3)
  = 16 + 36 + 27 = **79**
- M(F1,C5) = 88 − 79 = **9**

Cofactor = (−1) · 9 = **-9**
Contribución = (-5) · (-9) = **45**

**Suma de contribuciones:** 5 + 400 + (-441) + 45 = **9**

**Cofactor** C(F3,C2) = (−1) · 9 = **-9**
**Contribución** = 2 · (-9) = **-18**

## Término a(F3,C3) = -9, signo +
Tacho F3 y C3 → menor 4x4:

| | C1 | C2 | C4 | C5 |
|:-:|:-:|:-:|:-:|:-:|
| **F1** | -5 | -5 | -9 | -5 |
| **F2** | -9 | 1 | -2 | -1 |
| **F4** | -9 | -8 | -4 | -3 |
| **F5** | 4 | 4 | 3 | 7 |

Expando el 4x4 por la **fila F1** (no hay ceros).
Signos de esa línea: `+ − + −`

#### Elemento a(F1,C1) = -5, signo +
Tacho F1 y C1 → menor 3x3:

| | C2 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F2** | 1 | -2 | -1 |
| **F4** | -8 | -4 | -3 |
| **F5** | 4 | 3 | 7 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 1 | -2 | -1 | 1 | -2 |
| -8 | -4 | -3 | -8 | -4 |
| 4 | 3 | 7 | 4 | 3 |

- Diagonales descendentes (+): (1*(-4)*7)+((-2)*(-3)*4)+((-1)*(-8)*3)
  = (-28) + 24 + 24 = **20**
- Diagonales ascendentes (−): ((-1)*(-4)*4)+(1*(-3)*3)+((-2)*(-8)*7)
  = 16 + (-9) + 112 = **119**
- M(F1,C1) = 20 − 119 = **-99**

Cofactor = (+1) · (-99) = **-99**
Contribución = (-5) · (-99) = **495**

#### Elemento a(F1,C2) = -5, signo −
Tacho F1 y C2 → menor 3x3:

| | C1 | C4 | C5 |
|:-:|:-:|:-:|:-:|
| **F2** | -9 | -2 | -1 |
| **F4** | -9 | -4 | -3 |
| **F5** | 4 | 3 | 7 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -9 | -2 | -1 | -9 | -2 |
| -9 | -4 | -3 | -9 | -4 |
| 4 | 3 | 7 | 4 | 3 |

- Diagonales descendentes (+): ((-9)*(-4)*7)+((-2)*(-3)*4)+((-1)*(-9)*3)
  = 252 + 24 + 27 = **303**
- Diagonales ascendentes (−): ((-1)*(-4)*4)+((-9)*(-3)*3)+((-2)*(-9)*7)
  = 16 + 81 + 126 = **223**
- M(F1,C2) = 303 − 223 = **80**

Cofactor = (−1) · 80 = **-80**
Contribución = (-5) · (-80) = **400**

#### Elemento a(F1,C4) = -9, signo +
Tacho F1 y C4 → menor 3x3:

| | C1 | C2 | C5 |
|:-:|:-:|:-:|:-:|
| **F2** | -9 | 1 | -1 |
| **F4** | -9 | -8 | -3 |
| **F5** | 4 | 4 | 7 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -9 | 1 | -1 | -9 | 1 |
| -9 | -8 | -3 | -9 | -8 |
| 4 | 4 | 7 | 4 | 4 |

- Diagonales descendentes (+): ((-9)*(-8)*7)+(1*(-3)*4)+((-1)*(-9)*4)
  = 504 + (-12) + 36 = **528**
- Diagonales ascendentes (−): ((-1)*(-8)*4)+((-9)*(-3)*4)+(1*(-9)*7)
  = 32 + 108 + (-63) = **77**
- M(F1,C4) = 528 − 77 = **451**

Cofactor = (+1) · 451 = **451**
Contribución = (-9) · 451 = **-4059**

#### Elemento a(F1,C5) = -5, signo −
Tacho F1 y C5 → menor 3x3:

| | C1 | C2 | C4 |
|:-:|:-:|:-:|:-:|
| **F2** | -9 | 1 | -2 |
| **F4** | -9 | -8 | -4 |
| **F5** | 4 | 4 | 3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -9 | 1 | -2 | -9 | 1 |
| -9 | -8 | -4 | -9 | -8 |
| 4 | 4 | 3 | 4 | 4 |

- Diagonales descendentes (+): ((-9)*(-8)*3)+(1*(-4)*4)+((-2)*(-9)*4)
  = 216 + (-16) + 72 = **272**
- Diagonales ascendentes (−): ((-2)*(-8)*4)+((-9)*(-4)*4)+(1*(-9)*3)
  = 64 + 144 + (-27) = **181**
- M(F1,C5) = 272 − 181 = **91**

Cofactor = (−1) · 91 = **-91**
Contribución = (-5) · (-91) = **455**

**Suma de contribuciones:** 495 + 400 + (-4059) + 455 = **-2709**

**Cofactor** C(F3,C3) = (+1) · (-2709) = **-2709**
**Contribución** = (-9) · (-2709) = **24381**

## Término a(F3,C4) = 0, signo −
Como el elemento es 0, su contribución es 0 (no se calcula el menor 4x4).

## Término a(F3,C5) = 8, signo +
Tacho F3 y C5 → menor 4x4:

| | C1 | C2 | C3 | C4 |
|:-:|:-:|:-:|:-:|:-:|
| **F1** | -5 | -5 | -5 | -9 |
| **F2** | -9 | 1 | -1 | -2 |
| **F4** | -9 | -8 | -2 | -4 |
| **F5** | 4 | 4 | 1 | 3 |

Expando el 4x4 por la **fila F1** (no hay ceros).
Signos de esa línea: `+ − + −`

#### Elemento a(F1,C1) = -5, signo +
Tacho F1 y C1 → menor 3x3:

| | C2 | C3 | C4 |
|:-:|:-:|:-:|:-:|
| **F2** | 1 | -1 | -2 |
| **F4** | -8 | -2 | -4 |
| **F5** | 4 | 1 | 3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| 1 | -1 | -2 | 1 | -1 |
| -8 | -2 | -4 | -8 | -2 |
| 4 | 1 | 3 | 4 | 1 |

- Diagonales descendentes (+): (1*(-2)*3)+((-1)*(-4)*4)+((-2)*(-8)*1)
  = (-6) + 16 + 16 = **26**
- Diagonales ascendentes (−): ((-2)*(-2)*4)+(1*(-4)*1)+((-1)*(-8)*3)
  = 16 + (-4) + 24 = **36**
- M(F1,C1) = 26 − 36 = **-10**

Cofactor = (+1) · (-10) = **-10**
Contribución = (-5) · (-10) = **50**

#### Elemento a(F1,C2) = -5, signo −
Tacho F1 y C2 → menor 3x3:

| | C1 | C3 | C4 |
|:-:|:-:|:-:|:-:|
| **F2** | -9 | -1 | -2 |
| **F4** | -9 | -2 | -4 |
| **F5** | 4 | 1 | 3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -9 | -1 | -2 | -9 | -1 |
| -9 | -2 | -4 | -9 | -2 |
| 4 | 1 | 3 | 4 | 1 |

- Diagonales descendentes (+): ((-9)*(-2)*3)+((-1)*(-4)*4)+((-2)*(-9)*1)
  = 54 + 16 + 18 = **88**
- Diagonales ascendentes (−): ((-2)*(-2)*4)+((-9)*(-4)*1)+((-1)*(-9)*3)
  = 16 + 36 + 27 = **79**
- M(F1,C2) = 88 − 79 = **9**

Cofactor = (−1) · 9 = **-9**
Contribución = (-5) · (-9) = **45**

#### Elemento a(F1,C3) = -5, signo +
Tacho F1 y C3 → menor 3x3:

| | C1 | C2 | C4 |
|:-:|:-:|:-:|:-:|
| **F2** | -9 | 1 | -2 |
| **F4** | -9 | -8 | -4 |
| **F5** | 4 | 4 | 3 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -9 | 1 | -2 | -9 | 1 |
| -9 | -8 | -4 | -9 | -8 |
| 4 | 4 | 3 | 4 | 4 |

- Diagonales descendentes (+): ((-9)*(-8)*3)+(1*(-4)*4)+((-2)*(-9)*4)
  = 216 + (-16) + 72 = **272**
- Diagonales ascendentes (−): ((-2)*(-8)*4)+((-9)*(-4)*4)+(1*(-9)*3)
  = 64 + 144 + (-27) = **181**
- M(F1,C3) = 272 − 181 = **91**

Cofactor = (+1) · 91 = **91**
Contribución = (-5) · 91 = **-455**

#### Elemento a(F1,C4) = -9, signo −
Tacho F1 y C4 → menor 3x3:

| | C1 | C2 | C3 |
|:-:|:-:|:-:|:-:|
| **F2** | -9 | 1 | -1 |
| **F4** | -9 | -8 | -2 |
| **F5** | 4 | 4 | 1 |

Regla de Sarrus (copio las dos primeras columnas a la derecha):

| | | | | |
|:-:|:-:|:-:|:-:|:-:|
| -9 | 1 | -1 | -9 | 1 |
| -9 | -8 | -2 | -9 | -8 |
| 4 | 4 | 1 | 4 | 4 |

- Diagonales descendentes (+): ((-9)*(-8)*1)+(1*(-2)*4)+((-1)*(-9)*4)
  = 72 + (-8) + 36 = **100**
- Diagonales ascendentes (−): ((-1)*(-8)*4)+((-9)*(-2)*4)+(1*(-9)*1)
  = 32 + 72 + (-9) = **95**
- M(F1,C4) = 100 − 95 = **5**

Cofactor = (−1) · 5 = **-5**
Contribución = (-9) · (-5) = **45**

**Suma de contribuciones:** 50 + 45 + (-455) + 45 = **-315**

**Cofactor** C(F3,C5) = (+1) · (-315) = **-315**
**Contribución** = 8 · (-315) = **-2520**

## Resultado del ejercicio 36

det(A) = (-135) + (-18) + 24381 + 0 + (-2520) = **21708**


---

# Resumen

| Ejercicio | det(A) |
|:-:|:-:|
| 29 | **12060** |
| 30 | **-51591** |
| 31 | **-5263** |
| 32 | **162932** |
| 33 | **78822** |
| 34 | **23082** |
| 35 | **93135** |
| 36 | **21708** |