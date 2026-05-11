const paypal = document.getElementById("paypal");
const klarna = document.getElementById("klarna");
const creditcard = document.getElementById("creditcard")
const circles = document.querySelectorAll(".circle");
const paymentmethod = document.querySelectorAll(".paymentmethod");
const validCoupons = [
    {coupon: "ABCD-1234-CPN5", discount: 0.05},
    {coupon: "AAAA-BBBB-CCCC-PN10", discount: 0.1}
    ];


let couponUsed = false;

let price = 150.00;
let tax = price*0.17;
let procent = 0;
let discount = price*procent;
let total = price-discount;

document.getElementById("productprice").innerHTML = price.toFixed(2)+"€";
document.getElementById("subtotalprice").innerHTML = price.toFixed(2)+"€";
document.getElementById("taxprice").innerHTML = tax.toLocaleString("en-US",{minimumFractionDigits: 2, maximumFractionDigits: 2})+"€";
document.getElementById("discountprice").innerHTML = "-"+discount.toFixed(2)+"€";
document.getElementById("totalprice").innerHTML = total.toFixed(2)+"€";



paypal.addEventListener("click", function() {
    circles.forEach(circle => {
    circle.classList.remove("active");
    });

    paymentmethod.forEach(paymentmethod => {
    paymentmethod.classList.remove("active");
    });
    
    document.getElementById("creditcard-paymentdetails").classList.remove("active")

    document.querySelector("#paypal-circle").classList.add("active");
    document.querySelector("#paypal").classList.add("active")

    document.getElementById("pay-btn").innerHTML = "Continue with <strong>Paypal</strong>"
});

klarna.addEventListener("click", function() {
    circles.forEach(circle => {
    circle.classList.remove("active");
    });

    paymentmethod.forEach(paymentmethod => {
    paymentmethod.classList.remove("active");
    });

    document.getElementById("creditcard-paymentdetails").classList.remove("active")

    document.querySelector("#klarna-circle").classList.add("active");
    document.querySelector("#klarna").classList.add("active")

    document.getElementById("pay-btn").innerHTML = "Continue with <strong>Klarna</strong>"
});

creditcard.addEventListener("click", function() {

    circles.forEach(circle => {
    circle.classList.remove("active");
    });

    paymentmethod.forEach(paymentmethod => {
    paymentmethod.classList.remove("active");
    });

    document.querySelector("#credit-circle").classList.add("active");
    document.querySelector("#creditcard").classList.add("active")
    document.getElementById("creditcard-paymentdetails").classList.add("active")

    document.getElementById("pay-btn").innerHTML = "<strong>Pay "+total.toFixed(2)+"€</strong>";
});

 document.getElementById("apply-btn").addEventListener("click", function() {
    const coupon = document.getElementById("coupon-input").value.trim();
    
    if(couponUsed === true) {
        document.getElementById("coupon-code").innerText = "Es wurde bereits ein Coupon hinzugefügt"
    }

    else if(coupon === "") {
        document.getElementById("coupon-code").innerText = "Bitte Coupon eingeben"
    }

    else if (validCoupons.find(c => c.coupon === coupon)) {
        const foundCoupon = validCoupons.find(c => c.coupon === document.getElementById("coupon-input").value.trim());
        procent = foundCoupon.discount;
        
        discount = price*procent;
        total = price-discount;

        document.getElementById("discountprice").innerHTML = "-"+discount.toFixed(2)+"€";
        document.getElementById("totalprice").innerHTML = total.toFixed(2)+"€";

        document.getElementById("coupon-code").innerText = "Der Coupon wurde hinzugefügt";
        document.getElementById("discounttext").innerText = "Coupon ("+coupon+")";
        couponUsed = true;
    }
    
    else {
        document.getElementById("coupon-code").innerText = "Der Coupon ist ungüldig"
    }
 });

