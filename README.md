# 📋 Optimizador de Staff Médico

Sistema inteligente de gestión y optimización de agendas médicas para centros de salud.

## 🎯 Características

### ✅ Funcionalidades Principales

1. **Carga de Staff Mensual**
   - Importa archivos Excel con el staff de médicos
   - Soporta múltiples centros médicos
   - Procesa horarios automáticamente

2. **Visualización de Calendario Semanal**
   - Vista en cuadrícula de 7 días x 14 horas (7am - 9pm)
   - Identificación visual de ocupación por horario
   - Códigos de color para espacios disponibles

3. **Análisis de Espacios Disponibles**
   - Identifica horarios con menor ocupación
   - Muestra capacidad disponible por franja horaria
   - Prioriza oportunidades de expansión

4. **Optimización Automática**
   - Asignación inteligente de especialidades prioritarias:
     1. **Traumatología** (Mayor rentabilidad)
     2. **Ginecología**
     3. **Pediatría**
     4. **Gastroenterología**
     5. **Otorrinolaringología**
   - Distribución óptima en horarios disponibles

5. **Creación Manual de Agendas**
   - Interfaz intuitiva para agregar nuevas agendas
   - Selección de especialidad, día y horario
   - Integración con visualización en tiempo real

6. **Exportación de Resultados**
   - Descarga de recomendaciones en Excel
   - Incluye priorización y detalles de cada agenda

## 🚀 Instalación y Configuración

### Prerrequisitos

- Node.js 14 o superior
- npm o yarn
- Cuenta de GitHub
- Git

### Paso 1: Clonar e Instalar

```bash
# Descomprimir el paquete
unzip medical-scheduler.zip
cd medical-scheduler

# Instalar dependencias
npm install
```

### Paso 2: Desarrollo Local

```bash
# Iniciar servidor de desarrollo
npm start

# La aplicación se abrirá en http://localhost:3000
```

### Paso 3: Configurar GitHub Pages

```bash
# Inicializar repositorio Git
git init
git add .
git commit -m "Initial commit"

# Crear repositorio en GitHub
# Ir a github.com y crear un nuevo repositorio llamado "medical-scheduler"

# Conectar con GitHub
git remote add origin https://github.com/TU_USUARIO/medical-scheduler.git
git branch -M main
git push -u origin main
```

### Paso 4: Actualizar package.json

Edita `package.json` y cambia la línea:

```json
"homepage": "https://TU_USUARIO.github.io/medical-scheduler"
```

Reemplaza `TU_USUARIO` con tu usuario de GitHub.

### Paso 5: Desplegar en GitHub Pages

```bash
# Instalar gh-pages (si no está)
npm install --save-dev gh-pages

# Desplegar
npm run deploy
```

La aplicación estará disponible en: `https://TU_USUARIO.github.io/medical-scheduler`

### Paso 6: Habilitar GitHub Pages

1. Ve a tu repositorio en GitHub
2. Settings → Pages
3. Source: selecciona `gh-pages` branch
4. Save

## 📊 Uso de la Aplicación

### 1. Cargar Staff Mensual

- Click en "Cargar Staff Mensual (Excel)"
- Selecciona tu archivo Excel con el formato esperado
- El sistema procesará automáticamente todos los datos

### 2. Seleccionar Centro Médico

- Usa el selector para cambiar entre centros
- La vista se actualizará automáticamente

### 3. Visualizar Calendario

- **Vista Calendario**: Muestra la ocupación por día y hora
  - Verde claro: Baja ocupación (oportunidad)
  - Amarillo: Media ocupación
  - Rojo: Alta ocupación
  
- **Vista Espacios Disponibles**: Lista los 30 mejores espacios
  - Ordenados por menor ocupación
  - Muestra capacidad disponible

### 4. Optimización Automática

- Click en "Optimizar Automático"
- El sistema asignará las 5 especialidades prioritarias
- Las nuevas agendas aparecen en el calendario con colores distintivos

### 5. Crear Agenda Manual

