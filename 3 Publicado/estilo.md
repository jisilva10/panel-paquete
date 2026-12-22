# El estilo · la fórmula de «¿En serio?» (viva)

Lo que hoy creemos que es **la mejor forma de hacer un video**, pieza por pieza, y qué se está probando para mejorarla.
Lo actualiza la rutina de las 3:00 (paso 1), **después** de leer `ganadores.md` y `aprendizajes.md`. Cada video nuevo se arma con esta fórmula
(salvo lo que se prueba a propósito, que va en «Lo nuevo que se probó» del `que-se-hizo.txt`).

Estados: **explorando** (sin datos) · **va ganando** (gana con 3+ videos) · **fijo** (gana con 10+ videos y en varios temas) · **descartado**.

## Cómo se decide (la regla)
1. Solo cuentan videos con **48 h** o más (`ganadores.md`). Desde el 14/12 el puntaje es TikTok + Instagram + mirada IG (retención y tiempo medio); las vistas de YouTube ya no deciden (ver `mejoras.md`, mejora 1). Las 2 primeras semanas son ruido: se explora todo.
2. Se compara **dentro del mismo tema** (una noticia contra otras noticias), y después se mira si se repite en varios temas.
3. Una opción «va ganando» cuando tiene **3+ videos** y su promedio de vistas es **20 % o más** que la rival. Con menos datos, sigue «explorando».
4. **Cada video prueba algo** (JIS, 26/11/2026). Las palancas son las ~30 de `.motor/variables.json` y cada video anota la suya en `etiquetas.json`: así se puede cambiar más de una cosa por video y igual saber cuál funcionó (el laboratorio promedia cada palanca por separado entre todos los videos). Como mucho **una prueba por grupo** (texto · edición y sonido · voz/duración/portada/publicación) y ninguna palanca en dos videos del mismo día.
5. Fase explorar (hasta el 16/12/2026 o 30 videos con 48 h): **3 pruebas por video**. Después, de cada 10: **7** «ganador» (la fórmula + 1 prueba), **2** «rival» (la segunda opción de 2 palancas) y **1** «nuevo» (3 pruebas + una idea nunca hecha). Lo reparte `laboratorio.py` solo.
6. Lo que JIS dice al ver un video **pesa como dato**: se anota aquí con fecha y se aplica de inmediato.

## La fórmula hoy (21/12/2026 · día 28 · 73 videos con 48 h: arriba 009, 071 Guatavita 0,93 y 004; abajo 072 (0,03) y 054; entrada de lo real por «ventana» sube a 0,75 con 2 y pasa a la base; transición «iris» 0,64 y gancho «contradicción» 0,63 siguen en la base con 2 cada uno) (antes: 20/12/2026 · día 27 · 69 videos con 48 h: arriba 009, 004, 031; abajo 068, 042, 054; van ganando, con solo 3 videos cada una, cierre «ironía» 0,65, efectos «pocos» 0,64 y arranque «primer plano de la cara» 0,63; golpe/estafa 0,69 vuelve a explorando; primera palabra «tú» baja a 0,43 con 12) (antes: 19/12/2026 · día 26 · 66 videos con 48 h: arriba 009, 004, 031; abajo 060, 042, 054; va ganando golpe/estafa; cámara «siempre en movimiento» baja a 0,59 con 5 y vuelve a explorando, aunque sigue en la base; velocidad 1.00 y 50-60 s entran en la base) (antes: 18/12/2026 · día 25 · 63 videos con 48 h: arriba 009, 004, 031; abajo 060, 042, 054; siguen ganando golpe/estafa y cámara «siempre en movimiento»; la base de hoy usa gancho «contradicción», primera palabra «pregunta», iris y contador que corre, cada una con solo 2 videos: se usan, no se fijan) (antes: 17/12/2026 · día 24 · 61 videos con 48 h: va ganando cámara «siempre en movimiento» (0,62) además de golpe/estafa; 060 el Vasa (cortes rápidos + cuenta regresiva + final primero) cae a 0,10; base de hoy: arranque con primer plano de la cara, lo real en diario o pantalla, efectos pocos, música épica baja, 40-50 s, texto «cifra») (antes: 15/12/2026 · día 22 · 54 videos con 48 h: golpe/estafa 0,72 va ganando; fijos gancho «dato imposible», cronológico, entrada «mezcla», ritmo rápido, portada «el clímax»; arriba 009, 004 y 040; 054 (narrador en primera persona, una paloma) queda último con 17 % de retención: narrador «primera persona» al fondo; 052 (37,6 s) con 50 % de retención confirma que 30-40 s se ve más entero. Desde el 17/12, fase «ganador»)

