 let fname=document.querySelector("#inputtex")
  let lname=document.querySelector("#inputtexq")
   let password=document.querySelector("#inputPassword4")
      let email=document.querySelector("#inputEmail4")
            let regbtn=document.querySelector("#regbtn")
             
function checkField(field) {
    if(field.value === "") 
    {
        field.style.setProperty("background-color", "white", "important"); 
    }
    else{
        field.style.setProperty("background-color", "#c2ad9eff", "important"); 
    }
}

[fname, lname, email].forEach(f => {
    f.addEventListener("input", () => checkField(f));
});
regbtn.addEventListener("click",(e)=>{
    e.preventDefault()
if(fname.value==="" ||lname.value==="" ||password.value==="" ||email.value==="" )
      {
        alert("Please Fill These Fields")
      }
      else{
        localStorage.setItem("first_name",fname.value)
                localStorage.setItem("last_name",lname.value)

        localStorage.setItem("password",password.value)
                localStorage.setItem("email",email.value)

alert("Account created successfully")
setTimeout(()=>{
    window.location="login.html"
},1000)
        


      }
})   