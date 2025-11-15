

window.addEventListener("DOMContentLoaded", () => {
    let cartprod= document.querySelector(".cart-prod")
    let wildel= document.querySelector(".wildel")
    let user= document.querySelector(".user")
    let getname= localStorage.getItem("first_name")
    let out=document.querySelector(".out")

    if(getname){
        if(wildel) wildel.remove()
        cartprod.style.display="flex"
        user.innerHTML=getname
    }

    out.addEventListener("click",()=>{
        localStorage.clear()
        window.location.reload()
    })
})
