import Login from './components/Auth/Login.jsx';
import { AuthProvider } from './context/AuthContext';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Client from './components/Client/Client.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';
import SiteMap from './components/Client/SiteMap.jsx';
import Intervention from './components/Client/Intervention.jsx';
import DetailIntervention from './components/Client/DetailIntervention.jsx';

import Technicien from './components/Technicien/Technicien.jsx';
import TechnicienMap from './components/Technicien/TechnicienMap.jsx';
import Mission from './components/Technicien/Mission.jsx';

function App() {
  

  return (
<BrowserRouter>

            <AuthProvider>

                    <Routes>
                        <Route path="/login" element={<Login />} />

                        <Route path="/client" element={
                        <ProtectedRoute allowedRoles={['client']}>
                            <Client />  
                        </ProtectedRoute>
                        }>
                            <Route path="map/sites" element={<SiteMap />} />
                            <Route path="interventions" element={<Intervention />} />
                             <Route path="interventions/:id" element={<DetailIntervention />}/>

                        </Route>

                
                    <Route path="/technicien" element={
                            <ProtectedRoute allowedRoles={['technicien']}>
                                <Technicien />
                            </ProtectedRoute>
                    } >
                            <Route path="map" element={<TechnicienMap />} />
                            <Route path="interventions" element={<Mission />} />
                            
                    </Route>

                
                    <Route path="/" element={<Navigate to="/login" replace />} />

                </Routes>

            </AuthProvider>

        </BrowserRouter>
  )
}

export default App
