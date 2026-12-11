import { useForm } from 'react-hook-form';
import {login as loginService} from '../../services/auth.service';
import { useAuth } from '../../hooks/useAuth';
import {useNavigate} from 'react-router-dom';

export default function Login(){

    const {register, handleSubmit, formState: {errors}} = useForm();
    const {setUser} = useAuth();
    const navigate  = useNavigate();
    const onSubmit = async(data) => {
      
        try{
            const res = await loginService(data);
            console.log(res);
            setUser(res);

            if(res.role === 'client'){
                navigate("/client")
            }else if(res.role === 'technicien'){
                navigate("/technicien")
            }
            
        }catch(err){
         
            console.log(err.message )
        }
    }

    return (
        <>
            <h2>Login</h2>
            <div>

                <form action="" onSubmit={handleSubmit(onSubmit)}>
                    <div>
                        <label htmlFor="email">Email : </label>
                        <input {...register("email", {
                            required: "email est oblegatoire",
                            pattern: {value: /^\S+@\S+\.\S+$/, message: 'email invalide !'}
                        })}/>
                        <p>{errors.email?.message}</p>
                    </div>
                    <div>
                        <label htmlFor="password">Password :</label>
                        <input type="password" id="password"  {...register('password', {
                            required : 'password est oblegatoire',
                            minLength: {
                                value: 6,
                                message: 'le password doit avoir minimum 6 caracteres'
                            }
                        })}/>
                        <p>{errors.password?.message}</p>
                    </div>
                    <div>
                        <button type="submit">connexion</button>
                    </div>
                   
                </form>
            </div>
        </>
    )
}