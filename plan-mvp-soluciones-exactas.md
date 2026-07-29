#  Plan MVP — Soluciones Exactas (Next.js + Tailwind + Vercel)

> Versión mejorada de [soluciones-exactas-nicaragua.com](https://www.soluciones-exactas-nicaragua.com/)  
> Stack: Next.js 14 · TypeScript · Tailwind CSS · Resend · Vercel

---

##  Estructura de carpetas

```
mi-proyecto/
├── app/
│   ├── layout.tsx               ← HTML base, fuentes, metadata global
│   ├── page.tsx                 ← Página principal (importa todos los componentes)
│   ├── globals.css              ← Estilos globales y variables de color
│   └── api/
│       └── contact/
│           └── route.ts         ← API endpoint para el formulario de contacto
├── components/
│   ├── Navbar.tsx               ← Navegación fija con scroll suave
│   ├── Hero.tsx                 ← Banner principal con CTA
│   ├── QuienesSomos.tsx         ← Misión, visión y valores
│   ├── Servicios.tsx            ← Cards de servicios principales
│   ├── Catalogos.tsx            ← Grid de catálogos descargables
│   ├── Contacto.tsx             ← Formulario de contacto
│   ├── Footer.tsx               ← Redes sociales, direcciones, horarios
│   └── WhatsAppButton.tsx       ← Botón flotante de WhatsApp
├── public/
│   └── images/
│       ├── logo.png             ← Logo de la empresa
│       ├── hero-bg.jpg          ← Imagen de fondo del hero
│       └── servicios/           ← Imágenes de cada servicio
├── .env.local                   ← Variables de entorno (no subir a Git)
└── .gitignore
```

---

##  Paleta de colores (identidad oficial de la empresa)

Definir en `globals.css`:

```css
:root {
  --color-primary: #202199;    /* Azul corporativo principal — botones, navbar, headings */
  --color-secondary: #111269;  /* Azul oscuro — hover, footer, fondos con peso */
  --color-accent: #6EAFD1;     /* Azul claro — highlights, bordes, íconos secundarios */
  --color-white: #FEFEFE;      /* Blanco corporativo — fondos, texto sobre oscuro */
  --color-black: #000000;      /* Negro — texto principal sobre fondos claros */
}
```

**Cómo usar cada color:**

| Variable | Color | Uso principal |
|---|---|---|
| `--color-primary` | `#202199` | Navbar, botones CTA, títulos de sección |
| `--color-secondary` | `#111269` | Footer, hover de botones, fondos oscuros |
| `--color-accent` | `#6EAFD1` | Cards, bordes, íconos, detalles decorativos |
| `--color-white` | `#FEFEFE` | Fondos de sección, texto sobre oscuro |
| `--color-black` | `#000000` | Texto corrido, párrafos, labels |

---

##  Componentes — Detalle de cada sección

---

### 1. `Navbar.tsx`
**Qué lleva:**
- Logo a la izquierda
- Links de navegación: Inicio · Servicios · Mantenimiento · Catálogos · Calibración · Capacitaciones · Contacto
- Scroll suave a cada sección con anclas (`#servicios`, `#contacto`, etc.)
- Fondo transparente que se vuelve sólido al hacer scroll
- Botón "Contáctenos" que abre WhatsApp
- Menú hamburguesa en móvil

**Mejora vs original:**
- Navbar sticky con efecto blur al hacer scroll
- Animación suave en el menú móvil

---

### 2. `Hero.tsx`
**Qué lleva:**
- Imagen de fondo fullscreen con overlay oscuro
- Título principal de la empresa
- Subtítulo con propuesta de valor
- Botón principal → abre WhatsApp
- Botón secundario → scroll a #servicios

**Mejora vs original:**
- Tipografía más grande y moderna
- Animación de entrada (fade-in)
- Imagen de fondo con efecto parallax suave

---

### 3. `QuienesSomos.tsx`
**Qué lleva:**
- Párrafo de presentación de la empresa
- 3 cards: Misión · Visión · Valores
- Sección de Política de Calidad (colapsable)
- Logos de certificaciones si hay

**Mejora vs original:**
- Cards con íconos en lugar de texto plano
- Layout en grid limpio
- Animación al entrar en viewport (scroll reveal)

---

### 4. `Servicios.tsx`
**Qué lleva:**
- Grid de servicios principales:
  -  Calibración
  -  Servicio Técnico
  -  Proyectos
  -  Mantenimiento
  -  Kits de conversión
  -  Venta de repuestos
- Cada card con: ícono, título, descripción corta y botón "Más info"

**Mejora vs original:**
- Cards con hover effect
- Íconos vectoriales (lucide-react)
- Grid responsive 1→2→3 columnas

---

### 5. `Catalogos.tsx`
**Qué lleva:**
- Título de sección
- Grid de thumbnails de catálogos
- Cada uno abre el PDF en nueva pestaña (links a Calameo o PDFs propios)
- Badge con nombre del catálogo

**Mejora vs original:**
- Thumbnails con overlay al hacer hover
- Ícono de descarga visible

---

### 6. `Contacto.tsx`
**Qué lleva:**
- Formulario con campos:
  - Nombre completo
  - Email
  - Teléfono
  - Mensaje
- Botón de envío con estado de carga
- Mensaje de éxito / error después de enviar
- Email real enviado con Resend

**Mejora vs original:**
- Validación de campos en tiempo real
- Feedback visual al usuario (spinner, mensaje de confirmación)
- Diseño limpio sin errores de layout

---

### 7. `Footer.tsx`
**Qué lleva:**
- Logo
- Columna Nicaragua: dirección + teléfonos + email
- Columna Guatemala: dirección + teléfonos + email
- Horarios de atención
- Íconos de redes sociales: Facebook · Instagram · TikTok · YouTube · WhatsApp
- Copyright

**Mejora vs original:**
- Layout en grid de 3 columnas
- Íconos sociales con hover de color
- Fondo oscuro con texto claro

---

### 8. `WhatsAppButton.tsx`
**Qué lleva:**
- Botón flotante fijo en la esquina inferior derecha
- Ícono de WhatsApp
- Al hacer clic abre el chat de WhatsApp con mensaje predefinido
- Animación de pulso para llamar la atención

---

##  API de contacto — `app/api/contact/route.ts`

```ts
// Recibe: nombre, email, teléfono, mensaje
// Envía email con Resend a la bandeja de la empresa
// Responde: { success: true } o { error: "mensaje" }
```

**Setup de Resend:**
1. Crear cuenta en resend.com (gratis)
2. Obtener API Key
3. Agregar al `.env.local`:
```
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxx
EMAIL_DESTINO=tu@email.com
```

---

##  Orden de construcción recomendado

```
[ ] 1. Configurar globals.css con colores y fuentes
[ ] 2. Armar layout.tsx con metadata SEO
[ ] 3. Navbar (necesario para ver el resto bien)
[ ] 4. Hero (primera impresión)
[ ] 5. QuienesSomos
[ ] 6. Servicios
[ ] 7. Catalogos
[ ] 8. Contacto (solo visual primero)
[ ] 9. Footer
[ ] 10. WhatsAppButton flotante
[ ] 11. API de contacto con Resend
[ ] 12. Conectar formulario con la API
[ ] 13. Revisar responsive en móvil
[ ] 14. Revisar SEO (metadata, og:image, favicon)
[ ] 15. Deploy en Vercel
[ ] 16. Conectar dominio de Namecheap
```

---

##  Deploy en Vercel

```bash
# 1. Subir a GitHub
git add .
git commit -m "MVP inicial - Soluciones Exactas"
git push origin main

# 2. En vercel.com
# - Importar repositorio
# - Agregar variables de entorno:
#   RESEND_API_KEY=re_xxxxxxxxx
#   EMAIL_DESTINO=correo@empresa.com

# 3. Conectar dominio Namecheap
# - En Vercel: Settings → Domains → agregar tu dominio
# - En Namecheap: cambiar Nameservers a los de Vercel
```

---

##  Checklist final MVP

- [ ] Navbar funcional con scroll suave
- [ ] Hero con botón WhatsApp activo
- [ ] Sección Quiénes Somos completa
- [ ] Grid de servicios con íconos
- [ ] Catálogos con links funcionales
- [ ] Formulario envía email real
- [ ] Footer con datos de contacto
- [ ] Botón flotante de WhatsApp
- [ ] Responsive en móvil ✦
- [ ] SSL activo en Vercel ✦
- [ ] Dominio propio conectado ✦
- [ ] Sin errores en consola ✦

---

##  Dependencias del proyecto

```bash
# Ya incluidas al crear el proyecto
# next, react, react-dom, typescript, tailwindcss

# Agregar:
pnpm add resend              # Envío de emails
pnpm add lucide-react        # Íconos SVG
pnpm add clsx                # Manejo dinámico de clases CSS
```

---

>  **Tip:** Construí componente por componente en el orden de la lista. Así siempre tenés algo funcional que mostrar a tus supervisores en cualquier punto del desarrollo.
