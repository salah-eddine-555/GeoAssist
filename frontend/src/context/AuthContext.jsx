import {useState, useEffect,  createContext} from 'react';
import {getMe, logout as logoutService} from '../services/auth.service.js';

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

    return (
        <AuthContext.Provider value={{user, setUser, logout, isLoading,  isAuthenticated: !!user}}>
            {children}
        </AuthContext.Provider>
      
    )
}