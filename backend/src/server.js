import dotenv from 'dotenv';
import path from 'path'

dotenv.config({
    path: path.resolve(process.cwd(), '../.env')
});

import ConnectDB from './Config/db.js';
import app from './app.js';


const PORT = process.env.PORT || 3000;

const start = async() => {
    // console.log('teste');
    try{
        await ConnectDB();
        app.listen(PORT, () => {
            console.log(`Serveur running on port ${PORT}`);
        })
    }catch(err){
        console.log('erreur de demarage du serveur ', err.message)
    }
}

start();