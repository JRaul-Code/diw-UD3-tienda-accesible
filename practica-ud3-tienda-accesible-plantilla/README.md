# Olivar de la Sierra · Práctica UD3 (accesibilidad de una tienda online)

Nombre y apellidos: José Raúl Sánchez Serena

## Enlaces

- Repositorio:
- Página publicada (GitHub Pages):

## 0.5 Introducción

1. **Prueba inicial.** Recorre la tienda con el ratón y luego con el teclado. Comprueba si ves el foco y si puedes usar el carrito y el formulario.
   - Con el ratón: Pagina accesible sin problemas pero falta feedback visual al clikear por ejemplo en añadir un producto al carro.
   - Solo con el teclado: No funciona el sistema de tabulado por lo que es inaccesible sin raton.

2. **Auditoría inicial.** Usa axe DevTools, WAVE o Lighthouse. Anota la herramienta y el resultado en el apartado 3 y guarda la captura en `capturas/antes.png`.
   - Problemas que señaló la herramienta: 8 errores, 33 contrast errors y 12 alertas.

## 1. Las 15 mejoras

Rellena una ficha por mejora. Indica dónde estaba el problema, qué cambiaste y a quién ayuda.

### Mejora 1 · Foco visible al navegar con el teclado

**Dónde**

`styles/estilos.css`, reglas de foco.

**Qué he cambiado**

Añadí un contorno visible al usar Tab.

**Criterio WCAG**

2.4.7 Foco visible (AA).

**Por qué**

Antes no se veía dónde estabas al pulsar Tab. Ahora puedes orientarte sin ratón.

### Mejora 2 · Botones utilizables con el teclado

**Dónde**

`index.html` y `js/script.js`, botones del carrito y del formulario.

**Qué he cambiado**

Cambié los cuatro `<div>` por `<button>` y conecté «Enviar mensaje» a la validación del formulario.

**Criterio WCAG**

2.1.1 Teclado (A).

**Por qué**

Antes, Tab se saltaba los botones. Ahora puedes llegar a ellos y activarlos con Enter o Espacio.

### Mejora 3 · Contraste del texto

**Dónde**

`styles/estilos.css`, colores del texto.

**Qué he cambiado**

Oscurecí el texto, los enlaces y los precios. En los botones, cambié las letras blancas por verde oscuro. El contraste pasó de **T2,85:1** a **7,00:1** en el texto gris y de **1,80:1** a **7,34:1** en los botones.

**Criterio WCAG**

1.4.3 Contraste mínimo (AA).

**Por qué**

El texto claro costaba de leer. Ahora se distingue mejor, sobre todo para personas con baja visión.

### Mejora 4 · Etiquetas del formulario

**Dónde**

`index.html`, formulario de contacto.

**Qué he cambiado**

Puse una etiqueta visible sobre cada campo y la asocié con su `id`.

**Criterio WCAG**

3.3.2 Etiquetas o instrucciones (A).

**Por qué**

Antes, el nombre del campo desaparecía al escribir. Ahora sigue visible y el lector de pantalla puede anunciarlo.

### Mejora 5 · Página adaptable a pantallas estrechas

**Dónde**

`styles/estilos.css`, cabecera, portada, productos, tabla y formulario.

**Qué he cambiado**

Hice que el contenido se ajuste al ancho de la pantalla. En móvil, el menú puede ocupar varias líneas y los productos se apilan.

**Criterio WCAG**

1.4.10 Reajuste del texto (AA).

**Por qué**

Los anchos fijos podían dejar contenido fuera de la pantalla. Ahora se puede leer y usar la tienda en una pantalla estrecha sin desplazarse hacia los lados.

### Mejora 6 · Textos de enlace claros

**Dónde**

`index.html`, enlace al catálogo y tarjetas de producto.

**Qué he cambiado**

Puse «Ver catálogo de aceites» y lo enlacé a la lista de productos. Cambié «Más información» por una descripción que se puede abrir o cerrar y lleva el nombre de cada aceite.

**Criterio WCAG**

2.4.4 Propósito de los enlaces (en contexto) (A).

**Por qué**

Antes, «haz clic aquí» y «Más información» daban pocas pistas. Ahora se entiende qué puedes consultar, también al navegar con un lector de pantalla.

