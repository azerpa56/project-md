// pages/register.js
"use client"
import React, { useState } from 'react';
import Link from 'next/link';
import styles from './register.module.css'; // Reusing styles for consistency
import axios from 'axios';
import apiEndpoints from '../config/apiEndpoints'; // Adjust the path as necessary

function Register() {
    // Function to handle registration
    function Register(name, phone, email, password) {
        // Perform registration logic here
        axios.post(apiEndpoints.customer.post, { 
            name:name,
            phone: phone,
            email: email,
            password: password,
            status: true
        })
        .then(response => {
            console.log(response.data);
            alert('Register Customer successfully!, You send to Home');
            window.location.href = '/';
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Error Register Customer');
        });
    }

    // State variables for form fields
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');

    const handleNameChange = (event) => {
        setName(event.target.value);
    };

    const handlePhoneChange = (event) => {
        setPhone(event.target.value);
    }

    const handleEmailChange = (event) => {
        setEmail(event.target.value);
    };

    const handlePasswordChange = (event) => {
        setPassword(event.target.value);
    };

    const handleConfirmPasswordChange = (event) => {
        setConfirmPassword(event.target.value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        setError('');

        if (!name) {
            setError('Please enter your name.');
            return;
        }
        if (!email) {
            setError('Please enter your email address.');
            return;
        }
        if (!password) {
            setError('Please enter your password.');
            return;
        }
        if (password.length < 6) {
            setError('Password must be at least 6 characters long.');
            return;
        }
        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        event.preventDefault();
        Register(name, phone, email, password);
        console.log('Registration submitted:', { name, email, password });
        // In a real application, you would send this data to your backend for registration
        // and handle success/failure, update the state, and redirect the user.
    };

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Register</h2>
            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formGroup}>
                    <label htmlFor="name" className={styles.label}>Name:</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={handleNameChange}
                        required
                        className={styles.input}
                        placeholder="Enter your name"
                    />
                </div>
                <div className={styles.formGroup}>
                    <label htmlFor="phone" className={styles.label}>Phone:</label>
                    <input
                        type="text"
                        id="phone"
                        value={phone}
                        onChange={handlePhoneChange}
                        required
                        className={styles.input}
                        placeholder="Enter your phone"
                    />
                </div>
                <div className={styles.formGroup}>
                    <label htmlFor="email" className={styles.label}>Email:</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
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
                        value={password}
                        onChange={handlePasswordChange}
                        required
                        className={styles.input}
                        placeholder="Enter your password"
                    />
                </div>
                <div className={styles.formGroup}>
                    <label htmlFor="confirmPassword" className={styles.label}>Confirm Password:</label>
                    <input
                        type="password"
                        id="confirmPassword"
                        value={confirmPassword}
                        onChange={handleConfirmPasswordChange}
                        required
                        className={styles.input}
                        placeholder="Confirm your password"
                    />
                </div>
                <button type="submit" className={styles.button}>Register</button>
            </form>
            {error && <p className={styles.error}>{error}</p>}
            <div className={styles.footer}>
                <p>
                    Already have an account? <Link href="/login" className={styles.link}>Login</Link>
                </p>
            </div>
        </div>
    );
}

export default Register;