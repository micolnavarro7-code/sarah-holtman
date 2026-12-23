# Sarah Holtman Management — Guía de edición y acceso

Web estática (HTML + CSS + JavaScript). Todo vive en la carpeta `web/`.

```
web/
├─ index.html                → estructura de la página
├─ assets/
│  ├─ css/styles.css          → diseño (colores, tipografías, espaciados)
│  ├─ js/script.js            → TEXTOS (4 idiomas) + contacto
│  └─ img/                    → todas las fotos
├─ GUIA-EDICION.md            → esta guía
└─ ACCESO-VERCEL-Y-DOMINIO.md → compartir Vercel y el dominio
```

---

## 1. Cambiar TEXTOS

Casi todos los textos están en **`web/assets/js/script.js`**, dentro del
diccionario `I18N`, organizado por idioma: `en` (inglés), `es` (español),
`fr` (francés), `it` (italiano).

Cada frase tiene una "clave" que se repite en los 4 idiomas. Ejemplo:

```js
"hero.sub": "A trusted person, a world of possibilities.",   // dentro de en:
"hero.sub": "Una persona de confianza, un mundo de posibilidades.",  // dentro de es:
```

**Para cambiar una frase:** busca su clave y edita el texto entre comillas.
⚠️ Importante: si cambias una frase en un idioma, cámbiala también en los
otros 3 para que esté traducida.

El nombre **"Sarah Holtman"** (cabecera y pie de página) está directamente en
`index.html` porque es igual en todos los idiomas. La portada ya no lleva el
nombre ni el eyebrow; solo muestra el lugar y el lema sobre la foto.

## 2. Cambiar el TELÉFONO, EMAIL o WhatsApp

En **`web/assets/js/script.js`**, al principio, bloque `CONFIG`:

```js
const CONFIG = {
  email:    "sarahholtmanmanagement@gmail.com",
  phone:    "+34 681 080 700",
  whatsapp: "34681080700",   // sin + ni espacios
};
```

## 3. Cambiar FOTOS

Las fotos están en **`web/assets/img/`**. Para sustituir una, guarda la nueva
con el **mismo nombre** encima de la antigua:

| Archivo              | Dónde aparece                         |
|----------------------|---------------------------------------|
| `hero.jpg`           | Fondo de la portada                   |
| `portrait.jpg`       | Foto personal de Sarah (sección "Nosotros") |
| `aviation.jpg`       | Servicio 01 — Viajes                  |
| `real-estate.png`    | Servicio 02 — Inmobiliario            |
| `yachts.jpg`         | Servicio 03 — Yates                   |
| `events.png`         | Servicio 04 — Eventos                 |
| `shopping.jpg`       | Servicio 05 — Compras                 |
| `assistance.png`     | Servicio 06 — Asistencia Personal     |
| `dest-costablanca.jpg`, `dest-monaco.jpg`, `dest-ibiza.jpg` | Destinos |

> Consejo: usa fotos horizontales y de buena calidad. Se recortan solas para
> encajar, así que lo importante debe quedar centrado.

## 4. Ver los cambios en el ordenador

Abre `web/index.html` con doble clic en el navegador. El selector de idioma
(arriba a la derecha: EN / ES / FR / IT) recuerda el último idioma elegido.

---

## 5. Cómo accede Sarah y hace cambios

Hay dos formas de hacer cambios en la web. Por defecto usamos la **Opción 1**;
la **Opción 2** está disponible cuando quieras tocar textos tú misma.

> ℹ️ Importante: el acceso a **Vercel** (ver [`ACCESO-VERCEL-Y-DOMINIO.md`](ACCESO-VERCEL-Y-DOMINIO.md))
> sirve para **ver** la web publicada, las estadísticas y el dominio, **no para
> editar los textos**. Los textos y las fotos se cambian en **GitHub** (Opción 2)
> o pidiéndomelos a mí (Opción 1).

### Opción 1 — Me lo pides y lo cambio yo *(la recomendada por ahora)*
Me mandas por mensaje el texto o la foto nueva y lo actualizo yo. En cuanto lo
subo, la web se vuelve a publicar sola en ~1 minuto.
- ✅ Cero riesgo, no necesitas cuenta ni aprender nada.
- Ideal para cambios de vez en cuando.

### Opción 2 — Editar tú misma en GitHub *(para textos y fotos sencillos)*
Para poder editar tú, antes hay que preparar **dos cosas una sola vez**:
1. Que tengas una **cuenta de GitHub** (gratis) → https://github.com/signup
2. Que te **invite como colaboradora** al repositorio: *Settings → Collaborators
   → Add people →* tu usuario. Aceptas la invitación desde tu email.

Una vez hecho eso, para **cambiar un texto**:
1. Entra al repositorio → carpeta `assets/js` → archivo `script.js`.
2. Pulsa el **lápiz** ✏️ (arriba a la derecha del archivo).
3. Busca la frase y cámbiala **entre las comillas** (sin tocar comillas ni comas).
   Acuérdate de cambiarla en los **4 idiomas** (`en`, `es`, `fr`, `it`).
4. Abajo, botón verde **"Commit changes"**.
5. En ~1 minuto la web se actualiza sola.

Para **cambiar una foto**: entra a `assets/img`, sube la nueva **con el mismo
nombre** que la antigua (p. ej. `portrait.jpg`).

> ⚠️ Estás editando **código real**. Una comilla o una coma de más y la web
> puede quedarse en blanco. Vale para retoques simples, no para rediseñar. Si
> tienes dudas, mejor Opción 1.

### Opción 3 — Editor visual tipo "Word" *(si en el futuro quieres autonomía total)*
Migrar la web a un gestor visual (WordPress, Framer, Webflow…) donde editas
pinchando, con vista previa y sin miedo a romper nada. Implica rehacer la web
sobre esa plataforma (trabajo extra) y suele tener cuota mensual (~10–25 €/mes).
Se puede valorar más adelante si hace falta.
