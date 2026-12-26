-- Retención a 3 s de Instagram (prueba de ganchos del 01/01/2027). Correr UNA vez, antes de desplegar el panel.
alter table metricas add column if not exists retencion_3s numeric;
-- La vista guarda la lista de columnas de cuando se creó: hay que rehacerla para que salga la nueva.
create or replace view ultima_metrica as
select distinct on (red, media_id) *
from metricas
order by red, media_id, fecha desc;
