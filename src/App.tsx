import './App.css'
import { Routes, Route } from 'react-router-dom';
import UserList from './pages/UserList';
import UserForm from './pages/UserForm';

function App() {
  return (
    <div className="container mt-4">
      <Routes>
        {/* Ruta principal: Listar usuarios */}
        <Route path="/" element={<UserList />} />
        
        {/* Ruta para agregar: Formulario */}
        <Route path="/add-user" element={<UserForm />} />
        
        {/* Ruta para editar (usando ID dinámico) */}
        <Route path="/edit-user/:id" element={<UserForm />} />
        
        {/* Manejo de error 404 */}
        <Route path="*" element={<h2 className="text-center">404 - No encontrado</h2>} />
      </Routes>
    </div>
  );
}

export default App;