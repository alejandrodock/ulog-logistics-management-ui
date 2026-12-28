{/*Importacion de Dependecias y componentes necesarios*/}
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from '../pages/Login';
import MainLayout from '../layouts/MainLayout';
import Dashboard from '../pages/Dashboard';
import GestionPedidos from '../pages/GestionPedidos';

{/*Funcion principal de interfaz de manejo de rutas*/}
const AppRouter = () => {
    
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />

                {/*Rutas protegidas de pantallas de Modulos (con layout)*/}
                <Route path="/dashboard" element={<MainLayout><Dashboard /></MainLayout>} />
                <Route path="/pedidos" element={<MainLayout><GestionPedidos /></MainLayout>} />
                <Route path="/asignacion" element={<MainLayout><h2>Asignación</h2></MainLayout>} />
                <Route path="/seguimiento" element={<MainLayout><h2>Seguimiento</h2></MainLayout>} />
                <Route path="/cierre" element={<MainLayout><h2>Cierre de Pedido</h2></MainLayout>} />
                <Route path="/ajustes" element={<MainLayout><h2>Ajustes</h2></MainLayout>} />
            </Routes>
        </BrowserRouter>
    );
};

export default AppRouter;
