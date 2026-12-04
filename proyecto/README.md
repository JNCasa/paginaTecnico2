# TecnoFrío Rosario

Sitio estático responsive para TecnoFrío Rosario, con páginas independientes: inicio, listado de servicios, nosotros, contacto, aire acondicionado y línea blanca doméstica. La página de línea blanca reúne heladeras y freezers, microondas, lavarropas y lavavajillas.

La página de inicio está en `../index.html`; las demás páginas, estilos, scripts y recursos están en esta carpeta. Para verlo localmente, iniciá un servidor HTTP desde la carpeta que contiene `index.html` y `proyecto` (por ejemplo, `py -m http.server 8000`) y abrí `http://localhost:8000`.

Los títulos, descripciones y fotos de servicio, además de los datos de contacto, se editan en `data/site.json`. La categoría `linea-blanca` contiene los equipos con sus descripciones y fotos. Para indicar una foto pendiente, dejá `photo` vacío; agregá el archivo a `data/imagesAir/` y actualizá esa ruta cuando esté disponible. En `contact`, configurá `whatsapp` con el código de país y el número, solo dígitos (por ejemplo, `5493411234567`), y actualizá teléfono, email, ubicación y disponibilidad cuando corresponda. Las imágenes del carrusel de inicio, las fotos de equipos disponibles y el logo están en `data/imagesAir/`.

El formulario de contacto prepara un email con el nombre, apellido, email y consulta, y abre la aplicación de correo de quien lo completa. No envía el mensaje automáticamente ni requiere un servidor.

## Publicar en GitHub Pages

El workflow `.github/workflows/pages.yml` publica automáticamente el sitio al hacer push a `main`. En el repositorio, seleccioná **Settings → Pages → Build and deployment → Source → GitHub Actions**. Una vez que termine el workflow, el sitio estará disponible en `https://jncasa.github.io/PaginaTecnico/`.
