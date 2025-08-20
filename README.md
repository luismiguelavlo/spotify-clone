# Spotify Clone - Angular

Una aplicación clone de Spotify construida con Angular 20, siguiendo las mejores prácticas y con un diseño moderno inspirado en la plataforma original.

## 🚀 Características

### ✅ Implementadas
- **Sistema de Autenticación**
  - Pantalla de login con validación de formularios
  - Pantalla de registro con validación completa
  - Navegación entre pantallas de auth
  - Dashboard básico post-autenticación

### 🎨 Diseño y UX
- Diseño moderno inspirado en Spotify
- Paleta de colores oficial de Spotify
- Interfaz responsive para móviles y desktop
- Animaciones y transiciones suaves
- Indicador de fortaleza de contraseña
- Validación de formularios en tiempo real

### 🔧 Tecnologías
- **Angular 20** - Framework principal
- **TypeScript** - Lenguaje de programación
- **Reactive Forms** - Manejo de formularios
- **CSS Variables** - Sistema de diseño
- **Standalone Components** - Arquitectura moderna

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── components/
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   │   ├── login.component.ts
│   │   │   │   ├── login.component.html
│   │   │   │   └── login.component.css
│   │   │   └── register/
│   │   │       ├── register.component.ts
│   │   │       ├── register.component.html
│   │   │       └── register.component.css
│   │   └── dashboard/
│   │       ├── dashboard.component.ts
│   │       ├── dashboard.component.html
│   │       └── dashboard.component.css
│   ├── app.config.ts
│   ├── app.routes.ts
│   ├── app.component.ts
│   ├── app.component.html
│   └── app.component.css
```

## 🛠️ Instalación y Configuración

### Prerrequisitos
- Node.js (versión 18 o superior)
- npm o yarn

### Pasos de instalación

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd spotifyClone
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo**
   ```bash
   npm start
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:4200
   ```

## 🎯 Rutas Disponibles

- `/` - Redirige a `/login`
- `/login` - Pantalla de inicio de sesión
- `/register` - Pantalla de registro
- `/dashboard` - Dashboard principal (requiere autenticación)

## 🎨 Sistema de Diseño

### Colores
- **Spotify Green**: `#1DB954`
- **Spotify Black**: `#121212`
- **Dark Gray**: `#282828`
- **Light Gray**: `#B3B3B3`
- **White**: `#FFFFFF`
- **Error**: `#E91429`

### Tipografía
- **Familia**: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif
- **Pesos**: 400 (normal), 600 (semibold), 700 (bold)

## 🔐 Funcionalidades de Autenticación

### Login
- Validación de email y contraseña
- Mostrar/ocultar contraseña
- Estados de carga
- Navegación a registro

### Registro
- Validación completa de formularios
- Indicador de fortaleza de contraseña
- Confirmación de contraseña
- Campos adicionales (nombre, fecha de nacimiento, género)
- Checkboxes para marketing y datos

## 📱 Responsive Design

La aplicación está optimizada para:
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px

## 🚀 Próximas Funcionalidades

- [ ] Reproductor de música
- [ ] Lista de reproducción
- [ ] Búsqueda de canciones
- [ ] Perfil de usuario
- [ ] Estadísticas de escucha
- [ ] Integración con APIs de música
- [ ] Autenticación real con backend
- [ ] Persistencia de datos

## 🧪 Testing

```bash
# Ejecutar tests unitarios
npm test

# Ejecutar tests en modo watch
npm run test:watch
```

## 📦 Build

```bash
# Build para producción
npm run build

# Build para desarrollo
npm run build:dev
```

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 🙏 Agradecimientos

- Diseño inspirado en [Spotify](https://spotify.com)
- Iconos y elementos visuales basados en la plataforma original
- Comunidad de Angular por el excelente framework

---

**Nota**: Este es un proyecto educativo y de demostración. No está afiliado oficialmente con Spotify.
