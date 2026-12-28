import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Login.module.css';
import IconoTransporte from '../components/IconoTransporte';
import logoInstitucional from '../assets/logos/institucional.svg';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        if (username.trim() === '' || password.trim() === '') {
            alert('Please fill in all fields.');
            return;
        }
        navigate('/dashboard');
    };

    return (
        <div className={styles.loginWrapper}>
            <img
                src={logoInstitucional}
                alt="ULOG Brand Logo"
                className={styles.logoSuperior}
            />
            <div className={styles.loginContainer}>
                <form className={styles.loginCard} onSubmit={handleLogin}>
                    <h1 className={styles.title}>
                        <IconoTransporte size={28} style={{ marginRight: '8px' }} />
                        Sign In to ULOG
                    </h1>
                    <p className={styles.subtitle}>Welcome back to the logistics operations console.</p>
                    <label htmlFor="username" className={styles.label}>Username</label>
                    <input
                        type="text"
                        id="username"
                        className={styles.input}
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter your username"
                    />
                    <label htmlFor="password" className={styles.label}>Password</label>
                    <input
                        type="password"
                        id="password"
                        className={styles.input}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                    />
                    <button type="submit" className={styles.button}>Sign In</button>
                </form>
            </div>
        </div>
    );
};

export default Login;
