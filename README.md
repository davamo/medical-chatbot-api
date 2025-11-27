# 🏥 Medical Chatbot API

Backend en **Node.js 18 + Express** integrado con **OpenAI** para gestionar citas médicas mediante un chatbot (agendar, listar, actualizar y eliminar citas).

---

## 📌 Descripción

Este proyecto expone una API REST que permite:

- Autenticar un usuario de forma sencilla (login simulado).
- Crear, listar, actualizar y eliminar citas médicas (CRUD).
- Interactuar con un chatbot conectado a OpenAI para gestionar las citas mediante lenguaje natural.
- Mantener un historial de conversación por sesión de usuario.

Está pensado como prueba técnica para un rol de **Desarrollador Full-Stack**.

---

## 🧱 Tecnologías

- **Node.js** 18+
- **Express**
- **OpenAI Node SDK**
- **dotenv** (variables de entorno)
- **CORS**

Almacenamiento de datos: **en memoria** (no requiere base de datos para la prueba).

---

## 📁 Estructura del proyecto

medical-chatbot-api/
├── paquete.json
├── .env
├── .gitignore
├── README.md
└── src/
├── servidor.js
├── rutas/
│ ├── auth.js
│ ├── citas.js
│ └── chat.js
├── controladores/
│ ├── authController.js
│ ├── citaController.js
│ └── chatController.js
├── modelos/
│ └── Appointment.js
├── servicios/
│ └── openaiService.js
├── middleware/
│ └── auth.js
└── utilidades/
└── database.js


## ⚙️ Configuración e instalación

### 1. Requisitos previos

- Node.js 18 o superior.
- Una API Key válida de OpenAI.

Verificar versiones:
nodo -v
npm -v

