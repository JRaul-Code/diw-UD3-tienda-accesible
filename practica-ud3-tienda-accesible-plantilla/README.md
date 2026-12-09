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

3. **Revisión manual del código.** Usa la tabla «Dónde buscar» del enunciado y revisa el HTML, el CSS y el JavaScript. Anota en el apartado 3 los problemas que encontraste y que la auditoría pasó por alto. Explica cómo comprobaste cada uno.
   - Problema que encontré, archivo o elemento y cómo lo comprobé:

4. **Corrección y commits.** Corrige un problema cada vez, comprueba el cambio en el navegador y haz un commit por mejora con un mensaje claro.
   - Ejemplo de un commit que hice y cómo comprobé esa mejora: …

5. **Registro de las mejoras.** Completa una fila del apartado 1 por cada mejora. Indica dónde estaba el problema, qué cambiaste, el número y nivel del criterio WCAG y a quién ayuda el cambio.
   - Filas completadas: …

6. **Auditoría final y pruebas manuales.** Repite la auditoría con la misma herramienta, apunta el resultado en el apartado 3 y guarda `capturas/despues.png`. Registra en el apartado 4 qué pasó al probar el teclado, el zoom, los errores del formulario y el lector de pantalla.
   - Diferencia que observé entre el antes y el después: …

7. **Reflexión y entrega.** Responde las cuatro preguntas del apartado 5. Revisa que el repositorio contiene la tienda corregida, el historial de commits, este README y las dos capturas.
   - Enlace de entrega: …

## 1. Las 15 mejoras

Rellena una fila por cada mejora que apliques. En «Dónde» indica el fichero y el elemento (por ejemplo, `index.html`, etiqueta `<html>`). En «Por qué» explica el problema y a qué usuarios afecta, con tus palabras.

| Nº  | Dónde | Qué he cambiado | Criterio WCAG (nº y nivel) | Por qué (problema y a quién ayuda) |
| --- | ----- | --------------- | -------------------------- | ---------------------------------- |
| 1   |       |                 |                            |                                    |
| 2   |       |                 |                            |                                    |
| 3   |       |                 |                            |                                    |
| 4   |       |                 |                            |                                    |
| 5   |       |                 |                            |                                    |
| 6   |       |                 |                            |                                    |
| 7   |       |                 |                            |                                    |
| 8   |       |                 |                            |                                    |
| 9   |       |                 |                            |                                    |
| 10  |       |                 |                            |                                    |
| 11  |       |                 |                            |                                    |
| 12  |       |                 |                            |                                    |
| 13  |       |                 |                            |                                    |
| 14  |       |                 |                            |                                    |
| 15  |       |                 |                            |                                    |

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
