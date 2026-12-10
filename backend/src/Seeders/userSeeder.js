    import dotenv from 'dotenv';
    import path from 'path'
    
    dotenv.config({
        path: path.resolve(process.cwd(), '../.env')
    });
    
    import mongoose from 'mongoose';
    import bcrypt from 'bcrypt';
    import ConnectDB  from '../Config/db.js';
    import User from '../Models/User.js';



    const userSeeder  = async() => {

        try{
            console.log('seeder');
            await ConnectDB();
            const users = [
                {
                    firstname: 'Ahmed',
                    lastname: 'Client',
                    email: 'ahmed@gmail.com',
                    password: 'Client123456',
                    role: 'client'
                },
                {
                    firstname: 'Youssef',
                    lastname: 'Technicien',
                    email: 'youssef@gmail.com',
                    password: 'Technicien123456',
                    role: 'technicien'
                }
            ];

            for(const user of users){
                const existingUser = await User.findOne({
                    email: user.email
                })

                if(existingUser){
                    console.log(`user ${user.email} deja existe dans note base de donnee`);
                    continue;
                }
                const hashPassword = await bcrypt.hash(user.password, 12);

                const newUser = new User({
                    ...user,
                    password: hashPassword,
                    disponibilitie: user.role === 'technicien'? false : undefined
                });
                await newUser.save()
                console.log("user create succfullty");
            }

            console.log('Sedding success');
        
        }catch(err){
            console.log('error seeder users', err);

        }finally {
            await mongoose.disconnect();
        }
}

userSeeder();