import { CARD_TYPES, ENERGY_TYPES } from './constants';

/**
 * "En la vida real": un dato por carta, con su fuente.
 *
 * El juego nombraba las cuatro energías pero no contaba nada de ellas, y es un
 * proyecto de divulgación. Reglas para agregar o cambiar datos:
 *   - Cada dato lleva su fuente, y la fuente se abre y se lee antes de ponerlo.
 *   - Nada de cifras en las que las fuentes no coinciden (por ejemplo, los
 *     megawatts de Cerro Prieto o el año en que abrió El Novillo).
 *   - Una o dos frases, para leerse entre turnos y desde primaria.
 * Revisados el 30 dic 2026. Los eventos no llevan dato: son del juego.
 */
const DATOS = {
  [CARD_TYPES.PLANTA]: {
    [ENERGY_TYPES.SOLAR]: {
      texto: 'En Puerto Peñasco, Sonora, ya trabajan 420 megawatts de paneles solares. Cuando terminen las cuatro etapas serán mil.',
      fuente: 'El Imparcial, julio de 2026',
      url: 'https://www.elimparcial.com/son/sonora/2026/07/22/planta-solar-de-puerto-penasco-opera-al-100-en-sus-dos-primeras-etapas-y-fortalece-el-subsidio-electrico-en-sonora/',
    },
    [ENERGY_TYPES.EOLICA]: {
      texto: 'La Ventosa, en el Istmo de Tehuantepec, Oaxaca, es la región más destacada de México en energía eólica: ahí el viento sopla fuerte y constante.',
      fuente: 'Nueva Escuela Mexicana, SEP',
      url: 'https://nuevaescuelamexicana.sep.gob.mx/api/v1/contenido/recurso/42199/derivados/pdf/',
    },
    [ENERGY_TYPES.HIDROELECTRICA]: {
      texto: 'Sonora tiene su propia hidroeléctrica en el río Yaqui: la presa Plutarco Elías Calles, que todos conocen como El Novillo.',
      fuente: 'Anuario de Estudios Americanos, CSIC',
      url: 'https://estudiosamericanos.revistas.csic.es/index.php/estudiosamericanos/article/download/874/869/870',
    },
    [ENERGY_TYPES.GEOTERMICA]: {
      texto: 'Al sur de Mexicali está Cerro Prieto, que desde 1973 produce electricidad con el calor que guarda la Tierra.',
      fuente: 'Wikipedia: Cerro Prieto',
      url: 'https://en.wikipedia.org/wiki/Cerro_Prieto_Geothermal_Power_Station',
    },
  },
  [CARD_TYPES.MANTENIMIENTO]: {
    [ENERGY_TYPES.SOLAR]: {
      texto: 'Con el rocío de la madrugada, el polvo puede pegarse al panel como si fuera cemento. A veces ni una lluvia fuerte lo quita: hay que lavarlo.',
      fuente: 'Laboratorio nacional de energías renovables de EE. UU. (NREL)',
      url: 'https://www.nlr.gov/news/detail/features/2021/scientists-studying-solar-try-solving-a-dusty-problem',
    },
    [ENERGY_TYPES.EOLICA]: {
      texto: 'Ninguna turbina puede aprovechar más del 59.3 % de la energía del viento: si lo frenara por completo, el aire dejaría de pasar. Por eso se cuidan las aspas: no hay energía de sobra que perder.',
      fuente: 'Wikipedia: ley de Betz',
      url: 'https://en.wikipedia.org/wiki/Betz%27s_law',
    },
    [ENERGY_TYPES.HIDROELECTRICA]: {
      texto: 'En la central suiza de Fieschertal midieron el lodo del agua durante nueve años. Cuando viene demasiado cargada, conviene parar las turbinas un rato.',
      fuente: 'ETH Zúrich',
      url: 'https://doi.org/10.3929/ethz-b-000575182',
    },
    [ENERGY_TYPES.GEOTERMICA]: {
      texto: 'El agua caliente del subsuelo trae minerales disueltos. En Olkaria, Kenia, estudian cómo ajustar su acidez para que no se peguen a los equipos.',
      fuente: 'Universidad de Stanford, taller de geotermia 2026',
      url: 'https://pangea.stanford.edu/ERE/db/GeoConf/papers/SGW/2026/Otieno2.pdf',
    },
  },
  [CARD_TYPES.RIESGO]: {
    [ENERGY_TYPES.SOLAR]: {
      texto: 'La suciedad sobre los paneles hace perder al menos entre 4 % y 7 % de la energía solar del mundo.',
      fuente: 'Centro Aeroespacial Alemán (DLR), 2026',
      url: 'https://elib.dlr.de/223442/1/Abraim2026online1-s2.0-S2590123026011187-main.pdf',
    },
    [ENERGY_TYPES.EOLICA]: {
      texto: 'La lluvia y el polvo van desgastando la orilla de las aspas. En los casos más graves, la turbina produce cerca de 25 % menos.',
      fuente: 'Instituto Americano de Física (AIP)',
      url: 'https://www.aip.org/scilights/environmental-conditions-erode-turbine-blades-decrease-power-output',
    },
    [ENERGY_TYPES.HIDROELECTRICA]: {
      texto: 'La arena que arrastra el río lija las turbinas por dentro: vibran más, rinden menos y cuesta más mantenerlas.',
      fuente: 'Frontiers in Mechanical Engineering, 2024',
      url: 'https://www.frontiersin.org/journals/mechanical-engineering/articles/10.3389/fmech.2024.1526120/full',
    },
    [ENERGY_TYPES.GEOTERMICA]: {
      texto: 'Al enfriarse, el agua del subsuelo suelta sílice, que se endurece y tapa los equipos. Es de los problemas más tercos y caros de la geotermia.',
      fuente: 'Universidad de Stanford, taller de geotermia 2026',
      url: 'https://pangea.stanford.edu/ERE/db/GeoConf/papers/SGW/2026/Otieno2.pdf',
    },
  },
};

/** Número estable a partir del id: la misma carta enseña siempre el mismo dato. */
const numeroDe = (texto) => [...String(texto ?? '')].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);

/**
 * El dato de una carta, o null (eventos). El comodín vale por cualquier
 * energía, así que toma el de una de las cuatro según su id.
 */
export function datoDeCarta(card) {
  const porEnergia = DATOS[card?.type];
  if (!porEnergia) return null;
  if (porEnergia[card.subtype]) return porEnergia[card.subtype];
  const todos = Object.values(porEnergia);
  return todos[numeroDe(card.id) % todos.length];
}

/** Un dato cualquiera, para el final de la partida. */
export function datoAlAzar() {
  const todos = Object.values(DATOS).flatMap((d) => Object.values(d));
  return todos[Math.floor(Math.random() * todos.length)];
}
