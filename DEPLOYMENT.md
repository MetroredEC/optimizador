# 🚀 Guía de Despliegue Rápido en GitHub Pages

## Pasos Rápidos

### 1. Preparación Inicial

```bash
# Navegar al directorio del proyecto
cd medical-scheduler

# Instalar dependencias
npm install
```

### 2. Probar Localmente

```bash
# Iniciar servidor de desarrollo
npm start

# Abrir http://localhost:3000 en tu navegador
# Probar cargar un archivo Excel
```

### 3. Configurar GitHub

#### A. Crear Repositorio en GitHub

1. Ve a https://github.com/new
2. Nombre del repositorio: `medical-scheduler`
3. Descripción: "Sistema de optimización de staff médico"
4. Visibilidad: Privado (recomendado)
5. Click en "Create repository"

#### B. Actualizar package.json

Abre `package.json` y modifica:

```json
"homepage": "https://TU_USUARIO.github.io/medical-scheduler"
```

Reemplaza `TU_USUARIO` con tu usuario de GitHub.

### 4. Subir Código

```bash
# Inicializar Git
git init

# Agregar archivos
git add .

# Primer commit
git commit -m "Initial commit: Medical Scheduler App"

# Conectar con GitHub (reemplaza TU_USUARIO)
git remote add origin https://github.com/TU_USUARIO/medical-scheduler.git

# Subir código
git branch -M main
git push -u origin main
```

### 5. Desplegar

```bash
# Desplegar a GitHub Pages
npm run deploy
```

Este comando:
- Construye la aplicación para producción
- Crea una rama `gh-pages`
- Sube los archivos estáticos

### 6. Verificar Despliegue

1. Ve a tu repositorio en GitHub
2. Settings → Pages
3. Verifica que diga: "Your site is published at https://TU_USUARIO.github.io/medical-scheduler"
4. Espera 1-2 minutos
5. Visita la URL

## 🔄 Actualizar la Aplicación

Cuando hagas cambios:

```bash
# 1. Guardar cambios
git add .
git commit -m "Descripción de los cambios"
git push

# 2. Re-desplegar
npm run deploy
```

## ⚙️ Configuración Avanzada

### Dominio Personalizado

Si tienes un dominio propio:

1. Crea archivo `public/CNAME`:
```
tudominio.com
```

2. En GitHub Settings → Pages:
   - Custom domain: `tudominio.com`
   - Enforce HTTPS: ✅

3. En tu proveedor DNS:
   - Tipo A: `185.199.108.153`
   - Tipo A: `185.199.109.153`
   - Tipo A: `185.199.110.153`
   - Tipo A: `185.199.111.153`

### Variables de Entorno

Para configuraciones específicas, crea `.env`:

```env
REACT_APP_API_URL=https://api.tudominio.com
REACT_APP_VERSION=1.0.0
```

## 🐛 Solución de Problemas Comunes

### Error: "npm: command not found"

Instala Node.js desde https://nodejs.org/

### Error al hacer push

```bash
# Si hay conflictos
git pull origin main --rebase
git push origin main
```

### Página en blanco después de desplegar

1. Verifica `package.json` → `homepage` esté correcto
2. Limpia caché:
```bash
rm -rf node_modules build
npm install
npm run deploy
```

### Error 404 en GitHub Pages

- Espera 5-10 minutos después del primer deploy
- Verifica que la rama `gh-pages` exista
- Settings → Pages → Source debe ser `gh-pages`

## 📋 Checklist de Despliegue

- [ ] Node.js instalado
- [ ] Repositorio creado en GitHub
- [ ] `package.json` → `homepage` actualizado
- [ ] Código subido a GitHub
- [ ] `npm run deploy` ejecutado
- [ ] GitHub Pages habilitado
- [ ] URL verificada
- [ ] Archivo Excel de prueba cargado

## 🎯 Siguiente Pasos

Una vez desplegado:

1. **Compartir la URL** con tu equipo
2. **Cargar el staff actual** del mes
3. **Generar optimizaciones** para nuevas agendas
4. **Exportar recomendaciones** y planificar contrataciones

## 💡 Tips

- **Usa el repositorio privado** si manejas datos sensibles
- **Actualiza regularmente** con el staff del mes
- **Exporta las optimizaciones** para revisión con el equipo médico
- **Prueba en local** antes de cada deploy

## 📞 Ayuda

Si necesitas ayuda:

1. Revisa los logs: `npm run build`
2. Verifica la consola del navegador (F12)
3. Revisa la documentación de GitHub Pages

---

**¡Listo!** Tu aplicación estará en línea en minutos. 🎉
