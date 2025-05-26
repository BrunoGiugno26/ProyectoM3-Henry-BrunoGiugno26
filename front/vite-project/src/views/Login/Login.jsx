// front/vite-project/src/views/Login/Login.jsx
import { useState } from 'react';
import axios from 'axios';
import Styles from './Login.module.css'; // ¡IMPORTANTE: Importa los estilos aquí!

const Login = () => {
    const [loginData, setLoginData] = useState({
        username: '',
        password: '',
    });

    const [errors, setErrors] = useState({
        username: '',
        password: '',
    });

    const validateLogin = (input) => { /* ... tu lógica de validación ... */
        let newErrors = {};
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
        return Object.values(newErrors).every(error => error === '');
    };

    const handleChange = (event) => { /* ... tu lógica de handleChange ... */
        const { name, value } = event.target;
        const newLoginData = { ...loginData, [name]: value, };
        setLoginData(newLoginData);
        validateLogin(newLoginData);
    };

    const handleSubmit = async (event) => { /* ... tu lógica de handleSubmit ... */
        event.preventDefault();
        const isValid = validateLogin(loginData);
        if (isValid) {
            try {
                const response = await axios.post('http://localhost:3000/users/login', loginData);
                const userDataFromBackend = response.data.user;
                if (userDataFromBackend) {
                    localStorage.setItem('user', JSON.stringify(userDataFromBackend));
                    console.log('Login exitoso:', userDataFromBackend);
                    alert('¡Login exitoso! Bienvenido.');
                    setLoginData({ username: '', password: '', });
                    setErrors({});
                } else {
                    alert('Login exitoso, pero no se recibió la información del usuario.');
                }
            } catch (error) {
                console.error('Error en el login:', error.response?.data || error.message);
                alert(`Error en el login: ${error.response?.data?.message || 'Credenciales inválidas. Inténtalo de nuevo.'}`);
            }
        } else {
            alert('Por favor, ingresa tu nombre de usuario y contraseña.');
        }
    };
    const isLoginFormValid = Object.values(loginData).every(value => value !== '') && Object.values(errors).every(error => error === '');

    return (
        // CAMBIO AQUÍ: Usamos Styles.formContainer
        <div className={Styles.formContainer}>
            <h2>Formulario de Login</h2>
            <form onSubmit={handleSubmit}>
                {/* CAMBIO AQUÍ: Usamos Styles.formGroup */}
                <div className={Styles.formGroup}>
                    <label htmlFor="loginUsername">Username:</label>
                    <input
                        type="text"
                        id="loginUsername"
                        name="username"
                        value={loginData.username}
                        onChange={handleChange}
                    />
                    {/* CAMBIO AQUÍ: Usamos Styles.errorMessage */}
                    {errors.username && <p className={Styles.errorMessage}>{errors.username}</p>}
                </div>

                <div className={Styles.formGroup}>
                    <label htmlFor="loginPassword">Contraseña:</label>
                    <input
                        type="password"
                        id="loginPassword"
                        name="password"
                        value={loginData.password}
                        onChange={handleChange}
                    />
                    {errors.password && <p className={Styles.errorMessage}>{errors.password}</p>}
                </div>

                {/* CAMBIO AQUÍ: Usamos Styles.formButton */}
                <button type="submit" className={Styles.formButton} disabled={!isLoginFormValid}>
                    Iniciar Sesión
                </button>
            </form>
        </div>
    );
};

export default Login;