// ===== Constants and data =====
const CANTEEN_NAME = "BUNK & BITES"; // global scope
const GST_RATE = 0.05;
const DISCOUNT_RATE = 0.10;

const foods = [
  { name: "Bread omlette", price: 50, 
    image: "https://food.fnr.sndimg.com/content/dam/images/food/fullset/2020/02/10/0/FNK_One-Pan-Egg-Cheese-Omelet-Sandwich_H1_s4x3.jpg.rend.hgtvcom.1280.1280.suffix/1581344859765.webp?width=500" },
  { name: "Rambo Biryani", price: 150, 
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnu-mPAloG8NCD-h8DQyYkhkF8qyJygci-IcCJJEWgsx-7bofQDCE9KSE&s=10?width=500" },
  { name: "Puri", price: 25, 
    image: "https://static.vecteezy.com/system/resources/thumbnails/070/209/732/small/puri-with-aloo-sabzi-and-salad-on-a-white-plate-free-photo.jpeg?width=500" },
  { name: "Pesara Dosa", price: 50, 
    image: "https://cdn1.foodviva.com/static-content/food-images/andhra-recipes/pesarattu/pesarattu.jpg?width=500" },
  { name: "Pizza", price: 250, 
    image: "https://images.dominos.co.in/nextgen-catalog/media/prod/Dominos/HomeProductV1/9833864c-fc79-49d3-bf3c-f5f72ff1c881_extravaganzasidejpgFull2x2702.webp?width=500" },
  { name: "Burger", price: 120, 
    image: "https://www.foodandwine.com/thmb/XE8ubzwObCIgMw7qJ9CsqUZocNM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/MSG-Smash-Burger-FT-RECIPE0124-d9682401f3554ef683e24311abdf342b.jpg?width=500" }
];
let cart = {}; // food index -> quantity

// Short helper to get an element by id
function $(id) { return document.getElementById(id); }

// Show text on the page and in the console
function show(id, text) {
  $(id).textContent = text;
  console.log(text);
}

// ===== Variables and scope =====
function exploreScope() {
  var foodName = "Masala Dosa"; // var: function scope
  let quantity = 2;             // let: can change
  const price = 60;             // const: cannot be reassigned
  let blockResult = "";

  if (quantity > 0) {
    let offer = "Free chutney"; // block scope: only inside { }
    blockResult = offer;
  }

  // Lexical scope: inner function can use outer variables
  function inner() {
    return quantity + " x " + foodName + " = ₹" + price * quantity;
  }

  show("scopeOut",
    "Global: " + CANTEEN_NAME +
    "\nFunction (var): " + foodName +
    "\nconst price: ₹" + price +
    "\nlet quantity: " + quantity +
    "\nBlock: " + blockResult + " (offer is not available outside the if block)" +
    "\nLexical: " + inner());
}

// ===== Functions =====
// Declaration: has parameters and returns a value
function calculateSubtotal(price, quantity) { return price * quantity; }

// Expression: stored in a variable
const calculateGST = function (amount) { return amount * GST_RATE; };

// Arrow function
const calculateDiscount = (amount) => amount * DISCOUNT_RATE;

// No parameters, no return value
function welcome() { show("funcOut", "Anonymous click handler ran welcome(): no parameters, no return value."); }

$("declBtn").addEventListener("click", function () {
  show("funcOut", "Declaration (parameters + return): 2 Dosas = ₹" + calculateSubtotal(60, 2));
});
$("exprBtn").addEventListener("click", function () {
  show("funcOut", "Expression: GST on ₹200 = ₹" + calculateGST(200));
});
$("arrowBtn").addEventListener("click", () => {
  show("funcOut", "Arrow: 10% discount on ₹200 = ₹" + calculateDiscount(200));
});
$("anonBtn").addEventListener("click", function () { welcome(); }); // function with no name
$("iifeBtn").addEventListener("click", function () {
  (function () { // IIFE: runs as soon as it is defined
    show("funcOut", "IIFE executed immediately.");
  })();
});

// ===== Mouse, keyboard and form events =====
["click", "dblclick", "mouseover", "mouseout", "mousedown", "mouseup", "mousemove"].forEach(function (type) {
  $("mouseBox").addEventListener(type, function (e) {
    let text = "Mouse event: " + type;
    if (type === "mousemove") text += " at x=" + e.offsetX + ", y=" + e.offsetY;
    if (type === "mousedown") this.classList.add("active");
    if (type === "mouseup" || type === "mouseout") this.classList.remove("active");
    show("eventOut", text);
  });
});
["keydown", "keyup"].forEach(function (type) {
  $("keyInput").addEventListener(type, (e) => show("eventOut", type + ": key = " + e.key));
});
["input", "change", "focus", "blur"].forEach(function (type) {
  [$("nameField"), $("mealField")].forEach(function (field) {
    field.addEventListener(type, () => show("eventOut", type + " on " + field.id + ": " + field.value));
  });
});
$("demoForm").addEventListener("submit", function (e) {
  e.preventDefault(); // stop page reload
  show("eventOut", "submit: " + $("nameField").value + ", " + $("mealField").value);
});

// ===== Window and document events =====
function logWindow(text) {
  $("windowOut").textContent += text + "\n";
  console.log(text);
}
document.addEventListener("DOMContentLoaded", () => logWindow("DOMContentLoaded: HTML is ready"));
window.addEventListener("load", () => logWindow("load: whole page is loaded"));

let resizeText = "resize: not yet", scrollText = "scroll: not yet";
const live = document.createElement("pre"); // separate box for changing values
$("windowOut").after(live);
function updateLive() { live.textContent = resizeText + "\n" + scrollText; }
window.addEventListener("resize", function () {
  resizeText = "resize: width = " + window.innerWidth;
  console.log(resizeText);
  updateLive();
});
window.addEventListener("scroll", function () {
  scrollText = "scroll: position = " + Math.round(window.scrollY);
  console.log(scrollText);
  updateLive();
});
updateLive();

// ===== Triggers and event handling =====
function inlineHandler() { show("triggerOut", "Inline onclick handler ran."); }
$("propBtn").onclick = () => show("triggerOut", "DOM onclick property ran.");

function targetHandler() { show("triggerOut", "addEventListener() handler ran on Listener Target."); }
$("target").addEventListener("click", targetHandler);

$("triggerBtn").addEventListener("click", function () {
  show("triggerOut", "dispatchEvent() sent a click. No other message means the listener was removed.");
  $("target").dispatchEvent(new Event("click"));
});
$("removeBtn").addEventListener("click", function () {
  $("target").removeEventListener("click", targetHandler);
  show("triggerOut", "removeEventListener(): Listener Target no longer responds (reload to restore).");
});
$("autoBtn").addEventListener("click", function () {
  document.querySelector(".add-btn").click(); // click() presses the first Add button
  show("triggerOut", "click() added " + foods[0].name + " to the cart.");
});
document.addEventListener("canteenDemo", (e) => show("triggerOut", "CustomEvent received: " + e.detail.message));
$("customBtn").addEventListener("click", function () {
  document.dispatchEvent(new CustomEvent("canteenDemo", { detail: { message: "Today's special is ready!" } }));
});

// ===== Popup boxes =====
$("alertBtn").addEventListener("click", function () {
  alert("Your order notification: food is being prepared!");
  show("popupOut", "Alert closed.");
});
$("confirmBtn").addEventListener("click", function () {
  show("popupOut", confirm("Do you want to place an order?") ? "OK: order accepted." : "Cancel: order not placed.");
});
$("promptBtn").addEventListener("click", function () {
  const name = prompt("Enter your name:");
  show("popupOut", name && name.trim() ? "Customer: " + name.trim() : "No name entered.");
});

// ===== Menu =====
function showMenu(searchText) {
  $("foodList").innerHTML = "";
  foods.forEach(function (food, i) {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<img src="${food.image}" alt="${food.name}">
      <h3>${food.name}</h3><p>₹${food.price}</p><button class="add-btn">Add to Cart</button>`;
    card.hidden = !food.name.toLowerCase().includes(searchText.toLowerCase());
    card.querySelector("button").addEventListener("click", () => addToCart(i));
    $("foodList").appendChild(card);
  });
}
$("search").addEventListener("input", function () {
  showMenu(this.value);
  if (!document.querySelector(".card:not([hidden])")) {
    $("foodList").insertAdjacentHTML("beforeend", "<p>No food found. Try another name.</p>");
  }
});

// ===== Shopping cart =====
function addToCart(i) {
  cart[i] = (cart[i] || 0) + 1;
  notify(foods[i].name + " added to cart");
  cartChanged();
}

// A quantity of 0 or less removes the item
function setQuantity(i, quantity) {
  if (quantity > 0) cart[i] = Math.floor(quantity);
  else delete cart[i];
  cartChanged();
}

function cartChanged() { document.dispatchEvent(new CustomEvent("cartUpdated")); }
document.addEventListener("cartUpdated", showCart);

function showCart() {
  let total = 0, count = 0;
  $("cartItems").innerHTML = "";

  Object.keys(cart).forEach(function (i) {
    const food = foods[i];
    let quantity = cart[i];
    const subtotal = calculateSubtotal(food.price, quantity);
    total += subtotal;
    count += quantity;

    const row = document.createElement("div");
    row.className = "row";
    row.innerHTML = `<span>${food.name} (₹${food.price})</span>
      <span><button>−</button> <input type="number" min="0" value="${quantity}" aria-label="Quantity"> <button>+</button></span>
      <b>₹${subtotal}</b><button>Remove</button>`;
    const buttons = row.querySelectorAll("button");
    buttons[0].onclick = () => setQuantity(i, quantity - 1);
    buttons[1].onclick = () => setQuantity(i, quantity + 1);
    buttons[2].onclick = () => setQuantity(i, 0);
    row.querySelector("input").addEventListener("change", function () { setQuantity(i, Number(this.value)); });
    $("cartItems").appendChild(row);
  });

  if (count === 0) $("cartItems").textContent = "Your cart is empty. Add something from the menu.";
  $("cartCount").textContent = count;

  // Discount first, then GST on the discounted amount
  const discount = calculateDiscount(total);
  const gst = calculateGST(total - discount);
  $("bill").innerHTML =
    `<p><span>Total</span><span>₹${total.toFixed(2)}</span></p>
     <p><span>Discount (10%)</span><span>−₹${discount.toFixed(2)}</span></p>
     <p><span>GST (5%)</span><span>₹${gst.toFixed(2)}</span></p>
     <p class="final"><span>Final bill</span><span>₹${(total - discount + gst).toFixed(2)}</span></p>`;
}

// ===== Place order =====
$("orderBtn").addEventListener("click", function () {
  if (Object.keys(cart).length === 0) return show("orderMsg", "Your cart is empty. Add food first.");
  if (!confirm("Do you want to place this order?")) return show("orderMsg", "Order cancelled. Your cart is saved.");

  const name = prompt("Enter your name:");
  if (!name || !name.trim()) return show("orderMsg", "Name is required to place the order.");

  const orderId = "RGUKT-" + Date.now().toString().slice(-6);
  document.dispatchEvent(new CustomEvent("orderPlaced", { detail: { name: name.trim(), id: orderId } }));
});

document.addEventListener("orderPlaced", function (e) {
  show("orderMsg", "Order confirmed for " + e.detail.name + ". Order ID: " + e.detail.id);
  alert("Order placed successfully! ID: " + e.detail.id);
  cart = {};
  cartChanged();
});

let toastTimer;
function notify(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("show"), 2000);
}

// ===== IIFE: start the application =====
(function () {
  showMenu("");
  showCart();
  console.log(CANTEEN_NAME + " started");
})();

// ===== Typewriter.js =====

const typewriter = new Typewriter("#typed-text", {
    loop: true,
    delay: 70,
    deleteSpeed: 40
});

typewriter
    .typeString("Order Your Favourite Food!")
    .pauseFor(1500)
    .deleteAll()
    .typeString("Fresh Food, Happy Campus!")
    .pauseFor(1500)
    .deleteAll()
    .typeString("Welcome to RGUKT Canteen!")
    .pauseFor(1500)
    .deleteAll()
    .start();


    // ===== Particles.js =====

particlesJS("particles-js", {

    particles: {
        number: {
            value: 100
        },

        color: {
            value: "#fbfcf6"
        },

        shape: {
            type: "circle"
        },

        opacity: {
            value: 1
        },

        size: {
            value: 3
        },

        line_linked: {
            enable: true,
            distance: 150,
            color: "#f8f8f7",
            opacity: 0.4,
            width: 1
        },

        move: {
            enable: true,
            speed: 2
        }
    },

    interactivity: {
        detect_on: "canvas",

        events: {
            onhover: {
                enable: true,
                mode: "grab"
            },

            onclick: {
                enable: true,
                mode: "push"
            }
        },

        modes: {
            grab: {
                distance: 140
            },

            push: {
                particles_nb: 4
            }
        }
    },

    retina_detect: true

});

// ===== Vanilla Tilt.js =====

VanillaTilt.init(document.querySelectorAll(".card"), {
    max: 15,
    speed: 400,
    glare: true,
    "max-glare": 0.3
});