Es la BASE que usa el laboratorio (`3 Publicado/laboratorio.md` tiene el detalle de cada palanca y se rehace cada día). Cuando una palanca pasa a «va ganando», se cambia aquí también.

**Fijas desde el 04/12/2026** (ya no se prueban salvo en modo «nuevo»): solo narrador · cierre «dato que remata» · cámara que entra por un objeto · audio real bajito (≈35 %). **Desde el 06/12/2026**: 2 giros · letreros pocos · arranque «ya en movimiento» · efectos normales (7-14) · duración 50-60 s. **Desde el 08/12/2026**: lugar Europa.

| Grupo | Hoy se usa (la base) | Lo que más falta probar |
|---|---|---|
| Historia | (17/12: historia absurda sigue última 0,19 · golpe/estafa 0,72) (16/12: fase ganador; golpe/estafa sigue ganando 0,73; crimen sube con 058 0,71) Las mejores, de 3 temas distintos por día · **va ganando: golpe/estafa** (05/12) y **Europa** (04/12; el tono chistoso bajó a 0,57 y quedó parejo): cuando la historia lo deja, contarla con humor | todos los temas ya salieron 2+ veces · latinoamérica va abajo (0,38): contarla con cifra o giro fuerte |
| Texto | (16/12: narrador «tú» o primera persona cuando es un animal quedan últimos: 059 0,12 y 054 0,02; «tú» solo como testigo humano) (06/12: fijo **2 giros**; 3 o más quedó en 0,47) Gancho «dato imposible» en la primera frase (primera palabra «Este/Esta») · tercera persona · cronológico · 3 o más giros · cierre «dato que remata» · solo narrador · sin llamado (base del laboratorio, 29/11) | (28/11: 009 con «lista de 3» va primero sin 48 h; 30/11 video 3: gancho con la frase del protagonista) · (27/11: contradicción, lista de 3, giro final) · (28/11 video 1: misterio que se revela al final) · final primero (02/12) · gancho en «tú» (03/12) · cierre en pregunta, «cómo está hoy» · llamado (comentar el video, seguir, like) |
| Edición y sonido | (19/12: cámara «siempre en movimiento» 0,59 con 5, ya no pasa el 20 %) (17/12: **va ganando cámara «siempre en movimiento»** 0,62 con 4 · cortes rápidos 0,31 con 2: no) Mundo de papel continuo · cámara que entra por un objeto (009 y 004) · paneo suave · pocos letreros (fijo 06/12) · 4-5 fotos y clips reales · subtítulos Lilita 84 px abajo · música «historia» al 32 % · efectos normales 7-14 (fijo 06/12) · audio real bajito | (27/11: música alta 45 %, iris, música suspenso) · (28/11 video 1: foto que se levanta) · hoja que pasa · zoom rápido (03/12) · cortes rápidos o tranquilos · parallax · subtítulos al centro o en caja · música chistosa (02/12) o sin música · silencio antes del giro |
| Voz, duración, portada | (12/12: 30-40 s 0,70 con 2 · 20-30 s 0,53 con 3 pero retención 50 % · titular «dos afirmaciones» 0,62 · rápido 0,55 contra medio 0,46) (10/12: **descartados** música triste 0,18 y ritmo dramático 0,38) Ritmo medio (06/12, 0,60 contra 0,52 de rápido) · velocidad 1.07 · 50-60 s (fijo 06/12) · portada con el objeto clave (06/12) y «afirmación + pregunta» | (27/11: velocidad 1.17, ritmo medio) · (28/11 video 1: 20-30 s) · velocidad 1.00 / 1.12 · 30-40 y 40-50 s · portada con la cara o el objeto clave · titular en pregunta sola o cifra |
| Hora | Rota por franjas (3 distintas por día) · sin ganadora (04/12: mañana 0,60 · mediodía 0,57 · tarde y noche 0,54 · noche tarde 0,45) | tarde (14-17, 0,46) y noche tarde (21-23, 0,48) quedan abajo; el 03/12 se mide otra vez la tarde |

