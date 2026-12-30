import re,json
s=open('que-se-hizo.txt',encoding='utf8').read()
g=open('guion.txt',encoding='utf8').read()
V={
'Hora programada':'2027-01-02 21:41 (Ecuador · sábado) · solo Instagram y YouTube',
'Duración (s)':'59.5','Tipo':'latinoamérica (nicho mundo · serie «Latinoamérica increíble», episodio #2)',
'Tema en una frase':'en 1953 un cabo colombiano se llevó de la guerra de Corea a un niño escondido en su tula (la bolsa militar); en 1999 la televisión coreana lo llevó de vuelta, su hermana lo reconoció por una cicatriz y supo que su mamá nunca lo había abandonado.',
'Por qué debería enganchar':'un niño dentro de una bolsa que respira, visto en corte; y el giro de la mamá, que toca a cualquiera.',
'Fuentes':'1) Noticias Caracol / Los Informantes (2/10/2024)  2) BBC News Mundo (El Observador, 30/4/2025)  3) El Espectador, 1964 (la página, leída en la foto de BBC). Ojo: el árbol y el sargento salen solo del relato del propio Gallón en 1964 (nota «lo contó él en 1964»); Caracol dice diez años de secreto y BBC once (1953-1964); si el niño vino por voluntad propia se discute (la voz no dice «rescate» ni «robo»); nombre y edad exactos, sin confirmar: no se dicen.',
'Primera palabra':'La (el/la + cosa)','Gancho (primera frase, literal)':'«La bolsa de un soldado parece equipaje... pero adentro respira un niño.»','Tipo de gancho':'contradicción',
'Estructura':'el soldado y la bolsa que se abre en corte (0-5,7) · el niño en la basura (5,8-10,2) · el plato de comida (10,3-14,2) · la bolsa en el árbol y el reloj de tres horas (14,3-20,2) · el barco, los 28 días y el sargento (20,2-25,5) · Colombia, 1953→1964, el periódico real (25,6-30,3) · Carlos Arturo y el cuadro que se borra (30,4-33,9) · el avión de vuelta y la televisión (34-37,8) · el teléfono y la hermana (37,9-42) · la cicatriz (42,1-45,3) · silencio y la mamá que va a trabajar (45,9-50,9) · la mamá esperando (51-55,6) · el mundo entero y llamado (55,7-59,6)',
'Desarrollo (cómo se cuenta)':'dos versiones (él creía que su mamá lo abandonó / ella se había ido a buscar trabajo y lo esperó)',
'Giros (cuántos y cuáles)':'5 · lo entrena dentro de la bolsa · los descubren y el sargento calla · suena el teléfono · la cicatriz · la mamá nunca lo abandonó',
'Narrador en':'tercera persona','Personajes que hablan':'solo narrador','Cierre (estilo)':'ironía + «Síguenos»',
'Frase de cierre (literal)':'«Medio siglo creyó que ella no volvió... y fue ella la que quedó esperando.» + «Síguenos... y si suena el teléfono, contesta.»',
'Palabras totales':'164','Emociones usadas en la voz':'asombro, confidencial, tierno, tension, misterio, confidencial, triste, asombro, tension, misterio, conmovido, cierre, burla',
'Ritmo de la voz':'dramatico (silencios recortados a 0,16 s; 0,6 s antes de «Su mamá nunca»)','Velocidad de la voz':'1.00 (al final se aceleró un 5 % para quedar bajo 60 s)',
'Mundo (lugar de papel)':'un libro de papel en tres pisos: arriba Corea nevada, en medio el mar con el barco partido, abajo Colombia; bordes de papel rasgado entre uno y otro y el viaje en puntos',
'Lugares y cómo se entra a cada uno':'camarote del barco, basural, carpa de cocina, árbol, casa de Antioquia, casa de Bogotá, estudio de televisión, casa de la familia; la cámara viaja sin cortar y entra por la bolsa abierta, por la ventana y por el estudio',
'Personajes dibujados (y a quién se parecen)':'Aureliano Gallón (pelo negro ondulado y bigote fino, como en la foto de 1964), el niño (ropa gris y después uniforme con gorro, como en la foto), un sargento de EE. UU., Carlos Arturo adulto (chaqueta de jean, como en la televisión en 1999), el conductor, la hermana (pelo corto rizado), la mamá joven y mayor (dibujo libre)',
'Fotos reales (cuántas, de dónde, en qué segundo)':'1 · página de El Espectador de 1964, vía BBC Mundo (27-30 s), en la ventana de la casa','Clips reales (cuántos, de dónde, cuánto duran, cómo entran)':'0',
'Subtítulos (estilo, tamaño, posición)':'Lilita 84 px, y=1600','Música (cuál y a qué volumen)':'suspenso, al 20 %',
'Efectos de sonido (cuántos y en qué palabras)':'6 · papel (inicio), cartón («basura»), whoosh (al barco), golpe seco («descubren»), timbre de teléfono hecho con ffmpeg («teléfono»), golpe grave («ahí»)',
'Audio original de los clips':'no','Silencios':'sí: 0,6 s de silencio total antes de «Su mamá nunca lo abandonó»',
'Transiciones y cámara (cómo cambia y cada cuánto)':'13 paradas (unos 4,5 s), sin cortes; paneo suave con acercamientos',
'El primer segundo (qué se ve y qué se mueve)':'la cara del soldado de cerca, bajo la placa de la serie; el barco se mece y la bolsa respira a su lado',
'Portada (escena y titular)':'el objeto clave: la bolsa en corte con el niño adentro · placa de la serie #2 · «NO ERA EQUIPAJE» / «¿QUIÉN ES EL NIÑO?»',
'Texto de la publicación':'pregunta · «¿Quién viajaba en la bolsa de este soldado? · Latinoamérica increíble #2»',
'Modo del laboratorio':'ganador','Lo que se repitió de los ganadores (y de cuál)':'algo escondido que se ve en corte (071, 088), el contador que corre y las dos versiones (088)',
'Lo nuevo que se probó en este video':'\n- texto_pub · de «cifra» a «pregunta» · es la menos probada y la pregunta deja abierto quién va en la bolsa\n- (serie) segundo episodio de «Latinoamérica increíble»\n- (no es prueba) idea nueva: el mundo en tres pisos de papel y una bolsa que se abre en corte',
'Hipótesis (qué espero que pase)':'más compartidos que la media por el giro de la mamá; muchos comentarios de Colombia'}
out=[];falt=set(V)
for l in s.splitlines():
    k=next((k for k in V if k in falt and l.startswith(k+':')),None)
    if k: l=k+': '+V[k]; falt.discard(k)
    out.append(l)
