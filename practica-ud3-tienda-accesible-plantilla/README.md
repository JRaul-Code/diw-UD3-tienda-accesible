# Olivar de la Sierra · Práctica UD3 (accesibilidad de una tienda online)

Nombre y apellidos: José Raúl Sánchez Serena

## Enlaces

- Repositorio:
- Página publicada (GitHub Pages):

## 0.5 Introducción

1. **Exploración inicial.** Abre `index.html` en el navegador. Recorre la tienda primero con el ratón y luego solo con `Tab`, `Mayús + Tab`, `Enter` y `Espacio`. Fíjate en si ves el foco y si puedes añadir un producto al carrito y enviar el formulario.
   - Con el ratón: Pagina accesible sin problemas pero falta feedback visual al clikear por ejemplo en añadir un producto al carro.
   - Solo con el teclado: No funciona el sistema de tabulado por lo que es inaccesible sin raton.

2. **Auditoría automática inicial.** Analiza la página original con axe DevTools, WAVE o Lighthouse. Anota en el apartado 3 la herramienta, la puntuación o el número de errores y qué problemas detectó. Guarda una captura en `capturas/antes.png`.
   - Problemas que señaló la herramienta: 8 errores, 33 contrast errors y 12 alertas.

## 1. Las 15 mejoras

Completa una ficha por cada mejora que apliques. Indica el archivo y el elemento, describe qué cambiaste y explica con tus palabras qué problema resolviste y a quién ayuda.

### Mejora 1 · Foco visible al navegar con el teclado

**Dónde**

`styles/estilos.css`, regla `*:focus`.

**Qué he cambiado**

Quité la regla que ocultaba el contorno del foco y añadí un estilo con `:focus-visible` para que se vea qué enlace, botón o campo está seleccionado al navegar con el teclado.

**Criterio WCAG**

2.4.7 Foco visible (AA).

**Por qué**

Al pulsar Tab, el foco cambiaba de elemento sin una señal visible. El contorno permite a las personas que navegan con el teclado saber qué control pueden activar o en qué campo pueden escribir.

### Mejora 2 · Botones utilizables con el teclado

**Dónde**

`index.html`, botones «Añadir al carrito» y «Enviar mensaje», y `js/script.js`, evento de envío del formulario.

**Qué he cambiado**

Sustituí los cuatro `<div>` por botones nativos. Los tres botones del carrito usan `type="button"` y el del formulario usa `type="submit"`. Conecté la validación al evento `submit` del formulario.

**Criterio WCAG**

2.1.1 Teclado (A).

**Por qué**

Antes, Tab se saltaba estos controles porque eran elementos `<div>` con un evento de clic. Con botones nativos, las personas que navegan sin ratón pueden llegar a ellos con Tab y activarlos con Enter o Espacio. El lector de pantalla también los identifica como botones.

### Mejora 3

**Dónde**

…

**Qué he cambiado**

…

**Criterio WCAG**

…

**Por qué**

…

### Mejora 4

**Dónde**

…

**Qué he cambiado**

…

**Criterio WCAG**

…

**Por qué**

…

### Mejora 5

**Dónde**

…

**Qué he cambiado**

…

**Criterio WCAG**

…

**Por qué**

…

### Mejora 6

**Dónde**

…

**Qué he cambiado**

…

**Criterio WCAG**

…

**Por qué**

…

### Mejora 7

**Dónde**

…

**Qué he cambiado**

…

**Criterio WCAG**

…

**Por qué**

…

### Mejora 8

**Dónde**

…

**Qué he cambiado**

…

**Criterio WCAG**

…

**Por qué**

…

### Mejora 9

**Dónde**

…

**Qué he cambiado**

…

**Criterio WCAG**

…

**Por qué**

…

### Mejora 10

**Dónde**

…

**Qué he cambiado**

…

**Criterio WCAG**

…

**Por qué**

…

### Mejora 11

**Dónde**

…

**Qué he cambiado**

…

**Criterio WCAG**

…

**Por qué**

…

### Mejora 12

**Dónde**

…

**Qué he cambiado**

…

**Criterio WCAG**

…

**Por qué**

…

### Mejora 13

**Dónde**

…

**Qué he cambiado**

…

**Criterio WCAG**

…

**Por qué**

…

### Mejora 14

**Dónde**

…

**Qué he cambiado**

…

**Criterio WCAG**

…

**Por qué**

…

### Mejora 15

**Dónde**

…

**Qué he cambiado**

…

**Criterio WCAG**

…

**Por qué**

…

## 2. Retos extra (opcional)

| Reto | Qué he hecho | Criterio WCAG | Por qué |
| ---- | ------------ | ------------- | ------- |
| A    |              |               |         |
| B    |              |               |         |

## 3. Auditoría automática (antes y después)

Herramienta utilizada (axe DevTools, WAVE o Lighthouse):

- Resultado **antes** de mis cambios (nº de errores o puntuación):
- Resultado **después** de mis cambios:
- Problemas que la herramienta **no** detectó y que encontraste tú (indica cuáles y cómo los encontraste):

## 4. Pruebas manuales

(Marca con una X lo que has comprobado y anota qué has visto.)

- [ ] Recorrer la página solo con el teclado (Tab, Mayús+Tab, Enter y Espacio):
- [ ] Ampliar la página al 200 % y a 400 % (ancho equivalente de 320 px):
- [ ] Probar el formulario con errores (vacío y con un correo sin @):
- [ ] Escuchar la página con un lector de pantalla (Orca en Linux, NVDA en Windows) durante al menos un minuto:

## 5. Reflexión

1. ¿Qué mejora crees que beneficia a más tipos de usuarios? Razónalo:
2. ¿Por qué un `<div onclick="...">` no equivale a un `<button>`? Pon al menos tres diferencias:
3. ¿Qué no puede detectar una herramienta automática y por qué sigue siendo necesaria la revisión manual?
4. ¿Qué nivel de conformidad WCAG (A, AA o AAA) crees que cumple ahora la página? ¿Qué más comprobarías para afirmarlo?
