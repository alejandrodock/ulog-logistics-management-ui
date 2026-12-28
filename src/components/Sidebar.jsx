import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import dashboardIcon from '../assets/icons/dashboard.svg';
import pedidosIcon from '../assets/icons/gestion-pedidos.svg';
import asignacionIcon from '../assets/icons/asignacion.svg';
import seguimientoIcon from '../assets/icons/seguimiento.svg';
import cierreIcon from '../assets/icons/cierre-pedido.svg';
import ajustesIcon from '../assets/icons/ajustes.svg';
import logoutIcon from '../assets/icons/logout.svg';
import styles from './Sidebar.module.css';

const Sidebar = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        navigate('/');
    };

    return (
        <div className={styles.sidebar}>
            <nav className={styles.nav}>
                <NavLink
                    to="/dashboard"
                    className={({ isActive }) =>
                        isActive ? `${styles.link} ${styles.active}` : styles.link
                    }
                >
                    <img src={dashboardIcon} className={styles.icon} alt="Dashboard" />
                    Dashboard
                </NavLink>
                <NavLink
                    to="/pedidos"
                    className={({ isActive }) =>
                        isActive ? `${styles.link} ${styles.active}` : styles.link
                    }
                >
                    <img src={pedidosIcon} className={styles.icon} alt="Orders" />
                    Order Management
                </NavLink>
                <NavLink
                    to="/asignacion"
                    className={({ isActive }) =>
                        isActive ? `${styles.link} ${styles.active}` : styles.link
                    }
                >
                    <img src={asignacionIcon} className={styles.icon} alt="Carrier Assignment" />
                    Carrier Assignment
                </NavLink>
                <NavLink
                    to="/seguimiento"
                    className={({ isActive }) =>
                        isActive ? `${styles.link} ${styles.active}` : styles.link
                    }
                >
                    <img src={seguimientoIcon} className={styles.icon} alt="Delivery Tracking" />
                    Delivery Tracking
                </NavLink>
                <NavLink
                    to="/cierre"
                    className={({ isActive }) =>
                        isActive ? `${styles.link} ${styles.active}` : styles.link
                    }
                >
                    <img src={cierreIcon} className={styles.icon} alt="Order Closure" />
                    Order Closure
                </NavLink>
                <NavLink
                    to="/ajustes"
                    className={({ isActive }) =>
                        isActive ? `${styles.link} ${styles.active}` : styles.link
                    }
                >
                    <img src={ajustesIcon} className={styles.icon} alt="Settings" />
                    Settings
                </NavLink>
            </nav>

            <button className={`${styles.logout} ${styles.link}`} onClick={handleLogout}>
                <img src={logoutIcon} className={styles.icon} alt="Sign Out" />
                Sign Out
            </button>
        </div>
    );
};

export default Sidebar;
