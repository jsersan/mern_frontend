# UpTask MERN Frontend

Frontend de la aplicación **UpTask**, una plataforma para gestionar proyectos, usuarios, colaboradores y tareas. Está desarrollado con React, utiliza Vite como bundler y se conecta a un backend RESTful con autenticación JWT y Socket.IO para actualizaciones en tiempo real.

## Tecnologías

- React 18
- Vite
- React Router DOM
- Axios
- Socket.IO-Client
- Tailwind CSS
- CSS Modules
- React Icons

## Requisitos

- Node.js instalado (versión 16 o superior recomendada)
- Backend UpTask en funcionamiento (https://github.com/jsersan/mern_backend)

## Instalación

```bash
git clone https://github.com/jsersan/mern_frontend.git
cd mern_frontend
npm install
```

## Variables de entorno

Crea un archivo `.env` en la raíz con:

```env
VITE_BACKEND_URL=http://localhost:4000
VITE_FRONTEND_URL=http://localhost:5173
```

**Nota:** Cambia las URLs según donde ejecutes frontend y backend.

## Ejecución

Modo desarrollo:

```bash
npm run dev
```

Esta URL se mostrará en consola, por defecto suele ser:

```
http://localhost:5173
```

## Estructura del proyecto

```text
src/
|- assets/                Archivos estáticos (imágenes, logos)
|- components/            Componentes React reutilizables
|- context/               Contextos para estado global (autenticación, proyectos)
|- hooks/                 Hooks personalizados
|- layouts/               Layouts para páginas con estructura común
|- pages/                 Páginas principales (Login, Register, Dashboard)
|- routes/                Configuración de rutas con React Router
|- services/              Funciones para llamadas HTTP (Axios)
|- styles/                Estilos globales y configuración Tailwind
main.jsx                 Punto de entrada con ReactDOM y router
App.jsx                  Componente raíz con rutas y providers
vite.config.js           Configuración de Vite
```

## Rutas principales

| Ruta         | Descripción                        | Acceso         |
|--------------|----------------------------------|----------------|
| `/`          | Dashboard - vista principal       | Protegido      |
| `/login`     | Formulario de inicio de sesión    | Público        |
| `/registrar` | Registro de usuario               | Público        |
| `/olvide-password` | Solicitar reseteo de contraseña | Público    |
| `/proyectos/:id` | Vista detallada de proyecto y tareas | Protegido  |

## Funcionalidades

- Autenticación con JWT guardado en localStorage
- Registro, confirmación y recuperación de contraseña vía backend
- Creación, edición y eliminación de proyectos
- Gestión de colaboradores por proyecto
- Creación, edición, cambio de estado y eliminación de tareas
- Actualización en tiempo real de tareas mediante WebSocket (Socket.IO)
- Notificaciones visuales y alertas
- Responsive design con Tailwind CSS

## Estilos

El proyecto usa Tailwind CSS. Puedes personalizarlo en:

```
tailwind.config.js
```

## Seguridad

- El token JWT se guarda en localStorage.
- Las llamadas Axios añaden el token en el header Authorization.
- Las rutas privadas están protegidas y redirigen a login si no hay sesión.
- Variables de entorno para URLs permiten configuraciones flexibles en producción.

## Scripts disponibles

| Comando        | Descripción                    |
|----------------|--------------------------------|
| `npm run dev`  | Ejecuta el servidor de desarrollo con hot reload |
| `npm run build`| Compila la aplicación para producción |
| `npm run preview` | Previsualiza la build localmente |

## Recursos adicionales

- [Documentación React](https://reactjs.org/)
- [Documentación Vite](https://vitejs.dev/)
- [Documentación Tailwind CSS](https://tailwindcss.com/docs)
- [React Router DOM](https://reactrouter.com/en/main)
- [Socket.IO Client](https://socket.io/docs/v4/client-api/)

## Autor

Txema Serrano

## Licencia

Este proyecto está bajo licencia ISC.

Repositorio original:

https://github.com/jsersan/mern_frontend
