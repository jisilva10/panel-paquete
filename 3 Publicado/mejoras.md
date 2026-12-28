# Mejoras del flujo · una a la vez

Cada cambio al **cómo se trabaja** (motor, receta, puntaje, reglas del laboratorio) va aquí: qué se cambió, por qué (con números), cómo se mide, cuándo se revisa y qué pasó.
**Una mejora a la vez**: la siguiente de la cola entra solo cuando la anterior está medida, o cuando ya pasó su fecha de revisión.
Lo revisa la rutina de las 3 (paso 1, video 1): si una mejora llegó a su fecha, se mide como dice abajo, se escribe el resultado y se aplica la siguiente de la cola.
Las pruebas de cada video (gancho, música, etc.) NO van aquí: van en `etiquetas.json` y las mide el laboratorio.

---

## Mejora 1 · El puntaje ya no lo decide YouTube (14/12/2026) · FUNCIONA (medida el 26/12/2026)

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
| Vistas TikTok | 357 (15 videos con TikTok) | sin datos (1 solo video salió ahí) |
| Vistas Instagram | 911 | 1.274 (+39 %) |
| Retención IG | 37,7 % | 43,7 % (+16 %) |
| Tiempo medio IG | 19,5 s | 20,9 s (+6 %) |
| Vistas YouTube (solo mirar) | 1.010 | 908 |

- **Funciona** si al menos 2 de las 4 primeras suben 10 % o más y ninguna baja más de 10 %.
- **No funciona** si 2 o más bajan 10 % o más: se vuelve a la v1 (`VERSION = 1` en `puntaje.py`, con YouTube) y se anota.
- Ojo al leer: si JIS no publica en TikTok, esa fila se lee con los que sí salieron (de 041 a 056, 9 de 16 no salieron en TikTok).

**Se revisa**: el **26/12/2026** (cuando los del 23/12 cumplen 48 h). Resultado (21 videos, 067-087): **funciona**. Suben más de 10 % las vistas y la retención de Instagram, el tiempo medio casi igual y nada baja. TikTok no se puede leer: solo 1 de los 21 tiene números ahí. Ojo: en esas fechas también cambiaron la fase (de explorar a ganador) y el dibujo (corte, desde el 082), así que la subida no es solo del puntaje.

---

## Mejora 2 · La base solo con 3+ videos (26/12/2026) · EN MEDICIÓN

**Qué se cambió**: `laboratorio.py`, función `estadistica`: una opción entra en la BASE solo con 3 o más videos de 48 h (antes 2). Si ninguna llega, queda la más usada.
**Por qué**: con 2 videos la base cambiaba 5-9 palancas de un día a otro por azar. Hoy el cambio no mueve nada en el plan (todas las opciones de la base ya tienen 3+): protege a las opciones nuevas de entrar antes de tiempo.
**Cómo se mide**: las mismas medianas, en los videos que salen del 28/12 al 08/01, contra los del 17-23/12 (Instagram 1.274 · retención 43,7 % · tiempo medio 20,9 s), y cuántas palancas de la base cambian por día. Funciona si cambian 3 o menos por día y ninguna mediana baja más de 10 %.
**Se revisa**: el **10/01/2027**. Resultado: _(pendiente)_
**Ojo**: con el almacén bloqueado los videos no salen; si sigue así, la fecha se corre.

---

## Prueba de contenido · Nicho Ecuador (pedida por JIS, 26/12/2026) · EN MEDICIÓN

No es una mejora del flujo: corre a la vez que la mejora 2 y que la prueba de ganchos del 01/01.
**Qué se cambió**: desde los videos del 29/12/2026, 2 de los 3 del día son de Ecuador, con las categorías rotando (`.motor/ecuador.py`, `1 Historias/ecuador.md`). El tercero sigue como siempre y su cupo rota entre 1, 2 y 3.
**Cómo se mide**: `python .motor\ecuador.py --medir --guardar` → `3 Publicado/ecuador.md`. Medianas de vistas por red y % visto (Instagram, la única red que lo entrega), Ecuador contra lo demás **en las mismas fechas**, con 48 h. Hacen falta 12 de Ecuador y 6 de lo demás; diferencia de 20 % o más = gana; menos = parejo.
**Referencia de antes** (26/12; otras fechas, solo orientación): Ecuador 3 videos, Instagram 1.382 y 39,8 % visto; lo demás 86 videos, 1.270 y 37,8 %.
**Con la prueba de ganchos**: se miden aparte. Los ganchos nuevos van solo en los videos de Ecuador, uno de cada uno por día, así que no cambian el reparto.
**Con la serie**: desde el 01/01/2027 «lo demás» es la serie; la comparación pasa a ser Ecuador contra la serie. Decirlo así al leerla.
**Con la mejora 2**: desde el 29/12 cambió también el nicho; para medirla, mirar aparte los videos `nicho=mundo`.
**Se revisa**: el **19/01/2027**, y se le cuenta a JIS para que decida si sigue. Resultado: _(pendiente)_
**Ojo**: con el almacén bloqueado los videos no salen y no hay nada que medir; la fecha se corre.

---

## Prueba de contenido · Serie «Latinoamérica increíble» (decisión de JIS) · EMPIEZA EL 01/01/2027

