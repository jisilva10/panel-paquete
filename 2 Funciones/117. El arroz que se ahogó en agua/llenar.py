import json,re
e=json.load(open('etiquetas.json',encoding='utf8')); e['portada_ms']=56000
json.dump(e,open('etiquetas.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
g=open('guion.txt',encoding='utf8').read().strip()
pal=sum(len(l.split(']:',1)[1].replace('...',' ').split()) for l in g.splitlines() if l.startswith('NARRADOR'))
print('palabras',pal)
q=f'''QUÉ SE HIZO · 117. El arroz que se ahogó en agua
(Todo lo necesario para entender y replicar este video SIN verlo. El video.mp4 queda en esta carpeta solo en la PC; a GitHub va solo el texto.)

== FICHA ==
Número: 117
Título: El arroz que se ahogó en agua
Nombre en el panel: 117. El arroz que se ahogó en agua
Creado: 2026-12-30
Hora programada: @HORA@
Duración (s): 57.3
Tipo: noticia/tendencia (nicho Ecuador · noticias actuales · NOT-03)
Tema en una frase: el arroz crece en el agua, pero El Niño lo golpea tres veces: el calor trae plagas, la lluvia tapa los sembríos y, si el agua no baja, no se puede volver a sembrar.
Por qué debería enganchar: en casi toda Latinoamérica el almuerzo lleva arroz; y es raro que una planta de agua se ahogue.
Fuentes: 1) Primicias (industriales piden importar arroz, diciembre de 2026) y El Telégrafo (boletín de Corpcom del 22/12/2026)  2) EFE en Infobae, 30/12/2026. Apoyo: Radio Pichincha, El Universo, Primicias (julio de 2026) y revisiones sobre el gen Sub1 (PMC4243076). Cifras comprobadas el 30/12/2026. Las 45.000 hectáreas son cálculo del gremio de industriales, hasta noviembre: otro gremio dice 41.000 y no hay cifra oficial solo de arroz; por eso la voz y el letrero dicen «el gremio».

== TEXTO ==
Primera palabra: El (el/la + cosa)
Gancho (primera frase, literal): «El almuerzo sin arroz... aquí no cuenta como almuerzo.» (9 palabras, sin texto arriba)
Tipo de gancho: frase identificable (prueba de ganchos de enero)
Estructura: el niño con la cuchara y el plato hondo, la cámara se aleja y aparece la abuela (0-3,5) · la cámara entra en el plato: adentro está el valle inundado (3,8-7,4) · antes: el arroz con poquita agua y una rana (7,7-10,3) · golpe 1, octubre: el termómetro sube, el mar se calienta, llegan las plagas (10,5-17,1) · nueve sacos, se van cuatro (17,3-20,7) · golpe 2, noviembre: el río se sale (20,9-26) · primer plano de las matas, silencio, el agua las tapa y el calendario corre de 1 a 7 (26,2-31,5) · la familia con el agua a la cintura (31,8-34,9) · la ventana se abre a la foto real y el contador llega a 45.000 (35,1-40,7) · la canoa (40,9-43,8) · golpe 3, 2027: el señor con la semilla (44-49,8) · la cámara sale del plato (50-53,2) · llamado, el niño (53,4-57,3)
Desarrollo (cómo se cuenta): lista de 3 (PRUEBA): «Golpe uno / dos / tres», cada uno con su cartel y su fecha
Giros (cuántos y cuáles): 3 · el arroz vive en el agua y aun así está perdido · tapado una semana suele morir · tampoco se puede volver a sembrar
Narrador en: tercera persona
Personajes que hablan: solo narrador
Cierre (estilo): ironía + «Síguenos»
Frase de cierre (literal): «A la planta que vive en el agua... le sobró agua.» + «Síguenos... y hoy, no dejes arroz en el plato.»
Palabras totales: {pal}
Emociones usadas en la voz: confidencial, misterio, asombro, tension, confidencial, tension, misterio, triste, asombro, confidencial, tension, cierre, confidencial
Ritmo de la voz: dramatico (silencios recortados a 0,34 s; 0,66 s antes de «Tapado»)
Velocidad de la voz: 1.00

== EDICIÓN ==
Mundo (lugar de papel): un valle arrocero de la Costa en corte, de lado a lado, servido dentro de un plato hondo gigante sobre la mesa de una cocina
Lugares y cómo se entra a cada uno: la cámara entra por el plato (el fondo de cocina se cambia por el cielo del valle) y va del mar al primer arrozal, al río, al arrozal hundido, a la familia, a la casa sobre pilotes, a la canoa y al portal; al final sale del plato
Personajes dibujados (y a quién se parecen): el niño, la abuela, un agricultor, una pareja, el de la canoa y un señor con semilla. Todos inventados, sin nombre
Fotos reales (cuántas, de dónde, en qué segundo): 1 · arrozales de Guayas desde el aire, noviembre de 2026, Corpcom / Primicias, por la ventana de la casa (35-40,7 s), con la fuente debajo
Clips reales (cuántos, de dónde, cuánto duran, cómo entran): 0
Subtítulos (estilo, tamaño, posición): Lilita 84 px, y=1600
Música (cuál y a qué volumen): suspenso, al 20 %
Efectos de sonido (cuántos y en qué palabras): 6 · papel (0 s) · whoosh al entrar en el plato · papel que aletea («plagas») · whoosh grave («Tapado») · golpe seco («perdidas») · cartón («tres»)
Audio original de los clips: no hay clip
Silencios: sí: 0,55 s de silencio total antes de «Tapado» (medido con silencedetect)
Transiciones y cámara (cómo cambia y cada cuánto): 13 paradas (unos 4,4 s), sin cortes, paneo suave
El primer segundo (qué se ve y qué se mueve): la cara del niño de cerca, mueve la cuchara y la cámara ya se aleja
Portada (escena y titular): el objeto clave: el plato con el valle adentro (cuadro aparte, sin subtítulo) · «EL ARROZ VIVE EN AGUA» / «¿Y SE AHOGÓ?»
Texto de la publicación: cifra · «45.000 hectáreas de arroz perdidas, según el gremio. Y eso que vive en el agua»

== PALANCAS == (lo escribe solo limpiar.py desde etiquetas.json)

== QUÉ SE PROBÓ ==
Modo del laboratorio: ganador
Lo que se repitió de los ganadores (y de cuál): la lista numerada de 009, el corte de tierra con capas y el número que corre (088, 071), la ironía final (088)
Lo nuevo que se probó en este video:
- desarrollo · de «dos versiones» a «lista de 3» · tres golpes numerados, para que quien mira espere el siguiente
- gancho · «frase identificable», lo fija la prueba de enero
- (no es prueba) idea nueva: todo el valle está dentro del plato de un niño; la cámara entra y sale por el plato
Hipótesis (qué espero que pase): los que comen arroz a diario se quedan en los 3 primeros segundos; el conteo sostiene la mitad del video

== RESULTADO (se llena después; lo actualiza la rutina) ==
48 h · TikTok: ___  Instagram: ___  YouTube: ___
Retención IG: ___
Lectura: (¿ganó, perdió? ¿por qué creo?)

== GUION COMPLETO ==
{g}

== CÓMO SE ARMÓ ==
1. Historia: la #3 de hoy.md. Se descartaron los precios, el pedido de importar y las compuertas de la represa (sin opinión y sin culpar a nadie). 2. Voz: Qwen dramatico 1.00, 60,7 s; con .motor/ajustar.py quedó en 57,3 s. Revisada con Whisper, no de oído. 3. voces.py escribió tiempos-qwen.json en cp1252 y no en UTF-8: correrlo siempre con PYTHONUTF8=1. 4. Mundo nuevo sobre la plantilla «corte»: el valle a escala 1 y la cocina a escala 45 en el mismo dibujo; el cielo del valle se desvanece cuando la cámara se aleja. 5. Corregido mirando cuadros: una línea cruzaba el borde del plato, la lluvia y las colinas tenían un borde recto, la fuente de la foto se salía del marco, las plagas tapaban la cara del agricultor, el cartel 3 quedaba hundido y el señor del portal salía cortado junto a la canoa.
'''
open('que-se-hizo.txt','w',encoding='utf8').write(q)
