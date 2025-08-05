// js/pharmacy.js
const medicines = [
  { name: "Paracetamol 500mg", type: "Tablet", price: 25 },
  { name: "Amoxicillin 250mg", type: "Capsule", price: 90 },
  { name: "Cetirizine 10mg", type: "Tablet", price: 30 },
  { name: "Metformin 500mg", type: "Tablet", price: 40 },
  { name: "Amlodipine 5mg", type: "Tablet", price: 35 },
  { name: "Azithromycin 500mg", type: "Tablet", price: 120 },
  { name: "Ibuprofen 400mg", type: "Tablet", price: 28 },
  { name: "Pantoprazole 40mg", type: "Tablet", price: 60 },
  { name: "Montelukast 10mg", type: "Tablet", price: 80 },
  { name: "Atorvastatin 10mg", type: "Tablet", price: 70 },
  { name: "Losartan 50mg", type: "Tablet", price: 55 },
  { name: "Rabeprazole 20mg", type: "Tablet", price: 65 },
  { name: "Dolo 650mg", type: "Tablet", price: 32 },
  { name: "Cough Syrup 100ml", type: "Syrup", price: 55 },
  { name: "ORS Powder Sachet", type: "Powder", price: 15 }
];
let cart = [];

document.addEventListener('DOMContentLoaded', () => {
  const recognition = initializeRecognition(handleVoiceCommand);
  recognition.start();

  function renderMedicines() {
    const tbody = document.querySelector("#medicineTable tbody");
    tbody.innerHTML = "";
    medicines.forEach((med, i) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${med.name}</td>
        <td>${med.type}</td>
        <td>₹${med.price}</td>
        <td><button class="book-btn" onclick="addToCart(${i})">Add</button></td>
      `;
      tbody.appendChild(tr);
    });
  }

  function renderCart() {
    const cartBody = document.getElementById("cartBody");
    cartBody.innerHTML = "";
    let subtotal = 0;
    cart.forEach((item, idx) => {
      subtotal += item.price * item.qty;
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${item.name}</td>
        <td>${item.qty}</td>
        <td>₹${(item.price * item.qty).toFixed(2)}</td>
        <td><button onclick="removeFromCart(${idx})">Remove</button></td>
      `;
      cartBody.appendChild(tr);
    });
    document.getElementById("subtotal").textContent = `Subtotal: ₹${subtotal.toFixed(2)}`;
  }

  window.addToCart = function(idx) {
    const med = medicines[idx];
    const found = cart.find(item => item.name === med.name);
    if (found) {
      found.qty += 1;
    } else {
      cart.push({ ...med, qty: 1 });
    }
    renderCart();
  };

  window.removeFromCart = function(idx) {
    cart.splice(idx, 1);
    renderCart();
  };

  function handleVoiceCommand(command, recognition) {
    const lower = command.toLowerCase().trim();
    if (lower.startsWith('add ')) {
      const medName = lower.replace('add ', '').trim();
      const idx = medicines.findIndex(med => med.name.toLowerCase().includes(medName));
      if (idx !== -1) {
        addToCart(idx);
        speakAndResume(`${medicines[idx].name} added to cart.`, recognition);
      } else {
        speakAndResume(`Sorry, I could not find ${medName} in the pharmacy.`, recognition);
      }
    } else if (lower.startsWith('remove ')) {
      const medName = lower.replace('remove ', '').trim();
      const idx = cart.findIndex(item => item.name.toLowerCase().includes(medName));
      if (idx !== -1) {
        removeFromCart(idx);
        speakAndResume(`${medName} removed from cart.`, recognition);
      } else {
        speakAndResume(`No ${medName} found in your cart.`, recognition);
      }
    } else if (lower.includes('show cart') || lower.includes('view cart')) {
      if (cart.length === 0) speakAndResume('Your cart is empty.', recognition);
      else {
        let summary = 'Your cart contains: ';
        cart.forEach(item => {
          summary += `${item.qty} of ${item.name}, `;
        });
        speakAndResume(summary, recognition);
      }
    } else if (lower.includes('clear cart') || lower.includes('empty cart')) {
      cart = [];
      renderCart();
      speakAndResume('Your cart has been cleared.', recognition);
    } else if (lower.includes('help')) {
      speakAndResume('You can say: add Paracetamol, remove Dolo, show cart, or clear cart.', recognition);
    }
  }

  renderMedicines();
  renderCart();
});
