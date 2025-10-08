# 🖼️ Instrucciones para Cargar Imágenes de Fondo

## 📁 **Ubicación de las Imágenes**

Coloca tus imágenes médicas en la siguiente carpeta:
```
app/public/images/
```

## 🎯 **Imágenes Recomendadas**

### 1. **Imagen Principal de Fondo**
- **Archivo:** `medical-bg-1.jpg` o `hospital-bg.jpg`
- **Tamaño recomendado:** 1920x1080px o mayor
- **Temas sugeridos:**
  - Hospital moderno
  - Médicos con equipos de protección
  - Laboratorio médico
  - Equipos médicos

### 2. **Imagen Secundaria**
- **Archivo:** `medical-bg-2.jpg`
- **Tamaño recomendado:** 1920x1080px
- **Temas sugeridos:**
  - Sala de hospital
  - Equipos de diagnóstico
  - Personal médico trabajando

## 🔧 **Cómo Usar las Imágenes**

### Opción 1: Reemplazar URL en CSS
En el archivo `src/index.css`, línea 58, reemplaza:
```css
url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80&fm=webp')
```

Por:
```css
url('/images/medical-bg-1.jpg')
```

### Opción 2: Múltiples Imágenes
Puedes agregar más imágenes en el CSS:
```css
background: 
  linear-gradient(...),
  url('/images/medical-bg-1.jpg'),
  url('/images/medical-bg-2.jpg'),
  url('data:image/svg+xml,...');
```

## 🌐 **URLs de Imágenes Gratuitas que Funcionan**

Si no tienes imágenes propias, puedes usar estas URLs:

### Unsplash (Médicas)
```css
url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80&fm=webp')
url('https://images.unsplash.com/photo-1584515933487-779824d29309?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80&fm=webp')
url('https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80&fm=webp')
```

### Picsum (Imágenes Aleatorias)
```css
url('https://picsum.photos/1920/1080?random=1')
url('https://picsum.photos/1920/1080?random=2')
```

### Placeholder (Con Texto)
```css
url('https://via.placeholder.com/1920x1080/2563eb/ffffff?text=Medical+Background')
```

## 📝 **Pasos para Implementar**

1. **Descarga imágenes médicas** de alta calidad
2. **Colócalas en:** `app/public/images/`
3. **Edita el CSS** en `src/index.css` línea 58
4. **Reinicia el servidor:** `npm run dev`
5. **Verifica** que las imágenes se carguen correctamente

## 🎨 **Efectos Visuales Disponibles**

- **Opacidad:** Ajusta la opacidad de las imágenes
- **Blend modes:** Combina múltiples imágenes
- **Gradientes:** Superpone gradientes de colores
- **Patrones SVG:** Agrega patrones médicos

## ⚠️ **Notas Importantes**

- Las imágenes en `public/` son accesibles directamente
- Usa formatos optimizados: WebP, JPG, PNG
- Mantén el tamaño de archivo bajo para mejor rendimiento
- Las imágenes se redimensionan automáticamente con `background-size: cover`
