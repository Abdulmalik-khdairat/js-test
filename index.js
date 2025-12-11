const itemsContanier = document.getElementById("items-contanier");
let items;

const getItems = async () => {
  try {
    const response = await fetch("DB.json");
    const data = await response.json();
    console.log(data);
    items = data.items;
    return data;
  } catch (error) {
    console.error("Error fetching items:", error);
    return [];
  }
};

const addToCart = (itemId) => {
  const item = items.find((i) => i.id === itemId);
  if (!item) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));

  console.log("Cart:", cart);
  renderCartItems();
  updateTotalPrice();
};

const renderItems = (items) => {
  itemsContanier.innerHTML = "";

  items.forEach((item) => {
    const itemCard = document.createElement("div");
    itemCard.classList.add("store-card");

    const imgContainer = document.createElement("div");
    imgContainer.classList.add("img-contanier");
    const img = document.createElement("img");
    img.classList.add("item-img");
    img.src = item.imgLink;
    img.alt = item.name;
    imgContainer.appendChild(img);

    const addToCartBtn = document.createElement("span");
    addToCartBtn.classList.add("add-cart-span");
    addToCartBtn.id = `add-cart-${item.id}`;
    const cartIcon = document.createElement("i");
    cartIcon.classList.add("fas", "fa-shopping-cart");
    addToCartBtn.prepend(cartIcon);
    imgContainer.appendChild(addToCartBtn);

    const cardFooter = document.createElement("div");
    cardFooter.classList.add("store-card-footer");

    const itemName = document.createElement("h3");
    itemName.classList.add("store-item-title");
    itemName.textContent = item.name;
    cardFooter.appendChild(itemName);

    const itemPriceContainer = document.createElement("div");
    itemPriceContainer.classList.add("store-item-price-container");

    const itemPrice = document.createElement("p");
    itemPrice.classList.add("item-price");
    itemPrice.textContent = `$ ${item.price}`;
    itemPriceContainer.appendChild(itemPrice);

    cardFooter.appendChild(itemPriceContainer);

    itemCard.appendChild(imgContainer);
    itemCard.appendChild(cardFooter);

    itemsContanier.appendChild(itemCard);

    const addToCartButton = document.getElementById(`add-cart-${item.id}`);
    addToCartButton.addEventListener("click", () => {
      addToCart(item.id);
    });
  });
};

const seacrhInput = document.getElementById("search-input");
seacrhInput.addEventListener("input", (e) => {
  const searchTerm = e.target.value.toLowerCase();
  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(searchTerm)
  );
  if (filteredItems.length === 0) {
    itemsContanier.innerHTML = "<p >No items found.</p>";
    return;
  }

  renderItems(filteredItems);
});

const allItemsButton = document.getElementById("all-items");
allItemsButton.addEventListener("click", () => {
  renderItems(items);
});
const cakesButton = document.getElementById("cakes-btn");
cakesButton.addEventListener("click", () => {
  const filteredItems = items.filter((item) => item.category === "cakes");
  renderItems(filteredItems);
});
const cupcakesButton = document.getElementById("cupcakes-btn");
cupcakesButton.addEventListener("click", () => {
  const filteredItems = items.filter((item) => item.category === "cupcakes");
  renderItems(filteredItems);
});
const sweetsButton = document.getElementById("sweet-btn");
sweetsButton.addEventListener("click", () => {
  const filteredItems = items.filter((item) => item.category === "sweets");
  renderItems(filteredItems);
});
const doughnutsButton = document.getElementById("doughnuts-btn");
doughnutsButton.addEventListener("click", () => {
  const filteredItems = items.filter((item) => item.category === "doughnuts");
  renderItems(filteredItems);
});

const menuButton = document.getElementById("menu");
const navLinksContainer = document.querySelector(".nav-links-contanier");

menuButton.addEventListener("click", () => {
  navLinksContainer.classList.toggle("nav-links-contanier-visible");
});

//cart functionality
const cartContainer = document.getElementById("cart-items");
const renderCartItems = () => {
  const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
  console.log("Cart Items:", cartItems);

  cartContainer.innerHTML = "";
  cartItems.forEach((item) => {
    const cartItemDiv = document.createElement("div");
    cartItemDiv.classList.add("cart-item");

    const itemImg = document.createElement("img");
    itemImg.classList.add("cart-item-img");
    itemImg.src = item.imgLink;
    itemImg.alt = item.name;
    cartItemDiv.appendChild(itemImg);

    const itemInfoDiv = document.createElement("div");
    itemInfoDiv.classList.add("cart-item-info");

    const itemName = document.createElement("h4");
    itemName.classList.add("cart-item-name");
    itemName.textContent = item.name;
    itemInfoDiv.appendChild(itemName);

    const itemPrice = document.createElement("p");
    itemPrice.classList.add("cart-item-price");
    itemPrice.textContent = `$ ${parseFloat(item.price).toFixed(2)}`;
    itemInfoDiv.appendChild(itemPrice);

    cartItemDiv.appendChild(itemInfoDiv);

    const removeItemBtn = document.createElement("span");
    removeItemBtn.classList.add("remove-item-btn");
    const trashIcon = document.createElement("i");
    trashIcon.classList.add("fas", "fa-trash");
    removeItemBtn.appendChild(trashIcon);

    removeItemBtn.addEventListener("click", () => {
      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      const index = cart.findIndex((cartItem) => cartItem.id === item.id);

      if (index !== -1) {
        cart.splice(index, 1);
      }

      localStorage.setItem("cart", JSON.stringify(cart));

      renderCartItems();

      updateTotalPrice();
    });

    cartItemDiv.appendChild(removeItemBtn);

    cartContainer.append(cartItemDiv);
  });
};

renderCartItems();

const cartItemTotal = document.querySelector(".item-total");
const totalPriceElement = document.querySelector(".cart-total-price");
const BtnTotalPriceElement = document.querySelector(".item-price");

const updateTotalPrice = () => {
  const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
  let sum = 0;
  cartItems.forEach((item) => {
    sum += parseFloat(item.price);
  });
  console.log(sum);
  cartItemTotal.textContent = cartItems.length;
  BtnTotalPriceElement.textContent = sum.toFixed(2);

  totalPriceElement.textContent = sum.toFixed(2);
};

updateTotalPrice();

const cartButton = document.querySelector(".cart-btn");
const clearCartButton = document.querySelector(".clear-cart-btn");
clearCartButton.addEventListener("click", () => {
  localStorage.removeItem("cart");
  renderCartItems();
  updateTotalPrice();
});

cartButton.addEventListener("click", () => {
  const cartContainer = document.querySelector(".cart-contanier");
  const cartBtn = document.querySelector(".cart-btn");
  cartContainer.classList.toggle("cart-contanier-visible");
  cartBtn.classList.toggle("cart-btn-active");
});

(async () => {
  const data = await getItems();

  renderItems(data.items);
})();
