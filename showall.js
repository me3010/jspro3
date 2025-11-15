let allprodincart = localStorage.getItem("prodincart");



let fav = localStorage.getItem("fav");

let alproducts = document.querySelector(".fath");
let go = document.querySelector(".go");
let dd= document.querySelector(".dd");
let inc = document.querySelector(".inc");



function updateInc() {
    if (!inc) return;

    let cartItems = JSON.parse(localStorage.getItem("prodincart")) || [];
    // let favItems = JSON.parse(localStorage.getItem("fav")) || [];

    let cartCount = cartItems.reduce((sum, item) => sum + (item.qty || 1), 0);
    // let favCount = favItems.length;

    // inc.innerText = cartCount + favCount;
        inc.innerText = cartCount;

}




function darwpro(products) {
    alproducts.innerHTML = products.map((item, index) => {
        return `
        <div class="col">
   <div class="card ff  mb-3" style="max-width: 540px;">
     <div class="row g-0"> 
      <div class="col-md-4"> 
        <img src="${item.img}" alt="..."  style="height:180px ; width:150px">
       </div> <div class="col-md-8">
         <div class="card-body"> 
          <h5 class="card-title">${item.title}</h5>
           <p class="card-text">Category: ${item.catg}</p> 
           <p class="card-text">Price: ${item.price * (item.qty || 1)}$</p> 
           <div class="cartadd d-flex align-items-center">
             <div class="btn-group d-flex justify-content-center me-2" role="group">
               <button type="button" class="btn btn-outline-dark btn1" data-index="${index}">
                -</button> <button type="button" class="btn btn-outline-dark cv">${item.qty || 1}

                </button> <button type="button" class="btn btn-outline-dark ms btn2" data-index="${index}">+</button> </div> <div class="co w-75"> <a href="#" class="btn added text-nowrap" data-id="${item.id}">Remove from cart</a> 
                
                </div> </div> </div> </div> </div> </div></div>
        `
        
    }).join("");
    calcTotal(products);
    addBtnsEvents(products);

}

// //////////////////////////////////////////

// رسم المفضلة
function darwfav(products) {
    dd.innerHTML = products.map(item => {
        return `
        <div class="col">
            <div class="card ff fg text-center">
                <img src="${item.img}" alt="..." style="height:200px" class="mnn">
                <div class="card-body text-center m-auto text-capitalize" ">
                    <h5 class="card-title">${item.title}</h5>
                    <p class="card-text">Category: ${item.catg}</p>
                    <a href="#" class="her text-decoration-none">
                        <i class="fas fa-heart fog" data-id="${item.id}" style="color: red ;"></i>
                    </a>
                </div>
            </div>
        </div>`;
    }).join("");
}




if (allprodincart) {
    let e = JSON.parse(allprodincart);
    darwpro(e);
    updateInc()
}

if (fav) {
    let f = JSON.parse(fav);
    darwfav (f);updateInc()
}



alproducts.addEventListener("click", (e) => {
    if (e.target.classList.contains("added")) {
        e.preventDefault();
        let prodId = e.target.getAttribute("data-id");
        let cartItems = JSON.parse(localStorage.getItem("prodincart")) || [];
        let updatedCart = cartItems.filter(item => item.id != prodId);
        localStorage.setItem("prodincart", JSON.stringify(updatedCart));
        darwpro(updatedCart); 
updateInc()
    }
});

dd.addEventListener("click", (e) => {
    if (e.target.classList.contains("fog")) {
        e.preventDefault(); 
        let prodId = e.target.getAttribute("data-id");
        let favItems = JSON.parse(localStorage.getItem("fav")) || [];
        let updatedFav = favItems.filter(item => item.id != prodId);
        localStorage.setItem("fav", JSON.stringify(updatedFav));
        darwfav(updatedFav); 
updateInc()
    }
});


function addBtnsEvents(products) {
    document.querySelectorAll(".btn2").forEach(btnPlus => {
        btnPlus.addEventListener("click", e => {
            let i = e.target.getAttribute("data-index");
            products[i].qty = (products[i].qty || 1) + 1;

            localStorage.setItem("prodincart", JSON.stringify(products));

            darwpro(products);
            updateInc();
        });
    });

    document.querySelectorAll(".btn1").forEach(btnMin => {
        btnMin.addEventListener("click", e => {
            let i = e.target.getAttribute("data-index");

            if ((products[i].qty || 1) > 1) {
                products[i].qty -= 1;
            } else {
                products.splice(i, 1);
            }

            localStorage.setItem("prodincart", JSON.stringify(products));

            darwpro(products);
            updateInc();
        });
    });
}


function calcTotal(products) {
    let total = products.reduce((sum, item) => sum + (item.price * (item.qty || 1)), 0);
    go.innerHTML = `Total Price: ${total}$`;
}
updateInc()

