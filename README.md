
# 🚀 Proyecto de Gestión de Usuarios - Examen Final

Este proyecto es una aplicación web moderna desarrollada con **React** y **Vite**, diseñada para gestionar usuarios mediante un sistema CRUD (Create, Read, Update, Delete). El proyecto utiliza un backend simulado con **JSON Server** y cumple con todos los requerimientos técnicos del **Examen_B**.

## 📑 Tabla de Contenidos
- [Características](#características)
- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Instalación y Configuración](#instalación-y-configuración)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Detalles de la Implementación](#detalles-de-la-Implementación)

---

## ✨ Características
- **Listado Dinámico**: Visualización de usuarios mediante tarjetas (Cards) con `props`.
- **Formulario Validado**: Registro y edición de usuarios con validaciones en tiempo real.
- **Navegación SPA**: Enrutamiento sin recarga de página usando `react-router-dom`.
- **Interfaz Responsiva**: Estilizado profesional con **Bootstrap**.

## 🛠️ Tecnologías Utilizadas
| Tecnología | Uso |
| :--- | :--- |
| **React + Vite** | Entorno de desarrollo y librería principal |
| **React Router DOM** | Manejo de rutas y navegación |
| **Axios** | Consumo de API REST (JSON Server) |
| **React Hook Form** | Gestión y validación de formularios |
| **Bootstrap** | Sistema de diseño y componentes UI |

---

## 🚀 Instalación y Configuración

Siga estos pasos para ejecutar el proyecto localmente:

### 1. Clonar y preparar el entorno
#### Clonar el repositorio
```bash
git clone https://github.com/landuuu-dev/Examen_B_CynthiaQuispe.git

```

#### Entrar a la carpeta
```bash
cd Examen_B_CynthiaQuispe
```

#### Instalar dependencias
```bash
npm install
```

### 2. Iniciar el Backend (Importante)
El proyecto requiere que el servidor de datos esté activo para funcionar:
```bash
npx json-server db.json --port 3000
```

### 3. Iniciar el Frontend
En una terminal nueva, ejecute:
```bash
npm run dev
```
## Estructura del Proyecto

```bash

src/
 ├── components/  # Componentes reutilizables (UserCard.tsx)
 ├── pages/       # Vistas principales (UserList.tsx, UserForm.tsx)
 ├── App.tsx      # Configuración de rutas (Routes)
 └── main.tsx     # Punto de entrada y BrowserRouter
db.json           # Base de datos local (JSON Server)
```
## 🛠️ Detalles de la Implementación 

Para cumplir con los estándares técnicos solicitados en el **Examen_B**, se aplicaron las siguientes soluciones de desarrollo:

### 1. Comunicación entre Componentes (Padre-Hijo)
- **Implementación**: Se utilizó el componente `UserList.tsx` como contenedor principal (Padre) que gestiona el estado global de los usuarios mediante `useState`.
- **Flujo de Datos**: Los datos de cada usuario se pasan al componente `UserCard.tsx` (Hijo) a través de **Props**. Para la eliminación, se implementó un **Callback** (`onDelete`) que permite al componente hijo comunicar una acción de cambio al padre.

### 2. Gestión de Datos y API (Axios + JSON Server)
- **Consumo de API**: Se implementó la librería **Axios** para realizar las peticiones asíncronas (GET, POST, PUT, DELETE) hacia el backend.
- **Persistencia**: La base de datos se implementó mediante **JSON Server** en el puerto 3000, permitiendo que los cambios en el frontend se reflejen de forma persistente en el archivo `db.json`.
- **Efectos**: Se utilizó el hook `useEffect` para gatillar la carga inicial de datos al montar la aplicación.

### 3. Validación y Control de Formularios
- **Lógica de Formulario**: Se integró **React Hook Form** en el componente `UserForm.tsx` para centralizar la captura de datos y las reglas de validación.
- **Validaciones**: Se implementaron restricciones obligatorias para los campos:
  - **Nombre**: Requerido.
  - **Correo**: Requerido y con validación de formato (RegExp).
  - **Edad**: Requerida y con valor mínimo.

### 4. Interfaz de Usuario y Estilos (Bootstrap)
- **Estilizado**: Se instaló e importó **Bootstrap 5** para garantizar una interfaz limpia y profesional.
- **Cumplimiento Visual**: Se configuraron las clases de botones según el manual de identidad del examen:
  - **Agregar**: `btn-success btn-lg` (Verde y Grande).
  - **Editar**: `btn-warning` (Amarillo).
  - **Eliminar**: `btn-outline-danger` (Rojo con borde).

### 5. Enrutamiento
- Se implementó `react-router-dom` con un esquema de rutas dinámicas para manejar la creación y la edición (pasando el ID por parámetro de URL), permitiendo una experiencia de navegación fluida sin recargar el navegador.