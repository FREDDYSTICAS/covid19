# 🏥 Autotest COVID-19 - Hospital de Lujo

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3.0.0-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.0.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)

## ✨ Descripción

Aplicación web profesional de autotest COVID-19 con diseño de hospital de 5 estrellas. Permite a cualquier persona realizar una evaluación médica personalizada sin necesidad de registrarse, obteniendo un diagnóstico basado en reglas de negocio médicas específicas.

## 🎨 Características del Diseño

### 🏥 **Hospital de Lujo**
- **Paleta de colores médicos profesionales**
- **Efectos visuales premium** (blur, gradientes, sombras)
- **Interfaz responsive** para todos los dispositivos
- **Animaciones suaves** y transiciones elegantes
- **Patrones SVG médicos** decorativos

### 🎯 **Elementos Visuales**
- **Header premium** con icono de hospital
- **Tarjetas de preguntas** con gradientes hospitalarios
- **Botones de lujo** con efectos hover
- **Diagnóstico médico** profesional
- **Imágenes de fondo** médicas locales

## 🚀 Tecnologías Utilizadas

- **Frontend:** React 18.2.0 + TypeScript 5.0.0
- **Build Tool:** Vite 5.0.0
- **Backend:** Supabase (PostgreSQL + API REST)
- **Styling:** CSS personalizado con variables
- **Icons:** Emojis y SVG patterns
- **Deployment:** Vercel/Netlify (opcional)

## 📋 Funcionalidades

### 🔍 **Sistema de Preguntas Inteligente**
1. **Pregunta 1:** Contacto con COVID-19
2. **Pregunta 2:** Presencia de síntomas
3. **Pregunta 3:** Duración de síntomas (condicional)
4. **Pregunta 4:** Dificultad respiratoria (condicional)

### 🧠 **Lógica de Diagnóstico**
- **Regla A:** Sin contacto + Sin síntomas → No requiere asistencia
- **Regla B:** Con contacto + Con síntomas + >14 días → Posible otra causa
- **Regla C:** Con contacto + Con síntomas + <14 días + Dificultad respiratoria → Síntomas graves
- **Regla D:** Con contacto + Con síntomas + <14 días + Sin dificultad → Consulta telefónica

### 💾 **Base de Datos**
- **Tabla:** `covid_tests`
- **Campos:** ID de usuario, respuestas, diagnóstico, timestamps
- **Seguridad:** Row Level Security (RLS) habilitado
- **Índices:** Optimizados para consultas rápidas

## 🛠️ Instalación y Configuración

### 1. **Clonar el Repositorio**
```bash
git clone https://github.com/FREDDYSTICAS/covid19.git
cd covid19
```

### 2. **Instalar Dependencias**
```bash
cd app
npm install
```

### 3. **Configurar Variables de Entorno**
Crear archivo `.env.local` en la carpeta `app/`:
```env
VITE_SUPABASE_URL=tu_url_de_supabase
VITE_SUPABASE_ANON_KEY=tu_clave_anonima_de_supabase
```

### 4. **Configurar Base de Datos**
Ejecutar el script SQL en Supabase:
```sql
-- Ver archivo: app/supabase-setup.sql
```

### 5. **Ejecutar la Aplicación**
```bash
npm run dev
```

## 📁 Estructura del Proyecto

```
covid19/
├── README.md                    # Documentación principal
├── app/                         # Aplicación React
│   ├── public/
│   │   └── images/              # Imágenes de fondo
│   │       ├── 1.jpg
│   │       └── 2.jpg
│   ├── src/
│   │   ├── components/          # Componentes React
│   │   │   ├── QuestionCard.tsx
│   │   │   └── DiagnosisResult.tsx
│   │   ├── services/            # Servicios
│   │   │   └── supabase.ts
│   │   ├── utils/               # Utilidades
│   │   │   └── diagnosisLogic.ts
│   │   ├── App.tsx              # Componente principal
│   │   ├── index.css            # Estilos globales
│   │   └── main.tsx             # Punto de entrada
│   ├── supabase-setup.sql       # Script de base de datos
│   └── package.json             # Dependencias
└── DISEÑO_HOSPITAL_LUJO.md      # Documentación de diseño
```

## 🎨 Paleta de Colores

### **Colores Médicos Principales**
- **Medical Blue:** `#0ea5e9`
- **Medical Teal:** `#14b8a6`
- **Medical Emerald:** `#10b981`
- **Medical Cyan:** `#06b6d4`

### **Colores de Hospital**
- **Hospital White:** `#ffffff`
- **Hospital Cream:** `#fefefe`
- **Hospital Ivory:** `#fafafa`
- **Hospital Silver:** `#f8fafc`

## 📱 Responsive Design

- **Desktop:** Diseño completo con efectos premium
- **Tablet:** Adaptación de espaciado y tamaños
- **Mobile:** Interfaz optimizada para pantallas pequeñas
- **Breakpoints:** 768px y 480px

## 🔧 Scripts Disponibles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Construcción para producción
npm run preview      # Vista previa de producción
npm run lint         # Linter de código
```

## 🌐 Deployment

### **Vercel (Recomendado)**
1. Conectar repositorio a Vercel
2. Configurar variables de entorno
3. Deploy automático

### **Netlify**
1. Conectar repositorio a Netlify
2. Configurar build command: `npm run build`
3. Configurar publish directory: `dist`

## 📊 Características Técnicas

- **TypeScript:** Tipado estático completo
- **React Hooks:** Estado y efectos modernos
- **Supabase Client:** Integración completa
- **CSS Variables:** Sistema de diseño consistente
- **Responsive:** Mobile-first approach
- **Performance:** Optimizado para velocidad

## 🤝 Contribuciones

1. Fork el proyecto
2. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

**FREDDYSTICAS**
- GitHub: [@FREDDYSTICAS](https://github.com/FREDDYSTICAS)
- Proyecto: [covid19](https://github.com/FREDDYSTICAS/covid19)

## 🙏 Agradecimientos

- **Supabase** por la plataforma de backend
- **React Team** por el framework
- **Vite** por la herramienta de build
- **Comunidad médica** por las reglas de diagnóstico

---

⭐ **¡Si te gusta el proyecto, no olvides darle una estrella!** ⭐