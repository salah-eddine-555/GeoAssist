import bycrypt from 'bcryptjs';


export const comparePassword = async(password, hashPassword) => {
    try{
        return await bycrypt.compare(password, hashPassword);
    }catch(err){
        console.log(err.message);
    }
}