s='\n'.join(out)+'\n'
s=re.sub(r'\(pegar aquí guion.txt.*?\)',lambda m:g.strip(),s)
i=s.index('== CÓMO SE ARMÓ =='); s=s[:i]+'''== CÓMO SE ARMÓ ==
1. Historia: la #4 de hoy.md. La página de El Espectador de 1964 se pudo leer en la foto de BBC y dio dos detalles nuevos (el entrenamiento en el árbol y el sargento). 2. Voz: había un juego abierto en la PC, así que se hizo en el procesador (QWEN_DISPOSITIVO=cpu, 27 min con otras sesiones a la vez). Dio 71,7 s; ajustar.py la dejó en 62,5 y un 5 % de velocidad en 59,5. Revisada con Whisper, no de oído. 3. Mundo nuevo sobre la plantilla «corte», probado con tiempos simulados mientras salía la voz. 4. Corregido mirando cuadros: el niño y el cabo salían dos veces, las olas pasaban por encima del camarote, notas cortadas, el auricular tapaba el ojo de la hermana y el periódico se veía muy poco. En el primer render la cámara se iba justo en «niño» y en «se calla»: se dio medio segundo de aire en esas dos pausas y se renderizó otra vez. Dos renders (--crf 23).
'''
open('que-se-hizo.txt','w',encoding='utf8').write(s); print('sin poner:',falt)
