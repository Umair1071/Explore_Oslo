const tour = document.getElementById("tour")
const people = document.getElementById("people")
const total = document.getElementById("total-price")
const form = document.getElementById("booking-form")
const message = document.getElementById("message")

function calculatePrice() {

    let price = Number(tour.value) * Number(people.value)

    total.textContent = price.toLocaleString("no-NO") + " kr"
}

tour.addEventListener("change", calculatePrice)
people.addEventListener("input", calculatePrice)

const buttons = document.querySelectorAll("[data-package]")

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        tour.value = button.dataset.package

        calculatePrice()

        document.getElementById("booking").scrollIntoView({
            behavior: "smooth"
        })
    })
})

const date = document.getElementById("date")
const today = new Date()

date.min = today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0")

form.addEventListener("submit", function(event) {

    event.preventDefault()

    if (Number(people.value) < 1 || Number(people.value) > 20) {
        message.textContent = "Choose between 1 and 20 people."
        return
    }

    const name = document.getElementById("name").value

    message.textContent = "Thank you, " + name +
        "! Your booking is registered. Total: " + total.textContent

    form.reset()
    calculatePrice()
})

calculatePrice()