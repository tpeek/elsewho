/**
 * Gazetteer. Country names, city names and coordinates are real; every
 * resident is not. Weights are the *Elsewho* population share, a plausible
 * mix for a global network rather than census data.
 *
 * Row: code|name|language|weight|cultures|calendar|tertiary rate
 * Zone: UTC offset, then City;Admin;lat;lon;weight separated by "/"
 */
type Zone = readonly [offset: number, cities: string]
type Row = readonly [head: string, ...zones: Zone[]]

export const GEO: readonly Row[] = [
  [
    'US|United States|English|190|anglo:50,hispanic:17,afam:14,german:4,italian:4,nordic:3,polish:2,chinese:2,hindi:2,filipino:1,vietnamese:1|us|0.46',
    [
      -5,
      'New York;New York;40.7;-74;160/Philadelphia;Pennsylvania;40;-75.2;52/Boston;Massachusetts;42.4;-71.1;44/Washington;District of Columbia;38.9;-77;52/Atlanta;Georgia;33.7;-84.4;52/Miami;Florida;25.8;-80.2;56/Tampa;Florida;28;-82.5;30/Orlando;Florida;28.5;-81.4;26/Charlotte;North Carolina;35.2;-80.8;26/Raleigh;North Carolina;35.8;-78.6;18/Detroit;Michigan;42.3;-83;40/Cleveland;Ohio;41.5;-81.7;22/Columbus;Ohio;40;-83;20/Pittsburgh;Pennsylvania;40.4;-80;22/Baltimore;Maryland;39.3;-76.6;24/Buffalo;New York;42.9;-78.9;12/Richmond;Virginia;37.5;-77.4;14/Burlington;Vermont;44.5;-73.2;4/Portland;Maine;43.7;-70.3;5/Savannah;Georgia;32.1;-81.1;6/Louisville;Kentucky;38.3;-85.8;13/Indianapolis;Indiana;39.8;-86.2;20',
    ],
    [
      -6,
      'Chicago;Illinois;41.9;-87.6;90/Houston;Texas;29.8;-95.4;66/Dallas;Texas;32.8;-96.8;68/San Antonio;Texas;29.4;-98.5;26/Austin;Texas;30.3;-97.7;24/Minneapolis;Minnesota;45;-93.3;34/St. Louis;Missouri;38.6;-90.2;28/Kansas City;Missouri;39.1;-94.6;22/New Orleans;Louisiana;30;-90.1;14/Nashville;Tennessee;36.2;-86.8;20/Memphis;Tennessee;35.1;-90;13/Milwaukee;Wisconsin;43;-87.9;16/Oklahoma City;Oklahoma;35.5;-97.5;14/Omaha;Nebraska;41.3;-95.9;10/Des Moines;Iowa;41.6;-93.6;8/Birmingham;Alabama;33.5;-86.8;12/Fargo;North Dakota;46.9;-96.8;3/Duluth;Minnesota;46.8;-92.1;3',
    ],
    [
      -7,
      'Denver;Colorado;39.7;-105;30/Phoenix;Arizona;33.4;-112.1;44/Salt Lake City;Utah;40.8;-111.9;14/Albuquerque;New Mexico;35.1;-106.7;10/Tucson;Arizona;32.2;-110.9;10/Boise;Idaho;43.6;-116.2;8/Billings;Montana;45.8;-108.5;3/El Paso;Texas;31.8;-106.5;9',
    ],
    [
      -8,
      'Los Angeles;California;34.1;-118.2;130/San Francisco;California;37.8;-122.4;64/San Diego;California;32.7;-117.2;32/Seattle;Washington;47.6;-122.3;38/Portland;Oregon;45.5;-122.7;24/Sacramento;California;38.6;-121.5;24/Las Vegas;Nevada;36.2;-115.1;22/Fresno;California;36.7;-119.8;10/Spokane;Washington;47.7;-117.4;6/Reno;Nevada;39.5;-119.8;5',
    ],
    [-9, 'Anchorage;Alaska;61.2;-149.9;4'],
    [-10, 'Honolulu;Hawaii;21.3;-157.9;9'],
  ],
  [
    'CA|Canada|English|24|anglo:46,french:22,chinese:6,punjabi:6,italian:4,german:4,polish:3,filipino:3,arabic:3,persian:2|us|0.55',
    [
      -5,
      'Toronto;Ontario;43.7;-79.4;62/Montreal;Quebec;45.5;-73.6;42/Ottawa;Ontario;45.4;-75.7;14/Quebec City;Quebec;46.8;-71.2;8/Hamilton;Ontario;43.3;-79.9;8',
    ],
    [-6, 'Winnipeg;Manitoba;49.9;-97.1;8/Saskatoon;Saskatchewan;52.1;-106.7;3'],
    [-7, 'Calgary;Alberta;51;-114.1;15/Edmonton;Alberta;53.5;-113.5;14'],
    [-8, 'Vancouver;British Columbia;49.3;-123.1;26/Victoria;British Columbia;48.4;-123.4;4'],
    [-4, 'Halifax;Nova Scotia;44.6;-63.6;5/Moncton;New Brunswick;46.1;-64.8;2'],
  ],
  [
    'MX|Mexico|Spanish|86|hispanic:100|lat|0.24',
    [
      -6,
      'Mexico City;Mexico City;19.4;-99.1;210/Guadalajara;Jalisco;20.7;-103.3;52/Monterrey;Nuevo León;25.7;-100.3;50/Puebla;Puebla;19;-98.2;30/León;Guanajuato;21.1;-101.7;18/Querétaro;Querétaro;20.6;-100.4;14/Mérida;Yucatán;21;-89.6;12/Oaxaca;Oaxaca;17.1;-96.7;8/Veracruz;Veracruz;19.2;-96.1;9/San Luis Potosí;San Luis Potosí;22.2;-101;11',
    ],
    [
      -7,
      'Tijuana;Baja California;32.5;-117;20/Hermosillo;Sonora;29.1;-111;9/Mazatlán;Sinaloa;23.2;-106.4;6',
    ],
  ],
  [
    'GT|Guatemala|Spanish|8|hispanic:100|lat|0.1',
    [
      -6,
      'Guatemala City;Guatemala;14.6;-90.5;30/Quetzaltenango;Quetzaltenango;14.8;-91.5;5/Antigua;Sacatepéquez;14.6;-90.7;2',
    ],
  ],
  [
    'HN|Honduras|Spanish|5|hispanic:100|lat|0.1',
    [-6, 'Tegucigalpa;Francisco Morazán;14.1;-87.2;12/San Pedro Sula;Cortés;15.5;-88;9'],
  ],
  [
    'SV|El Salvador|Spanish|4|hispanic:100|lat|0.12',
    [-6, 'San Salvador;San Salvador;13.7;-89.2;11/Santa Ana;Santa Ana;14;-89.6;3'],
  ],
  [
    'CR|Costa Rica|Spanish|4|hispanic:100|lat|0.25',
    [-6, 'San José;San José;9.9;-84.1;14/Liberia;Guanacaste;10.6;-85.4;2/Limón;Limón;10;-83;2'],
  ],
  [
    'PA|Panama|Spanish|3.2|hispanic:100|lat|0.24',
    [-5, 'Panama City;Panamá;9;-79.5;14/David;Chiriquí;8.4;-82.4;3'],
  ],
  [
    'CU|Cuba|Spanish|4|hispanic:100|lat|0.25',
    [
      -5,
      'Havana;La Habana;23.1;-82.4;14/Santiago de Cuba;Santiago de Cuba;20;-75.8;5/Trinidad;Sancti Spíritus;21.8;-80;1',
    ],
  ],
  [
    'DO|Dominican Republic|Spanish|7|hispanic:100|lat|0.18',
    [
      -4,
      'Santo Domingo;Distrito Nacional;18.5;-69.9;22/Santiago;Santiago;19.5;-70.7;8/Puerto Plata;Puerto Plata;19.8;-70.7;2',
    ],
  ],
  [
    'HT|Haiti|Haitian Creole|3.4|haitian:100|lat|0.05',
    [-5, 'Port-au-Prince;Ouest;18.5;-72.3;16/Cap-Haïtien;Nord;19.8;-72.2;3'],
  ],
  [
    'JM|Jamaica|English|3.2|caribbean:100|lat|0.16',
    [-5, 'Kingston;Surrey;18;-76.8;9/Montego Bay;Cornwall;18.5;-77.9;3'],
  ],
  [
    'TT|Trinidad and Tobago|English|3.2|caribbean:60,hindi:40|lat|0.2',
    [-4, 'Port of Spain;Port of Spain;10.7;-61.5;6/San Fernando;San Fernando;10.3;-61.5;3'],
  ],
  [
    'CO|Colombia|Spanish|34|hispanic:100|lat|0.24',
    [
      -5,
      'Bogotá;Bogotá;4.7;-74.1;100/Medellín;Antioquia;6.2;-75.6;40/Cali;Valle del Cauca;3.4;-76.5;28/Barranquilla;Atlántico;11;-74.8;20/Cartagena;Bolívar;10.4;-75.5;11/Bucaramanga;Santander;7.1;-73.1;11/Pereira;Risaralda;4.8;-75.7;7',
    ],
  ],
  [
    'VE|Venezuela|Spanish|14|hispanic:100|lat|0.28',
    [
      -4,
      'Caracas;Distrito Capital;10.5;-66.9;30/Maracaibo;Zulia;10.6;-71.6;20/Valencia;Carabobo;10.2;-68;14/Mérida;Mérida;8.6;-71.1;4',
    ],
  ],
  [
    'EC|Ecuador|Spanish|12|hispanic:100|lat|0.18',
    [-5, 'Quito;Pichincha;-0.2;-78.5;20/Guayaquil;Guayas;-2.2;-79.9;28/Cuenca;Azuay;-2.9;-79;6'],
  ],
  [
    'PE|Peru|Spanish|24|hispanic:100|latS|0.24',
    [
      -5,
      'Lima;Lima;-12;-77;100/Arequipa;Arequipa;-16.4;-71.5;11/Trujillo;La Libertad;-8.1;-79;10/Cusco;Cusco;-13.5;-72;5/Piura;Piura;-5.2;-80.6;5',
    ],
  ],
  [
    'BO|Bolivia|Spanish|6|hispanic:100|latS|0.2',
    [
      -4,
      'La Paz;La Paz;-16.5;-68.2;18/Santa Cruz;Santa Cruz;-17.8;-63.2;17/Cochabamba;Cochabamba;-17.4;-66.2;10',
    ],
  ],
  [
    'BR|Brazil|Portuguese|112|portuguese:88,italian:5,german:3,japanese:2,arabic:2|latS|0.21',
    [
      -3,
      'São Paulo;São Paulo;-23.6;-46.6;220/Rio de Janeiro;Rio de Janeiro;-22.9;-43.2;130/Belo Horizonte;Minas Gerais;-19.9;-43.9;60/Brasília;Distrito Federal;-15.8;-47.9;46/Salvador;Bahia;-13;-38.5;40/Fortaleza;Ceará;-3.7;-38.5;41/Recife;Pernambuco;-8.1;-34.9;41/Porto Alegre;Rio Grande do Sul;-30;-51.2;43/Curitiba;Paraná;-25.4;-49.3;36/Belém;Pará;-1.5;-48.5;25/Goiânia;Goiás;-16.7;-49.3;26/Florianópolis;Santa Catarina;-27.6;-48.5;12/Natal;Rio Grande do Norte;-5.8;-35.2;14',
    ],
    [
      -4,
      'Manaus;Amazonas;-3.1;-60;22/Cuiabá;Mato Grosso;-15.6;-56.1;9/Campo Grande;Mato Grosso do Sul;-20.5;-54.6;9',
    ],
  ],
  [
    'PY|Paraguay|Spanish|4|hispanic:100|latS|0.16',
    [-4, 'Asunción;Central;-25.3;-57.6;22/Encarnación;Itapúa;-27.3;-55.9;2'],
  ],
  [
    'UY|Uruguay|Spanish|3.2|hispanic:78,italian:22|latS|0.2',
    [
      -3,
      'Montevideo;Montevideo;-34.9;-56.2;17/Salto;Salto;-31.4;-57.9;2/Punta del Este;Maldonado;-34.9;-54.9;2',
    ],
  ],
  [
    'AR|Argentina|Spanish|32|hispanic:68,italian:32|latS|0.3',
    [
      -3,
      'Buenos Aires;Buenos Aires;-34.6;-58.4;150/Córdoba;Córdoba;-31.4;-64.2;16/Rosario;Santa Fe;-32.9;-60.7;14/Mendoza;Mendoza;-32.9;-68.8;11/La Plata;Buenos Aires;-34.9;-57.9;8/Salta;Salta;-24.8;-65.4;6/Bariloche;Río Negro;-41.1;-71.3;2/Ushuaia;Tierra del Fuego;-54.8;-68.3;1',
    ],
  ],
  [
    'CL|Chile|Spanish|14|hispanic:95,german:5|latS|0.3',
    [
      -4,
      'Santiago;Región Metropolitana;-33.4;-70.7;68/Valparaíso;Valparaíso;-33;-71.6;10/Concepción;Biobío;-36.8;-73;10/Antofagasta;Antofagasta;-23.7;-70.4;4/Punta Arenas;Magallanes;-53.2;-70.9;1',
    ],
  ],
  [
    'GB|United Kingdom|English|42|anglo:78,scottish:9,hindi:3,urdu:3,polish:2,nigerian:2,bengali:1,arabic:1,caribbean:1|eu|0.47',
    [
      0,
      'London;England;51.5;-0.1;140/Birmingham;England;52.5;-1.9;29/Manchester;England;53.5;-2.2;29/Leeds;England;53.8;-1.5;19/Glasgow;Scotland;55.9;-4.3;18/Edinburgh;Scotland;56;-3.2;9/Liverpool;England;53.4;-3;14/Bristol;England;51.5;-2.6;11/Newcastle;England;55;-1.6;12/Sheffield;England;53.4;-1.5;11/Cardiff;Wales;51.5;-3.2;9/Belfast;Northern Ireland;54.6;-5.9;7/Nottingham;England;53;-1.2;12/Norwich;England;52.6;1.3;4/Plymouth;England;50.4;-4.1;4/Aberdeen;Scotland;57.1;-2.1;3',
    ],
  ],
  [
    'IE|Ireland|English|4|irish:88,polish:5,anglo:7|eu|0.52',
    [
      0,
      'Dublin;Leinster;53.3;-6.3;20/Cork;Munster;51.9;-8.5;5/Galway;Connacht;53.3;-9.1;3/Limerick;Munster;52.7;-8.6;3',
    ],
  ],
  [
    'FR|France|French|36|french:80,arabic:9,portuguese:3,italian:3,westafrican:4,spanish:1|eu|0.4',
    [
      1,
      'Paris;Île-de-France;48.9;2.4;120/Lyon;Auvergne-Rhône-Alpes;45.8;4.8;23/Marseille;Provence-Alpes-Côte d’Azur;43.3;5.4;18/Toulouse;Occitanie;43.6;1.4;14/Lille;Hauts-de-France;50.6;3.1;15/Bordeaux;Nouvelle-Aquitaine;44.8;-0.6;13/Nice;Provence-Alpes-Côte d’Azur;43.7;7.3;10/Nantes;Pays de la Loire;47.2;-1.6;10/Strasbourg;Grand Est;48.6;7.8;8/Rennes;Bretagne;48.1;-1.7;7/Grenoble;Auvergne-Rhône-Alpes;45.2;5.7;5/Brest;Bretagne;48.4;-4.5;3',
    ],
  ],
  [
    'BE|Belgium|Dutch|8|dutch:55,french:38,arabic:7|eu|0.42',
    [
      1,
      'Brussels;Brussels;50.8;4.4;20/Antwerp;Flanders;51.2;4.4;10/Ghent;Flanders;51.1;3.7;6/Liège;Wallonia;50.6;5.6;6/Bruges;Flanders;51.2;3.2;3',
    ],
  ],
  [
    'NL|Netherlands|Dutch|13|dutch:86,arabic:7,turkish:5,indonesian:2|eu|0.42',
    [
      1,
      'Amsterdam;North Holland;52.4;4.9;24/Rotterdam;South Holland;51.9;4.5;18/The Hague;South Holland;52.1;4.3;14/Utrecht;Utrecht;52.1;5.1;10/Eindhoven;North Brabant;51.4;5.5;7/Groningen;Groningen;53.2;6.6;4/Maastricht;Limburg;50.9;5.7;3',
    ],
  ],
  [
    'DE|Germany|German|34|german:82,turkish:7,polish:4,russian:3,arabic:3,italian:1|eu|0.32',
    [
      1,
      'Berlin;Berlin;52.5;13.4;44/Hamburg;Hamburg;53.6;10;26/Munich;Bavaria;48.1;11.6;28/Cologne;North Rhine-Westphalia;50.9;7;24/Frankfurt;Hesse;50.1;8.7;22/Stuttgart;Baden-Württemberg;48.8;9.2;22/Düsseldorf;North Rhine-Westphalia;51.2;6.8;14/Leipzig;Saxony;51.3;12.4;9/Dresden;Saxony;51.1;13.7;8/Hanover;Lower Saxony;52.4;9.7;10/Nuremberg;Bavaria;49.5;11.1;9/Bremen;Bremen;53.1;8.8;7/Freiburg;Baden-Württemberg;48;7.8;4/Rostock;Mecklenburg-Vorpommern;54.1;12.1;3',
    ],
  ],
  [
    'AT|Austria|German|6|german:88,balkan:8,turkish:4|eu|0.34',
    [
      1,
      'Vienna;Vienna;48.2;16.4;22/Graz;Styria;47.1;15.4;5/Salzburg;Salzburg;47.8;13;3/Innsbruck;Tyrol;47.3;11.4;3/Linz;Upper Austria;48.3;14.3;4',
    ],
  ],
  [
    'CH|Switzerland|German|6|german:62,french:23,italian:10,balkan:5|eu|0.44',
    [
      1,
      'Zurich;Zurich;47.4;8.5;14/Geneva;Geneva;46.2;6.1;7/Basel;Basel-Stadt;47.6;7.6;6/Bern;Bern;46.9;7.4;5/Lugano;Ticino;46;9;2/Lausanne;Vaud;46.5;6.6;5',
    ],
  ],
  [
    'IT|Italy|Italian|32|italian:94,romanian:3,arabic:2,albanian:1|eu|0.28',
    [
      1,
      'Rome;Lazio;41.9;12.5;43/Milan;Lombardy;45.5;9.2;48/Naples;Campania;40.9;14.3;31/Turin;Piedmont;45.1;7.7;18/Palermo;Sicily;38.1;13.4;13/Bologna;Emilia-Romagna;44.5;11.3;10/Florence;Tuscany;43.8;11.3;10/Bari;Apulia;41.1;16.9;10/Genoa;Liguria;44.4;8.9;8/Venice;Veneto;45.4;12.3;7/Catania;Sicily;37.5;15.1;9/Cagliari;Sardinia;39.2;9.1;4',
    ],
  ],
  [
    'ES|Spain|Spanish|28|spanish:88,hispanic:7,arabic:3,romanian:2|eu|0.4',
    [
      1,
      'Madrid;Community of Madrid;40.4;-3.7;66/Barcelona;Catalonia;41.4;2.2;54/Valencia;Valencian Community;39.5;-0.4;17/Seville;Andalusia;37.4;-6;15/Zaragoza;Aragon;41.6;-0.9;8/Málaga;Andalusia;36.7;-4.4;10/Bilbao;Basque Country;43.3;-2.9;10/Granada;Andalusia;37.2;-3.6;5/A Coruña;Galicia;43.4;-8.4;5/Palma;Balearic Islands;39.6;2.7;5',
    ],
    [0, 'Las Palmas;Canary Islands;28.1;-15.4;6'],
  ],
  [
    'PT|Portugal|Portuguese|8|portuguese:100|eu|0.32',
    [
      0,
      'Lisbon;Lisbon;38.7;-9.1;28/Porto;Porto;41.2;-8.6;17/Braga;Braga;41.5;-8.4;4/Coimbra;Coimbra;40.2;-8.4;3/Faro;Algarve;37;-7.9;3/Funchal;Madeira;32.6;-16.9;2',
    ],
  ],
  [
    'DK|Denmark|Danish|4.6|nordic:93,arabic:4,turkish:3|eu|0.42',
    [
      1,
      'Copenhagen;Capital Region;55.7;12.6;20/Aarhus;Central Jutland;56.2;10.2;5/Odense;Southern Denmark;55.4;10.4;3/Aalborg;North Jutland;57;9.9;3',
    ],
  ],
  [
    'SE|Sweden|Swedish|7|nordic:86,arabic:6,balkan:3,finnish:3,persian:2|eu|0.45',
    [
      1,
      'Stockholm;Stockholm;59.3;18.1;23/Gothenburg;Västra Götaland;57.7;12;10/Malmö;Skåne;55.6;13;7/Uppsala;Uppsala;59.9;17.6;4/Umeå;Västerbotten;63.8;20.3;2/Kiruna;Norrbotten;67.9;20.2;1',
    ],
  ],
  [
    'NO|Norway|Norwegian|4.4|nordic:93,polish:4,arabic:3|eu|0.46',
    [
      1,
      'Oslo;Oslo;59.9;10.8;16/Bergen;Vestland;60.4;5.3;4/Trondheim;Trøndelag;63.4;10.4;3/Stavanger;Rogaland;59;5.7;3/Tromsø;Troms;69.6;19;1',
    ],
  ],
  [
    'FI|Finland|Finnish|4.2|finnish:93,nordic:5,russian:2|eu|0.44',
    [
      2,
      'Helsinki;Uusimaa;60.2;24.9;15/Tampere;Pirkanmaa;61.5;23.8;4/Turku;Southwest Finland;60.5;22.3;3/Oulu;North Ostrobothnia;65;25.5;2/Rovaniemi;Lapland;66.5;25.7;1',
    ],
  ],
  [
    'IS|Iceland|Icelandic|3.2|icelandic:100|eu|0.45',
    [0, 'Reykjavík;Capital Region;64.1;-21.9;9/Akureyri;Northeast;65.7;-18.1;1'],
  ],
  [
    'PL|Poland|Polish|24|polish:97,russian:3|eu|0.34',
    [
      1,
      'Warsaw;Masovia;52.2;21;31/Kraków;Lesser Poland;50.1;19.9;14/Łódź;Łódź;51.8;19.5;9/Wrocław;Lower Silesia;51.1;17;10/Poznań;Greater Poland;52.4;16.9;9/Gdańsk;Pomerania;54.4;18.6;10/Katowice;Silesia;50.3;19;20/Lublin;Lublin;51.2;22.6;5/Białystok;Podlaskie;53.1;23.2;3',
    ],
  ],
  [
    'CZ|Czechia|Czech|7|czech:100|eu|0.28',
    [
      1,
      'Prague;Prague;50.1;14.4;22/Brno;South Moravia;49.2;16.6;7/Ostrava;Moravia-Silesia;49.8;18.3;6/Plzeň;Plzeň;49.7;13.4;3',
    ],
  ],
  [
    'SK|Slovakia|Slovak|4|czech:90,hungarian:10|eu|0.28',
    [1, 'Bratislava;Bratislava;48.1;17.1;8/Košice;Košice;48.7;21.3;4/Žilina;Žilina;49.2;18.7;2'],
  ],
  [
    'HU|Hungary|Hungarian|7|hungarian:100|eu|0.28',
    [
      1,
      'Budapest;Budapest;47.5;19;25/Debrecen;Hajdú-Bihar;47.5;21.6;3/Szeged;Csongrád;46.3;20.1;2/Pécs;Baranya;46.1;18.2;2',
    ],
  ],
  [
    'RO|Romania|Romanian|12|romanian:92,hungarian:8|orth|0.2',
    [
      2,
      'Bucharest;Bucharest;44.4;26.1;23/Cluj-Napoca;Cluj;46.8;23.6;6/Timișoara;Timiș;45.8;21.2;5/Iași;Iași;47.2;27.6;5/Constanța;Constanța;44.2;28.6;4/Brașov;Brașov;45.7;25.6;4',
    ],
  ],
  [
    'BG|Bulgaria|Bulgarian|6|bulgarian:94,turkish:6|orth|0.28',
    [
      2,
      'Sofia;Sofia City;42.7;23.3;15/Plovdiv;Plovdiv;42.1;24.8;5/Varna;Varna;43.2;27.9;4/Burgas;Burgas;42.5;27.5;3',
    ],
  ],
  [
    'GR|Greece|Greek|9|greek:94,albanian:6|orth|0.33',
    [
      2,
      'Athens;Attica;38;23.7;38/Thessaloniki;Central Macedonia;40.6;22.9;11/Patras;Western Greece;38.2;21.7;3/Heraklion;Crete;35.3;25.1;3',
    ],
  ],
  [
    'RS|Serbia|Serbian|6|balkan:100|orth|0.24',
    [1, 'Belgrade;Belgrade;44.8;20.5;17/Novi Sad;Vojvodina;45.3;19.8;5/Niš;Nišava;43.3;21.9;3'],
  ],
  [
    'HR|Croatia|Croatian|4|balkan:100|eu|0.26',
    [
      1,
      'Zagreb;Zagreb;45.8;16;11/Split;Split-Dalmatia;43.5;16.4;4/Rijeka;Primorje-Gorski Kotar;45.3;14.4;2',
    ],
  ],
  [
    'BA|Bosnia and Herzegovina|Bosnian|3.2|balkan:100|orth|0.18',
    [
      1,
      'Sarajevo;Sarajevo;43.9;18.4;6/Banja Luka;Republika Srpska;44.8;17.2;3/Mostar;Herzegovina-Neretva;43.3;17.8;2',
    ],
  ],
  [
    'SI|Slovenia|Slovenian|3.2|balkan:100|eu|0.34',
    [1, 'Ljubljana;Central Slovenia;46.1;14.5;5/Maribor;Drava;46.6;15.6;2'],
  ],
  [
    'AL|Albania|Albanian|3.2|albanian:100|muslW|0.2',
    [1, 'Tirana;Tirana;41.3;19.8;9/Durrës;Durrës;41.3;19.5;3'],
  ],
  [
    'UA|Ukraine|Ukrainian|20|ukrainian:88,russian:12|orth|0.4',
    [
      2,
      'Kyiv;Kyiv;50.5;30.5;34/Kharkiv;Kharkiv;50;36.2;14/Odesa;Odesa;46.5;30.7;11/Lviv;Lviv;49.8;24;9/Dnipro;Dnipropetrovsk;48.5;35;11/Vinnytsia;Vinnytsia;49.2;28.5;4',
    ],
  ],
  [
    'RU|Russia|Russian|38|russian:92,kazakh:8|orth|0.44',
    [
      3,
      'Moscow;Moscow;55.8;37.6;150/Saint Petersburg;Saint Petersburg;59.9;30.3;54/Kazan;Tatarstan;55.8;49.1;13/Rostov-on-Don;Rostov;47.2;39.7;12/Nizhny Novgorod;Nizhny Novgorod;56.3;44;13/Krasnodar;Krasnodar;45;39;11/Murmansk;Murmansk;69;33.1;3',
    ],
    [
      5,
      'Yekaterinburg;Sverdlovsk;56.8;60.6;15/Chelyabinsk;Chelyabinsk;55.2;61.4;12/Ufa;Bashkortostan;54.7;56;11/Perm;Perm;58;56.3;10',
    ],
    [
      7,
      'Novosibirsk;Novosibirsk;55;82.9;16/Krasnoyarsk;Krasnoyarsk;56;92.9;11/Tomsk;Tomsk;56.5;85;5',
    ],
    [10, 'Vladivostok;Primorsky;43.1;131.9;6/Khabarovsk;Khabarovsk;48.5;135.1;6'],
  ],
  [
    'BY|Belarus|Russian|6|russian:100|orth|0.38',
    [3, 'Minsk;Minsk;53.9;27.6;20/Gomel;Gomel;52.4;31;5/Brest;Brest;52.1;23.7;3'],
  ],
  [
    'LT|Lithuania|Lithuanian|3.2|baltic:90,polish:10|eu|0.44',
    [2, 'Vilnius;Vilnius;54.7;25.3;6/Kaunas;Kaunas;54.9;23.9;3/Klaipėda;Klaipėda;55.7;21.1;2'],
  ],
  [
    'LV|Latvia|Latvian|3.2|baltic:76,russian:24|eu|0.4',
    [2, 'Riga;Riga;56.9;24.1;6/Daugavpils;Latgale;55.9;26.5;1/Liepāja;Kurzeme;56.5;21;1'],
  ],
  [
    'EE|Estonia|Estonian|3.2|finnish:78,russian:22|eu|0.42',
    [2, 'Tallinn;Harju;59.4;24.8;5/Tartu;Tartu;58.4;26.7;1'],
  ],
  [
    'GE|Georgia|Georgian|3.4|georgian:100|orth|0.4',
    [4, 'Tbilisi;Tbilisi;41.7;44.8;12/Batumi;Adjara;41.6;41.6;3'],
  ],
  [
    'AM|Armenia|Armenian|3.2|armenian:100|orth|0.3',
    [4, 'Yerevan;Yerevan;40.2;44.5;10/Gyumri;Shirak;40.8;43.8;1'],
  ],
  [
    'AZ|Azerbaijan|Azerbaijani|5|turkish:60,kazakh:40|muslW|0.26',
    [4, 'Baku;Absheron;40.4;49.9;22/Ganja;Ganja;40.7;46.4;3'],
  ],
  [
    'TR|Türkiye|Turkish|44|turkish:97,arabic:3|muslW|0.3',
    [
      3,
      'Istanbul;Istanbul;41;29;155/Ankara;Ankara;39.9;32.9;52/Izmir;Izmir;38.4;27.1;30/Bursa;Bursa;40.2;29.1;20/Antalya;Antalya;36.9;30.7;14/Adana;Adana;37;35.3;18/Gaziantep;Gaziantep;37.1;37.4;17/Trabzon;Trabzon;41;39.7;4/Konya;Konya;37.9;32.5;12',
    ],
  ],
  [
    'IL|Israel|Hebrew|7|hebrew:80,arabic:20|heb|0.48',
    [
      2,
      'Tel Aviv;Tel Aviv;32.1;34.8;27/Jerusalem;Jerusalem;31.8;35.2;10/Haifa;Haifa;32.8;35;8/Beersheba;Southern;31.3;34.8;3',
    ],
  ],
  [
    'LB|Lebanon|Arabic|4|arabic:100|musl|0.36',
    [2, 'Beirut;Beirut;33.9;35.5;14/Tripoli;North;34.4;35.8;4'],
  ],
  [
    'JO|Jordan|Arabic|6|arabic:100|musl|0.34',
    [3, 'Amman;Amman;31.9;35.9;22/Irbid;Irbid;32.6;35.9;8/Aqaba;Aqaba;29.5;35;2'],
  ],
  [
    'SY|Syria|Arabic|6|arabic:100|musl|0.2',
    [3, 'Damascus;Damascus;33.5;36.3;14/Aleppo;Aleppo;36.2;37.2;12/Latakia;Latakia;35.5;35.8;4'],
  ],
  [
    'IQ|Iraq|Arabic|20|arabic:92,persian:8|musl|0.2',
    [
      3,
      'Baghdad;Baghdad;33.3;44.4;42/Basra;Basra;30.5;47.8;10/Erbil;Erbil;36.2;44;9/Mosul;Nineveh;36.3;43.1;9/Najaf;Najaf;32;44.3;5',
    ],
  ],
  [
    'SA|Saudi Arabia|Arabic|22|arabic:92,urdu:5,filipino:3|musl|0.4',
    [
      3,
      'Riyadh;Riyadh;24.7;46.7;50/Jeddah;Makkah;21.5;39.2;34/Dammam;Eastern;26.4;50.1;12/Medina;Medina;24.5;39.6;11/Abha;Asir;18.2;42.5;4',
    ],
  ],
  [
    'AE|United Arab Emirates|Arabic|9|arabic:45,hindi:22,urdu:12,filipino:12,anglo:9|muslW|0.5',
    [4, 'Dubai;Dubai;25.2;55.3;33/Abu Dhabi;Abu Dhabi;24.5;54.4;15/Sharjah;Sharjah;25.3;55.4;16'],
  ],
  ['QA|Qatar|Arabic|3.2|arabic:55,hindi:25,filipino:20|musl|0.4', [3, 'Doha;Doha;25.3;51.5;20']],
  ['KW|Kuwait|Arabic|3.4|arabic:75,hindi:25|musl|0.36', [3, 'Kuwait City;Al Asimah;29.4;48;25']],
  [
    'OM|Oman|Arabic|3.2|arabic:80,hindi:20|musl|0.3',
    [4, 'Muscat;Muscat;23.6;58.4;14/Salalah;Dhofar;17;54.1;3'],
  ],
  [
    'YE|Yemen|Arabic|5|arabic:100|musl|0.1',
    [3, 'Sana’a;Amanat Al Asimah;15.4;44.2;25/Aden;Aden;12.8;45;8'],
  ],
  [
    'IR|Iran|Persian|26|persian:92,turkish:5,arabic:3|irn|0.34',
    [
      3.5,
      'Tehran;Tehran;35.7;51.4;90/Mashhad;Razavi Khorasan;36.3;59.6;30/Isfahan;Isfahan;32.7;51.7;22/Shiraz;Fars;29.6;52.5;17/Tabriz;East Azerbaijan;38.1;46.3;16/Rasht;Gilan;37.3;49.6;7',
    ],
  ],
  [
    'EG|Egypt|Arabic|46|arabic:100|musl|0.24',
    [
      2,
      'Cairo;Cairo;30;31.2;210/Alexandria;Alexandria;31.2;29.9;54/Mansoura;Dakahlia;31;31.4;16/Asyut;Asyut;27.2;31.2;11/Luxor;Luxor;25.7;32.6;9/Aswan;Aswan;24.1;32.9;6/Port Said;Port Said;31.3;32.3;8',
    ],
  ],
  [
    'LY|Libya|Arabic|4|arabic:100|musl|0.25',
    [2, 'Tripoli;Tripoli;32.9;13.2;12/Benghazi;Benghazi;32.1;20.1;7'],
  ],
  [
    'TN|Tunisia|Arabic|7|arabic:100|muslW|0.22',
    [1, 'Tunis;Tunis;36.8;10.2;24/Sfax;Sfax;34.7;10.8;8/Sousse;Sousse;35.8;10.6;6'],
  ],
  [
    'DZ|Algeria|Arabic|18|arabic:100|musl|0.24',
    [
      1,
      'Algiers;Algiers;36.8;3.1;38/Oran;Oran;35.7;-0.6;14/Constantine;Constantine;36.4;6.6;9/Annaba;Annaba;36.9;7.8;5/Ghardaïa;Ghardaïa;32.5;3.7;2',
    ],
  ],
  [
    'MA|Morocco|Arabic|18|arabic:100|muslW|0.2',
    [
      1,
      'Casablanca;Casablanca-Settat;33.6;-7.6;42/Rabat;Rabat-Salé;34;-6.8;20/Marrakesh;Marrakesh-Safi;31.6;-8;13/Fes;Fès-Meknès;34;-5;13/Tangier;Tangier-Tetouan;35.8;-5.8;12/Agadir;Souss-Massa;30.4;-9.6;8',
    ],
  ],
  [
    'SD|Sudan|Arabic|7|arabic:100|musl|0.12',
    [
      2,
      'Khartoum;Khartoum;15.6;32.5;40/Port Sudan;Red Sea;19.6;37.2;4/Kassala;Kassala;15.5;36.4;4',
    ],
  ],
  [
    'NG|Nigeria|English|52|nigerian:70,hausa:30|afr|0.16',
    [
      1,
      'Lagos;Lagos;6.5;3.4;150/Abuja;Federal Capital Territory;9.1;7.4;38/Kano;Kano;12;8.5;41/Ibadan;Oyo;7.4;3.9;37/Port Harcourt;Rivers;4.8;7;34/Benin City;Edo;6.3;5.6;18/Enugu;Enugu;6.5;7.5;9/Kaduna;Kaduna;10.5;7.4;12/Jos;Plateau;9.9;8.9;10',
    ],
  ],
  [
    'GH|Ghana|English|11|ghanaian:100|afr|0.15',
    [
      0,
      'Accra;Greater Accra;5.6;-0.2;27/Kumasi;Ashanti;6.7;-1.6;35/Tamale;Northern;9.4;-0.8;7/Takoradi;Western;4.9;-1.8;9',
    ],
  ],
  [
    'CI|Côte d’Ivoire|French|9|westafrican:100|afr|0.12',
    [
      0,
      'Abidjan;Abidjan;5.3;-4;56/Bouaké;Vallée du Bandama;7.7;-5;8/Yamoussoukro;Yamoussoukro;6.8;-5.3;4',
    ],
  ],
  [
    'SN|Senegal|French|6|westafrican:100|afr|0.12',
    [0, 'Dakar;Dakar;14.7;-17.5;34/Thiès;Thiès;14.8;-16.9;4/Saint-Louis;Saint-Louis;16;-16.5;3'],
  ],
  [
    'ML|Mali|French|4|westafrican:100|afr|0.07',
    [0, 'Bamako;Bamako;12.6;-8;29/Mopti;Mopti;14.5;-4.2;2'],
  ],
  [
    'CM|Cameroon|French|7|westafrican:65,nigerian:35|afr|0.12',
    [1, 'Douala;Littoral;4.1;9.7;38/Yaoundé;Centre;3.9;11.5;40/Bamenda;Northwest;6;10.2;5'],
  ],
  [
    'CD|DR Congo|French|8|centralafrican:100|afr|0.08',
    [1, 'Kinshasa;Kinshasa;-4.3;15.3;90'],
    [2, 'Lubumbashi;Haut-Katanga;-11.7;27.5;20/Goma;North Kivu;-1.7;29.2;8'],
  ],
  [
    'AO|Angola|Portuguese|6|angolan:100|afr|0.1',
    [1, 'Luanda;Luanda;-8.8;13.2;85/Huambo;Huambo;-12.8;15.7;8/Benguela;Benguela;-12.6;13.4;6'],
  ],
  [
    'ET|Ethiopia|Amharic|9|ethiopian:100|orth|0.1',
    [
      3,
      'Addis Ababa;Addis Ababa;9;38.7;54/Dire Dawa;Dire Dawa;9.6;41.9;5/Mekelle;Tigray;13.5;39.5;5/Bahir Dar;Amhara;11.6;37.4;4',
    ],
  ],
  [
    'KE|Kenya|Swahili|14|kenyan:100|afr|0.14',
    [
      3,
      'Nairobi;Nairobi;-1.3;36.8;52/Mombasa;Mombasa;-4;39.7;14/Kisumu;Kisumu;-0.1;34.8;6/Nakuru;Nakuru;-0.3;36.1;5/Eldoret;Uasin Gishu;0.5;35.3;5',
    ],
  ],
  [
    'UG|Uganda|English|6|kenyan:100|afr|0.1',
    [3, 'Kampala;Central;0.3;32.6;36/Gulu;Northern;2.8;32.3;3/Mbarara;Western;-0.6;30.7;3'],
  ],
  [
    'TZ|Tanzania|Swahili|8|kenyan:100|afr|0.08',
    [
      3,
      'Dar es Salaam;Dar es Salaam;-6.8;39.3;70/Dodoma;Dodoma;-6.2;35.7;5/Arusha;Arusha;-3.4;36.7;6/Mwanza;Mwanza;-2.5;32.9;12/Zanzibar City;Zanzibar;-6.2;39.2;6',
    ],
  ],
  [
    'RW|Rwanda|Kinyarwanda|3.2|centralafrican:100|afr|0.1',
    [2, 'Kigali;Kigali;-1.9;30.1;13/Huye;Southern;-2.6;29.7;1'],
  ],
  [
    'ZM|Zambia|English|4|southernafrican:100|afr|0.1',
    [
      2,
      'Lusaka;Lusaka;-15.4;28.3;30/Kitwe;Copperbelt;-12.8;28.2;8/Livingstone;Southern;-17.8;25.9;2',
    ],
  ],
  [
    'ZW|Zimbabwe|English|4.4|southernafrican:100|afr|0.14',
    [2, 'Harare;Harare;-17.8;31.1;21/Bulawayo;Bulawayo;-20.2;28.6;7/Mutare;Manicaland;-19;32.7;2'],
  ],
  [
    'MZ|Mozambique|Portuguese|4|angolan:100|afr|0.06',
    [2, 'Maputo;Maputo;-26;32.6;18/Beira;Sofala;-19.8;34.8;6/Nampula;Nampula;-15.1;39.3;7'],
  ],
  [
    'ZA|South Africa|English|27|southernafrican:70,dutch:11,anglo:12,hindi:7|south|0.2',
    [
      2,
      'Johannesburg;Gauteng;-26.2;28;100/Cape Town;Western Cape;-33.9;18.4;47/Durban;KwaZulu-Natal;-29.9;31;32/Pretoria;Gauteng;-25.7;28.2;27/Gqeberha;Eastern Cape;-34;25.6;12/Bloemfontein;Free State;-29.1;26.2;6',
    ],
  ],
  [
    'MG|Madagascar|Malagasy|3.4|malagasy:100|afr|0.06',
    [3, 'Antananarivo;Analamanga;-18.9;47.5;36/Toamasina;Atsinanana;-18.1;49.4;3'],
  ],
  [
    'IN|India|Hindi|336|hindi:58,southindian:22,bengali:9,punjabi:6,urdu:5|hindu|0.26',
    [
      5.5,
      'Delhi;Delhi;28.6;77.2;320/Mumbai;Maharashtra;19.1;72.9;208/Kolkata;West Bengal;22.6;88.4;150/Bengaluru;Karnataka;13;77.6;130/Chennai;Tamil Nadu;13.1;80.3;114/Hyderabad;Telangana;17.4;78.5;104/Ahmedabad;Gujarat;23;72.6;84/Pune;Maharashtra;18.5;73.9;69/Surat;Gujarat;21.2;72.8;76/Jaipur;Rajasthan;26.9;75.8;41/Lucknow;Uttar Pradesh;26.8;80.9;38/Kanpur;Uttar Pradesh;26.4;80.3;32/Nagpur;Maharashtra;21.1;79.1;29/Indore;Madhya Pradesh;22.7;75.9;32/Bhopal;Madhya Pradesh;23.3;77.4;25/Patna;Bihar;25.6;85.1;25/Kochi;Kerala;9.9;76.3;32/Coimbatore;Tamil Nadu;11;77;29/Visakhapatnam;Andhra Pradesh;17.7;83.2;23/Chandigarh;Chandigarh;30.7;76.8;12/Guwahati;Assam;26.1;91.7;11/Thiruvananthapuram;Kerala;8.5;76.9;27/Varanasi;Uttar Pradesh;25.3;83;17/Amritsar;Punjab;31.6;74.9;14/Srinagar;Jammu and Kashmir;34.1;74.8;16/Panaji;Goa;15.5;73.8;5',
    ],
  ],
  [
    'PK|Pakistan|Urdu|52|urdu:92,punjabi:8|muslW|0.14',
    [
      5,
      'Karachi;Sindh;24.9;67;165/Lahore;Punjab;31.5;74.3;130/Faisalabad;Punjab;31.4;73.1;36/Rawalpindi;Punjab;33.6;73.1;24/Islamabad;Islamabad;33.7;73.1;12/Peshawar;Khyber Pakhtunkhwa;34;71.6;23/Multan;Punjab;30.2;71.5;21/Quetta;Balochistan;30.2;67;11',
    ],
  ],
  [
    'BD|Bangladesh|Bengali|50|bengaliM:90,bengali:10|musl|0.14',
    [
      6,
      'Dhaka;Dhaka;23.8;90.4;220/Chittagong;Chittagong;22.4;91.8;53/Khulna;Khulna;22.8;89.6;10/Rajshahi;Rajshahi;24.4;88.6;9/Sylhet;Sylhet;24.9;91.9;9',
    ],
  ],
  [
    'LK|Sri Lanka|Sinhala|9|sinhala:80,southindian:20|budd|0.12',
    [
      5.5,
      'Colombo;Western;6.9;79.9;27/Kandy;Central;7.3;80.6;6/Galle;Southern;6;80.2;4/Jaffna;Northern;9.7;80;3',
    ],
  ],
  [
    'NP|Nepal|Nepali|10|nepali:100|hindu|0.12',
    [
      5.75,
      'Kathmandu;Bagmati;27.7;85.3;30/Pokhara;Gandaki;28.2;84;10/Biratnagar;Koshi;26.5;87.3;5',
    ],
  ],
  [
    'AF|Afghanistan|Dari|4|persian:70,urdu:30|musl|0.06',
    [4.5, 'Kabul;Kabul;34.5;69.2;46/Herat;Herat;34.3;62.2;6/Mazar-i-Sharif;Balkh;36.7;67.1;5'],
  ],
  [
    'KZ|Kazakhstan|Kazakh|9|kazakh:75,russian:25|muslW|0.4',
    [
      5,
      'Almaty;Almaty;43.2;76.9;22/Astana;Astana;51.2;71.4;14/Shymkent;Shymkent;42.3;69.6;12/Aktobe;Aktobe;50.3;57.2;5',
    ],
  ],
  [
    'UZ|Uzbekistan|Uzbek|9|kazakh:100|muslW|0.16',
    [5, 'Tashkent;Tashkent;41.3;69.2;29/Samarkand;Samarkand;39.7;67;6/Bukhara;Bukhara;39.8;64.4;3'],
  ],
  [
    'MN|Mongolia|Mongolian|3.2|mongolian:100|china|0.34',
    [8, 'Ulaanbaatar;Ulaanbaatar;47.9;106.9;16/Erdenet;Orkhon;49;104;1'],
  ],
  [
    'CN|China|Chinese|64|chinese:100|china|0.22',
    [
      8,
      'Shanghai;Shanghai;31.2;121.5;150/Beijing;Beijing;39.9;116.4;140/Guangzhou;Guangdong;23.1;113.3;95/Shenzhen;Guangdong;22.5;114.1;90/Chengdu;Sichuan;30.6;104.1;80/Chongqing;Chongqing;29.6;106.6;75/Wuhan;Hubei;30.6;114.3;60/Hangzhou;Zhejiang;30.3;120.2;55/Xi’an;Shaanxi;34.3;108.9;55/Nanjing;Jiangsu;32.1;118.8;45/Harbin;Heilongjiang;45.8;126.6;35/Kunming;Yunnan;25;102.7;30/Qingdao;Shandong;36.1;120.4;32/Xiamen;Fujian;24.5;118.1;22/Ürümqi;Xinjiang;43.8;87.6;15/Lhasa;Tibet;29.7;91.1;4',
    ],
  ],
  [
    'HK|Hong Kong|Chinese|6|chinese:92,anglo:4,filipino:4|china|0.42',
    [8, 'Hong Kong;Hong Kong Island;22.3;114.2;40/Sha Tin;New Territories;22.4;114.2;14'],
  ],
  [
    'TW|Taiwan|Chinese|19|chinese:100|china|0.46',
    [
      8,
      'Taipei;Taipei;25;121.5;70/Taichung;Taichung;24.1;120.7;28/Kaohsiung;Kaohsiung;22.6;120.3;28/Tainan;Tainan;23;120.2;18/Hualien;Hualien;24;121.6;3',
    ],
  ],
  [
    'JP|Japan|Japanese|46|japanese:98,korean:1,chinese:1|japan|0.5',
    [
      9,
      'Tokyo;Tokyo;35.7;139.7;370/Osaka;Osaka;34.7;135.5;190/Nagoya;Aichi;35.2;136.9;90/Fukuoka;Fukuoka;33.6;130.4;50/Sapporo;Hokkaido;43.1;141.4;26/Sendai;Miyagi;38.3;140.9;22/Hiroshima;Hiroshima;34.4;132.5;20/Kyoto;Kyoto;35;135.8;24/Kanazawa;Ishikawa;36.6;136.7;7/Kagoshima;Kagoshima;31.6;130.6;8/Naha;Okinawa;26.2;127.7;8/Niigata;Niigata;37.9;139;9',
    ],
  ],
  [
    'KR|South Korea|Korean|22|korean:100|china|0.52',
    [
      9,
      'Seoul;Seoul;37.6;127;240/Busan;Busan;35.2;129.1;34/Incheon;Incheon;37.5;126.7;29/Daegu;Daegu;35.9;128.6;24/Daejeon;Daejeon;36.4;127.4;15/Gwangju;Gwangju;35.2;126.9;14/Jeju City;Jeju;33.5;126.5;5',
    ],
  ],
  [
    'VN|Vietnam|Vietnamese|66|vietnamese:100|china|0.16',
    [
      7,
      'Ho Chi Minh City;Ho Chi Minh City;10.8;106.7;140/Hanoi;Hanoi;21;105.9;110/Da Nang;Da Nang;16.1;108.2;14/Hai Phong;Hai Phong;20.9;106.7;20/Cần Thơ;Cần Thơ;10;105.8;13/Huế;Thừa Thiên Huế;16.5;107.6;7/Nha Trang;Khánh Hòa;12.2;109.2;6/Da Lat;Lâm Đồng;11.9;108.4;4',
    ],
  ],
  [
    'TH|Thailand|Thai|46|thai:97,chinese:3|budd|0.24',
    [
      7,
      'Bangkok;Bangkok;13.8;100.5;170/Chiang Mai;Chiang Mai;18.8;99;18/Nakhon Ratchasima;Nakhon Ratchasima;15;102.1;14/Khon Kaen;Khon Kaen;16.4;102.8;12/Hat Yai;Songkhla;7;100.5;11/Phuket;Phuket;7.9;98.4;9/Udon Thani;Udon Thani;17.4;102.8;9',
    ],
  ],
  [
    'KH|Cambodia|Khmer|10|khmer:100|budd|0.08',
    [
      7,
      'Phnom Penh;Phnom Penh;11.6;104.9;22/Siem Reap;Siem Reap;13.4;103.9;5/Battambang;Battambang;13.1;103.2;3',
    ],
  ],
  [
    'LA|Laos|Lao|3.4|thai:100|budd|0.1',
    [7, 'Vientiane;Vientiane;18;102.6;8/Luang Prabang;Luang Prabang;19.9;102.1;1'],
  ],
  [
    'MM|Myanmar|Burmese|18|burmese:100|budd|0.1',
    [
      6.5,
      'Yangon;Yangon;16.8;96.2;54/Mandalay;Mandalay;22;96.1;15/Naypyidaw;Naypyidaw;19.8;96.1;7',
    ],
  ],
  [
    'MY|Malaysia|Malay|23|malay:64,chinese:24,southindian:12|muslW|0.24',
    [
      8,
      'Kuala Lumpur;Kuala Lumpur;3.1;101.7;80/George Town;Penang;5.4;100.3;26/Johor Bahru;Johor;1.5;103.7;18/Ipoh;Perak;4.6;101.1;9/Kota Kinabalu;Sabah;6;116.1;7/Kuching;Sarawak;1.6;110.3;7',
    ],
  ],
  [
    'SG|Singapore|English|5|chinese:74,malay:14,southindian:9,anglo:3|china|0.55',
    [8, 'Singapore;Central Region;1.3;103.8;30/Tampines;East Region;1.35;103.94;8'],
  ],
  [
    'ID|Indonesia|Indonesian|124|indonesian:92,chinese:4,arabic:4|muslW|0.13',
    [
      7,
      'Jakarta;Jakarta;-6.2;106.8;310/Surabaya;East Java;-7.3;112.7;65/Bandung;West Java;-6.9;107.6;60/Medan;North Sumatra;3.6;98.7;40/Semarang;Central Java;-7;110.4;30/Yogyakarta;Yogyakarta;-7.8;110.4;32/Palembang;South Sumatra;-3;104.8;18/Malang;East Java;-8;112.6;17/Padang;West Sumatra;-0.9;100.4;11/Pontianak;West Kalimantan;0;109.3;7',
    ],
    [
      8,
      'Makassar;South Sulawesi;-5.1;119.4;17/Denpasar;Bali;-8.7;115.2;16/Balikpapan;East Kalimantan;-1.3;116.8;8/Manado;North Sulawesi;1.5;124.8;5',
    ],
    [9, 'Jayapura;Papua;-2.5;140.7;4/Ambon;Maluku;-3.7;128.2;4'],
  ],
  [
    'PH|Philippines|Filipino|80|filipino:97,chinese:3|phil|0.26',
    [
      8,
      'Manila;Metro Manila;14.6;121;250/Cebu City;Cebu;10.3;123.9;54/Davao City;Davao del Sur;7.1;125.6;34/Iloilo City;Iloilo;10.7;122.6;13/Baguio;Benguet;16.4;120.6;8/Cagayan de Oro;Misamis Oriental;8.5;124.6;14/Zamboanga City;Zamboanga;6.9;122.1;14/Bacolod;Negros Occidental;10.7;123;12/Puerto Princesa;Palawan;9.7;118.7;5',
    ],
  ],
  [
    'AU|Australia|English|19|anglo:64,irish:8,italian:6,greek:3,chinese:7,hindi:5,vietnamese:3,arabic:4|south|0.48',
    [
      10,
      'Sydney;New South Wales;-33.9;151.2;53/Melbourne;Victoria;-37.8;145;51/Brisbane;Queensland;-27.5;153;26/Canberra;Australian Capital Territory;-35.3;149.1;5/Newcastle;New South Wales;-32.9;151.8;5/Hobart;Tasmania;-42.9;147.3;3/Cairns;Queensland;-16.9;145.8;3',
    ],
    [
      9.5,
      'Adelaide;South Australia;-34.9;138.6;14/Darwin;Northern Territory;-12.5;130.8;2/Alice Springs;Northern Territory;-23.7;133.9;1',
    ],
    [8, 'Perth;Western Australia;-32;115.9;22/Broome;Western Australia;-18;122.2;1'],
  ],
  [
    'NZ|New Zealand|English|4.4|anglo:66,polynesian:22,chinese:7,hindi:5|south|0.42',
    [
      12,
      'Auckland;Auckland;-36.8;174.8;17/Wellington;Wellington;-41.3;174.8;5/Christchurch;Canterbury;-43.5;172.6;5/Dunedin;Otago;-45.9;170.5;2/Hamilton;Waikato;-37.8;175.3;3',
    ],
  ],
  [
    'FJ|Fiji|English|3.2|polynesian:60,hindi:40|south|0.12',
    [12, 'Suva;Central;-18.1;178.4;4/Nadi;Western;-17.8;177.4;2'],
  ],
  [
    'PG|Papua New Guinea|Tok Pisin|3.2|papuan:100|south|0.05',
    [10, 'Port Moresby;National Capital;-9.5;147.2;8/Lae;Morobe;-6.7;147;3'],
  ],
]
