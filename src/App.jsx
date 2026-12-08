import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import AuthProvider from './context/AuthProvider'
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute'

import Inicio from './pages/Inicio/Inicio'
import Login from './pages/Login/Login'
import Cadastro from './pages/Cadastro/Cadastro'
import Agenda from './pages/Agenda/Agenda'
import Servicos from './pages/Servicos/Servicos'
import Agendamento from './pages/Agendamento/Agendamento'
import Perfil from './pages/Perfil/Perfil'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="/servicos" element={<Servicos />} />

          <Route
            path="/agenda"
            element={
              <ProtectedRoute>
                <Agenda />
              </ProtectedRoute>
            }
          />
          <Route
            path="/agendamento"
            element={
              <ProtectedRoute>
                <Agendamento />
              </ProtectedRoute>
            }
          />
          <Route
            path="/perfil"
            element={
              <ProtectedRoute>
                <Perfil />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
