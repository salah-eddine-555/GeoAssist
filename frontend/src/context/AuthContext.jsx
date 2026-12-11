import {useState, useEffect,  createContext} from 'react';
import {getMe, login as loginRequest, logout as logoutService, updatePositionTech} from '../services/auth.service.js';
import { getCurrentLocation } from '../services/geolocation.service.js';

export const AuthContext  = createContext(null);

export function AuthProvider({children}){

    const [user, setUser] = useState(null)
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await getMe();
                setUser(res.data);

            } catch (error) {
                setUser(null);
            } finally {

                setIsLoading(false);

            }
        };
        checkAuth();
    }, []);

    const logout = async () => {
        await logoutService();

        setUser(null);
    };

    const login  = async (data) => {
        const   user = await loginRequest(data);
        console.log(user.role);
        setUser(user);

        if(user.role === 'technicien'){
            try{
                console.log('sss', user);
                const location = await getCurrentLocation();
                await updatePositionTech(location);

                console.log("position de technicien est engregistere");
            }catch(err){
                console.log('Erreur  geolocalisatoin : ', err.message)
            }
        }

        return user;
    }

    return (
        <AuthContext.Provider value={{user, setUser, login, logout, isLoading,  isAuthenticated: !!user}}>
            {children}
        </AuthContext.Provider>
      
    )
}