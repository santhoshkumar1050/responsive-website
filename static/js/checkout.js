const placeOrder=document.getElementById("placeOrder");

const cart = JSON.parse(localStorage.getItem("cart")) || [];

if (cart.length === 0) {

    alert("🛒 Your cart is empty!");

    window.location.replace("/cart");

}

placeOrder.onclick=function(){

const name=document.getElementById("name").value;
const phone=document.getElementById("phone").value;
const address=document.getElementById("address").value;
const city=document.getElementById("city").value;
const pincode=document.getElementById("pincode").value;

if(name==""||phone==""||address==""||city==""||pincode==""){

alert("Please fill all fields");

return;

}

localStorage.removeItem("cart");

window.location.href="/success";

}