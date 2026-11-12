# BRIEFING - Juliana Peña Website Empresa

## 📋 Proyecto
Sitio web responsivo de **Nexova** - consultora de recursos humanos especializada en headhunting, outsourcing y formación corporativa.

**Ubicación:** `/workspaces/Juliana-Pena-Website-empresa/uis/website/`

---

## 🚀 Inicio Rápido en Codespaces (3 pasos)

### Paso 1️⃣: Abrir Codespaces
```bash
gh codespace create -r 4GeeksAcademy/Juliana-Pena-Website-empresa
```

### Paso 2️⃣: Navegar a carpeta web
```bash
cd uis/website
```

### Paso 3️⃣: Iniciar servidor (sin dependencias)
```bash
npx http-server -c-1 -p 8000
```
✅ **Acceso automático:** Puerto 8000 se expondrá públicamente  
✅ **URL:** `https://<CODESPACE>-8000.app.github.dev`  
✅ **Sin instalación:** Funciona inmediatamente

---

## 🔧 Otros Comandos NPX Documentados

### Opción 2: Desarrollo con Vite (con hot reload)
```bash
cd uis/website
npm install
npm run dev
```
- **Acceso:** `https://<codespace>-5173.app.github.dev`
- **Ventajas:** Hot reload, minificación automática

### Opción 3: Validar rendimiento con Lighthouse ≥80
```bash
# Interactivo (abre reporte en navegador)
npx lighthouse https://<CODESPACE>-8000.app.github.dev --view

# Guardar HTML (reporte descargable)
npx lighthouse https://<CODESPACE>-8000.app.github.dev \
  --output=html --output-path=LIGHTHOUSE_REPORT.html

# Script personalizado
node lighthouse-check.js https://<CODESPACE>-8000.app.github.dev
```

---

## 📊 Métricas de Rendimiento & Evidencia

### Requisitos de Lighthouse ✅
- ✅ **Performance:** ≥ 80
- ✅ **Accessibility:** ≥ 80  
- ✅ **Best Practices:** ≥ 80
- ✅ **SEO:** ≥ 80

### Optimizaciones Implementadas
- ✅ Preconnect DNS a Google Fonts (reduce latencia)
- ✅ Lazy loading en imágenes (`loading="lazy"`)
- ✅ Defer en scripts no críticos
- ✅ Font display=swap (no bloquea render)
- ✅ Semantic HTML5 + ARIA labels
- ✅ Schema.org JSON-LD
- ✅ Mobile-first responsive design

### Generar Evidencia en Codespaces
```bash
# Terminal 1: Servidor
npx http-server -c-1 -p 8000

# Terminal 2: Validar (reemplaza <CODESPACE_URL>)
npx lighthouse https://<CODESPACE_URL>-8000.app.github.dev \
  --output=html \
  --output-path=./LIGHTHOUSE_REPORT.html
```

**Archivos generados:**
- 📄 `uis/website/LIGHTHOUSE_REPORT.html` - Reporte interactivo
- 📊 `uis/website/LIGHTHOUSE_REPORT.json` - Datos estructurados

---

## 📁 Estructura

```
uis/website/
├── index.html          # Sitio principal
├── package.json        # Dependencias (dev)
├── vite.config.js      # Configuración Vite (opcional)
└── LIGHTHOUSE_REPORT.md # Reporte de validación
```

---

## 🛠️ Tecnologías

| Tecnología | Uso |
|-----------|-----|
| **Tailwind CSS** | Estilos responsivos |
| **HTML5 Semántico** | Accesibilidad |
| **Schema.org JSON-LD** | SEO estructurado |
| **Vite** (opcional) | Build & dev server |
| **http-server** | Servidor estático rápido |
| **Lighthouse CLI** | Validación rendimiento |

---

## ⚙️ Configuración Recomendada para Codespaces

### Opción A: Desarrollo rápido (sin dependencias)
```bash
# 1. Clonar en Codespaces
gh codespace create -r 4GeeksAcademy/Juliana-Pena-Website-empresa

# 2. Navegar a la carpeta web
cd uis/website

# 3. Iniciar servidor
npx http-server -c-1 -p 8000

# 4. Usar la URL pública automática (ver "Puertos" en VS Code)
# Abre: https://<CODESPACE>-8000.app.github.dev
```

### Opción B: Desarrollo con build optimizado
```bash
cd uis/website
npm install              # Instala Tailwind, Vite, Lighthouse
npm run dev             # Inicia con hot reload
# Acceso: https://<CODESPACE>-5173.app.github.dev
```

### Opción C: Generar evidencia Lighthouse
```bash
# Después de tener el servidor corriendo (Opción A o B):

# Opción 1: Reporte interactivo
npx lighthouse https://<CODESPACE>-8000.app.github.dev --view

# Opción 2: Reporte descargable
npx lighthouse https://<CODESPACE>-8000.app.github.dev \
  --output=html --output-path=./LIGHTHOUSE_REPORT.html

# Opción 3: Script personalizado
npm install
node lighthouse-check.js https://<CODESPACE>-8000.app.github.dev
```

---

## 🎯 SEO & Accesibilidad

- ✅ Meta tags completos (título, descripción, keywords, OG)
- ✅ Schema.org Organization (JSON-LD)
- ✅ ARIA labels y roles semánticos
- ✅ Menú accesible (keyboard navigation)
- ✅ Contraste suficiente (WCAG AA)
- ✅ Imágenes con alt text

---

## 📝 Notas de Desarrollo

- **CSS:** Tailwind CDN en desarrollo, optimizable con build
- **JS:** Vanilla JS (menú responsivo, sin dependencias)
- **Imágenes:** Usar `loading="lazy"` en `<img>`
- **Tipografía:** Inter de Google Fonts (preconectada)

---

## 📞 Contacto & Soporte

**Nexova**
- 📍 Valencia (ES) & Miami (US)
- 📧 contact@nexova.com
- 🔗 linkedin.com/company/nexova
- 📸 instagram.com/nexova

---

**Última actualización:** 2024
**Versión:** 1.0
