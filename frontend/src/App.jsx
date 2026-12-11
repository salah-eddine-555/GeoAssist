import Login from './components/Auth/Login.jsx';
import { AuthProvider } from './context/AuthContext';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Client from './components/Client/Client.jsx';
import Technicien from './components/Technicien/Technicien.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';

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
                    } />

               
                    <Route path="/technicien" element={
                            <ProtectedRoute allowedRoles={['technicien']}>
                                <Technicien />
                            </ProtectedRoute>
                    } />

                
                    <Route path="/" element={<Navigate to="/login" replace />} />

                </Routes>

            </AuthProvider>

        </BrowserRouter>
  )
}

export default App
