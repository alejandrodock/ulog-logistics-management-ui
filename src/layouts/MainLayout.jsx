{/*Importacion de Dependecias y componentes necesarios*/}
import React from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

const MainLayout = ({ children }) => {
    return (
        <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Header />

            {/* Contenedor principal que separa Sidebar del contenido */}
            <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
                <Sidebar />

                <main style={{ flex: 1, padding: '24px', overflowY: 'auto', backgroundColor: '#f4f4f4' }}>
                    {children}
                </main>
            </div>
        </div>
    );
};

export default MainLayout;