- Click en "Nueva Agenda"
- Selecciona:
  - Especialidad
  - Día de la semana
  - Hora de inicio y fin
- Click en "Agregar Agenda"

### 6. Exportar Recomendaciones

- Click en "Exportar"
- Se descargará un archivo Excel con todas las recomendaciones

## 📁 Formato del Archivo Excel

### Hoja: CONSOLIDADO

Columnas requeridas:

| Columna | Descripción | Ejemplo |
|---------|-------------|---------|
| CENTRO MÉDICO | Nombre del centro | ALBORADA |
| NOMBRE MEDICO | Nombre completo | Dr. Juan Pérez |
| ESPECIALIDAD | Especialidad médica | TRAUMATOLOGÍA |
| LUNES | Horario lunes | 08:00 a 13:00 |
| MARTES | Horario martes | 08:00 a 13:00 |
| MIERCOLES | Horario miércoles | - |
| JUEVES | Horario jueves | 14:00 a 18:00 |
| VIERNES | Horario viernes | 08:00 a 13:00 |
| SÁBADO | Horario sábado | - |
| DOMINGO | Horario domingo | - |

**Formato de Horarios:**
- `08:00 a 13:00` (con espacio)
- `8:00 a 13:00` (sin cero inicial)
- `X` o vacío (sin atención)

## 🎨 Priorización de Especialidades

Las especialidades están priorizadas según rentabilidad:

1. 🥇 **Traumatología** - Color: Azul
2. 🥈 **Ginecología** - Color: Rosa
3. 🥉 **Pediatría** - Color: Verde
4. **Gastroenterología** - Color: Naranja
5. **Otorrinolaringología** - Color: Púrpura

## 🔧 Personalización

### Cambiar Especialidades Prioritarias

Edita en `src/App.js`:

```javascript
const ESPECIALIDADES_PRIORITARIAS = [
  { nombre: 'TU_ESPECIALIDAD', prioridad: 1, color: '#3b82f6' },
  // ... más especialidades
];
```

### Ajustar Horarios Laborales

Edita en `src/App.js`:

```javascript
const horasLaborales = Array.from({ length: 14 }, (_, i) => i + 7); // 7am - 9pm
// Cambia los valores según tus necesidades
```

### Modificar Capacidad Máxima

Edita en `src/App.js`:

```javascript
if (ocupados < 3) { // Cambia el umbral
  espacios.push({
    // ...
    capacidad: 5 - ocupados // Cambia la capacidad máxima
  });
}
```

## 📱 Compatibilidad

- ✅ Chrome (recomendado)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Responsive (móvil y tablet)

## 🛠️ Tecnologías

- **React 18** - Framework UI
- **XLSX** - Procesamiento de Excel
- **Lucide React** - Iconos
- **CSS3** - Estilos modernos
- **GitHub Pages** - Hosting gratuito

## 📈 Actualizar el Staff

Para actualizar el staff mensual:

1. Prepara tu nuevo archivo Excel
2. Carga el archivo en la aplicación
3. El sistema actualizará automáticamente todas las vistas
4. Genera nuevas optimizaciones según sea necesario

## 🐛 Solución de Problemas

### El archivo no carga

- Verifica que tenga la hoja "CONSOLIDADO"
- Asegúrate de que las columnas tengan los nombres correctos
- Revisa el formato de horarios

### Los horarios no se muestran

- Verifica el formato: `HH:MM a HH:MM`
- Espacios correctos entre hora y "a"
- Usa "X" para indicar sin atención

### Error al desplegar

```bash
# Limpiar caché y reinstalar
rm -rf node_modules package-lock.json
npm install
npm run deploy
```

## 📞 Soporte

Para problemas o sugerencias:
1. Revisa esta documentación
2. Verifica los logs de consola del navegador
3. Contacta al desarrollador

## 📄 Licencia

Proyecto privado - Todos los derechos reservados

---

**Versión:** 1.0.0  
**Última actualización:** Octubre 2025
