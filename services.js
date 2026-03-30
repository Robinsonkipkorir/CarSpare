// 1. Configuration & Initial Data
const API_URL = 'https://your-api-or-json-file.com/products.json'; 

// Local inventory using your specifically named files
let allProducts = [
    { 
        id: 1, name: "Genuine Fuel Injector", price: "KES 14,500", 
        desc: "High-precision fuel delivery.", 
        img: "assets/CAR ENGINE.jpg" 
    },
    { 
        id: 2, name: "Heavy Duty Air Filter", price: "KES 3,200", 
        desc: "Multi-layered filtration.", 
        img: "assets/Air Compressor.jpg" 
    },
    { 
        id: 3, name: "Steering Wheel", price: "KES 8,500", 
        desc: "Semi-metallic pads.", 
        img: "assets/STEERING WHEEL.jpg" 
    },
    { 
        id: 4, name: "Turbocharger Assembly", price: "KES 85,000", 
        desc: "Original equipment turbo.", 
        img: "assets/CARBURETOR.jpg" 
    },
    { 
        id: 5, name: "Oil Filter Element", price: "KES 1,800", 
        desc: "High-flow oil filtration.", 
        img: "assets/ENGINE PARTS.jpg" 
    },
    { 
        id: 6, name: "Radiator Fan Motor", price: "KES 12,000", 
        desc: "12V cooling fan motor.", 
        img: "assets/ENGINE PULLEY.jpg" 
    },
    { 
        id: 7, name: "Clutch Plate Assembly", price: "KES 22,500", 
        desc: "Durable friction material.", 
        img: "assets/CLUTCH.jpg" 
    },
    { 
        id: 8, name: "Spark Plug Platinum", price: "KES 4,500", 
        desc: "Set of 4 plugs.", 
        img: "assets/BELTS.jpg" 
    },
    { 
        id: 8, name: "Spark Plug Platinum", price: "KES 4,500", 
        desc: "Set of 4 plugs.", 
        img: "assets/BELTS.jpg" 
    },
    { 
        id: 8, name: "Spark Plug Platinum", price: "KES 4,500", 
        desc: "Set of 4 plugs.", 
        img: "assets/BELTS.jpg" 
    },
    { 
        id: 8, name: "Spark Plug Platinum", price: "KES 4,500", 
        desc: "Set of 4 plugs.", 
        img: "assets/BELTS.jpg" 
    }
];

// 2. Rendering Logic
function renderProducts(list) {
    const grid = document.getElementById('productGrid');
    if (!grid) return;

    // We keep the same HTML structure, the CSS handles the overflow
    grid.innerHTML = list.map(p => `
        <div class="product-card">
            <div class="img-container">
                <img src="${p.img}" alt="${p.name}" 
                     onerror="this.onerror=null;this.src='https://placehold.co/400x300?text=Image+Error';">
            </div>
            <div class="card-info">
                <h3>${p.name}</h3>
                <p class="price">${p.price}</p>
                <button class="cta-primary" onclick="openModal(${p.id})">Details</button>
            </div>
        </div>
    `).join('');
}

// 3. Search Logic
function filterProducts() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filtered = allProducts.filter(p => p.name.toLowerCase().includes(query));
    renderProducts(filtered);
}

// 4. Modal Logic
function openModal(id) {
    const p = allProducts.find(prod => prod.id === id);
    if (p) {
        document.getElementById('modalTitle').innerText = p.name;
        document.getElementById('modalDesc').innerText = p.desc;
        document.getElementById('modalPrice').innerText = p.price;
        document.getElementById('modalImg').src = p.img;
        
        document.getElementById('productModal').style.display = "block";
        // Prevent the background grid from scrolling while looking at a part
        document.body.style.overflow = "hidden";
    }
}

// Close modal when clicking outside of it
function closeModal(){
    const modal = document.getElementById('productModal');
    if(modal){
        modal.style.display = "none";
    }

}
// Function to close modal if user clicks the dark background
window.onclick = function(event) {
    const modal = document.getElementById('productModal');
    if (event.target === modal) {
        closeModal();
    }
};


// 5. Data Fetching
async function loadProducts() {
    try {
        const response = await fetch(API_URL);
        if (response.ok) {
            allProducts = await response.json();
        }
    } catch (e) {
        console.warn("Using local assets catalog due to fetch error.");
    }
    renderProducts(allProducts);
}

// 6. Initialization
document.addEventListener('DOMContentLoaded', loadProducts);