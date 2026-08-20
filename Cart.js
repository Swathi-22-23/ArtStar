let cart = JSON.parse(localStorage.getItem("cart")) || [];

let table = document.getElementById("cartTable");

let total = 0;

cart.forEach(function(item){

    let row = table.insertRow();

    let c1 = row.insertCell(0);
    let c2 = row.insertCell(1);

    c1.innerHTML = item.name;
    c2.innerHTML = "₹" + item.price;

    total += item.price;

});

document.getElementById("total").innerHTML = "Total : ₹" + total;