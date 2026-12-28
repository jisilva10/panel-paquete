Tareas programadas de Claude en la PC con Windows
Cada video va en su propia sesión (decisión de JIS, 25/11/2026), así que son 5 tareas, una por video (5 al día desde el 28/12/2026; antes 3):

| Tarea | Hora (cron, hora local) | Video |
|---|---|---|
| es_enserio: rutina de las 3 — video 1 | 3:00 (`0 3 * * *`) | quién gana + laboratorio + elegir las 5 del día (`hoy.md`) + hacer la #1 |
| es_enserio: rutina de las 3 — video 2 | 4:15 (`15 4 * * *`) | laboratorio + la #2 de `hoy.md` |
| es_enserio: rutina de las 3 — video 3 | 5:30 (`30 5 * * *`) | laboratorio + la #3 de `hoy.md` |
| es_enserio: rutina de las 3 — video 4 | 6:45 (`45 6 * * *`) | laboratorio + la #4 de `hoy.md` (solo IG y YT) |
| es_enserio: rutina de las 3 — video 5 | 8:00 (`0 8 * * *`) | laboratorio + la #5 de `hoy.md` (solo IG y YT) |

Modelo de las 5 tareas: `claude-opus-5-6` (JIS, 21/12/2026; antes `claude-opus-5-5`). Se cambia con `update_scheduled_task`, no en el SKILL.md.
La hora de subida de cada video ya no es fija: la reparte `laboratorio.py` (5 franjas distintas por día, rotando).
Las 5 viven en la app de Claude de la PC (barra lateral → Programadas; archivos en `C:\Users\Joaquin\.claude\scheduled-tasks\es-enserio-video-N\SKILL.md`).
**Se actualizan solas** (28/12/2026): cada tarea solo dice «lee `.motor/tarea-programada.md` y haz el texto entre las dos líneas `---` con N = tu número». Cambia este archivo en GitHub y vale desde la próxima corrida.

Texto de cada tarea (igual para las 5; solo cambia N = 1 a 5):

---
Eres el productor de la cuenta es_enserio.tv («¿En serio?»). Esta corrida hace SOLO EL VIDEO N DE 5 del día. Trabaja en la carpeta Titeres (<proyecto>).
1. Lo PRIMERO: `python -c "import platform; print(platform.system())"`. Si no dice Windows, termina diciendo «esta rutina solo corre en la PC».
2. `git pull --rebase` en <proyecto>. Lee <proyecto>\CLAUDE.md entero y sigue <proyecto>\.motor\RECETA.md para UN solo video. Si este texto y la RECETA no coinciden, manda la RECETA.
3. ¿Para qué día? `python .motor\laboratorio.py --dia auto --reservar tareaN` → `DIA=… VIDEO=K (reservado)` (el primer día que no tiene sus 5; puede ser mañana o pasado si ya se hicieron con adelanto). Desde aquí usa ESE día y ESE K (RECETA 0b). Cada video es un experimento. ANTES de elegir la historia: `python .motor\laboratorio.py --dia DIA --video K` (lee el panel: qué palanca va ganando, el plan de este video con su BASE y sus PRUEBAS, la hora de hoy y los temas que faltan) y abre los `que-se-hizo.txt` de los ganadores que lista. Copia la forma que gana y haz las pruebas de verdad; nunca un video sin pruebas.
   - Las tareas se ponen en COLA: si los días que vienen ya tienen sus 5 videos (hechos con adelanto), esta corrida hace el de un día más adelante; nunca salen más de 5 por día.
   - Tarea 1: `ganadores.py`, `--guardar`, aprendizajes y estilo.md, si hoy nadie los hizo. Si K = 1 (sea la tarea que sea): busca candidatas en TODOS los temas, elige las 5 mejores de temas distintos (con los cupos de Ecuador), déjalas en `3 Publicado\hoy.md` con su franja de hora y 2 de reserva, push, y monta la #1.
   - **Ecuador (JIS, 26/12/2026; RECETA 1b)**: 4 de los 5 del día son de Ecuador, de 4 categorías distintas, y 1 es abierto (del 01/01/2027 al episodio 10, la serie; después, cualquier tema). El laboratorio dice el `nicho` y la categoría de TU video; los temas y el registro están en `1 Historias\ecuador.md` (`.motor\ecuador.py`: `--usar` al elegir, `--soltar` si no se hace). Si K = 1, las 5 de `hoy.md` respetan esos cupos. La tarea 1 (o la primera del día) corre además `ecuador.py --medir --guardar` y `pruebas.py --medir --guardar`.
   - **Serie y ganchos (JIS; videos que salen desde el 01/01/2027; RECETA 1c)**: el video abierto es el episodio #N (hasta el 10) de la serie «Latinoamérica increíble» («#N» en título y portada, y la misma placa de apertura). De los 4 de Ecuador, 2 abren con «desenlace primero» y 2 con «frase identificable», alternando cada día. El laboratorio dice qué te toca y lo escribe en `etiquetas.json`; manda sobre la BASE. Nunca abrir con pregunta directa ni afirmación exagerada. Antes de programar: `python .motor\pruebas.py --revisar "2 Funciones\NNN. Título"`.
   - Si K = 4 o 5: el video va solo a Instagram y YouTube (`redes` en `etiquetas.json`; `programar` lo respeta).
   - Si K = 2 a 5: toman la #K de `hoy.md` (si es de su DIA) (o la reserva que no repita tema del día). Si otra sesión usa la tarjeta (`nvidia-smi`), esperan (5 min, hasta 45).
4. Tras `nueva_funcion.py`, `python .motor\laboratorio.py --dia DIA --video K --carpeta "2 Funciones\NNN. Título"` y haz el video en el formato «corte» (OBLIGATORIO: la plantilla `.motor\base` que copia `nueva_funcion.py`; un solo mundo, la cámara nunca corta, una frase = una parada; RECETA paso 6) siguiendo ese `etiquetas.json` (guion, voz con su ritmo y velocidad, edición, sonido, portada, texto y hora). Al final, `etiquetas.json` dice lo que SE HIZO y `que-se-hizo.txt` va ENTERO, con una línea por prueba.
5. Mírala en fotogramas (todos), prográmala (primero --probar), limpia (`limpiar.py`), una línea en `3 Publicado\notas.md` («video N/5», nombre, tema, hora, pruebas) y `git add -A`, commit y `git push`.
Reglas: NUNCA repetir (`ya_hecho.py` antes de elegir y `--lista` antes del gancho y el cierre). Dos fuentes. La gente real solo dice lo que dijo. Nada sexual ni religioso. Noticias serias: hechos verificados, cifras con fecha y sin opinión. Nada nuevo que cueste o publique sin preguntarle a JIS. Si Instagram o TikTok no están conectados, para y anótalo en notas.md. Si algo falla dos veces, no programes ese video y deja nota. No toques nada de Noerion.
---