**Por qué**: el tema latinoamérica ganó 8 de 8 en Instagram (dato de la rutina diaria de mejoras de JIS).
**Qué cambia**: 1 de los 5 videos diarios, el abierto, durante 10 episodios, con «#N» en título y portada y la misma placa de apertura.
**Cómo se mide**: `python .motor\pruebas.py --medir --guardar` → `3 Publicado/pruebas-enero.md`. Seguidores ganados por video (IG + YT) y vistas medias, 10 episodios contra los no-serie de esos días (4 al día, promedio por video).
**Éxito**: 1,5 veces o más seguidores por video. **Ojo**: la cuenta suma ~1 seguidor al día entre IG y YT (26/12: 46 y 85); con menos de 30 en total el resultado puede ser azar, y el informe lo avisa.
**Se revisa**: cuando los 10 primeros tengan 48 h (si salen a diario, el **13/01/2027**). Resultado: _(pendiente)_

---

## Prueba de contenido · Ganchos: «desenlace primero» contra «frase identificable» (decisión de JIS) · EMPIEZA EL 01/01/2027

**Qué cambia**: los 4 videos de Ecuador, 2 con cada gancho, alternando cada día. En ninguno de los 5 videos se abre con pregunta directa ni afirmación exagerada.
**Cómo se mide**: mismo informe. «Vistos vs deslizados» de YouTube y retención a 3 s de Instagram, 10 contra 10.
**Gana** el que saque 5 puntos o más en una de las dos sin perder 5 o más en la otra; queda por defecto (`GANCHO_FIJO` en `.motor/pruebas.py`). Sin eso, no hay ganador y se le cuenta a JIS.
**Se revisa**: con 5 al día hay 10 y 10 antes: el **08/01/2027**. Resultado: _(pendiente)_
**Números que no llegan solos**: seguidores por reel de IG (la API no los da para reels), suscriptores por video de YT (piden otro permiso) y «Vistos vs deslizados» (solo en YouTube Studio). Se leen a mano una vez, al final. La retención a 3 s de IG sí puede llegar sola: el código del panel está listo, **sin desplegar**; falta el visto bueno de JIS para correr `panel/supabase/retencion3s.sql` y desplegar.

---

## Arreglo técnico · El almacén de videos ya no se llena ni se gasta (14/12/2026) · HECHO (no es prueba de contenido)

**Qué pasaba**: Vercel avisó el 13/12 que se usó el **75 % de la transferencia gratis de Vercel Blob** (10 GB al mes). Blob cobra lo que se **descarga**, y cada video se descarga entero una vez por red: Instagram (lo baja Meta), TikTok y YouTube (los baja el panel por trozos y los reenvía). Con 3 videos al día de ~25 MB (el render sale a ~6 Mbps) son ~225 MB diarios, ~7 GB al mes, más cada vez que alguien abre el video en el panel. Además los videos casi nunca se borraban: la limpieza esperaba a que TikTok dijera «publicado», y como JIS publica desde borradores (o no publica), se quedaban para siempre (había 11 videos, 284 MB).

**Qué se cambió**:
- `panel/scripts/programar.mjs`: antes de subir, hace una **copia liviana** (H.264 CRF 21, tope 4 Mbps, `faststart`) si el video pasa de 4,5 Mbps; revisa que esté sana y del mismo largo, y si no, sube el original. El `video.mp4` de la carpeta no se toca. Con el 065: 29,5 → 13 MB (SSIM 0,996, se ve igual); con el 064: 15 → 7 MB. **Cada descarga cuesta la mitad.** `--sin-comprimir` sube el original.
- `panel/lib/publicar.js` (`limpiar`, corre cada 5 min): el video se borra apenas cada red tiene su copia: Instagram y YouTube publicados, TikTok en borradores (12 h de espera por si hay que «reenviar»; guardarlo no gasta transferencia) o publicado. Con error, 7 días para «reintentar» y después se borra igual (el video sigue en la PC). La portada (~0,3 MB, JIS la usa para TikTok) se borra cuando TikTok ya no la pide y pasaron 2 días (máximo 7). Deja en la bitácora qué borró.
- `panel/app/api/publicaciones/route.js`: al cancelar se borran video **y** portada (antes quedaba la portada).
- Panel (`Inicio.js`, `Vistazo.js`): el video ya no se precarga al abrir la hoja (`preload="none"`); solo baja si se toca «play».
- Se borraron del almacén los 5 videos ya publicados (045, 054, 056, 057, 059). Quedan los 6 que esperan su hora (060-065), subidos antes del cambio, que se borran solos al salir.

**Ojo**: los cambios del panel (`limpiar`, cancelar, `preload`) **corren cuando se despliegue el panel** (`npx vercel deploy --prod --yes` en `panel`). La compresión ya corre desde la próxima vez que se programe un video (es del lado de la PC).

**Cómo se mide**: en Vercel → Storage → Blob, la transferencia del mes siguiente tiene que quedar bajo ~4 GB (antes pasaba de 7,5 GB al 13/12) y el almacén con menos de ~10 videos. Si un video comprimido se ve peor en alguna red, se vuelve a `--sin-comprimir` y se anota.

---

## La cola (la siguiente entra cuando la anterior esté medida)

1. (pasó a ser la mejora 2, aplicada el 26/12/2026)
2. **Los videos sin TikTok.** 10 de los 52 con 48 h no tienen números de TikTok (008, 012, 024, 026, 041, 045, 047, 049, 050, 051; y van igual 054, 055, 056): no se publicaron desde el panel. Sin tocar la cuenta: que el panel muestre arriba cuántos videos esperan «Publicar en TikTok» y desde cuándo, para que no se pierdan. Medir: % de videos con TikTok en la semana siguiente.
3. **YouTube decide en la primera hora.** A unos les da ~1.100 y a otros ~10-500 (005, 025, 027, 044). Cruzar con la hora de subida y con el título (primera línea de `texto.txt`) para ver si es algo que se puede controlar.
