// Toggle mobile menu
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.style.display = navLinks.style.display === "flex" ? "none" : "flex";
});

// Shopping cart functionality
let cartCount = 0;
const cartCountElement = document.getElementById("cartCount");
const addToCartButtons = document.querySelectorAll(".add-to-cart");

addToCartButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    const productCard = e.target.closest(".product-card");
    const productName = productCard.dataset.product;
    const productPrice = productCard.dataset.price;

    // Increment cart counter
    cartCount++;
    updateCartCount();

    // Show confirmation message
    const originalText = button.textContent;
    button.textContent = "✓ Agregado";
    setTimeout(() => {
      button.textContent = originalText;
    }, 1500);

    console.log(`${productName} ($${productPrice}) agregado al carrito`);
  });
});

function updateCartCount() {
  cartCountElement.textContent = cartCount;
}

// Cart icon click handler
const cartIcon = document.querySelector(".cart-icon");
cartIcon.addEventListener("click", (e) => {
  e.preventDefault();
  if (cartCount > 0) {
    alert(`Tienes ${cartCount} artículos en el carrito.`);
  } else {
    alert("El carrito está vacío.");
  }
});

// Enhanced button animations
const heroButton = document.querySelector(".hero .btn-primary");

function addButtonEntranceAnimation() {
  if (heroButton) {
    heroButton.style.opacity = "0";
    heroButton.style.transform = "translateY(30px)";

    setTimeout(() => {
      heroButton.style.transition =
        "all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
      heroButton.style.opacity = "1";
      heroButton.style.transform = "translateY(0)";
    }, 500);
  }
}

// Add magnetic effect to hero button
function addMagneticEffect() {
  if (!heroButton) return;

  const handleMouseMove = (e) => {
    const rect = heroButton.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    const deltaX = (mouseX - centerX) / 10;
    const deltaY = (mouseY - centerY) / 10;

    heroButton.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
  };

  const handleMouseLeave = () => {
    heroButton.style.transform = "translate(0, 0)";
  };

  heroButton.addEventListener("mousemove", handleMouseMove);
  heroButton.addEventListener("mouseleave", handleMouseLeave);
}

// Initialize animations on page load
document.addEventListener("DOMContentLoaded", () => {
  addButtonEntranceAnimation();
  addMagneticEffect();
  addHeroParallaxEffect();
});

// Hero parallax and interactive background effect
function addHeroParallaxEffect() {
  const hero = document.querySelector(".hero");
  const shapes = document.querySelectorAll(".hero .shape");

  if (!hero) return;

  const handleMouseMove = (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;

    // Move shapes based on mouse position
    shapes.forEach((shape, index) => {
      const speed = (index + 1) * 0.5;
      const x = (mouseX - 0.5) * speed * 100;
      const y = (mouseY - 0.5) * speed * 100;

      shape.style.transform = `translate(${x}px, ${y}px)`;
    });

    // Subtle background shift
    const backgroundShift = `translate(${mouseX * 20}px, ${mouseY * 20}px)`;
    hero.style.backgroundPosition = backgroundShift;
  };

  const handleMouseLeave = () => {
    shapes.forEach((shape) => {
      shape.style.transform = "translate(0, 0)";
    });
    hero.style.backgroundPosition = "center";
  };

  hero.addEventListener("mousemove", handleMouseMove);
  hero.addEventListener("mouseleave", handleMouseLeave);
}

// Contact form validation and submission
const contactForm = document.getElementById("contactForm");
const submitBtn = document.getElementById("submitBtn");
const notification = document.getElementById("notification");

const formInputs = {
  name: document.getElementById("name"),
  email: document.getElementById("email"),
  message: document.getElementById("message"),
};

const errorMessages = {
  name: document.getElementById("nameError"),
  email: document.getElementById("emailError"),
  message: document.getElementById("messageError"),
};

// Real-time validation
formInputs.name.addEventListener("blur", () => validateField("name"));
formInputs.email.addEventListener("blur", () => validateField("email"));
formInputs.message.addEventListener("blur", () => validateField("message"));

formInputs.name.addEventListener("input", () => clearError("name"));
formInputs.email.addEventListener("input", () => clearError("email"));
formInputs.message.addEventListener("input", () => clearError("message"));

function validateField(fieldName) {
  const field = formInputs[fieldName];
  const errorElement = errorMessages[fieldName];
  let isValid = true;
  let errorText = "";

  if (fieldName === "name") {
    if (field.value.trim().length === 0) {
      isValid = false;
      errorText = "El nombre es requerido";
    } else if (field.value.trim().length < 3) {
      isValid = false;
      errorText = "El nombre debe tener al menos 3 caracteres";
    }
  } else if (fieldName === "email") {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (field.value.trim().length === 0) {
      isValid = false;
      errorText = "El correo es requerido";
    } else if (!emailRegex.test(field.value.trim())) {
      isValid = false;
      errorText = "Ingresa un correo válido";
    }
  } else if (fieldName === "message") {
    if (field.value.trim().length === 0) {
      isValid = false;
      errorText = "El mensaje es requerido";
    } else if (field.value.trim().length < 10) {
      isValid = false;
      errorText = "El mensaje debe tener al menos 10 caracteres";
    }
  }

  if (!isValid) {
    field.classList.add("error");
    errorElement.textContent = errorText;
    errorElement.classList.add("show");
  } else {
    field.classList.remove("error");
    errorElement.classList.remove("show");
  }

  return isValid;
}

function clearError(fieldName) {
  const field = formInputs[fieldName];
  const errorElement = errorMessages[fieldName];
  field.classList.remove("error");
  errorElement.classList.remove("show");
}

function showNotification(message, type = "success", duration = 4000) {
  notification.textContent = message;
  notification.className = `notification show ${type}`;

  setTimeout(() => {
    notification.classList.remove("show");
  }, duration);
}

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Validate all fields
  const isNameValid = validateField("name");
  const isEmailValid = validateField("email");
  const isMessageValid = validateField("message");

  if (!isNameValid || !isEmailValid || !isMessageValid) {
    showNotification(
      "Por favor, corrige los errores en el formulario.",
      "warning",
    );
    return;
  }

  // Disable button and show loading state
  submitBtn.disabled = true;
  const originalText = submitBtn.textContent;
  submitBtn.textContent = "Enviando...";

  try {
    // Simulate form submission (in production, replace with actual API call)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Success
    showNotification(
      "¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.",
      "success",
    );

    // Clear form
    contactForm.reset();
    Object.values(formInputs).forEach((input) => {
      input.classList.remove("error");
    });
    Object.values(errorMessages).forEach((error) => {
      error.classList.remove("show");
    });
  } catch (error) {
    // Error
    showNotification(
      "Hubo un error al enviar el mensaje. Por favor, intenta de nuevo.",
      "error",
    );
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
  }
});
