import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import styles from './Header.module.css';
import iconoTransporte from '../assets/icons/transporte.svg';
import engranajeIcon from '../assets/icons/engranaje.svg';
import usuarioIcon from '../assets/icons/usuario.svg';

const Header = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const isSettings = location.pathname === '/ajustes';

    return (
        <header className={styles.header}>
            <div className={styles.left}>
                <img
                    src={iconoTransporte}
                    className={styles.icon}
                    alt="ULOG icon"
                />
                <span className={styles.title}>ULOG</span>
            </div>

            <div className={styles.right}>
                {!isSettings && (
                    <img
                        src={engranajeIcon}
                        className={styles.icon}
                        alt="Settings"
                        onClick={() => navigate('/ajustes')}
                        style={{ cursor: 'pointer' }}
                    />
                )}
                <img
                    src={usuarioIcon}
                    className={styles.icon}
                    alt="User profile"
                />
            </div>
        </header>
    );
};

export default Header;
