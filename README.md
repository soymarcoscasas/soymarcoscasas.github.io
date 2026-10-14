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
