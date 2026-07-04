const signupBtn = document.getElementById("signupBtn");

signupBtn.addEventListener("click", function () {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if(name==="" || email==="" || password==="" || confirmPassword===""){
        alert("Please fill all fields.");
        return;
    }

    if(password !== confirmPassword){
        alert("Passwords do not match.");
        return;
    }

    const user = {
        name:name,
        email:email,
        password:password
    };

    localStorage.setItem("user", JSON.stringify(user));

// Save login status
localStorage.setItem("loggedIn", "true");

alert("Account created successfully!");

window.location.href = "/product";

});