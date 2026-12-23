# Acceso a Vercel y dominio

La web está alojada en **Vercel**, conectada al repositorio de GitHub. Cada vez
que se hace `push` a la rama `main`, Vercel vuelve a publicar la web sola.

Este documento explica dos cosas:
- **A)** Cómo comparto el acceso de Vercel con Sarah.
- **B)** Cómo compra Sarah el dominio dentro de Vercel y cómo lo conecto yo.

> Nota honesta sobre el plan: el plan **Hobby** de Vercel es gratis pero está
> pensado para proyectos personales/no comerciales. Para un negocio, lo correcto
> según sus condiciones es el plan **Pro** (~20 $/mes por miembro). Se puede
> empezar y valorarlo. Invitar colaboradores a un *Team* también requiere un
> Team (no se puede en una cuenta personal Hobby).

---

## A) Compartir el acceso de Vercel con Sarah

1. En https://vercel.com, entra con tu cuenta y asegúrate de que el proyecto
   está dentro de un **Team** (si está en tu cuenta personal, crea un Team:
   menú del nombre arriba a la izquierda → **Create Team**).
2. Entra al **Team → Settings → Members**.
3. Pulsa **Invite** e introduce el **email de Sarah**.
4. Elige el rol (**Member** es suficiente) y envía la invitación.
5. Sarah recibe un email, crea una **cuenta de Vercel gratis** y acepta la
   invitación. A partir de ahí ve el proyecto, los despliegues, el dominio y las
   estadísticas.

> Recuerda: este acceso es para **ver y gestionar**, no para editar los textos.
> Los textos/fotos se cambian en GitHub (ver `GUIA-EDICION.md`, Opción 2).

---

## B) Que Sarah compre el dominio en Vercel, y yo lo conecto

**Ventaja de comprarlo en Vercel:** la configuración de DNS es **automática**,
no hay que tocar nada ni esperar propagaciones largas. Es la vía más rápida y
sin complicaciones para llegar a tiempo.

### Paso 1 — Sarah compra el dominio (ella paga)
1. Con Sarah **dentro del mismo Team** (o en su propia cuenta), ir a
   **Domains** (menú superior) → **Buy a Domain**.
2. Buscar **`sarahholtmanmanagement.com`**.
3. Si aparece disponible, **Buy / Purchase** y completar el pago **con su
   tarjeta** (~10–14 €/año, se renueva solo cada año).
   - Para que pague Sarah: que la tarjeta del Team/cuenta sea la suya
     (*Settings → Billing*), o que haga ella la compra estando logueada.

### Paso 2 — Yo conecto el dominio al proyecto
1. Entrar al **proyecto → Settings → Domains**.
2. **Add Domain** → escribir `sarahholtmanmanagement.com` → **Add**.
3. Como el dominio está comprado en el mismo Team, Vercel lo verifica al
   instante y configura el DNS solo.
4. Añadir también `www.sarahholtmanmanagement.com` y dejar una como principal
   con **redirección** de la otra (recomendado: `www` como principal, y el
   dominio "pelado" redirige a `www`).
5. Comprobar que `https://www.sarahholtmanmanagement.com` abre la web con el
   candado (HTTPS lo pone Vercel automáticamente).

### Paso 3 — QR
El QR ya está generado y apunta a `www.sarahholtmanmanagement.com`
(archivos `QR-sarahholtmanmanagement*.png/.svg`). **Empezará a funcionar en
cuanto el dominio esté conectado** (Paso 2). Conviene hacer los pasos A y B
**cuanto antes**, sin esperar a la foto, para llegar con margen al evento.

---

## Alternativa si Sarah prefiere comprarlo en su propia cuenta
Si no quiere compartir Team ni poner su tarjeta en el Team, puede comprar el
dominio en **su propia cuenta de Vercel** (o en otro registrador) y luego:
- invitarme a mí a su proyecto/Team para conectarlo, **o**
- pasarme acceso a la gestión de DNS para apuntarlo a la web.
El resultado es el mismo; solo cambia en qué cuenta queda la factura del dominio.
