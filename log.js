 
   let password=document.querySelector("#inputPassword4")
      let email=document.querySelector("#inputEmail4")
            let regbtn=document.querySelector("#regbtn")
            let getpass=localStorage.getItem("password")
                        let getemail=localStorage.getItem("email")


             


    email.addEventListener("input", () => {
        if(email.value === "") 
    {
        email.style.setProperty("background-color", "white", "important"); 
    }
    else{
       email.style.setProperty("background-color","  #c2ad9eff", "important"); 
    }

    });
// /////////////////////////////////////////////
regbtn.addEventListener("click",(e)=>{
    e.preventDefault()
if( password.value==="" ||email.value==="" )
      {
        alert("Please Fill These Fields")
      }
      else{
if( password.value.trim() === getpass.trim() && email.value.trim()===getemail.trim()){
    

setTimeout(()=>{
    window.location="index.html"
},1000)
        
}
else{
    alert("Password or Email is Invalid")
}
}

      
})   