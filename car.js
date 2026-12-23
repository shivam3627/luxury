
"use strict";

// =====================================
// EXPENSIVE HUB - PRODUCT DATABASE
// =====================================

const products = [
 // MOTORCYCLES
 {name:"Ducati Panigale V4",cat:"Bike",scale:"1:18",price:795,tag:"NEW",img:"https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=700&q=80"},
 {name:"Ducati Streetfighter V4",cat:"Bike",scale:"1:12",price:2299,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgIg-RvHmzJYxXkY8zJt2rzXLBA97QDcNmFBVG9gu3EbNO3dXaCw7HXlM&s=10"},
 {name:"BMW S1000RR Black",cat:"Bike",scale:"1:18",price:1299,tag:"POPULAR",img:"https://i.pinimg.com/736x/3a/23/61/3a236138fd07936df13feb91dd45302e.jpg"},
 {name:"BMW R1250 RT",cat:"Bike",scale:"1:12",price:1394,img:"https://www.webbikeworld.com/wp-content/uploads/2024/01/BMW_R_1250_RT_Triple_black_motorcycle_ride_review_web_bike_world-27.jpg"},
 {name:"BMW R NineT Scrambler",cat:"Bike",scale:"1:64",price:2299,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtKJy5Nv4Ag28EQmgrLICP_GPH19jmXSZ6GQz4l8WcUSXX2TtQlGjm8ns&s=10"},
 {name:"Kawasaki Ninja H2R",cat:"Bike",scale:"1:64",price:799,img:"https://rukminim3.flixcart.com/image/480/480/xif0q/vehicle-pull-along/b/n/z/1-10-kawasaki-ninja-h2r-superbike-model-toy-premium-die-cast-original-imahg9hduzusqfzz.jpeg?q=80"},
 {name:"Kawasaki Ninja ZX-10R",cat:"Bike",scale:"1:18",price:775,img:"https://www.team-bhp.com/sites/default/files/styles/amp_high_res/public/IMG_3578%20%281%29.jpg"},
 {name:"Suzuki Hayabusa Black",cat:"Bike",scale:"1:12",price:1495,tag:"HOT",img:"https://5.imimg.com/data5/SELLER/Default/2023/3/OV/PQ/XT/142127003/iru.jpg"},
 {name:"kawasaki ninja z900",cat:"Bike",scale:"1:18",price:775,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1NH_HqI6ozbeEghXMEwOpomgeKYGcYVefoEfBEx7WiJh0SR223_xQmbQ&s=10"},
 {name:"Yamaha YZF R1",cat:"Bike",scale:"1:18",price:795,img:" https://www.motoamerica.com/wp-content/uploads/2024/09/1.jpg"},
 {name:"Yamaha MT-10",cat:"Bike",scale:"1:18",price:795,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRvMbUUaOvgKN0bXqdl-fAiIHC7fJDXnB7Mb4rO5aYS_odtAgOnrVA6Rg&s=10"},
 {name:"KTM RC390 Orange",cat:"Bike",scale:"1:18",price:795,img:"https://azwecdnepstoragewebsiteuploads.azureedge.net/PHO_BIKE_DET_MY24-KTM-RC-390-fork-1_%23SALL_%23AEPI_%23V1.png"},
 {name:"Honda CBR Fireblade",cat:"Bike",scale:"1:12",price:1394,img:"https://edrperformance.com/cdn/shop/files/Screenshot_2025-09-12_101822.png?v=1757697512"},
 {name:"Honda Africa Twin",cat:"Bike",scale:"1:18",price:795,img:"https://asset.autocarindia.com/static/editor/images/20261103_083422_b59ec533.jpg"},
 {name:"kawasazi zh2",cat:"Bike",scale:"1:12",price:1495,img:"https://cdn.bikedekho.com/processedimages/kawasaki/zh2/source/zh26912cd4ba78fe.jpg"},

 // SUPERCARS

 {name:"Lamborghini Aventador",cat:"Supercar",scale:"1:18",price:3999,tag:"EXCLUSIVE",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0XH20Ehf204RIR8x9GtDmyP1pp7Luv6_MGhppX5X-NLp3enCZsGUZvm0&s=10"},
 {name:"Lamborghini Huracan",cat:"Supercar",scale:"1:24",price:2199,img:"https://images.clickdealer.co.uk/vehicles/8005/8005619/large1/195813876.jpg"},
 {name:"Lamborghini Revuelto",cat:"Supercar",scale:"1:18",price:4499,tag:"NEW",img:"https://media.wired.com/photos/6580ba9fc9d019ec4391c2b9/1:1/w_1600,h_1600,c_limit/Reuelto_Grigio%20Telesto_001.jpg"},
 {name:"Ferrari SF90 Stradale",cat:"Supercar",scale:"1:18",price:4599,tag:"PREMIUM",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmP2RA312tfLSTRxXmGF4OzOT1OrIDfENShIXsb_Ljm5tH1H5Ab5x18D4c&s=10"},
 {name:"Ferrari 488 GTB",cat:"Supercar",scale:"1:24",price:2499,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSm5JeBFVptDTeth0H4gOQz_GriY_VCuvGSd5BMRLcvlA&s=10"},
 {name:"Bugatti Chiron",cat:"Supercar",scale:"1:18",price:4999,img:"https://images.autox.com/uploads/2024/01/Bugatti-Chiron.jpg"},
 {name:"Bugatti Bolide",cat:"Supercar",scale:"1:24",price:2999,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyCTwN6xEgF9EDHd2ZpgIaJroXOwGmy6twyVr0tjo-PZsNblVuoGsCy00&s=10"},
 {name:"McLaren 720S",cat:"Supercar",scale:"1:24",price:2499,img:"https://images.collectingcars.com/094491/McLaren-720S-006.jpg?w=3840&q=75"},
 {name:"McLaren P1",cat:"Supercar",scale:"1:18",price:3299,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRHlvppQkwZ46P6hnsQHpE3ciRqUfSunwj_NEqRHp8YgV4PR4t98qsVg&s=10"},
 {name:"Porsche 911 GT3 RS",cat:"Supercar",scale:"1:18",price:3299,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQHCXnP159U1cHGHNzWF7NNLiaNk-AIEKOuMiQPkItVwmO7iE7aoYkhSU&s=10"},
 {name:"Nissan GT-R R35",cat:"Supercar",scale:"1:18",price:2999,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHgQWTn9oEKW8KzbTw0fgDRBL_3pJD-p_cJWqPIocwlu45fDFxJCuuQF5y&s=10"},
 {name:"Toyota Supra MK5",cat:"Supercar",scale:"1:24",price:1999,img:"https://racemarket.net/oc-content/uploads/76/108181.jpg"},

 // LUXURY CARS

 {name:"Rolls Royce Phantom",cat:"Luxury",scale:"1:18",price:4999,tag:"LUXURY",img:"https://images.unsplash.com/photo-1631295868223-63265b40d9e4?auto=format&fit=crop&w=700&q=80"},
 {name:"Mercedes AMG GT",cat:"Luxury",scale:"1:24",price:1999,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzteeMA1968mqYgmXJhiMt1La4X9qonKeM_IeLRAqRVBltINjhsCtu-ASE&s=10"},
 {name:"BMW M4 Competition",cat:"Luxury",scale:"1:18",price:2899,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtKKxjwKl_NacRV9oC7xC1JWYnQnXJE8zEW2D_NMXmLX0VjsKcwGC0NkWk&s=10"},
 {name:"Mercedes Benz S-Class",cat:"Luxury",scale:"1:18",price:3499,img:"https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=700&q=80"},
 {name:"Range Rover Sport",cat:"Luxury",scale:"1:24",price:2499,img:"https://asset.autocarindia.com/static/news/images/20260929_180953_86967f4c.jpg"},

 // CLASSIC CARS

 {name:"1967 Ford Mustang",cat:"Classic",scale:"1:18",price:2699,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOBzoAz3JJeYLSZeeOmHA1rVl6eiRCQ-XseUKGFavqFpTyHiQFXcZBDIQ&s=10"},
 {name:"Toyota Supra MK4",cat:"Classic",scale:"1:18",price:2799,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnu9Jt84xxOFEo1yulm1ebelf-lfMe7RavEh3NVN7JNZciiFg7rCMtl8o&s=10"},
 {name:"1969 Dodge Charger",cat:"Classic",scale:"1:24",price:1999,img:"https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=700&q=80"}
];

// =====================================
// STORE STATE
// =====================================

let selectedCategory = "All";
let cart = JSON.parse(localStorage.getItem("ehCart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("ehWishlist") || "[]");

const currency = n => "₹" + n.toLocaleString("en-IN");

// =====================================
// WHATSAPP BUSINESS NUMBER
// =====================================

const WHATSAPP_NUMBER = "916595465455";

// =====================================
// PRODUCT DISPLAY
// =====================================

function renderProducts() {

  const search = document.getElementById("searchInput").value.toLowerCase();
  const sort = document.getElementById("sortSelect").value;
  const price = document.getElementById("priceFilter").value;

  const scales = [...document.querySelectorAll(".scale-filter:checked")]
    .map(input => input.value);

  let filtered = products.map((p,id)=>({...p,id})).filter(p => {

    const categoryMatch =
      selectedCategory === "All" || p.cat === selectedCategory;

    const searchMatch = p.name.toLowerCase().includes(search);

    const scaleMatch = scales.length === 0 || scales.includes(p.scale);

    let priceMatch = true;

    if(price === "1000") priceMatch = p.price < 1000;
    if(price === "2000") priceMatch = p.price >= 1000 && p.price <= 2000;
    if(price === "4000") priceMatch = p.price > 2000 && p.price <= 4000;
    if(price === "4001") priceMatch = p.price > 4000;

    return categoryMatch && searchMatch && scaleMatch && priceMatch;

  });

  if(sort === "low") filtered.sort((a,b)=>a.price-b.price);
  if(sort === "high") filtered.sort((a,b)=>b.price-a.price);
  if(sort === "az") filtered.sort((a,b)=>a.name.localeCompare(b.name));

  document.getElementById("productCount").textContent =
    `${filtered.length} models available`;

  document.getElementById("showingText").textContent =
    `Showing ${filtered.length} products`;

  const grid = document.getElementById("productGrid");

  if(!filtered.length) {
    grid.innerHTML = '<div class="no-products">No products found. Try different filters.</div>';
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <article class="product-card">

      <div class="product-image">

        <img src="${p.img}"
          alt="${p.name}"
          loading="lazy"
          onerror="this.onerror=null;this.src='https://placehold.co/600x400/202226/d7aa57?text=Diecast+Collectible'">

        ${p.tag ? `<span class="product-tag">${p.tag}</span>` : ""}

        <button class="wishlist ${wishlist.includes(p.id) ? "liked" : ""}"
          onclick="toggleWishlist(${p.id})">
          ${wishlist.includes(p.id) ? "♥" : "♡"}
        </button>

      </div>

      <div class="product-info">

        <div class="product-category">${p.cat.toUpperCase()}</div>

        <h3>${p.name}</h3>

        <div class="product-scale">Scale: ${p.scale}</div>

        <div class="product-price">${currency(p.price)}</div>

        <button class="add-cart" onclick="addToCart(${p.id})">
          ADD TO CART +
        </button>

      </div>

    </article>
  `).join("");
}

// =====================================
// COLLECTION FILTER
// =====================================

function selectCategory(category) {

  selectedCategory = category;

  document.querySelectorAll(".filter-btn").forEach(btn => {

    btn.classList.toggle(
      "active",
      btn.dataset.category === category
    );

  });

  renderProducts();
}

function selectCollection(category) {
  selectCategory(category);
}

// =====================================
// WISHLIST
// =====================================

function toggleWishlist(id) {

  if(wishlist.includes(id)) {

    wishlist = wishlist.filter(x => x !== id);

  } else {

    wishlist.push(id);

  }

  localStorage.setItem("ehWishlist",JSON.stringify(wishlist));

  renderProducts();
}

// =====================================
// ADD TO CART
// =====================================

function addToCart(id) {

  const existing = cart.find(item => item.id === id);

  if(existing) {

    existing.qty++;

  } else {

    cart.push({id,qty:1});

  }

  saveCart();
  updateCart();
}

// =====================================
// SAVE CART
// =====================================

function saveCart() {

  localStorage.setItem("ehCart",JSON.stringify(cart));

}

// =====================================
// CART DISPLAY
// =====================================

function updateCart() {

  const count = cart.reduce((sum,item)=>sum+item.qty,0);

  document.getElementById("cartCount").textContent = count;

  const total = cart.reduce((sum,item)=>{

    return sum + products[item.id].price * item.qty;

  },0);

  document.getElementById("cartTotal").textContent = currency(total);

  const container = document.getElementById("cartItems");

  if(!cart.length) {

    container.innerHTML =
      '<div class="empty-cart">Your shopping bag is empty.<br><br>Find your dream miniature today!</div>';

    return;
  }

  container.innerHTML = cart.map(item => {

    const p = products[item.id];

    return `
      <div class="cart-item">

        <img src="${p.img}" alt="${p.name}">

        <div style="flex:1">

          <h4>${p.name}</h4>

          <p>${currency(p.price)}</p>

          <div class="quantity">

            <button onclick="changeQuantity(${item.id},-1)">−</button>

            <span>${item.qty}</span>

            <button onclick="changeQuantity(${item.id},1)">+</button>

          </div>

          <button class="remove-item"
            onclick="removeFromCart(${item.id})">REMOVE</button>

        </div>

      </div>
    `;

  }).join("");
}

// =====================================
// CART QUANTITY
// =====================================

function changeQuantity(id,amount) {

  const item = cart.find(x=>x.id===id);

  if(!item) return;

  item.qty += amount;

  cart = cart.filter(x=>x.qty > 0);

  saveCart();
  updateCart();
}

// =====================================
// REMOVE PRODUCT
// =====================================

function removeFromCart(id) {

  cart = cart.filter(x=>x.id!==id);

  saveCart();
  updateCart();
}

// =====================================
// OPEN / CLOSE CART
// =====================================

function openCart() {

  document.getElementById("cartOverlay").classList.add("open");

}

function closeCart() {

  document.getElementById("cartOverlay").classList.remove("open");

}

document.getElementById("cartOverlay").addEventListener("click",e=>{

  if(e.target.id === "cartOverlay") closeCart();

});

// =====================================
// RESET FILTERS
// =====================================

function resetFilters() {

  document.getElementById("searchInput").value = "";

  document.getElementById("sortSelect").value = "featured";

  document.getElementById("priceFilter").value = "all";

  document.querySelectorAll(".scale-filter").forEach(x=>{

    x.checked = false;

  });

  selectCategory("All");
}

// =====================================
// WHATSAPP CHECKOUT
// =====================================

function checkout() {

  if(!cart.length) {

    alert("Your shopping bag is empty!");

    return;
  }

  // Create product order details

  const orderDetails = cart.map((item,index)=>{

    const product = products[item.id];

    if(!product) return "";

    const subtotal = product.price * item.qty;

    return `
${index + 1}. ${product.name}
Scale: ${product.scale}
Quantity: ${item.qty}
Unit Price: ${currency(product.price)}
Subtotal: ${currency(subtotal)}
`;

  }).filter(Boolean).join("\n");

  // Calculate total quantity

  const totalItems = cart.reduce((sum,item)=>{

    return sum + item.qty;

  },0);

  // Calculate total amount

  const total = cart.reduce((sum,item)=>{

    const product = products[item.id];

    return sum + (product ? product.price * item.qty : 0);

  },0);

  // WhatsApp message

  const message = `
Hello EXPENSIVE HUB!

I want to place an order.

========================
      ORDER DETAILS
========================

${orderDetails}

========================
Total Items: ${totalItems}
TOTAL AMOUNT: ${currency(total)}
========================

Please confirm my order.

Please share delivery details,
availability and payment information.

Thank you!
`;

  // Generate WhatsApp URL

  const whatsappURL =
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(message);

  // Open WhatsApp

  window.open(whatsappURL,"_blank","noopener,noreferrer");

}

// =====================================
// NEWSLETTER DEMO
// =====================================

document.getElementById("newsletterForm").addEventListener("submit",e=>{

  e.preventDefault();

  alert("Welcome to the EXPENSIVE HUB collector club!");

  e.target.reset();

});

// =====================================
// EVENT LISTENERS
// =====================================

document.getElementById("searchInput").addEventListener("input",renderProducts);

document.getElementById("sortSelect").addEventListener("change",renderProducts);

document.getElementById("priceFilter").addEventListener("change",renderProducts);

document.querySelectorAll(".filter-btn").forEach(btn=>{

  btn.addEventListener("click",()=>{

    selectCategory(btn.dataset.category);

  });

});

document.querySelectorAll(".scale-filter").forEach(input=>{

  input.addEventListener("change",renderProducts);

});

document.getElementById("resetFilters").addEventListener("click",resetFilters);

// =====================================
// INITIALIZE STORE
// =====================================

renderProducts();

updateCart();
