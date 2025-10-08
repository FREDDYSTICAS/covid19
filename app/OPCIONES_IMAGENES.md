# 🖼️ Opciones de Configuración de Imágenes

## ✅ **Configuración Actual Implementada**

He actualizado el CSS para usar tus imágenes locales:
- `url('/images/1.jpg')`
- `url('/images/2.jpg')`

## 🔧 **Si las Imágenes No Se Ven, Prueba Estas Opciones:**

### **Opción 1: Solo una Imagen**
```css
background: 
  linear-gradient(...),
  url('/images/1.jpg'),
  url('data:image/svg+xml,...');
```

### **Opción 2: Con Opacidad Ajustada**
```css
background: 
  linear-gradient(135deg, 
    rgba(37, 99, 235, 0.05) 0%, 
    rgba(16, 185, 129, 0.05) 100%),
  url('/images/1.jpg');
```

### **Opción 3: Con Blend Mode**
```css
background: 
  url('/images/1.jpg'),
  linear-gradient(135deg, 
    rgba(37, 99, 235, 0.3) 0%, 
    rgba(16, 185, 129, 0.3) 100%);
```

### **Opción 4: Múltiples Imágenes con Diferentes Posiciones**
```css
background: 
  url('/images/1.jpg') center/cover,
  url('/images/2.jpg') top right/50% 50% no-repeat,
  linear-gradient(135deg, 
    rgba(37, 99, 235, 0.1) 0%, 
    rgba(16, 185, 129, 0.1) 100%);
```

## 🎨 **Efectos Visuales Disponibles**

### **Blend Modes:**
- `normal` - Imagen normal
- `overlay` - Superposición
- `multiply` - Multiplicación
- `screen` - Pantalla
- `soft-light` - Luz suave

### **Posiciones:**
- `center` - Centro
- `top` - Arriba
- `bottom` - Abajo
- `left` - Izquierda
- `right` - Derecha

### **Tamaños:**
- `cover` - Cubrir toda la pantalla
- `contain` - Contener la imagen completa
- `100% 100%` - Estirar a toda la pantalla

## 🚀 **La Aplicación Está En:**
**http://localhost:5173/**

## 📝 **Para Cambiar la Configuración:**

1. **Abre:** `app/src/index.css`
2. **Busca:** La línea con `url('/images/1.jpg')`
3. **Reemplaza** con cualquiera de las opciones de arriba
4. **Guarda** el archivo
5. **Recarga** la página en el navegador

## ⚠️ **Notas Importantes:**

- Las imágenes deben estar en `app/public/images/`
- Los nombres de archivo son sensibles a mayúsculas/minúsculas
- Usa formatos JPG, PNG o WebP para mejor compatibilidad
- Las imágenes se redimensionan automáticamente
