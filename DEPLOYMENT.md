# 🚀 Guía de Deployment - LoL Account Manager

## Pasos para deployar en Vercel (GRATIS)

### 1. Crea una cuenta en Vercel
- Ve a: https://vercel.com
- Regístrate con GitHub, Google o Email

### 2. Instala Vercel CLI (opcional pero recomendado)
```bash
npm install -g vercel
```

### 3. Deploy desde la terminal

#### Opción A: Deploy con CLI
```bash
# Desde la carpeta del proyecto
vercel

# Sigue las instrucciones:
# - Set up and deploy? Yes
# - Which scope? (tu cuenta)
# - Link to existing project? No
# - Project name? lol-manager (o el que quieras)
# - In which directory? ./ (enter)
# - Override settings? No
```

#### Opción B: Deploy desde GitHub
1. Sube el código a un repositorio de GitHub
2. Ve a vercel.com → "Import Project"
3. Conecta tu repositorio de GitHub
4. Vercel detectará automáticamente que es un proyecto Vite
5. Click en "Deploy"

### 4. Configuración Post-Deploy

Una vez deployado, Vercel te dará una URL como:
```
https://lol-manager.vercel.app
```

### 5. Instalar en tu celular

1. **En tu celular**, abre la URL en Chrome/Safari
2. **Android (Chrome)**:
   - Menú → "Instalar aplicación"
   - O icono "+" en la barra de direcciones
3. **iOS (Safari)**:
   - Botón Compartir (cuadro con flecha)
   - "Agregar a pantalla de inicio"

¡Y listo! Tendrás un icono en tu celular como cualquier app nativa.

---

## 📝 Notas Importantes

### API Key
- Necesitarás ingresar tu API key de Riot en la app (botón ⚙️)
- La key se guarda en localStorage del navegador
- Es segura porque solo vive en tu celular

### Updates
- Cuando hagas cambios y hagas push a GitHub, Vercel auto-deploya
- La app se actualiza automáticamente en los celulares

### Dominio Custom (Opcional)
- Puedes agregar tu propio dominio en Vercel (gratis)
- Ej: `lolmanager.tudominio.com`

---

## 🔧 Troubleshooting

### Si la API no funciona:
1. Verifica que `vercel.json` esté en la raíz del proyecto
2. Checa que la API key sea válida
3. Verifica en la consola del navegador (F12) si hay errores

### Si no aparece el icono de instalar:
- Asegúrate de estar en HTTPS (Vercel lo hace automático)
- Verifica que `manifest.json` esté en `/public`
- Recarga la página (Ctrl+F5)

¿Problemas? Escríbeme y te ayudo.
