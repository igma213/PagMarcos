# Marcos Finos Campos — Catálogo y Tarjeta Digital

Página web estática tipo **catálogo + tarjeta de presentación virtual** para **Marcos Finos Campos** (Santa Rosa Jáuregui, Querétaro).

## Estructura del proyecto
- `index.html` — Página principal (Hero, Tarjeta Digital, Acabados, Catálogo, Cotizador por WhatsApp).
- `styles.css` — Estilos responsivos estilo galería.
- `app.js` — Filtros del catálogo, visor ampliado (lightbox), compartir tarjeta y envío a WhatsApp.
- `marcos-finos-campos.vcf` — Archivo vCard para guardar el contacto directo en celular.
- `assets/img/` — Fotografías extraídas del catálogo.
- `.nojekyll` — Evita que GitHub Pages procese el sitio con Jekyll.

## Cómo publicarlo gratis en GitHub Pages
1. Crea un repositorio **público** en GitHub (por ejemplo `marcos-finos-campos`).
2. Sube todos los archivos de esta carpeta al repositorio (`main`).
3. En GitHub entra a **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**, elige la rama `main` y carpeta `/ (root)`, y guarda.
5. En ~1 minuto tu página estará activa en `https://tu-usuario.github.io/marcos-finos-campos/`.

## Cómo conectar un dominio propio después
1. Compra tu dominio (ej. `marcosfinoscampos.com` o `.mx`).
2. En **Settings → Pages → Custom domain**, escribe tu dominio y guarda.
3. En el panel DNS de tu proveedor de dominio agrega:
   - 4 registros `A` apuntando a las IPs de GitHub Pages (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`).
   - Un registro `CNAME` para `www` apuntando a `tu-usuario.github.io`.
4. Activa **Enforce HTTPS** en GitHub Pages una vez que propague el DNS.
