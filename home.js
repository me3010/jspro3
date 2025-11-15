
let allproducts = document.querySelector(".fatherpro");
let select = document.querySelector("select");
let ser = document.querySelector(".search");
let mycart = document.querySelector(".mycart");
let increase = document.querySelector(".incr");
let con = document.querySelector(".con");


let cartitems = document.querySelector(".cart-items");

//////////////////////////////////////////////////////
let products = [
  { img: "https://i.pinimg.com/736x/06/e1/99/06e199aa65bdeff703ef3cd803f0b2d2.jpg", id: 1, title: "Dressing Table", price: 400, catg: "Bedroom" },
  { img: "https://i.pinimg.com/736x/96/41/ac/9641ac25cb86cbb09b5fe54988fb1893.jpg", id: 2, title: "Modern Bed", price: 150, catg: "Bedroom" },
  { img: "https://i.pinimg.com/736x/30/80/9c/30809c7816dee2a9d4f8ce291e7d99f4.jpg", id: 3, title: "TV Stand", price: 200, catg: "Living Room" },
  { img: "https://i.pinimg.com/1200x/09/cc/dc/09ccdc0a17389b55f34121eb07fbfb8e.jpg", id: 4, title: "Elegant Sofa", price: 100, catg: "Living Room" },
  { img: "https://i.pinimg.com/736x/32/fc/46/32fc46ea5a686ec9ebff2e5d45636a0e.jpg", id: 5, title: "Dining Table", price: 500, catg: "Dining Room" },
  { img: "https://i.pinimg.com/1200x/16/fc/69/16fc69adf0d24458c81ca0de7b4b6713.jpg", id: 6, title: "Office Desk", price: 300, catg: "Office" },
  { img: "https://i.pinimg.com/1200x/f0/9e/7e/f09e7eaeb31d3090df9aab71fc972e33.jpg", id: 7, title: "Kids Bed", price: 400, catg: "Bedroom" },
  { img: "https://i.pinimg.com/1200x/54/60/a3/5460a3625d8df8df62bcd1bf05f4866a.jpg", id: 8, title: "Balcony Relax", price: 400, catg: "Outdoor" },
  { img: "https://i.pinimg.com/1200x/be/46/d2/be46d2c054ec42424919a7b5453e0a90.jpg", id: 9, title: "Wall Mirror", price: 400, catg: "Living Room" }
];

let user = localStorage.getItem("first_name");
let additem = localStorage.getItem("prodincart") ? JSON.parse(localStorage.getItem("prodincart")) : [];

