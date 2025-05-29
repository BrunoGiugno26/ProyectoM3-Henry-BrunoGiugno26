// front/vite-project/src/views/Register/Register.jsx
import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom'; // <--- ¡Asegúrate de importar Link aquí!
import Styles from './Register.module.css'; 

const Register = () => {
    const navigate = useNavigate();

    const [userData, setUserData] = useState({
        name: '', email: '', birthdate: '', nDni: '', username: '', password: '',
    });
    const [errors, setErrors] = useState({
        name: '', email: '', birthdate: '', nDni: '', username: '', password: '',
    });

    const validate = (input) => { 
        let newErrors = {};
        for (const key in input) {
            if (typeof input[key] === 'string' && input[key].trim() === '') {
                newErrors[key] = `El campo ${key} es requerido`;
            }
        }
        if (input.name && input.name.trim() !== '') {
            if (input.name.length < 3) {
                newErrors.name = "El nombre debe tener al menos 3 caracteres";
            }
            if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(input.name)) {
                newErrors.name = "El nombre solo puede contener letras y espacios";
            }
        }
        if (input.email && !/\S+@\S+\.\S+/.test(input.email)) {
            newErrors.email = 'Formato de email inválido';
        }
        if (input.birthdate) {
            const birthDate = new Date(input.birthdate);
            const today = new Date();
            const minAgeDate = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
            const earliestAllowedDate = new Date('1920-01-01');
            if (birthDate > today) {
                newErrors.birthdate = 'La fecha de nacimiento no puede ser en el futuro';
            } else if (birthDate > minAgeDate) {
                newErrors.birthdate = 'Debes ser mayor de 18 años para registrarte';
            } else if (birthDate < earliestAllowedDate) {
                newErrors.birthdate = 'El año de nacimiento no puede ser anterior a 1920';
            }
        }
        if (input.nDni && input.nDni.trim() !== '') {
            if (isNaN(Number(input.nDni))) {
                newErrors.nDni = 'El DNI debe ser un número';
            } else if (input.nDni.length < 7 || input.nDni.length > 8) {
                newErrors.nDni = 'El DNI debe tener entre 7 y 8 dígitos';
            }
        }
        if (input.password && input.password.length < 5) {
            newErrors.password = "La contraseña debe tener al menos 5 caracteres";
        }
        setErrors(newErrors);
        return Object.values(newErrors).every(error => error === '');
    };

    const handleChange = (event) => { 
        const { name, value } = event.target;
        const newUserData = { ...userData, [name]: value, };
        setUserData(newUserData);
        validate(newUserData);
    };

    const handleSubmit = async (event) => { 
        event.preventDefault();
        const isValid = validate(userData);
        if (isValid) {
            const dniAsNumber = Number(userData.nDni);
            if (isNaN(dniAsNumber)) {
                alert('Error interno: El DNI no pudo convertirse a un número válido. Por favor, revisa el campo.');
                console.error('Error de conversión: nDni no es un número válido al intentar enviar:', userData.nDni);
                return;
            }
            try {
                const dataToSend = { ...userData, nDni: dniAsNumber, };
                const response = await axios.post('http://localhost:3000/users/register', dataToSend);
                console.log('Registro exitoso:', response.data);
                alert('¡Registro exitoso! Ya puedes iniciar sesión.');
                navigate('/login'); // Redirect to login page after successful registration
                setUserData({ name: '', email: '', birthdate: '', nDni: '', username: '', password: '', });
                setErrors({});
            } catch (error) {
                console.error('Error en el registro:', error.response?.data || error.message);
                alert(`Error en el registro: ${error.response?.data?.message || 'Hubo un problema. Inténtalo de nuevo.'}`);
            }
        } else {
            alert('Por favor, completa todos los campos correctamente.');
        }
    };
    const isFormValid = Object.values(userData).every(value => value !== '') && Object.values(errors).every(error => error === '');

    return (
        <div className={Styles.formContainer}>
            <h2>Formulario de Registro</h2>
            <form onSubmit={handleSubmit}>
                {/* Input fields for name, email, nDni, birthdate, username, password */}
                <div className={Styles.formGroup}>
                    <label htmlFor="name">Nombre:</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={userData.name}
                        onChange={handleChange}
                    />
                    {errors.name && <p className={Styles.errorMessage}>{errors.name}</p>}
                </div>

                <div className={Styles.formGroup}>
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={userData.email}
                        onChange={handleChange}
                    />
                    {errors.email && <p className={Styles.errorMessage}>{errors.email}</p>}
                </div>

                <div className={Styles.formGroup}>
                    <label htmlFor="birthdate">Fecha de Nacimiento:</label>
                    <input
                        type="date"
                        id="birthdate"
                        name="birthdate"
                        value={userData.birthdate}
                        onChange={handleChange}
                    />
                    {errors.birthdate && <p className={Styles.errorMessage}>{errors.birthdate}</p>}
                </div>

                <div className={Styles.formGroup}>
                    <label htmlFor="nDni">DNI:</label>
                    <input
                        type="text"
                        id="nDni"
                        name="nDni"
                        value={userData.nDni}
                        onChange={handleChange}
                    />
                    {errors.nDni && <p className={Styles.errorMessage}>{errors.nDni}</p>}
                </div>

                <div className={Styles.formGroup}>
                    <label htmlFor="username">Username:</label>
                    <input
                        type="text"
                        id="username"
                        name="username"
                        value={userData.username}
                        onChange={handleChange}
                    />
                    {errors.username && <p className={Styles.errorMessage}>{errors.username}</p>}
                </div>

                <div className={Styles.formGroup}>
                    <label htmlFor="password">Contraseña:</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        value={userData.password}
                        onChange={handleChange}
                    />
                    {errors.password && <p className={Styles.errorMessage}>{errors.password}</p>}
                </div>

                
                <button type="submit" className={Styles.formButton} disabled={!isFormValid}>
                    Registrar
                </button>
            </form>
            {/* <--- ¡NUEVO CÓDIGO AQUÍ! Enlace a la página de login */}
            <p className={Styles.loginPrompt}>
                ¿Ya tienes una cuenta? <Link to="/login" className={Styles.loginLink}>Inicia sesión aquí</Link>
            </p>
            {/* Puedes añadir estilos para 'loginPrompt' y 'loginLink' en tu Register.module.css */}
        </div>
    );
};

export default Register;