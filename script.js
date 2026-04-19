let cart = JSON.parse(localStorage.getItem("cart")) || {};

/* PRODUCTS */
const products = {
frames:{name:"Frames",price:1599,desc:"Premium frames"},
mirrorframes:{name:"Mirror Frames",price:2000,desc:"Elegant mirror frames"},
magicmirrorframes:{name:"Magic Mirror Frames",price:2000,desc:"Magic frames"},

whitemug:{name:"White Mug",price:799,desc:"Classic mug"},
colourmug:{name:"Colour Mug",price:1099,desc:"Colorful mug"},
heartmug:{name:"Heart Mug",price:1199,desc:"Heart mug"},
magicmug:{name:"Magic Mug",price:1199,desc:"Heat reveal mug"},

shirtwhite:{name:"White Shirt",price:799,desc:"Classic shirt"},
shirtcolour:{name:"Colour Shirt",price:1499,desc:"Stylish shirt"},

wallet:{name:"Wallet",price:1299,desc:"Premium wallet"},
keyring:{name:"Keyring",price:499,desc:"Stylish keyring"},
chain:{name:"Chain",price:499,desc:"Elegant chain"},
ring:{name:"Ring",price:245,desc:"Affordable ring"},

album:{name:"Album",price:999,desc:"Photo album"},
cushion:{name:"Cushion",price:749,desc:"Soft cushion"}
};

/* LOAD PRODUCTS */
let grid = document.getElementById("productGrid");

for(let id in products){
let p = products[id];

grid.innerHTML += `
<div class="card">
<img src="images/${id}1.jpg">

<div class="info">
<h3>${p.name}</h3>
<p class="price">Rs ${p.price}</p>
<p class="desc">${p.desc}</p>

<button class="view-btn" onclick="openProduct('${id}')">View</button>
<button class="cart-btn2" onclick="addToCart('${p.name}',${p.price})">Add To Cart</button>

</div>
</div>
`;
}

function openProduct(id){
localStorage.setItem("product",id);
location.href="product.html";
}

function addToCart(name,price){
let cart = JSON.parse(localStorage.getItem("cart")) || [];
cart.push({name,price});
localStorage.setItem("cart",JSON.stringify(cart));
alert("Added 🛒");
}