# TikTok con varias aplicaciones

Este cambio agrega cuatro aplicaciones TikTok adicionales a Postiz v2.23.0. Cada una usa credenciales e identificador propios para OAuth, publicaciones y borradores, ajustes, vista previa y analítica. La integración original conserva su identificador y credenciales.

## Archivos modificados y agregados

- libraries/nestjs-libraries/src/integrations/social/tiktok.provider.ts: credenciales y URI OAuth configurables.
- libraries/nestjs-libraries/src/integrations/social/tiktok.extra.provider.ts: proveedores de los espacios 2 a 5.
- libraries/nestjs-libraries/src/integrations/integration.manager.ts: registro si ambas credenciales están configuradas.
- libraries/nestjs-libraries/src/dtos/posts/providers-settings/all.providers.settings.ts: discriminadores DTO.
- apps/frontend/src/components/new-launch/providers/show.all.providers.tsx: ajustes y vista previa.
- apps/frontend/src/components/platform-analytics/platform.analytics.tsx: analítica y periodos.
- apps/frontend/public/icons/platforms/tiktok-2.png a tiktok-5.png: iconos.
- .env.example y docker-compose.yaml: nuevas variables vacías.
- .github/workflows/build-custom.yml: construcción de imagen; build.yml y build-containers.yml limitados al repositorio upstream.
- CUSTOM.md: documentación de esta personalización.

## Variables de entorno

| Espacio | Variables |
|---|---|
| 1 | TIKTOK_CLIENT_ID y TIKTOK_CLIENT_SECRET |
| 2 | TIKTOK_2_CLIENT_ID y TIKTOK_2_CLIENT_SECRET |
| 3 | TIKTOK_3_CLIENT_ID y TIKTOK_3_CLIENT_SECRET |
| 4 | TIKTOK_4_CLIENT_ID y TIKTOK_4_CLIENT_SECRET |
| 5 | TIKTOK_5_CLIENT_ID y TIKTOK_5_CLIENT_SECRET |

Los espacios 2 a 5 aparecen en «Add Channel» solo cuando las dos variables correspondientes no están vacías.

## URI de redirección OAuth

Registra en cada app la URI con el host público de Postiz:

- Espacio 1: https://<postiz-host>/integrations/social/tiktok
- Espacio 2: https://<postiz-host>/integrations/social/tiktok-2
- Espacio 3: https://<postiz-host>/integrations/social/tiktok-3
- Espacio 4: https://<postiz-host>/integrations/social/tiktok-4
- Espacio 5: https://<postiz-host>/integrations/social/tiktok-5

## Imagen del contenedor

Al hacer push a main o ejecutar manualmente «Build Custom Image», GitHub Actions construye Dockerfile.dev para linux/amd64 y publica en ghcr.io/<owner-en-minúsculas>/postiz-custom con las etiquetas v2.23.0-informes.2 y sha-<7-caracteres-del-commit>.

La etiqueta v2.23.0-multitiktok es la versión anterior, sin el informe de redes; sigue publicada y sirve para volver atrás.

## Informe de redes

GET /public/v1/report/:integration?since=AAAA-MM-DD&until=AAAA-MM-DD devuelve las cifras de una cuenta leídas de su red: seguidores, enlace, alcance único del rango y, por día, visualizaciones, alcance, seguidores nuevos, interacciones y publicaciones. Solo lee. Parámetros opcionales:

- utcOffset: minutos respecto a UTC en que empieza el día (Colombia: -300).
- daily=false: solo seguidores, enlace y alcance del rango.
- cursor: continúa una lectura que devolvió next.

Cada red lo implementa en el método report de su proveedor (facebook, instagram, instagram-standalone, tiktok). TikTok no da cifras por día ni alcance: devuelve en items los totales de cada video, por páginas, y retryAfter cuando pide esperar.

## Reaplicar en una versión nueva

1. Actualiza la rama base a la versión nueva y crea una rama de trabajo.
2. Reaplica los cambios revisando proveedor y registro TikTok, DTO, mapa de componentes, analítica, variables y workflows; resuelve conflictos según la estructura nueva.
3. Comprueba que OAuth usa el identificador del proveedor y cada app usa sus propias credenciales.
4. Revisa el diff y ejecuta las verificaciones y el build adecuados antes de publicar la imagen.
