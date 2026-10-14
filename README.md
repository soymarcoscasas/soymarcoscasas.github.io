# soymarcoscasas.github.io

Portfolio de Marcos Casas, desarrollador web. Next.js 16 con exportación estática, React 19, TypeScript y Tailwind CSS 4.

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
3. Reinicia `npm run dev`.

Sin clave, `npm run dev` simula el envío (aparece un aviso de «Modo prueba») y un build de producción muestra un error al enviar, sin hacer ninguna petición. La clave se incluye en el JavaScript público al compilar; Web3Forms la considera pública.

## Imágenes

Los originales están en `assets/originales/proactrip/` (no se publican). Las versiones de la web se generan con:

```bash
npm run images            # WebP de 1600 px, miniaturas de 480 px y logo en public/images/proactrip/
npm run build && npm run og   # imagen para compartir public/images/og.png (1200x630, modo oscuro)
```

- `images` usa `sharp`, que ya instala Next.js: no hay que añadir nada.
- `og` necesita Google Chrome instalado (o su ruta en la variable `CHROME_PATH`) y Node.js 22.18 o superior. Toma el nombre, el titular y la frase de `src/content/profile.ts`, así que conviene volver a ejecutarlo si cambian.
