# PassForge

Generador de claves para practicar, con forma de máquina de cortar llaves. Cada clave dibuja su propio perfil de dientes. Está en español y en inglés.

[Probar la demo](https://passforge-demo.portfolio-lucas-nieto.workers.dev). Se entra sin registro.

> Es un ejercicio, no un gestor de contraseñas. El servidor puede descifrar lo que guarda y nadie auditó su seguridad. Usa solo claves inventadas.

![Máquina de PassForge con una clave oculta de 16 caracteres](public/screenshots/dashboard.png)

## Qué hace

- **Genera en el navegador.** Usa Web Crypto y descarta los valores que sesgarían el sorteo.
- **Guarda cifrado.** AES-GCM en el servidor. La lista no incluye el valor: se pide al tocar «Copiar».
- **Separa a cada visitante.** Cada consulta filtra por el usuario de la sesión, que vence en una hora.
- **Pone límites.** Hay cupos por sesión y por día, y se valida el tamaño de todo lo que entra.

## Con qué está hecha

Next.js 16, React 19, TypeScript, Better Auth con acceso anónimo, Prisma y Cloudflare Workers con D1.

| Ruta | Qué hay |
|---|---|
| `components/key-machine.tsx` | La máquina y sus controles |
| `lib/key-shape.ts` | Convierte una clave en el dibujo de la llave |
| `lib/input.ts` | Validación de lo que recibe la API |
| `lib/i18n.ts` | Textos en los dos idiomas |
| `app/api` | Claves y categorías |
| `migrations` | Esquema de D1 |

## Ejecutarla en tu equipo

Crea `.dev.vars` con tres valores propios. `BETTER_AUTH_SECRET` necesita 32 caracteres o más. `ENCRYPTION_KEY` es una clave nueva.

```
BETTER_AUTH_URL=http://localhost:8787
BETTER_AUTH_SECRET=
ENCRYPTION_KEY=
```

```bash
npm ci
npx prisma generate
npm run db:local
npm run build:cloudflare
npx wrangler dev --local
```

Hay que compilarla para probarla completa. `npm run dev` muestra la interfaz, pero no carga el motor de base de datos que usan los Workers.

## Pruebas

```bash
npm test
```

Cubren la generación, los permisos entre visitantes, los límites de tamaño y las traducciones.

## Licencia

MIT. La tipografía Anybody tiene la suya en `app/fonts`.
