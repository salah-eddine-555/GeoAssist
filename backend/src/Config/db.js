import mongoose from 'mongoose';


let connection = null;

const ConnectDB = async() => {
    // console.log("connextion function");
    if(connection){
        console.log('la connexion deja se fait')
        return  connection;
    }

    try{    
        connection = await mongoose.connect(process.env.MONGO_URI);

        console.log('la connexion et reussit ')
        return connection;
    }catch(err){
        console.log('Erruer au niveau de connexion dabatabse ', err.message);
        throw err;
    }
}
export default ConnectDB;