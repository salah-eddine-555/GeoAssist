
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({
    path: path.resolve(process.cwd(), '../.env')
});

import mongoose from 'mongoose';
import ConnectDB from '../Config/db.js';
import Secteur from '../Models/Secteur.js';


const secteurSeeder = async () => {

    try {
        console.log('Starting secteur seeder...');

        // 1. Connexion à la base de données
        await ConnectDB();

        // 2. Liste des secteurs
        const secteurs = [
            {
                code: 'NORD',
                label: 'Secteur Nord',
                active: true
            },
            {
                code: 'SUD',
                label: 'Secteur Sud',
                active: true
            },
            {
                code: 'EST',
                label: 'Secteur Est',
                active: true
            },
            {
                code: 'OUEST',
                label: 'Secteur Ouest',
                active: false
            },
            {
                code: 'CENTRE',
                label: 'Secteur Centre',
                active: true
            }
        ];

        // 3. Parcourir les secteurs
        for (const secteur of secteurs) {

            // 4. Vérifier si le secteur existe déjà
            const existingSecteur = await Secteur.findOne({
                code: secteur.code
            });

            if (existingSecteur) {
                console.log(
                    `Secteur ${secteur.code} existe déjà dans notre base de données`
                );
                continue;
            }

            // 5. Créer le nouveau secteur
            const newSecteur = new Secteur({
                ...secteur
            });

            await newSecteur.save();
            console.log('seeding success');
        }

        console.log('Seeding secteurs completed successfully');

    } catch (err) {
        console.log('Error seeder secteurs:', err);

    } finally {
        await mongoose.disconnect();

    }
};

secteurSeeder();
