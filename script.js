const products = [
{
    id:1,
    name:"Smart Watch",
    price:199,
    image:"https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=600&q=60"
},
{
    id:2,
    name:"Wireless Headphones",
    price:149,
    image:"https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?auto=format&fit=crop&w=600&q=60"
},
{
    id:3,
    name:"Running Shoes",
    price:120,
    image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=60"
},
{
    id:4,
    name:"Laptop",
    price:899,
    image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=60"
}
];

const container = document.getElementById("productContainer");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const totalPrice = document.getElementById("totalPrice");

let cart = [];

/* Display Products */
function displayProducts(){
    container.innerHTML = "";
    products.forEach(product=>{
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;

        container.appendChild(card);
    });
}

/* Add to Cart */
function addToCart(id){
    const product = products.find(p=>p.id===id);
    cart.push(product);
    updateCart();
}

/* Update Cart */
function updateCart(){
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((item,index)=>{
        total += item.price;

        const div = document.createElement("div");
        div.classList.add("cart-item");

        div.innerHTML = `
            ${item.name} - $${item.price}
            <button onclick="removeItem(${index})">❌</button>
        `;

        cartItems.appendChild(div);
    });

    cartCount.innerText = cart.length;
    totalPrice.innerText = total;
}

/* Remove Item */
function removeItem(index){
    cart.splice(index,1);
    updateCart();
}

displayProducts();
