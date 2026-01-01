const display = document.getElementById("display")
const numberButtons = document.querySelectorAll(".number")
const operatorButtons = document.querySelectorAll(".operator")
const equalsButton = document.getElementById("equals")
const clearButton = document.getElementById("clear")

let firstNumber = null
let operator = null
let waitingForSecondNumber = false

numberButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (display.textContent === "0" || waitingForSecondNumber) {
      display.textContent = button.textContent
      waitingForSecondNumber = false
    } else display.textContent += button.textContent
  })
})

operatorButtons.forEach((button) => {
  button.addEventListener("click", () => {
    firstNumber = parseFloat(display.textContent)
    operator = button.textContent
    waitingForSecondNumber = true
  })
})

equalsButton.addEventListener("click", () => {
  if (firstNumber !== null && operator !== null) {
    const secondNumber = parseFloat(display.textContent)
    let result = null
    if (operator === "+") {
      result = firstNumber + secondNumber
    } else if (operator === "-") {
      result = firstNumber - secondNumber
    } else if (operator === "*") {
      result = firstNumber * secondNumber
    } else if (operator === "/") {
      result = firstNumber / secondNumber
    }
    display.textContent = result.toString()
    firstNumber = null
    operator = null
  }
})

clearButton.addEventListener("click", () => {
  display.textContent = "0"
})
