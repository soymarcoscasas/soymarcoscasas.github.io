# soymarcoscasas.github.io

Portfolio de Marcos Casas, desarrollador Full Stack: **[soymarcoscasas.github.io](https://soymarcoscasas.github.io)**

Hecho con Next.js 16 (exportación estática), React 19, TypeScript y Tailwind CSS 4. Se publica en GitHub Pages automáticamente con GitHub Actions en cada push a `main`.

## Ejecutarlo en local

Requiere Node.js 20.9 o superior y npm.

```bash
npm ci          # instala las dependencias exactas de package-lock.json
npm run dev     # servidor de desarrollo en http://localhost:3000
npm run build   # genera la web estática en out/
```

## Formulario de contacto

El formulario envía los mensajes con [Web3Forms](https://web3forms.com). La clave de acceso se lee de `NEXT_PUBLIC_WEB3FORMS_KEY`:

1. Copia `.env.example` como `.env.local` (git lo ignora).
2. Pon tu clave en `NEXT_PUBLIC_WEB3FORMS_KEY=`.
3. Vuelve a ejecutar `npm run build`.

`npm run dev` siempre simula el envío (aparece un aviso de «Modo prueba»), porque Web3Forms no puede validar la clave de prueba de hCaptcha. Los envíos reales solo se prueban en la web publicada. Un build de producción sin clave muestra un error al enviar, sin hacer ninguna petición. La clave se incluye en el JavaScript público al compilar; Web3Forms la considera pública.

## Logos de tecnologías

Los logos de «Con qué trabajo» salen de [devicon](https://github.com/devicons/devicon) (licencia MIT) y se incrustan al compilar. Las marcas pertenecen a sus propietarios.

## Imágenes

Los originales están en `assets/originales/proactrip/` (no se publican). Las versiones de la web se generan con:

```bash
npm run images            # WebP de 1600 px, miniaturas de 480 px y logo en public/images/proactrip/
npm run build && npm run og   # imagen para compartir public/images/og.png (1200x630, modo oscuro)
```

- `images` usa `sharp`, que ya instala Next.js: no hay que añadir nada.
- `og` necesita Google Chrome instalado (o su ruta en la variable `CHROME_PATH`) y Node.js 22.18 o superior. Toma el nombre y el titular de `src/content/profile.ts`, así que conviene volver a ejecutarlo si cambian.

## Publicación

El workflow `.github/workflows/deploy.yml` compila la web y la publica en GitHub Pages en cada push a `main`. Necesita el secreto `WEB3FORMS_KEY` (Settings → Secrets and variables → Actions); si falta, el workflow se detiene sin publicar.
