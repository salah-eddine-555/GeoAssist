
import fs from 'node:fs';
import { feature } from 'topojson-client';

// Lire le fichier TopoJSON
const topology = JSON.parse(
    fs.readFileSync('./data/marrakech-safi.topojson', 'utf8')
);

// Récupérer les communes et convertir en GeoJSON
const geojson = feature(
    topology,
    topology.objects.communes
);

// Enregistrer le résultat
fs.writeFileSync(
    './data/marrakech-safi.geojson',
    JSON.stringify(geojson, null, 2)
);

console.log('Conversion TopoJSON vers GeoJSON réussie !');
