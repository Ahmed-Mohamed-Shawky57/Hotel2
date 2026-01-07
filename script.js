const darkModeToggle = document.getElementById("darkModeToggle");
const body = document.body;

const savedDarkMode = localStorage.getItem("darkMode");
if (savedDarkMode === "true") {
  body.classList.add("dark-mode");
  darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

darkModeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
  const isDarkMode = body.classList.contains("dark-mode");
  localStorage.setItem("darkMode", isDarkMode);
  darkModeToggle.innerHTML = isDarkMode
    ? '<i class="fas fa-sun"></i>'
    : '<i class="fas fa-moon"></i>';
});

let currentSlide = 0;
const slides = document.querySelectorAll(".hero-slide");
const totalSlides = slides.length;

function showSlide(index) {
  slides.forEach((slide) => slide.classList.remove("active"));
  slides[index].classList.add("active");
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  showSlide(currentSlide);
}

showSlide(currentSlide);
setInterval(nextSlide, 3000);

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  hamburger.classList.toggle("active");
});

const bookButtons = document.querySelectorAll(".book-btn");
const modal = document.getElementById("bookingModal");
const closeBtn = document.querySelector(".close");
let selectedRoom = "";

bookButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedRoom = button.getAttribute("data-room");
    modal.style.display = "block";
  });
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

const testimonialsCarousel = document.querySelector(".testimonials-carousel");
const testimonialCards = document.querySelectorAll(".testimonial-card");
let testimonialIndex = 0;

function showTestimonial(index) {
  testimonialCards.forEach((card, i) => {
    if (i === index) {
      card.classList.add("active");
    } else {
      card.classList.remove("active");
    }
  });
}

function autoScrollTestimonials() {
  testimonialIndex = (testimonialIndex + 1) % testimonialCards.length;
  showTestimonial(testimonialIndex);
}

showTestimonial(testimonialIndex);

setInterval(autoScrollTestimonials, 5000);

const roomCards = document.querySelectorAll(".room-card");

roomCards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-10px)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0)";
  });
});

const serviceItems = document.querySelectorAll(".service-item");

serviceItems.forEach((item) => {
  item.addEventListener("mouseenter", () => {
    item.style.transform = "translateY(-5px)";
  });

  item.addEventListener("mouseleave", () => {
    item.style.transform = "translateY(0)";
  });
});

const viewMenuButtons = document.querySelectorAll(".view-menu-btn");
const chefMenu = document.getElementById("chef-menu");
const menuTitle = document.getElementById("menu-title");
const menuItems = document.getElementById("menu-items");
const backToChefsBtn = document.getElementById("back-to-chefs");

const chefMenus = {
  chef1: {
    name: "Chef Ahmed's Middle Eastern Menu",
    items: [
      {
        name: "Kofta Kebab",
        price: "$18",
        image: "/pexels-jkreat0r-32986492.jpg",
      },
      {
        name: "Falafel Wrap",
        price: "$12",
        image: "/pexels-dhani-ville-297239124-13292526.jpg",
      },
      {
        name: "Hummus Platter",
        price: "$15",
        image: "/pexels-ekrulila-20243914.jpg",
      },
      {
        name: "Shawarma Plate",
        price: "$20",
        image: "/pexels-n-voitkevich-6275099.jpg",
      },
    ],
  },
  chef2: {
    name: "Chef Ali's Italian Menu",
    items: [
      {
        name: "Kofta Kebab",
        price: "$18",
        image: "/pexels-jkreat0r-32986492.jpg",
      },
      {
        name: "Falafel Wrap",
        price: "$12",
        image: "/pexels-dhani-ville-297239124-13292526.jpg",
      },
      {
        name: "Hummus Platter",
        price: "$15",
        image: "/pexels-ekrulila-20243914.jpg",
      },
      {
        name: "Shawarma Plate",
        price: "$20",
        image: "/pexels-n-voitkevich-6275099.jpg",
      },
    ],
  },
  chef3: {
    name: "Chef Omar's Japanese Menu",
    items: [
      {
        name: "Kofta Kebab",
        price: "$18",
        image: "/pexels-jkreat0r-32986492.jpg",
      },
      {
        name: "Falafel Wrap",
        price: "$12",
        image: "/pexels-dhani-ville-297239124-13292526.jpg",
      },
      {
        name: "Hummus Platter",
        price: "$15",
        image: "/pexels-ekrulila-20243914.jpg",
      },
      {
        name: "Shawarma Plate",
        price: "$20",
        image: "/pexels-n-voitkevich-6275099.jpg",
      },
    ],
  },
  chef4: {
    name: "Chef Mohamed's French Menu",
    items: [
      {
        name: "Kofta Kebab",
        price: "$18",
        image: "/pexels-jkreat0r-32986492.jpg",
      },
      {
        name: "Falafel Wrap",
        price: "$12",
        image: "/pexels-dhani-ville-297239124-13292526.jpg",
      },
      {
        name: "Hummus Platter",
        price: "$15",
        image: "/pexels-ekrulila-20243914.jpg",
      },
      {
        name: "Shawarma Plate",
        price: "$20",
        image: "/pexels-n-voitkevich-6275099.jpg",
      },
    ],
  },
};

viewMenuButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const chefCard = button.closest(".chef-card");
    const chefId = chefCard.dataset.chef;
    const menu = chefMenus[chefId];

    menuTitle.textContent = menu.name;
    menuItems.innerHTML = "";

    menu.items.forEach((item) => {
      const menuItem = document.createElement("div");
      menuItem.className = "menu-item";
      menuItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="menu-item-info">
          <h4>${item.name}</h4>
          <p class="price">${item.price}</p>
        </div>
      `;
      menuItems.appendChild(menuItem);
    });

    document.querySelector(".restaurant-carousel").style.display = "none";
    chefMenu.style.display = "block";
  });
});

backToChefsBtn.addEventListener("click", () => {
  chefMenu.style.display = "none";
  document.querySelector(".restaurant-carousel").style.display = "block";
});

// Chatbot functionality
const chatbot = document.getElementById("chatbot");
const chatbotToggle = document.getElementById("chatbot-toggle");
const chatbotClose = document.getElementById("chatbot-close");
const chatbotMessages = document.getElementById("chatbot-messages");
const chatbotInputField = document.getElementById("chatbot-input-field");
const chatbotSend = document.getElementById("chatbot-send");

const responses = {
  "check-in": "Check-in is at 3:00 PM and check-out is at 11:00 AM.",
  "check-out": "Check-in is at 3:00 PM and check-out is at 11:00 AM.",
  wifi: "Yes, we offer complimentary high-speed Wi-Fi throughout the hotel.",
  parking: "Yes, we provide complimentary parking for all guests.",
  breakfast: "Free breakfast is included with all room bookings.",
  rooms:
    "We have Single Rooms ($120/night), Double Rooms ($180/night), and Luxury Suites ($300/night).",
  book: "You can book a room by clicking the 'Book Now' button on the Rooms section or contacting us directly.",
  activities:
    "We offer Boat Tours ($50/person), Hiking Trips ($30/person), Yoga Sessions ($20/person), and Party Events ($100/person).",
  attractions:
    "Nearby attractions include Mountain View (10 min by car), Beach Resort (5 min by car), and City Center (15 min by car).",
  contact:
    "You can reach us through the contact form on the website or via phone/email.",
  services:
    "We offer a swimming pool, spa, transportation, laundry, free Wi-Fi, and a bar.",
  offers:
    "We have special offers like 20% Off on 3 Nights Stay, Free Breakfast for First Night, and Summer Special Package.",
  restaurant:
    "Our restaurant features authentic cuisines from Middle Eastern, Italian, Japanese, and French chefs.",
  default:
    "I'm sorry, I didn't understand that. Please ask about check-in times, Wi-Fi, parking, rooms, booking, activities, attractions, contact, services, offers, or restaurant.",
};

function addMessage(message, sender) {
  const messageElement = document.createElement("div");
  messageElement.className = `chatbot-message ${sender}`;
  messageElement.textContent = message;
  chatbotMessages.appendChild(messageElement);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function getResponse(userMessage) {
  const lowerMessage = userMessage.toLowerCase();
  for (const key in responses) {
    if (lowerMessage.includes(key)) {
      return responses[key];
    }
  }
  return responses["default"];
}

chatbotToggle.addEventListener("click", () => {
  chatbot.style.display = "flex";
  chatbotToggle.style.display = "none";
  if (chatbotMessages.children.length === 0) {
    addMessage(
      "Hello! I'm Alex Hotel Assistant. How can I help you today?",
      "bot"
    );
  }
});

chatbotClose.addEventListener("click", () => {
  chatbot.style.display = "none";
  chatbotToggle.style.display = "block";
});

chatbotSend.addEventListener("click", () => {
  const userMessage = chatbotInputField.value.trim();
  if (userMessage) {
    addMessage(userMessage, "user");
    const botResponse = getResponse(userMessage);
    setTimeout(() => addMessage(botResponse, "bot"), 500);
    chatbotInputField.value = "";
  }
});

chatbotInputField.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    chatbotSend.click();
  }
});