### Mejora 7 · Idioma de la página

**Dónde**

`index.html`, etiqueta `<html>`.

**Qué he cambiado**

Añadí `lang="es"` para indicar que la página está en español.

**Criterio WCAG**

3.1.1 Idioma de la página (A).

**Por qué**

Sin el idioma indicado, un lector de pantalla puede pronunciar mal el texto. Ahora sabe que debe leerlo en español.

### Mejora 8 · Título de la página

**Dónde**

`index.html`, etiqueta `<title>`.

**Qué he cambiado**

Cambié «Document» por «Olivar de la Sierra – Tienda de aceite de oliva».

**Criterio WCAG**

2.4.2 Titulado de páginas (A).

**Por qué**

El título anterior no identificaba la tienda. Ahora es más fácil encontrarla entre las pestañas abiertas o con un lector de pantalla.

### Mejora 9 · Textos alternativos de las imágenes

**Dónde**

`index.html`, imágenes del logo, la portada y los productos.

**Qué he cambiado**

Puse un nombre claro al enlace del logo y describí el envase de cada aceite. Dejé `alt=""` en la ilustración decorativa de la portada.

**Criterio WCAG**

1.1.1 Contenido no textual (A).

**Por qué**

Antes, el logo se anunciaba como «logo.png» y las botellas no tenían descripción. Ahora el lector de pantalla puede identificar el enlace de inicio y describir los envases.

### Mejora 10 · Encabezados de la tabla de envíos

**Dónde**

`index.html`, tabla «Gastos de envío».

**Qué he cambiado**

Usé `<th scope="col">` para los títulos de columna y `<th scope="row">` para cada zona.

**Criterio WCAG**

1.3.1 Información y relaciones (A).

**Por qué**

Antes, los encabezados eran celdas normales. Ahora un lector de pantalla puede indicar, por ejemplo, que 7,90 € es el precio de envío a Baleares.

### Mejora 11 · Orden de los encabezados

**Dónde**

`index.html`, título de la tienda, secciones y nombres de los aceites.

**Qué he cambiado**

Usé `<h1>` para el título, `<h2>` para las secciones y `<h3>` para los productos.

**Criterio WCAG**

1.3.1 Información y relaciones (A).

**Por qué**

Los niveles estaban desordenados. Ahora se puede recorrer la página por encabezados con un lector de pantalla.

### Mejora 12 · Zonas de la página y menú

**Dónde**

`index.html`, cabecera, menú, contenido principal y pie de página.

**Qué he cambiado**

Usé `<header>`, `<nav>`, `<main>` y `<footer>`. Enlacé cada opción del menú con su sección.

**Criterio WCAG**

1.3.1 Información y relaciones (A).

**Por qué**

El lector de pantalla puede identificar las zonas de la página y el menú lleva al apartado que eliges.

### Mejora 13 · Saltar al contenido

**Dónde**

`index.html`, primer enlace y contenido principal. `styles/estilos.css`, estilo del enlace.

**Qué he cambiado**

Añadí «Saltar al contenido». Aparece al pulsar Tab y lleva el foco al contenido principal.

**Criterio WCAG**

2.4.1 Evitar bloques (A).

**Por qué**

Quien navega con el teclado puede saltarse el menú y llegar directamente al contenido.

### Mejora 14 · Permitir el zoom

**Dónde**

`index.html`, etiqueta `<meta name="viewport">`.

**Qué he cambiado**

Quité `maximum-scale=1` y `user-scalable=no` para permitir el zoom en el móvil.

**Criterio WCAG**

1.4.4 Cambio de tamaño del texto (AA).

**Por qué**

Quien necesita ver el texto más grande ya puede ampliar la página en el móvil.

### Mejora 15 · Errores del formulario

**Dónde**

`index.html` y `js/script.js`, formulario de contacto.

**Qué he cambiado**

Marqué el nombre y el correo como obligatorios. Si falta un dato o el correo está mal escrito, aparece un aviso junto al campo y el foco va al primer error.

**Criterio WCAG**

3.3.1 Identificación de errores (A).

**Por qué**

El borde rojo y el aviso general daban pocas pistas. Ahora el mensaje indica qué corregir y el lector de pantalla puede leerlo junto al campo.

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
