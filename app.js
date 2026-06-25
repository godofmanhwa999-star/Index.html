// Firebase config (your project)
const firebaseConfig = {
  apiKey: "AIzaSyCMYvuFQUJ2v5YsOGmtKZgGbxMpRFaxksA",
  authDomain: "my-marketplace-50282.firebaseapp.com",
  projectId: "my-marketplace-50282",
  storageBucket: "my-marketplace-50282.firebasestorage.app",
  messagingSenderId: "661146185826",
  appId: "1:661146185826:web:04383645f4bff673c6613b"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

const productsDiv = document.getElementById("products");

// Load products from Firestore
function loadProducts(){
  db.collection("products").get().then(snapshot=>{
    productsDiv.innerHTML = "";

    snapshot.forEach(doc=>{
      let p = doc.data();

      productsDiv.innerHTML += `
        <div class="card">
          <img src="${p.image}">
          <h3>${p.name}</h3>
          <p>₹${p.price}</p>
          <button onclick="addToCart('${p.name}', ${p.price})">
            Add to Cart
          </button>
        </div>
      `;
    });
  });
}

// Simple cart
let cart = [];

function addToCart(name, price){
  cart.push({name, price});
  alert("Added to cart");
}

// Load products on page open
loadProducts();
