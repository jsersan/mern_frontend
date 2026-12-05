import { useState, useEffect, createContext } from 'react'
import { useNavigate } from 'react-router-dom'
import clienteAxios from '../config/clienteAxios';

const AuthContext = createContext();

const AuthProvider = ({children}) => {

    const [auth, setAuth] = useState({})
    const [cargando, setCargando] = useState(true)

    const navigate = useNavigate()

    useEffect(() => {
        const autenticarUsuario = async () => {
            const token = localStorage.getItem('token')
            if(!token){
                setCargando(false)
                return
            }

            const config = {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                }
            }

            try {
                const { data } = await clienteAxios('/usuarios/perfil', config)
                setAuth(data)
            } catch (error) {
                setAuth({})
            } 

            setCargando(false)
        }
        autenticarUsuario()
    }, [])

    // ⭐ NUEVO: Mantener el backend activo con ping cada 10 minutos
    useEffect(() => {
        let intervalId;

        const keepAlive = async () => {
            try {
                // Ping simple al backend para mantenerlo activo
                await clienteAxios.get('/usuarios/perfil', {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                });
                console.log('✅ Backend keep-alive ping enviado');
            } catch (error) {
                console.log('⚠️ Keep-alive ping falló:', error.message);
            }
        };

        // Solo ejecutar si el usuario está autenticado
        if (auth._id) {
            // Ping cada 10 minutos (600000 ms)
            intervalId = setInterval(keepAlive, 600000);
            console.log('🚀 Sistema keep-alive iniciado');
        }

        // Limpiar interval al desmontar o cerrar sesión
        return () => {
            if (intervalId) {
                clearInterval(intervalId);
                console.log('🛑 Sistema keep-alive detenido');
            }
        };
    }, [auth._id]);

    const cerrarSesionAuth = () => {
        setAuth({})
    }

    return (
        <AuthContext.Provider
            value={{
                auth,
                setAuth,
                cargando,
                cerrarSesionAuth
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export { 
    AuthProvider
}

export default AuthContext;