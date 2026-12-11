import {useAuth} from '../hooks/useAuth';
import {Navigate} from 'react-router-dom';

export default function ProtectedRoute({allowedRoles, children}){

    const {user, isAuthenticated, isLoading} = useAuth();

    if(isLoading){
        return <p>chargement...</p>
    }

    if(!isAuthenticated){
        return <Navigate to="/login" replace />
    }
    if(!allowedRoles.includes(user.role)){
        return <Navigate to="/unauthorized" replace />
    }

    return <>{children}</>
    

}