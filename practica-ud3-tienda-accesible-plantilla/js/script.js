// Olivar de la Sierra · Práctica UD3 · Esqueleto

var totalCarrito = 0;

// Añade un producto al carrito y actualiza el contador
function anadir(nombre) {
  totalCarrito = totalCarrito + 1;
  document.getElementById('carrito').textContent = totalCarrito;
}

// Valida el formulario de contacto
function enviar(evento) {
  evento.preventDefault();

  const nombre = document.getElementById('nombre');
  const correo = document.getElementById('correo');
  const estado = document.getElementById('estado-formulario');
  const errorNombre = nombre.value.trim() ? '' : 'Escribe tu nombre.';
  let errorCorreo = '';

  if (!correo.value.trim()) {
    errorCorreo = 'Escribe tu correo electrónico.';
  } else if (correo.validity.typeMismatch) {
    errorCorreo = 'Escribe un correo válido, por ejemplo, nombre@ejemplo.com.';
  }

  const errores = [[nombre, errorNombre], [correo, errorCorreo]];
  let primerCampoInvalido = null;

  for (const [campo, mensaje] of errores) {
    const aviso = document.getElementById(campo.getAttribute('aria-describedby'));
    aviso.textContent = mensaje;

    if (mensaje) {
      campo.setAttribute('aria-invalid', 'true');
      primerCampoInvalido ??= campo;
    } else {
      campo.removeAttribute('aria-invalid');
    }
  }

  if (primerCampoInvalido) {
    estado.textContent = '';
    primerCampoInvalido.focus();
    return;
  }

  estado.textContent = 'Formulario de prueba validado.';
}

document.querySelector('.formulario').addEventListener('submit', enviar);
