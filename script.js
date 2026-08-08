// Welcome Message
window.addEventListener("load", function() {
  console.log("Welcome to MEENAHRABS Delights");
});

// Smooth Scrolling
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    
    const target = document.querySelector(this.getAttribute('href'));
    
    if (target) {
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});

// Highlight Active Navigation
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  
  let current = "";
  
  sections.forEach(section => {
    
    const sectionTop = section.offsetTop - 120;
    
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
    
  });
  
  navLinks.forEach(link => {
    
    link.classList.remove("active");
    
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
    
  });
  
});

// Button Animation
const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {
  
  button.addEventListener("mouseenter", () => {
    button.style.transform = "scale(1.05)";
  });
  
  button.addEventListener("mouseleave", () => {
    button.style.transform = "scale(1)";
  });
  
});
const orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", function(e) {
  
  e.preventDefault();
  
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const email = document.getElementById("email").value;
  const product = document.getElementById("product").value;
  const quantity = document.getElementById("quantity").value;
  const address = document.getElementById("address").value;
  
  const message =
    `*NEW ORDER - MEENAHRABS DELIGHTS*

Name: ${name}

Phone: ${phone}

Email: ${email}

Product: ${product}

Quantity: ${quantity}

Address: ${address}`;
  
  const whatsapp =
    "https://wa.me/234XXXXXXXXXX?text=" + encodeURIComponent(message);
  
  window.open(whatsapp, "_blank");
  
});
const search = document.getElementById("search");

search.addEventListener("keyup", function() {
  
  const value = search.value.toLowerCase();
  
  document.querySelectorAll(".card").forEach(card => {
    
    const name = card.dataset.name.toLowerCase();
    
    if (name.includes(value)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
    
  });
  
});
const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

function showSlide() {
  
  slides.forEach(slide => slide.classList.remove("active"));
  
  currentSlide++;
  
  if (currentSlide >= slides.length) {
    currentSlide = 0;
  }
  
  slides[currentSlide].classList.add("active");
  
}

setInterval(showSlide, 3000);
let cart = [];
const cartItems = document.getElementById("cart-items");
const totalText = document.getElementById("cart-total");
const count = document.getElementById("cart-count");

function updateCart() {
  
  cartItems.innerHTML = "";
  
  let total = 0;
  
  cart.forEach((item, index) => {
    
    total += item.price;
    
    const div = document.createElement("div");
    
    div.innerHTML = `
            <span>${item.name}</span>
            <span>₦${item.price.toLocaleString()}</span>
            <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
        `;
    
    cartItems.appendChild(div);
    
  });
  
  totalText.textContent = total.toLocaleString();
  
  count.textContent = cart.length;
  
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

document.querySelectorAll(".cart-btn").forEach(button => {
  
  button.addEventListener("click", () => {
    
    const card = button.parentElement;
    
    cart.push({
      name: card.dataset.name,
      price: Number(card.dataset.price)
    });
    
    updateCart();
    
  });
  
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
  
  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }
  
  let message = "*MEENAHRABS DELIGHTS ORDER*%0A%0A";
  
  cart.forEach(item => {
    message += `• ${item.name} - ₦${item.price}%0A`;
  });
  
  message += `%0ATotal: ₦${totalText.textContent}`;
  
  window.open(
    "https://wa.me/234 8060703908?text=" + message,
    "_blank"
  );
  
});
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeLightbox = document.getElementById("closeLightbox");

document.querySelectorAll(".card img").forEach(img => {
  
  img.addEventListener("click", () => {
    
    lightbox.style.display = "flex";
    
    lightboxImg.src = img.src;
    
  });
  
});

closeLightbox.addEventListener("click", () => {
  
  lightbox.style.display = "none";
  
});

lightbox.addEventListener("click", (e) => {
  
  if (e.target === lightbox) {
    lightbox.style.display = "none";
  }
  
});
document.querySelectorAll(".wish-btn").forEach(button => {
  
  button.addEventListener("click", () => {
    
    button.innerHTML = "❤ Added";
    
    button.style.background = "#ff4f81";
    
  });
  
});