// ////////////////////////////////////////////////////
function createprodcts(items) {
  let favItems = localStorage.getItem("fav") ? JSON.parse(localStorage.getItem("fav")) : [];

  allproducts.innerHTML = items.map(item => {
    let inCart = additem.find(x => x.id === item.id);
    let isFav = favItems.find(x => x.id === item.id); 
    return `
      <div class="col">
        <div class="card ff ">
          <img src="${item.img}" alt="..." style="height:280px">
          <div class="card-body text-start m-auto text-capitalize" style="width: 200px;">
            <h5 class="card-title ">${item.title}</h5>
            <p class="card-text">Price: ${item.price}$</p>
            <p class="card-text">Category: ${item.catg}</p>
            <div class="cartadd d-flex justify-content-around align-items-center">
              <a href="#" class="her">
                <i class="fas fa-heart" style="color: ${isFav ? 'red' : '#af8668'}"></i>
              </a>
              <div class="co w-75">
                <a href="#" 
                   class="btn added text-nowrap" 
                   data-id="${item.id}" 
                   style="background-color: ${inCart ? 'red' : '#af8668'}; color: white;">
                  ${inCart ? "Remove from cart" : "Add To Cart"}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  attachEventListeners(); 
}


 function attachEventListeners() {
  document.querySelectorAll(".her").forEach(her => {
    her.addEventListener("click", e => {
      e.preventDefault();

      if (!user) {
        window.location.href = "login.html";
        return;
      }

      let productId = parseInt(her.closest(".col").querySelector(".added").getAttribute("data-id"));
      let chosen = products.find(item => item.id === productId);
      let favItems = localStorage.getItem("fav") ? JSON.parse(localStorage.getItem("fav")) : [];
      let icon = her.querySelector("i");

      if (icon.style.color === "red") {
        icon.style.color = "#af8668";
        favItems = favItems.filter(item => item.id !== productId);
      } else {
        icon.style.color = "red";
        if (!favItems.find(item => item.id === productId)) {
          favItems.push(chosen);
        }
      }

      localStorage.setItem("fav", JSON.stringify(favItems));
    });
  });



  document.querySelectorAll(".added").forEach(add => {
    add.addEventListener("click", e => {
      e.preventDefault();
      if(!user){ window.location.href = "login.html"; return; }

      let productId = parseInt(add.getAttribute("data-id"));
      let chosen = products.find(item => item.id === productId);
      let existIndex = additem.findIndex(item => item.id === productId);

      if(existIndex === -1){
        chosen.qty = 1;
        additem.push(chosen);
        add.innerHTML = "Remove from cart";
        add.style.backgroundColor = "red";
      } else {
        additem.splice(existIndex, 1);
        add.innerHTML = "Add To Cart";
        add.style.backgroundColor = "#af8668";
      }

      localStorage.setItem("prodincart", JSON.stringify(additem));
      loadCart();
      createprodcts(products); 
    });
  });
}

  

function searchProducts() {
  let value = select.value;
  let query = ser.value.toLowerCase();
  let result = [];

  if(value === "1"){ 
    result = products.filter(p => p.title.toLowerCase().includes(query));
  } else if(value === "2"){ 
    result = products.filter(p => p.catg.toLowerCase().includes(query));
  }

  createprodcts(result);
}


select.addEventListener("change", searchProducts);
ser.addEventListener("input", searchProducts);

function loadCart() {
  cartitems.innerHTML = "";
  
  if (additem.length === 0) {
    increase.innerHTML = 0;
    con.style.display = "none";
    return;
  }

  additem.forEach(item => {
    if (!item.qty) item.qty = 1;
    item.totalPrice = item.price * item.qty;

    cartitems.innerHTML += `
      <div class="col p-1" data-id="${item.id}">
        <div class="card text-white bg-dark mb-3 text-center" style="max-width: 18rem; font-size:small;">
          <div class="card-body">
            <p class="card-title fw-bold">${item.title}</p>
            <p class="card-text">Price: ${item.totalPrice}$</p>
            <div class="btn-group d-flex justify-content-center" role="group">
              <button type="button" class="btn btn-outline-dark btn1">-</button>
              <button type="button" class="btn btn-outline-dark cv">${item.qty}</button>
              <button type="button" class="btn btn-outline-dark btn2">+</button>
            </div>
          </div>
        </div>
      </div>
    `;
  });

  let totalCount = additem.reduce((sum, item) => sum + item.qty, 0);
  increase.innerHTML = totalCount;

  document.querySelectorAll(".btn2").forEach((btn, index) => {
    btn.addEventListener("click", () => {
      additem[index].qty++;
      localStorage.setItem("prodincart", JSON.stringify(additem));
      loadCart();
      createprodcts(products);
    });
  });

  document.querySelectorAll(".btn1").forEach((btn, index) => {
    btn.addEventListener("click", () => {
      if (additem[index].qty > 1) {
        additem[index].qty--;
      } else {
        additem.splice(index, 1);
      }
      localStorage.setItem("prodincart", JSON.stringify(additem));
      loadCart();
      createprodcts(products);
    });
  });
}

// 

document.querySelectorAll(".her").forEach(her => {
    her.addEventListener("click", e => {
      e.preventDefault();
      let productId = parseInt(her.closest(".col").querySelector(".added").getAttribute("data-id"));
      let chosen = products.find(item => item.id === productId);
      
      let favItems = localStorage.getItem("fav") ? JSON.parse(localStorage.getItem("fav")) : [];
      let icon = her.querySelector("i");

      if(icon.style.color !== "red") {
        icon.style.color = "red";
        if(!favItems.find(item => item.id === productId)) {
          favItems.push(chosen);
        }
      } else {
        icon.style.color = "#af8668";
        favItems = favItems.filter(item => item.id !== productId);
      }

      localStorage.setItem("fav", JSON.stringify(favItems));
    });
  });

document.querySelectorAll(".added").forEach(add => 
  { add.addEventListener("click", e => { e.preventDefault();
     if(!user){ window.location.href = "login.html"; return; } 
     let productId = parseInt(add.getAttribute("data-id"));
      let chosen = products.find(item => item.id === productId);
       let existIndex = additem.findIndex(item => item.id === productId);
        if (existIndex === -1) { chosen.qty = 1; additem.push(chosen); 
          add.innerHTML = "Remove from cart"; add.style.backgroundColor = "red"; }
           else { additem.splice(existIndex, 1); add.innerHTML = "Add To Cart"; 
            add.style.backgroundColor = "#af8668"; } 
            
            localStorage.setItem("prodincart", JSON.stringify(additem)); loadCart();
             createprodcts(products); 
}); }); 


if (!user) {
  allproducts.addEventListener("click", e => {
    if (e.target.classList.contains("her") || e.target.classList.contains("added")) {
      e.preventDefault();
      window.location.href = "login.html";
    }
  });
}

mycart.addEventListener("click",(e)=>{
    e.preventDefault()
    if(cartitems.innerHTML!="")
          if(con.style.display==="block")

    
        con.style.setProperty("display", "none", "important")
    else
        con.style.setProperty("display", "block", "important")
        
    
})



createprodcts(products);
loadCart();
updateInc() 