function calculateLoan(){
    let amount = document.getElementById("amount").value
    let rate = document.getElementById("rate").value / 100 / 12
    let months = document.getElementById("months").value

    let payment = (amount * rate) / (1 - Math.pow(1 + rate, -months))

    document.getElementById("result").innerText =
        "Monthly Payment: R" + payment.toFixed(2)
}