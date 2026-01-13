import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import UserCard from '../components/UserCard';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getUsers();
  }, []);

  const getUsers = async () => {
    try {
      const response = await axios.get('http://localhost:3000/users'); 
      setUsers(response.data);
    } catch (error) {
      console.error("Error al obtener usuarios", error);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("¿Estás seguro de eliminar este usuario?")) { 
      try {
        await axios.delete(`http://localhost:3000/users/${id}`); 
        getUsers(); 
        alert("Usuario eliminado con éxito"); 
      } catch (error) {
        alert("Error al eliminar");
      }
    }
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Gestión de Usuarios</h2>
        <button 
          onClick={() => navigate('/add-user')} 
          className="btn btn-success btn-lg"
        >
          Agregar Usuario
        </button>
      </div>

      <div className="row">
        {users.map((user: any) => (
          <div className="col-md-4" key={user.id}>
            <UserCard user={user} onDelete={handleDelete} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;


//Componente padre

    // • Usar map() para listar usuarios obtenidos desde JSON Server o Supabase.
    // • Manejar la comunicación padre-hijo e hijo-padre con props y callbacks.
    // - usar useState y useEffect para obtener los datos de JSON Server o Supabase.
    // Debes usar la función .map() para renderizar múltiples UserCard.
    // Debe tener el botón Verde de "Agregar Usuario" que redirija a /add-user.