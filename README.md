# Portal IPS: prototipo de microfrontends

## Ejecutar

Usar Node.js 22.13 o superior de la rama 22 LTS, o Node.js 24 LTS:

```bash
npm install
npm run dev
```

Abrir **http://127.0.0.1:4173**. El comando compila y sirve el Shell y los dos remotos; mantener la terminal abierta. Para detenerlos, pulsar `Ctrl+C`.

Usuario ficticio de demostración: `1020456789` / `1234`.

## Organización

- `apps/shell`: sesión, navegación y composición de los módulos.
- `apps/mf-agendamiento`: reserva y store Redux independiente; puerto 4174.
- `apps/mf-citas`: consulta y cancelación con su propio store; puerto 4175.
- `packages/shared-ui`: componentes, estilos, tipos y accesibilidad reutilizables.
- `packages/mock-api`: servicios y datos ficticios.

Los remotos se compilan por separado y el Shell los carga en tiempo de ejecución mediante Module Federation. Las direcciones locales están configuradas en `apps/shell/vite.config.ts`. Si un remoto no está disponible, el Shell muestra un mensaje y el otro módulo puede seguir funcionando.

Para compilar un módulo por separado, ejecutar `npm run build -w @ips/mf-agendamiento` o `npm run build -w @ips/mf-citas`; para servirlo, usar el mismo comando con `serve`. Ejecutar `npm run build` para compilar todo y `npm run lint` para revisar el código.

## Alcance del prototipo

La sesión ficticia se guarda en `sessionStorage`. Las citas ficticias se guardan en `localStorage` del origen del Shell; el evento `ips:appointments-changed:v1` avisa de cambios en la misma ventana. Esto permite mantenerlas al recargar, pero no sincroniza distintos navegadores o dispositivos ni sustituye un servidor. No usar datos reales de pacientes.