La raíz no se prueba: un solo mundo en corte con la cámara que nunca corta (desde el 21/12/2026), mundo de papel, títeres de papel con borde blanco en palito, boca con la voz, lo real dentro del mundo con la fuente chiquita, tipografías y colores.

## Lo que JIS dijo al ver los videos
- 21/12 · video 087 (Poon Lim, primera historia nueva en «corte»): «está súper, me gustó; desde ahora que todos salgan así» → formato obligatorio. Se corrigió la plantilla: caras más cerca, arranque en movimiento, cámara que llega con la frase, notas más grandes, `--crf 21`.
- 21/12: vio el 064 rehecho como «corte» (un solo dibujo de cielo, lago, tierra, sal y mina; la cámara viaja y se acerca a cada parte; una frase por parada) y dijo «se ve súper, hagamos desde ahora de esa manera» → pasa a la **raíz**: plantilla nueva en `.motor/base`, transiciones «iris», «hoja de papel que pasa» y «destello» retiradas, y «notas a mano» como opción nueva de letreros. Se mide: los videos desde el 082 sin esto contra los nuevos (retención y puntaje).
- 25/11 · video 1: «la voz se siente lenta: pausas dramáticas sí, pero no tan largas» → ritmo rápido por defecto.
- 25/11 · video 1: «el letrero de Cartagena no se ve» → se revisan **todos** los fotogramas (uno por segundo) y además **cada cuadro** con `revisar_celeste.py`.
- 25/11 · video 1: «hay un flick celeste» → eran cuadros vacíos del render; arreglado en la plantilla base.
- 26/11 · video 006: el sonido del final (el «braam», que salía también en 001, 004 y 005) «suena durísimo» → se borró de `.motor/sonidos/` y no se usa más. El final cierra con la voz y la música.
- 26/11: «que cada video pruebe cosas nuevas en la línea de los ganadores» → el laboratorio (3 pruebas por video en la fase explorar).
- 26/11: el llamado al público nunca es para pedir el próximo tema: es para que comenten **sobre el video**, o para que sigan, den like o compartan.

## Qué se mira en el paso 1 cada día (lista)
1. `ganadores.md`: los 3 mejores y los 3 peores, y «Por tema».
2. `python .motor/laboratorio.py` (lee los números del panel y los cruza con los textos): cada palanca, cuál va ganando, el plan del próximo video y las horas de hoy.
3. Los `que-se-hizo.txt` de los mejores y los peores: primera palabra, gancho literal, estructura con segundos, cierre literal, portada.
4. Retención (cuando IG la dé): ¿en qué segundo se van? Si se van antes de los 3 s, el problema es el gancho; si se van a la mitad, el ritmo o el largo.
5. Compartidos y guardados: dicen qué historia da ganas de mandarla a alguien.
6. Lo que JIS dijo de los videos (arriba).
7. Con todo eso: se actualiza la tabla (estado y «se está probando contra») y se escriben 3-5 líneas en `aprendizajes.md`.
