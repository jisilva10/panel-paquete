import json
e=json.load(open('etiquetas.json',encoding='utf8'))
e.update(tipo='error de millones',epoca='siglo XX',region='Asia',tono='indignante',transicion='viaje de lado',portada_ms=100,hora_sugerida='08:30',
 novedad='contador que corre tres veces (0 → 1.000.000, 0 → 800.000, 1992 → 2006) y un depósito que se llena de tapas bajo la fábrica')
json.dump(e,open('etiquetas.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
open('texto.txt','w',encoding='utf8').write('800.000 tapas premiadas por error… y cada una prometía un millón de pesos.\nFuentes: Wikipedia, Bloomberg Businessweek. Video: ABS-CBN y anuncio de TV (1992)\n#Pepsi #Filipinas #historiasreales #curiosidades #enserio\n')
g=open('guion.txt',encoding='utf8').read(); q=open('que-se-hizo.txt',encoding='utf8').read()
cab=q[:q.index('== FICHA ==')]
F='''== FICHA ==
Número: 093
Título: La tapita que hizo millonario a medio país
Nombre en el panel: 093. La tapita que hizo millonario a medio país
Creado: 2026-12-23 (tarea 3 de la PC; las tres arrancaron juntas a las 17:00; el laboratorio le dio DIA 2026-12-25 VIDEO 3; es la #3 de hoy.md)
Hora programada: 2026-12-25 08:27 (Ecuador · viernes) · franja mañana (7-10), sugerida 08:30
Duración (s): 58.4
Tipo: error de millones
Tema en una frase: En 1992 Pepsi puso números bajo las tapas en Filipinas, con un premio de un millón de pesos; el 25 de mayo la tele anunció el 349, que por error estaba en unas 800.000 tapas (solo dos eran las buenas); al otro día los diarios dieron el 134, Pepsi ofreció 500 pesos por tapa, quemaron más de 30 camiones, murieron al menos cinco personas, y en 2006 la Corte Suprema dijo que Pepsi no debía pagar. Un mes antes, en Chile, un fax ilegible ya había hecho anunciar un número equivocado.
Por qué debería enganchar: «millonario y sigues igual de pobre» se entiende en un segundo, le pasó a cientos de miles a la vez, hay video real de las tapas en la mano y el final cae en Latinoamérica.
Fuentes: 1) Wikipedia (inglés) «Pepsi Number Fever»  2) Bloomberg Businessweek (Jeff Maysh, 2020; en español en El Financiero). Apoyo: The Christian Science Monitor (18/8/1993), Mental Floss (2018).
Datos con cuidado: 800.000 tapas (Wikipedia y Mental Floss) o 600.000 (Bloomberg). Los autores de los ataques se discuten: no se culpa a nadie. El dato de Chile sale de Wikipedia (informe del Senado filipino). La familia es real (Marily e Isagani So), sin frases inventadas.

== TEXTO ==
Primera palabra: ¿Cómo (pregunta)
Gancho (primera frase, literal): «¿Cómo te haces millonario con una tapita... y sigues igual de pobre?»
Tipo de gancho: contradicción
Estructura: gancho con la tapa 349 (0-3,5) · Filipinas 1992 y el premio (3,7-9,8) · la familia gasta todo (9,9-13,8) · la tele: 349 (14-17,5) · son ricos (17,6-21) · GIRO 1 el barrio entero (21,2-25,6) · GIRO 2 dos buenas contra 800.000 (25,8-31) · GIRO 3 el diario dice 134 (31,3-37,4) · 500 pesos (37,6-41) · camiones y cinco velas (41,1-45,8) · GIRO 4 la Corte: 0 pesos (45,9-50,4) · Chile y el fax (50,7-58,4)
Desarrollo (cómo se cuenta): dos versiones (lo que creían: ricos / lo que pasó: 800.000 tapas iguales)
Giros (cuántos y cuáles): 4 · ver estructura
Narrador en: tercera persona (el gancho en «tú»)
Personajes que hablan: solo el narrador
Cierre (estilo): dato que remata
Frase de cierre (literal): «Y un mes antes, en Chile, ya se habían equivocado de número... por un fax borroso.» Sin llamado.
Palabras totales: 140
Emociones usadas en la voz: asombro, confidencial, tierno, tension, asombro, burla, misterio, burla, indignado, triste, resignado, cierre
Ritmo de la voz: medio (con 2,3 s recortados de los silencios largos)
Velocidad de la voz: 1.00

== EDICIÓN ==
Mundo (lugar de papel): Filipinas en CORTE, de izquierda a derecha: el canal 2 con su antena · la casita de madera sobre pilotes con la valla del premio detrás · el barrio y su loma · la fábrica con un depósito bajo tierra · el diario · las oficinas · la calle con 32 camiones · cinco velas · la Corte Suprema · el Pacífico en corte con un barco · Chile con los Andes. Debajo: tuberías, piedras y tapas enterradas.
Lugares y cómo se entra a cada uno: la cámara viaja sin cortar; en los viajes largos se aleja y se ve pasar el mundo
Personajes dibujados (y a quién se parecen): Marily e Isagani (jóvenes, ropa sencilla) y dos hijos, tres vecinos, 18 del barrio, un obrero, un vendedor de diarios, dos ejecutivos sin nombre, un juez sin nombre, un empleado chileno sin nombre
Fotos reales: 0
Clips reales (cuántos, de dónde, cuánto duran, cómo entran): 4, todos por una ventana del mundo · anuncio de TV del sorteo de 1992 (canal, 13,6-17,4 s) · una tapa 349 de verdad en la mano, ABS-CBN (fábrica, 25,5-31,2 s) · el diario con el 134, ABS-CBN (31-37,4 s) · la multitud frente a la planta, noticiero (oficinas, 37-39,3 s)
Subtítulos (estilo, tamaño, posición): Lilita 84 px, y=1600
Música (cuál y a qué volumen): suspenso.mp3 al 20 %, se aparta de la voz
Efectos de sonido (cuántos y en qué palabras): 6 · pop (tapa), papel-aletea (ricos), metal (fábrica), subdrop (arden), golpe-seco (nada), papel-despliega (fax)
Audio original de los clips: no
Silencios: no
Transiciones y cámara (cómo cambia y cada cuánto): 12 paradas, una por frase, paneo suave (la base pedía «cámara entra por un objeto»: en el corte es viaje de lado)
El primer segundo (qué se ve y qué se mueve): primer plano de Marily sonriendo; la tapa gira en su mano y muestra el 349
Portada (escena y titular): el objeto clave (la tapa 349, 0,1 s) · «349: ERES RICO» / «¿Y NADIE COBRA?»
Texto de la publicación: cifra (ver texto.txt)

== PALANCAS == (lo escribe solo limpiar.py desde etiquetas.json)

== QUÉ SE PROBÓ ==
Modo del laboratorio: rival
Lo que se repitió de los ganadores (y de cuál): giros que suben cada vez más (075), el mismo lugar con algo que se llena y se vacía (071), objetos con cifra a la vista (009), clips por ventana y contador que corre (lo que va ganando)
Lo nuevo que se probó en este video:
- Frase final: giro final → dato que remata · la rival más cercana; el dato de Chile acerca la historia a Latinoamérica.
- Música: épica → suspenso · la rival más cercana, a volumen bajo (20 %).
Hipótesis (qué espero que pase): el gancho retiene porque la respuesta tarda 25 s; el remate de Chile trae comentarios y compartidos de allá.

== RESULTADO (se llena después; lo actualiza la rutina) ==
48 h · TikTok: ___  Instagram: ___  YouTube: ___
Retención IG: ___
Lectura: (¿ganó, perdió? ¿por qué creo?)

== GUION COMPLETO ==
'''+g+'''
== CÓMO SE ARMÓ ==
Se dibujó y se probó primero con tiempos estimados mientras la tarjeta estaba ocupada por la voz de las otras sesiones; cuando salió la voz solo hubo que afinar. Qwen dio 60,7 s y se recortaron 2,3 s de silencios en bloques de 1/30 s (voz, tiempos y boca juntos). Los clips de ABS-CBN venían verdosos y con la marca del canal que los subió: se pasaron a gris y se recortaron. Arreglos en muestras: el subtítulo pisaba los pies, la fuente del diario quedaba detrás de los títeres, el clip de las oficinas salía cortado al acercarse, el calendario se salía del cuadro y los del barrio eran muy chicos.
'''
open('que-se-hizo.txt','w',encoding='utf8').write(cab+F)
