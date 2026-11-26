```javascript
// Shopping Cart

let cart = [];


// Add products to cart

function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    document.getElementById("cart-count").innerText =
        cart.length;

    updateCart();

    alert(name + " added to your cart!");

}


// Update Cart

function updateCart() {

    let cartItems =
        document.getElementById("cart-items");

    let total = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = "Your cart is empty.";

    }

    cart.forEach((item, index) => {

        total += item.price;

        cartItems.innerHTML += `
            <p>
                ${item.name} - ₹${item.price}

                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </p>
        `;

    });

    document.getElementById("total").innerText =
        "Total: ₹" + total;

}


// Remove Product

function removeItem(index) {

    cart.splice(index, 1);

    document.getElementById("cart-count").innerText =
        cart.length;

    updateCart();

}


// Show Cart

function showCart() {

    document.getElementById("cart-section")
        .scrollIntoView({
            behavior: "smooth"
        });

}


// Search Products

function searchProducts() {

    let input =
        document.getElementById("searchInput")
        .value.toLowerCase();

    let products =
        document.querySelectorAll(".product");

    products.forEach(product => {

        let name =
            product.querySelector("h3")
            .innerText.toLowerCase();

        if (name.includes(input)) {

            product.style.display = "";

        } else {

            product.style.display = "none";

        }

    });

}


// Filter Categories

function filterCategory(category) {

    let products =
        document.querySelectorAll(".product");

    products.forEach(product => {

        if (
            category === "All" ||
            product.dataset.category === category
        ) {

            product.style.display = "";

        } else {

            product.style.display = "none";

        }

    });

    document.getElementById("products")
        .scrollIntoView({
            behavior: "smooth"
        });

}
```