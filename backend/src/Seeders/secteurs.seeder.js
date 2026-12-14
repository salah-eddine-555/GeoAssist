
import fs from 'node:fs';
import mongoose from 'mongoose';

import Secteur from '../Models/Secteur.js';
import connectDB from '../config/db.js';

// 1. Lire le fichier GeoJSON
const geojson = JSON.parse(
  fs.readFileSync(
    new URL('../data/marrakech-safi.geojson', import.meta.url),
    'utf8'
  )
);

// 2. Vérifier le GeoJSON
if (geojson.type !== 'FeatureCollection') {
  throw new Error('Le fichier GeoJSON doit être une FeatureCollection');
}

// 3. Transformer chaque commune en document Secteur
const secteurs = geojson.features.map((feature) => {
  const { properties, geometry } = feature;

  if (!properties?.code || !properties?.name) {
    throw new Error('Une commune ne possède pas de code ou de nom');
  }

  if (
    !geometry ||
    !['Polygon', 'MultiPolygon'].includes(geometry.type)
  ) {
    throw new Error(
      `Géométrie invalide pour la commune ${properties.name}`
    );
  }

  return {
    code: properties.code,
    label: properties.name,
    zone: {
      type: geometry.type,
      coordinates: geometry.coordinates
    },
    active: true
  };
});

// 4. Seeder la collection
const seedSecteurs = async () => {
  try {
    await connectDB();

    const operations = secteurs.map((secteur) => ({
      updateOne: {
        filter: { code: secteur.code },
        update: {
          $set: {
            label: secteur.label,
            zone: secteur.zone
          },
          $setOnInsert: {
            active: true
          }
        },
        upsert: true
      }
    }));

    const result = await Secteur.bulkWrite(operations);

    console.log('Seeder Secteurs terminé !');
    console.log('Communes traitées:', secteurs.length);
    console.log('Documents ajoutés:', result.upsertedCount);
    console.log('Documents modifiés:', result.modifiedCount);

  } catch (error) {
    console.error('Erreur Seeder:', error);
  } finally {
    await mongoose.disconnect();
  }
};

seedSecteurs();
