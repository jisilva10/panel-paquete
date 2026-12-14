# Mejoras del flujo · una a la vez

Cada cambio al **cómo se trabaja** (motor, receta, puntaje, reglas del laboratorio) va aquí: qué se cambió, por qué (con números), cómo se mide, cuándo se revisa y qué pasó.
**Una mejora a la vez**: la siguiente de la cola entra solo cuando la anterior está medida, o cuando ya pasó su fecha de revisión.
Lo revisa la rutina de las 3 (paso 1, video 1): si una mejora llegó a su fecha, se mide como dice abajo, se escribe el resultado y se aplica la siguiente de la cola.
Las pruebas de cada video (gancho, música, etc.) NO van aquí: van en `etiquetas.json` y las mide el laboratorio.

---

## Mejora 1 · El puntaje ya no lo decide YouTube (14/12/2026) · EN MEDICIÓN

**Qué se cambió**: `.motor/puntaje.py` (nuevo; lo usan `ganadores.py` y `laboratorio.py`, una sola fórmula).
- Antes: puntaje = promedio del percentil de vistas en TikTok, Instagram y YouTube + empuje (compartidos y guardados de IG).
- Ahora (v2): promedio del percentil de **vistas de TikTok**, **vistas de Instagram** y **mirada IG** (mitad percentil de la retención %, mitad percentil del tiempo medio) + el mismo empuje. Las vistas de YouTube se siguen mostrando en `ganadores.md` y en el panel, pero no deciden qué gana.

**Por qué** (52 videos con 48 h, correlación de rangos):
- Vistas de YouTube contra TikTok: **−0,03**; contra la retención de IG: **0,14**. YouTube le da ~1.000-1.450 vistas de prueba a casi todos y ~10-500 a otros, sin relación con cómo está hecho el video: era ruido que pesaba un tercio del puntaje (la mitad en los videos que no salieron en TikTok, que en diciembre son muchos).
- Retención de IG contra vistas de IG: **0,57**; contra TikTok: **0,34**. Es la señal que más sigue al contenido.
- Retención % y tiempo medio van juntos para no premiar el largo: la retención favorece lo corto (−0,29 con la duración) y el tiempo medio lo largo (+0,19).
- Con la fórmula nueva los de arriba y abajo casi no cambian (009, 004 arriba; 042, 050, 039 abajo): no se rompe nada, se saca ruido. Lo que sí cambia es que menos palancas pasan el corte de «va ganando» (20 % sobre la segunda): antes varias ganaban por el ruido de YouTube.

**Cómo se mide**: los 21 primeros videos elegidos con el puntaje nuevo (los que salen del **17/12 al 23/12**, cuando ya empieza la fase «ganador») contra los 21 anteriores con 48 h (032-053 sin el 052, línea base del 14/12). Medianas:

| Señal | Línea base (032-053) | Después (17-23/12) |
|---|---|---|
| Vistas TikTok | 357 (15 videos con TikTok) | |
| Vistas Instagram | 911 | |
| Retención IG | 37,7 % | |
| Tiempo medio IG | 19,5 s | |
| Vistas YouTube (solo mirar) | 1.010 | |

- **Funciona** si al menos 2 de las 4 primeras suben 10 % o más y ninguna baja más de 10 %.
- **No funciona** si 2 o más bajan 10 % o más: se vuelve a la v1 (`VERSION = 1` en `puntaje.py`, con YouTube) y se anota.
- Ojo al leer: si JIS no publica en TikTok, esa fila se lee con los que sí salieron (de 041 a 056, 9 de 16 no salieron en TikTok).

**Se revisa**: el **26/12/2026** (cuando los del 23/12 cumplen 48 h). Resultado: _(pendiente)_

---

## La cola (la siguiente entra cuando la anterior esté medida)

1. **La base solo con 3+ videos.** Hoy `laboratorio.py` pone en la BASE la mejor opción con apenas **2 videos con 48 h**, así que la base cambia casi todas las palancas de un día a otro (el 14/12, con el puntaje nuevo, 9 palancas cambiaron de golpe: gancho «pregunta», desarrollo «cuenta regresiva», narrador «tú»… cada una con 2 videos). Cambio: la base usa la opción líder solo si tiene 3+ videos con 48 h; si no, se queda con la más usada que no esté descartada. Medir: cuántas palancas de la base cambian por día (hoy ~5-9) y las mismas 4 medianas de arriba.
2. **Los videos sin TikTok.** 10 de los 52 con 48 h no tienen números de TikTok (008, 012, 024, 026, 041, 045, 047, 049, 050, 051; y van igual 054, 055, 056): no se publicaron desde el panel. Sin tocar la cuenta: que el panel muestre arriba cuántos videos esperan «Publicar en TikTok» y desde cuándo, para que no se pierdan. Medir: % de videos con TikTok en la semana siguiente.
3. **YouTube decide en la primera hora.** A unos les da ~1.100 y a otros ~10-500 (005, 025, 027, 044). Cruzar con la hora de subida y con el título (primera línea de `texto.txt`) para ver si es algo que se puede controlar.
