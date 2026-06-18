const log = document.getElementById("login-button");
//console.log(log);
log.addEventListener("click", function () {
    event.preventDefault()
    const email = document.getElementById("email").value
    console.log(email);
    const password = document.getElementById("password").value
    console.log(password);
    if (email === "" || password === "") {
        alert("please fill the fields")
    }
const users=JSON.parse(localStorage.getItem("users"))
 const matchedUser=users.find(function(user){
    return user.email===email&&user.password===password
})
if(matchedUser){
    alert("Login successfully")
    window.location.href="index.html"
}else{
    alert("Invalid username or password")
}
})