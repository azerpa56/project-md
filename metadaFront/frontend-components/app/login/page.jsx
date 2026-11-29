"use client"
import React, { use, useState } from 'react';
import styles from './login.module.css';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import apiEndpoints from '../config/apiEndpoints'; // Adjust the path as necessary


function Login() {
    //Function to handle login
     async function verifyLogin(semail, spassword) {
    try {
        // Cambia el endpoint por el de login de tu backend
        const response = await axios.get(apiEndpoints.customer.getEmail.replace('{email}', semail));
        // Suponiendo que el backend responde con { success: true, ... }
        if (response.data.email === semail && response.data.password === spassword) {
            const simulatedUsername = semail.split('@')[0];
            localStorage.setItem('username', simulatedUsername);
            localStorage.setItem('email', semail);
            localStorage.setItem('customerId', response.data.customerId);
            router.push('/user');
        } else {
            setError('Correo o contraseña incorrectos.');
        }
    } catch (error) {
        setError('Error al iniciar sesión.');
        console.error('Error:', error);
    }
}
    const [semail, setEmail] = useState('');
    const [spassword, setPassword] = useState('');
    const [error, setError] = useState('');
    const router = useRouter(); // Initialize the router

    const handleEmailChange = (event) => {
        setEmail(event.target.value);
    };

    const handlePasswordChange = (event) => {
        setPassword(event.target.value);
    };

    const handleSubmit = (event) => {
        setError('');

        if (!email) {
            setError('Please enter your email address.');
            return;
        }
        if (!password) {
            setError('Please enter your password.');
            return;
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters long');
            return;
        }

        // Perform login logic here
        event.preventDefault();
        verifyLogin(semail, spassword);
    };

    return (

        <div className={styles.container}>
            <div></div>
            <h2 className={styles.title}>Login</h2>
            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formGroup}>
                    <label htmlFor="email" className={styles.label}>Email:</label>
                    <input
                        type="email"
                        id="email"
                        value={semail}
                        onChange={handleEmailChange}
                        required
                        className={styles.input}
                        placeholder="Enter your email"
                    />
                </div>
                <div className={styles.formGroup}>
                    <label htmlFor="password" className={styles.label}>Password:</label>
                    <input
                        type="password"
                        id="password"
                        value={spassword}
                        onChange={handlePasswordChange}
                        required
                        className={styles.input}
                        placeholder="Enter your password"
                    />
                </div>
                <button type="submit" className={styles.button}>Login</button>
            </form>
            {error && <p className={styles.error}>{error}</p>} {/* Display error message */}
            <div className={styles.footer}>
                <p>
                    Don't have an account? <a href="/register" className={styles.link}>Register</a>
                </p>
            </div>
        </div>
    );
}

export default Login;