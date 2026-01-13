import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

interface UserFormData {
  nombre: string;
  correo: string;
  edad: number;
}

const UserForm = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();
  
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<UserFormData>();

  useEffect(() => {
    if (id) {
      axios.get(`http://localhost:3000/users/${id}`)
        .then(res => {
          setValue('nombre', res.data.nombre);
          setValue('correo', res.data.correo);
          setValue('edad', res.data.edad);
        });
    }
  }, [id, setValue]);

  const onSubmit = async (data: UserFormData) => {
    try {
      if (id) {
        await axios.put(`http://localhost:3000/users/${id}`, data);
        alert("¡Usuario actualizado con éxito!"); 
      } else {
        await axios.post('http://localhost:3000/users', data);
        alert("¡Usuario creado con éxito!"); 
      }
      navigate('/'); 
    } catch (error) {
      alert("Error al procesar la solicitud");
    }
  };

  return (
    <div className="card p-4 shadow-sm mx-auto" style={{ maxWidth: '500px' }}>
      <h2>{id ? 'Editar Usuario' : 'Nuevo Usuario'}</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        
        <div className="mb-3">
          <label className="form-label">Nombre</label>
          <input 
            type="text" 
            className={`form-control ${errors.nombre ? 'is-invalid' : ''}`}
            {...register("nombre", { required: "El nombre es obligatorio" })} 
          />
          {errors.nombre && <div className="invalid-feedback">{errors.nombre.message}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label">Correo Electrónico</label>
          <input 
            type="email" 
            className={`form-control ${errors.correo ? 'is-invalid' : ''}`}
            {...register("correo", { 
              required: "El correo es obligatorio",
              pattern: { value: /^\S+@\S+$/i, message: "Email no válido" }
            })} 
          />
          {errors.correo && <div className="invalid-feedback">{errors.correo.message}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label">Edad</label>
          <input 
            type="number" 
            className={`form-control ${errors.edad ? 'is-invalid' : ''}`}
            {...register("edad", { required: "La edad es obligatoria", min: 1 })} 
          />
          {errors.edad && <div className="invalid-feedback">{errors.edad.message}</div>}
        </div>

        <button type="submit" className="btn btn-primary w-100">
          {id ? 'Guardar Cambios' : 'Registrar Usuario'}
        </button>
        <button type="button" className="btn btn-link w-100 mt-2" onClick={() => navigate('/')}>
          Cancelar
        </button>
      </form>
    </div>
  );
};

export default UserForm;

    // • Implementar un formulario para agregar nuevos usuarios con los siguientes campos:
    //     ◦ Nombre (InputText)
    //     ◦ Correo (InputEmail)
    //     ◦ Edad (NumberInput)
    // • Configurar validaciones con react-hook-form o Yup.
    // • Enviar datos del formulario a JSON Server o Supabase mediante axios.
    // UserForm.tsx: Implementar el formulario con campos de Nombre, Correo y Edad.