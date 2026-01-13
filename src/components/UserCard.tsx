import { Link } from 'react-router-dom';

interface User {
  id: number;
  nombre: string;
  correo: string;
  edad: number;
}

interface Props {
  user: User;
  onDelete: (id: number) => void; 
}

const UserCard = ({ user, onDelete }: Props) => {
  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">
        <h5 className="card-title">{user.nombre}</h5>
        <p className="card-text">
          <strong>Correo:</strong> {user.correo} <br />
          <strong>Edad:</strong> {user.edad}
        </p>
        <Link to={`/edit-user/${user.id}`} className="btn btn-warning btn-md me-2">
          Editar
        </Link>
        <button 
          onClick={() => onDelete(user.id)} 
          className="btn btn-outline-danger btn-md"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
};

export default UserCard;

//Componente hijo
//Este componente debe recibir los datos del usuario mediante props.
    // • Manejar la comunicación padre-hijo e hijo-padre con props y callbacks.
    // usar la función .map() para renderizar múltiples UserCard
    // Debe incluir los botones de Editar (amarillo) y Eliminar (rojo con borde).