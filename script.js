// ---------- DOM Elements ----------
const foodCards = document.querySelectorAll(".food-card");
const orderModal = document.getElementById("orderModal");
const foodNameEl = document.getElementById("foodName");
const foodPriceEl = document.getElementById("foodPrice");
const closeOrder = document.getElementById("closeOrder");
const toppingsSection = document.getElementById("toppingsSection");
const placeOrder = document.getElementById("placeOrder");

// ---------- Open Order Modal ----------
foodCards.forEach(card => {
  card.addEventListener("click", () => {
    const name = card.getAttribute("data-name");
    const price = card.getAttribute("data-price");

    foodNameEl.textContent = name;
    foodPriceEl.textContent = `₹${price}`;

    //  Show toppings only for snacks
    const snacksList = [
      "Margherita Pizza", "Creamy Pasta", "Veg Noodles", "French Fries",
      "Cheese Burger", "Paneer Tikka", "Momos", "Cheese Balls", "Veg Manchurian"
    ];

    if (snacksList.includes(name)) {
      toppingsSection.classList.remove("hidden");
    } else {
      toppingsSection.classList.add("hidden");
    }

    orderModal.classList.remove("hidden");
  });
});

// ---------- Close Modal ----------
closeOrder.addEventListener("click", () => {
  orderModal.classList.add("hidden");
});

// ---------- Place Order ----------
placeOrder.addEventListener("click", () => {
  alert("✅ Your order has been placed successfully!");
  orderModal.classList.add("hidden");
});



// LOGIN & SIGNUP MODAL FUNCTIONALITY

const loginBtn = document.getElementById("loginBtn");
const loginModal = document.getElementById("loginModal");
const closeLogin = document.getElementById("closeLogin");

const signupModal = document.getElementById("signupModal");
const openSignup = document.getElementById("openSignup");
const closeSignup = document.getElementById("closeSignup");
const openLogin = document.getElementById("openLogin");

// Open Login Modal
loginBtn.addEventListener("click", () => {
  loginModal.classList.remove("hidden");
});

// Close Login Modal
closeLogin.addEventListener("click", () => {
  loginModal.classList.add("hidden");
});
