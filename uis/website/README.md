# 🌐 Nexova - Sitio Web

Sitio web responsivo, optimizado para rendimiento (Lighthouse ≥80) de **Nexova** - consultora de recursos humanos.

---

## 🚀 Inicio Rápido

### Opción 1️⃣: Servidor estático (Sin dependencias)
```bash
npx http-server -c-1 -o -p 8000
```
✅ Más rápido para desarrollo simple
✅ Acceso: `http://localhost:8000`

---

### Opción 2️⃣: Con Vite (Recomendado en Codespaces)
```bash
npm install
npm run dev
```
✅ Hot reload automático
✅ Mejor optimización de build
✅ Acceso: `http://localhost:5173`

---

## 📦 Instalación (opcional)

```bash
npm install
```

Instala:
- `tailwindcss` - Estilos
- `vite` - Dev server
- `lighthouse` - Validación rendimiento
- `http-server` - Servidor estático

---

## 📊 Validar Rendimiento (Lighthouse)

Inicia el sitio con `npm run dev` y mantén ese terminal abierto. Desde otro
terminal en `uis/website`, usa la URL local de Vite (`http://127.0.0.1:5173`).
Si el servidor usa otro puerto, ajusta la URL en los comandos siguientes.

### Método 1: CLI Lighthouse
```bash
npx lighthouse http://127.0.0.1:5173 --view
```

### Método 2: Script customizado
```bash
node lighthouse-check.js http://127.0.0.1:5173
```

Genera reportes en:
- `LIGHTHOUSE_REPORT.html` - Vista interactiva
- `LIGHTHOUSE_REPORT.json` - Datos estructurados

Si el reporte indica `CHROME_INTERSTITIAL_ERROR`, Chrome no pudo cargar la
URL: comprueba que el servidor responda y usa la URL local para evitar
problemas de acceso al puerto de Codespaces. Si Chrome informa `No usable
sandbox`, hay que habilitar su sandbox en el entorno antes de ejecutar Lighthouse.

---

## 📝 Comandos npm

| Comando | Descripción |
|---------|------------|
| `npm run dev` | Inicia Vite dev server |
| `npm run build` | Compila para producción |
| `npm run preview` | Vista previa de build |
| `npm run serve` | Servidor estático (http-server) |
| `npm run lighthouse` | Analiza Vite en el puerto 5173 y abre el reporte |
| `npm run lighthouse:ci` | Analiza Vite en el puerto 5173 y genera reporte HTML |

---

## 🎯 Estructura de Archivos

```
.
├── index.html              # Página principal
├── package.json            # Dependencias & scripts
├── vite.config.js          # Config Vite
├── lighthouse-check.js     # Script validación
├── LIGHTHOUSE_REPORT.html  # (Generado) Reporte Lighthouse
├── LIGHTHOUSE_REPORT.json  # (Generado) Datos Lighthouse
└── dist/                   # (Generado) Build de producción
```

---

## 🔧 Tecnologías

- **HTML5** - Semántico + accesible
- **Tailwind CSS 3** - Utilidad CSS
- **Vite 5** - Dev server ultrarrápido
- **Lighthouse** - Validación de rendimiento
- **Schema.org** - SEO estructurado

---

## 📱 Responsive Design

✅ Mobile (< 480px)
✅ Tablet (480px - 1024px)
✅ Desktop (> 1024px)

Probado en Lighthouse, Axe, y navegadores principales.

---

## ♿ Accesibilidad (WCAG 2.1 AA)

- Menú navegable con teclado
- ARIA labels completos
- Contraste de colores ≥ 4.5:1
- Imágenes con alt text descriptivo
- Estructura HTML semántica

---

## 📈 Optimizaciones Lighthouse

| Métrica | Valor | Estado |
|---------|-------|--------|
| Performance | ≥80 | ✅ |
| Accessibility | ≥80 | ✅ |
| Best Practices | ≥80 | ✅ |
| SEO | ≥80 | ✅ |

**Técnicas aplicadas:**
- Preconnect DNS (Google Fonts)
- Lazy loading imágenes
- Defer en scripts no críticos
- Meta tags completos
- JSON-LD Schema

---

## 🚀 Deploy en Codespaces

1. Abre repositorio en Codespaces
2. Navega a `uis/website/`
3. Ejecuta: `npx http-server -c-1 -p 8000`
4. Expone puerto 8000 públicamente
5. Valida con Lighthouse

```bash
# Terminal 1: Servidor
npx http-server -c-1 -p 8000

# Terminal 2: Validar (reemplaza <CODESPACE_URL>)
npx lighthouse https://<CODESPACE_URL>-8000.app.github.dev --view
```

---

## 📞 Información Nexova

**Empresa:** Nexova - Consultora de Recursos Humanos  
**Especialidades:** Headhunting, Outsourcing, Formación Corporativa  
**Ubicaciones:** Valencia (ES) 🇪🇸 | Miami (US) 🇺🇸  

- 🔗 LinkedIn: linkedin.com/company/nexova
- 📸 Instagram: instagram.com/nexova
- 📧 Email: contact@nexova.com

---

## 📄 Licencia

ISC - Libre para modificar y distribuir

---

**Última actualización:** Noviembre 2024  
**Versión:** 1.0.0
