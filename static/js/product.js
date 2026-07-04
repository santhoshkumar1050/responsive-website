const productsContainer = document.getElementById("products");
const search = document.getElementById("search");

let allProducts = [];
let cart = [];

fetch("https://dummyjson.com/products")
.then(res => res.json())
.then(data => {

    allProducts = data.products;
    displayProducts(data.products);

});

function displayProducts(products){

    productsContainer.innerHTML="";

    products.forEach(product=>{

        productsContainer.innerHTML += `
        <div class="bg-white rounded-xl shadow-lg p-5 hover:shadow-2xl transition">

            <img src="${product.thumbnail}"
                 class="h-48 w-full object-contain">

            <p class="text-sm text-gray-500 mt-3">
                ${product.category}
            </p>

            <h2 class="font-bold text-lg mt-2 h-14 overflow-hidden">
                ${product.title}
            </h2>

            <div class="flex justify-between mt-3">

                <span class="text-green-600 text-2xl font-bold">
                    $${product.price}
                </span>

                <span class="text-yellow-500">
                    ⭐ ${product.rating}
                </span>

            </div>

            <button
    onclick="addToCart(${product.id})"
    class="mt-5 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">
    Add to Cart
</button>

            <button
                onclick="viewDetails(${product.id})"
                class="mt-3 w-full border border-indigo-600 text-indigo-600 py-2 rounded-lg hover:bg-indigo-600 hover:text-white">
                    View Details
            </button>

        </div>
        `;
    });
}

search.addEventListener("keyup",()=>{

    const value = search.value.toLowerCase();

    const filtered = allProducts.filter(product=>
        product.title.toLowerCase().includes(value)
    );

    displayProducts(filtered);

});
function addToCart(id){

    const product = allProducts.find(item => item.id === id);

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
    id: product.id,
    title: product.title,
    price: product.price,
    thumbnail: product.thumbnail,
    quantity: 1
});

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert(product.title + " added to cart!");
}
const cartCount = document.getElementById("cartCount");

function updateCartCount() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cartCount.innerText = cart.length;
}

updateCartCount();

function viewDetails(id){

    const product = allProducts.find(item => item.id === id);

    localStorage.setItem("selectedProduct", JSON.stringify(product));

    window.location.href = "/product-details";

}

const profileBtn = document.getElementById("profileBtn");
const profileMenu = document.getElementById("profileMenu");
const logoutBtn = document.getElementById("logoutBtn");

// Show/Hide menu
profileBtn.addEventListener("click", () => {
    profileMenu.classList.toggle("hidden");
});

// Hide menu when clicking outside
window.addEventListener("click", (e) => {

    if (
        !profileBtn.contains(e.target) &&
        !profileMenu.contains(e.target)
    ) {
        profileMenu.classList.add("hidden");
    }

});

// Logout
// Logout
logoutBtn.addEventListener("click", () => {

    window.location.href = "/logout";

});