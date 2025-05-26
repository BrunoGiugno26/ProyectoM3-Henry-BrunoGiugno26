// front/vite-project/src/views/Register/Register.jsx
import { useState } from 'react'; // Solo importamos useState, ya no React
import axios from 'axios';

const Register = () => {
  // Estado para almacenar los valores de los inputs
const [userData, setUserData] = useState({
    name: '',
    email: '',
    birthdate: '',
    nDni: '', // Se maneja como string inicialmente para el input
    username: '',
    password: '',
});

  // Estado para almacenar los errores de validación
const [errors, setErrors] = useState({
    name: '',
    email: '',
    birthdate: '',
    nDni: '',
    username: '',
    password: '',
});

  // Función de validación simplificada
const validate = (input) => {
    let newErrors = {};

    // Validación general: campo requerido
    for (const key in input) {
    if (typeof input[key] === 'string' && input[key].trim() === '') {
        newErrors[key] = `El campo ${key} es requerido`;
    }
    }

    //Validacion especifica para name

    if(input.name.length <3){
        newErrors.name = "El nombre debe tener al menos 3 caracteres"
    }

    if(!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(input.name)){
        newErrors.name = "El nombre solo puede contener letras y espacios"
    }

    // Validación específica para email (formato)
    if (input.email && !/\S+@\S+\.\S+/.test(input.email)) {
    newErrors.email = 'Formato de email inválido';
    }
    // Validación específica para el cumpleaños

    if (input.birthdate) {
    const birthDate = new Date(input.birthdate);
    const today = new Date();
    const minAgeDate = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
    const earliestAllowedDate = new Date('1920-01-01'); // La fecha más antigua permitida


    if (birthDate > today) {
        newErrors.birthdate = 'La fecha de nacimiento no puede ser en el futuro';
    } else if (birthDate > minAgeDate) {
        newErrors.birthdate = 'Debes ser mayor de 18 años para registrarte';
    }else if (birthDate < earliestAllowedDate) {
                newErrors.birthdate = 'El año de nacimiento no puede ser anterior a 1920';
            }
}

    // Validación específica para nDni (que sea numérico)
    // El backend espera un número (integer), el input envía un string.
    if (input.nDni && isNaN(Number(input.nDni))) { // Convertir a número para validar
    newErrors.nDni = 'El DNI debe ser un número';
    }

    if (input.nDni && input.nDni.trim() !== '') {
    if (isNaN(Number(input.nDni))) {
        newErrors.nDni = 'El DNI debe ser un número';
    } else if (input.nDni.length < 7 || input.nDni.length > 8) {
        newErrors.nDni = 'El DNI debe tener entre 7 y 8 dígitos';
    }
}

    // Validación específica para password(que sea mas de 5 caracteres)
    if(input.password && input.password.length <5){
        newErrors.password = "La contraseña debe tener al menos 5 caracteres"
    }

    setErrors(newErrors);
    // Retorna true si NO hay ningún error (todas las propiedades de newErrors son cadenas vacías)
    return Object.values(newErrors).every(error => error === '');
};

  // Manejador de cambios para los inputs
const handleChange = (event) => {
    const { name, value } = event.target;
    const newUserData = {
    ...userData,
    [name]: value,
    };
    setUserData(newUserData);
    validate(newUserData); // Validar cada vez que un input cambia
};

  // Manejador para el envío del formulario
const handleSubmit = async (event) => {
    event.preventDefault(); // Evitar el comportamiento por defecto de recargar la página

    const isValid = validate(userData); // Validar todos los campos antes de enviar

    if (isValid) {
      // **MEJORA CLAVE AQUÍ PARA nDni:**
      // Asegurarse de que nDni sea un número válido antes de enviar al backend
    const dniAsNumber = Number(userData.nDni);

      // Si por alguna razón el DNI no es un número válido después de la validación del frontend,
      // lo detectamos y detenemos el envío.
    if (isNaN(dniAsNumber)) {
        alert('Error interno: El DNI no pudo convertirse a un número válido. Por favor, revisa el campo.');
        console.error('Error de conversión: nDni no es un número válido al intentar enviar:', userData.nDni);
        return; // Detener el envío del formulario.
    }

    try {
        // Prepara los datos a enviar, asegurando que nDni es un número
        const dataToSend = {
        ...userData,
          nDni: dniAsNumber, // Envía el DNI como un número
        };

        // Realizar la petición POST al servidor
        const response = await axios.post('http://localhost:3000/users/register', dataToSend);

        console.log('Registro exitoso:', response.data);
        alert('¡Registro exitoso! Ya puedes iniciar sesión.');
        // Limpiar el formulario y los errores después de un registro exitoso
        setUserData({
        name: '', email: '', birthdate: '', nDni: '', username: '', password: '',
        });
        setErrors({}); // Limpiar errores también

    } catch (error) {
        // Manejo de errores de la petición (ej. email o username duplicado)
        console.error('Error en el registro:', error.response?.data || error.message);
        alert(`Error en el registro: ${error.response?.data?.message || 'Hubo un problema. Inténtalo de nuevo.'}`);
    }
    } else {
      // Si la validación del frontend falla antes de enviar
    alert('Por favor, completa todos los campos correctamente.');
    }
};

  // Función para determinar si el botón debe estar deshabilitado
  // El botón estará deshabilitado si hay ALGÚN campo vacío en userData,
  // o si hay ALGÚN error de validación.
const isFormValid = Object.values(userData).every(value => value !== '') && Object.values(errors).every(error => error === '');

return (
    <div>
    <h2>Formulario de Registro</h2>
    <form onSubmit={handleSubmit}>
        <div>
        <label htmlFor="name">Nombre:</label>
        <input
            type="text"
            id="name"
            name="name"
            value={userData.name}
            onChange={handleChange}
        />
        {errors.name && <p style={{ color: 'red' }}>{errors.name}</p>}
        </div>

        <div>
        <label htmlFor="email">Email:</label>
        <input
            type="email" // Usar type="email" para la validación básica del navegador
            id="email"
            name="email"
            value={userData.email}
            onChange={handleChange}
        />
        {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}
        </div>

        <div>
        <label htmlFor="birthdate">Fecha de Nacimiento:</label>
        <input
            type="date" // Importante: usar type="date" para el input de fecha
            id="birthdate"
            name="birthdate"
            value={userData.birthdate}
            onChange={handleChange}
        />
        {errors.birthdate && <p style={{ color: 'red' }}>{errors.birthdate}</p>}
        </div>

        <div>
        <label htmlFor="nDni">DNI:</label>
        <input
            type="text" // Usar type="text" para permitir la validación de isNaN. Si usas "number", el navegador puede restringir la entrada.
            id="nDni"
            name="nDni"
            value={userData.nDni}
            onChange={handleChange}
        />
        {errors.nDni && <p style={{ color: 'red' }}>{errors.nDni}</p>}
        </div>

        <div>
        <label htmlFor="username">Username:</label>
        <input
            type="text"
            id="username"
            name="username"
            value={userData.username}
            onChange={handleChange}
        />
        {errors.username && <p style={{ color: 'red' }}>{errors.username}</p>}
        </div>

        <div>
        <label htmlFor="password">Contraseña:</label>
        <input
            type="password"
            id="password"
            name="password"
            value={userData.password}
            onChange={handleChange}
        />
        {errors.password && <p style={{ color: 'red' }}>{errors.password}</p>}
        </div>

        <button type="submit" disabled={!isFormValid}>
        Registrar
        </button>
    </form>
    </div>
);
};

export default Register;