# 2030 Capital

Vista previa privada bilingüe. El sitio se sirve desde `dist/`. La configuración editorial está en `dist/config.js`.

## Entrega al desarrollador

- **HTML autónomo.** Publicar `2030-Capital.html` como `index.html` para usar el idioma compatible preferido del navegador. Inglés por defecto si no hay una preferencia compatible. `?lang=es` y `?lang=en` la anulan.
- **Idioma por país.** En Cloudflare Pages, desplegar el proyecto desde su raíz con `dist` como directorio de salida, sin comando de compilación. La carpeta `functions/` va en la raíz del proyecto. Desplegar mediante Git o `npx wrangler pages deploy dist --project-name NOMBRE` desde esa raíz. El middleware usa el país que Cloudflare detecta por IP y el selector manual tiene prioridad. Para otro alojamiento, reproducir esa regla en el servidor o CDN.
- **Solicitudes.** La URL de Google Forms está configurada. El botón abre el formulario integrado y ofrece un enlace directo. Se pide a Google el idioma de interfaz con `hl`. Los títulos y preguntas conservan el idioma en que se editaron en Google Forms. Antes de compartirlo, verificar en una sesión sin iniciar si el formulario está publicado, acepta respuestas y permite el acceso al público previsto.

## Identidad

Obsidiana #080A0D, grafito #12151B, champán #C1AB80 y marfil #F4F1EA. Violeta #9D83FF y menta #77E3BC se reservan para acentos. Instrument Serif para titulares, Manrope para interfaz y monoespaciada para fechas. Los dos ciclos del símbolo convergen en un punto de inflexión. El símbolo y el logotipo se conservan como SVG. `dist/assets` contiene también las imágenes originales de órbita y arquitectura y la imagen para compartir.

## Antes de activar el lanzamiento

- La web identifica a BM Development ED Ltd. con los datos de su certificado de constitución. Confirmar su función regulatoria, el dominio, el contacto y los territorios autorizados.
- Implementar autorización individual y por jurisdicción en el servidor o proveedor de alojamiento. Los modos de configuración actuales solo cambian la presentación. El alojamiento privado protege el contenido de previsualización, incluido el código estático. No desplegar este mismo paquete con acceso público.
- Aprobar la documentación, la advertencia estatutaria, las condiciones y comisiones, y los procesos de valoración, reembolso, custodia y auditoría.
- Cargar una foto autorizada y autorizar de forma individual cada referencia de prensa y cada caso histórico tras revisar fuentes y operaciones.
- Introducir series macroeconómicas y precios históricos verificados con fecha de corte y fuente. Los gráficos de operaciones comparan exclusivamente los precios de entrada y salida facilitados, antes de costes e impuestos.
- Revisar la configuración del Google Form conectado. Restringir el acceso a las respuestas y la hoja de cálculo al equipo autorizado, deshabilitar el resumen público y publicar el aviso de privacidad aprobado.
- Aplicar las reglas de acceso al paquete de producción antes de habilitar solicitudes. No recoger documentos KYC ni aportaciones con la web o con Google Forms.

## Club educativo

La pestaña Club usa `?view=club`. Su contenido bilingüe y sus páginas de aviso legal, términos y privacidad están en `dist/club.js`. El operador educativo figura con sus datos de registro. Fondo y Club comparten el Google Form y el botón fijo en móvil. Antes de publicar la captación del Club, confirmar la base de los objetivos y aprobar los términos comerciales y de privacidad.
