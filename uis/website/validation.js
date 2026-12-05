
// ==========================================
// NEXOVA - VALIDACIÓN DEL FORMULARIO
// Archivo: validation.js
// ==========================================

const form = document.getElementById("talentForm");
const successMessage = document.getElementById("successMessage");
const comentarios = document.getElementById("comentarios");
const contador = document.getElementById("contador");

const messages = {
  nombre: "El nombre debe contener al menos nombre y apellido",
  email: "Ingresa un email válido (ejemplo: nombre@empresa.com)",
  telefono: "El teléfono debe incluir código de país (ejemplo: +34 612 345 678)",
  pais: "Selecciona tu país de residencia",
  experiencia: "Los años de experiencia deben estar entre 0 y 50",
  sector: "Selecciona el sector de tu interés",
  ingles: "Indica tu nivel de inglés",
  disponibilidad: "Selecciona tu disponibilidad",
  linkedin: "Si incluyes LinkedIn, debe ser una URL válida",
  comentarios: "Los comentarios no pueden exceder 500 caracteres",
  politica: "Debes aceptar la política de tratamiento de datos para continuar"
};

// Campos que el usuario ya ha comenzado a completar.
const touchedFields = new Set();


// ==========================================
// MOSTRAR Y LIMPIAR ERRORES
// ==========================================

function showError(field, message) {
  const errorElement = document.getElementById(field + "Error");
  const input = document.getElementById(field);

  if (errorElement) {
    errorElement.textContent = message;
  }

  if (input) {
    input.classList.add("field-error");
    input.setAttribute("aria-invalid", "true");
  }

  if (field === "disponibilidad") {
    document.querySelectorAll('input[name="disponibilidad"]').forEach(input => {
      input.setAttribute("aria-invalid", "true");
    });
  }
}

function clearError(field) {
  const errorElement = document.getElementById(field + "Error");
  const input = document.getElementById(field);

  if (errorElement) {
    errorElement.textContent = "";
  }

  if (input) {
    input.classList.remove("field-error");
    input.removeAttribute("aria-invalid");
  }

  if (field === "disponibilidad") {
    document.querySelectorAll('input[name="disponibilidad"]').forEach(input => {
      input.removeAttribute("aria-invalid");
    });
  }
}

function clearErrors() {
  document.querySelectorAll(".error").forEach(error => {
    error.textContent = "";
  });

  document.querySelectorAll(".field-error").forEach(field => {
    field.classList.remove("field-error");
    field.removeAttribute("aria-invalid");
  });

  document.querySelectorAll('[aria-invalid="true"]').forEach(field => {
    field.removeAttribute("aria-invalid");
  });
}


// ==========================================
// VALIDAR CADA CAMPO
// ==========================================

function validateField(field) {
  const element = document.getElementById(field);
  const value = element && typeof element.value === "string"
  ? element.value.trim()
  : "";

  let error = "";

  switch (field) {

    case "nombre":
      if (value.split(/\s+/).filter(Boolean).length < 2) {
        error = messages.nombre;
      }
      break;

    case "email": {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

      if (!emailPattern.test(value)) {
        error = messages.email;
      }
      break;
    }

    case "telefono": {
      const phonePattern = /^\+\d{1,3}\s\d{3,4}\s\d{3,4}(?:\s\d{2,4})?$/;

      if (!phonePattern.test(value)) {
        error = messages.telefono;
      }
      break;
    }

    case "pais":
      if (!value) {
        error = messages.pais;
      }
      break;

    case "experiencia":
      if (
        value === "" ||
        !Number.isInteger(Number(value)) ||
        Number(value) < 0 ||
        Number(value) > 50
      ) {
        error = messages.experiencia;
      }
      break;

    case "sector":
      if (!value) {
        error = messages.sector;
      }
      break;

    case "ingles":
      if (!value) {
        error = messages.ingles;
      }
      break;

    case "disponibilidad": {
      const selected = document.querySelector(
        'input[name="disponibilidad"]:checked'
      );

      if (!selected) {
        error = messages.disponibilidad;
      }
      break;
    }

    case "linkedin":
      if (value) {
        try {
          const url = new URL(value);

          if (!["http:", "https:"].includes(url.protocol)) {
            error = messages.linkedin;
          }
        } catch {
          error = messages.linkedin;
        }
      }
      break;

    case "comentarios":
      if (comentarios.value.length > 500) {
        error = messages.comentarios;
      }
      break;

    case "politica":
      if (!element.checked) {
        error = messages.politica;
      }
      break;
  }

  if (error) {
    showError(field, error);
    return false;
  }

  clearError(field);
  return true;
}


// ==========================================
// VALIDACIÓN EN TIEMPO REAL
// ==========================================

const fields = [
  "nombre",
  "email",
  "telefono",
  "pais",
  "experiencia",
  "sector",
  "ingles",
  "disponibilidad",
  "linkedin",
  "comentarios",
  "politica"
];

fields.forEach(field => {
  const element = document.getElementById(field);

  if (element) {

    const eventName =
      element.type === "checkbox" || element.tagName === "SELECT"
        ? "change"
        : "input";

    element.addEventListener(eventName, () => {
      touchedFields.add(field);

      if (field === "comentarios") {
        contador.textContent = comentarios.value.length;
      }

      validateField(field);
    });

    element.addEventListener("blur", () => {
      touchedFields.add(field);
      validateField(field);
    });
  }
});


// Validación de disponibilidad (botones de opción).
document.querySelectorAll('input[name="disponibilidad"]').forEach(input => {

  input.addEventListener("change", () => {
    touchedFields.add("disponibilidad");
    validateField("disponibilidad");
  });

  input.addEventListener("blur", () => {
    touchedFields.add("disponibilidad");
    validateField("disponibilidad");
  });

});


// ==========================================
// CONTADOR DE CARACTERES
// ==========================================

comentarios.addEventListener("input", () => {
  contador.textContent = comentarios.value.length;
});


// ==========================================
// VALIDACIÓN AL ENVIAR EL FORMULARIO
// ==========================================

form.addEventListener("submit", event => {

  event.preventDefault();

  let valid = true;

  fields.forEach(field => {

    touchedFields.add(field);

    if (!validateField(field)) {
      valid = false;
    }

  });

  if (!valid) {

    const firstError = document.querySelector(".field-error");

    if (firstError) {
      firstError.focus();
    } else {
      document.querySelector(".error:not(:empty)")?.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }

    return;
  }

  // Mostrar mensaje de éxito.
  form.hidden = true;
  successMessage.hidden = false;
  successMessage.focus();

});


// ==========================================
// RESTABLECER EL FORMULARIO
// ==========================================

form.addEventListener("reset", () => {

  setTimeout(() => {

    clearErrors();
    touchedFields.clear();

    contador.textContent = "0";

    successMessage.hidden = true;
    form.hidden = false;

  }, 0);

});