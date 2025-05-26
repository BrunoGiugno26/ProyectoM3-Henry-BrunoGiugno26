// front/vite-project/src/views/Login/Login.jsx
import { useState } from 'react'; // Solo importamos useState
import axios from 'axios';

const Login = () => {
  // Estado para almacenar los valores de los inputs del formulario de login
  const [loginData, setLoginData] = useState({
    username: '',
    password: '',
  });

  // Estado para manejar los errores de validación (simplificados)
  const [errors, setErrors] = useState({
    username: '',
    password: '',
  });

  // Función de validación simplificada para Login
  const validateLogin = (input) => {
    let newErrors = {};

    // Validar que ambos campos no estén vacíos
    if (!input.username.trim()) {
      newErrors.username = 'El nombre de usuario es requerido';
    } else {
      newErrors.username = '';
    }

    if (!input.password.trim()) {
      newErrors.password = 'La contraseña es requerida';
    } else {
      newErrors.password = '';
    }

    setErrors(newErrors);
    // Retorna true si no hay ningún error (todas las propiedades de newErrors son cadenas vacías)
    return Object.values(newErrors).every(error => error === '');
  };

  // Manejador de cambios para los inputs
  const handleChange = (event) => {
    const { name, value } = event.target;
    const newLoginData = {
      ...loginData,
      [name]: value,
    };
    setLoginData(newLoginData);
    validateLogin(newLoginData); // Validar al cambiar
  };

  // Manejador para el envío del formulario de Login
  const handleSubmit = async (event) => {
    event.preventDefault(); // Evitar recarga de página

    const isValid = validateLogin(loginData); // Validar antes de enviar

    if (isValid) {
      try {
        // Realizar la petición POST al servidor para el login
        // La URL de tu backend es "http://localhost:3000/users/login"
        const response = await axios.post('http://localhost:3000/users/login', loginData);

        // Asumo que el backend devuelve un objeto con la información del usuario en response.data.user
        // Por ejemplo: { user: { id: 1, username: 'testuser', email: 'test@example.com' }, token: 'xyz' }
        const userDataFromBackend = response.data.user; 
        
        if (userDataFromBackend) {
          // Guarda la información del usuario en Local Storage como una cadena JSON
          localStorage.setItem('user', JSON.stringify(userDataFromBackend));
          console.log('Login exitoso:', userDataFromBackend);
          alert('¡Login exitoso! Bienvenido.');
          
          // Opcional: Limpiar el formulario o redirigir al usuario a otra página
          setLoginData({
            username: '',
            password: '',
          });
          setErrors({}); // Limpiar errores también

        } else {
          // Esto puede ocurrir si el backend devuelve un 200 pero sin el objeto 'user'
          alert('Login exitoso, pero no se recibió la información del usuario.');
        }

      } catch (error) {
        // Manejo de errores de la petición (ej. credenciales inválidas, usuario no encontrado)
        console.error('Error en el login:', error.response?.data || error.message);
        // Mostrar un mensaje de error más amigable al usuario
        alert(`Error en el login: ${error.response?.data?.message || 'Credenciales inválidas. Inténtalo de nuevo.'}`);
      }
    } else {
      // Si la validación del frontend falla antes de enviar
      alert('Por favor, ingresa tu nombre de usuario y contraseña.');
    }
  };

  // Función para determinar si el botón debe estar deshabilitado
  // El botón estará deshabilitado si hay ALGÚN campo vacío en loginData,
  // o si hay ALGÚN error de validación.
  const isLoginFormValid = Object.values(loginData).every(value => value !== '') && Object.values(errors).every(error => error === '');

  return (
    <div>
      <h2>Formulario de Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="loginUsername">Username:</label>
          <input
            type="text"
            id="loginUsername"
            name="username" // El 'name' debe coincidir con la clave en el estado loginData
            value={loginData.username}
            onChange={handleChange}
          />
          {errors.username && <p style={{ color: 'red' }}>{errors.username}</p>}
        </div>

        <div>
          <label htmlFor="loginPassword">Contraseña:</label>
          <input
            type="password"
            id="loginPassword"
            name="password" // El 'name' debe coincidir con la clave en el estado loginData
            value={loginData.password}
            onChange={handleChange}
          />
          {errors.password && <p style={{ color: 'red' }}>{errors.password}</p>}
        </div>

        <button type="submit" disabled={!isLoginFormValid}>
          Iniciar Sesión
        </button>
      </form>
    </div>
  );
};

export default Login;