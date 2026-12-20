const display = document.querySelector('#display')
const keybord = document.querySelector(".keys")

class Calculator {
    constructor() {
        this.clear()
    }

    clear() {
        this.currentInput = ''
        this.firstOperand = null
        this.secondOperand = null
        this.operator = ''
        this.justCalculated = false
    }

    setOperator(op) {
        if (!this.currentInput) {
            this.operator = op
        } else {
            this.firstOperand = Number(this.currentInput)
            this.operator = op
            this.currentInput = ''
        }
    }

    calculations() {
        if (!this.operator) return

        this.secondOperand = Number(this.currentInput)

        let result
        if (this.operator === '+') result = this.firstOperand + this.secondOperand
        else if (this.operator === '-') result = this.firstOperand - this.secondOperand
        else if (this.operator === 'x') result = this.firstOperand * this.secondOperand

        else if (this.operator === '/') {
            if (this.secondOperand === 0) result = 'Infinity'
            else result = this.firstOperand / this.secondOperand
        }

        this.currentInput = String(result)
        this.justCalculated = true
        this.firstOperand = null
        return result
    }

    handleInput(value, content) {
        if (value === 'clear') this.clear()
        else if (value === 'operator') { this.setOperator(content) }
        else if (value === 'equals') { this.calculations() }
        else if (value === 'number') {
            if (this.justCalculated) {
                this.currentInput = content
                this.justCalculated = false
            }
            else {
                this.currentInput += content
            }
        }

        else if (value === 'decimal') {
            if (!this.currentInput.includes('.')) {
                if (this.justCalculated) {
                    this.currentInput = '0.'
                    this.justCalculated = false
                } else {
                    this.currentInput += content
                }
            }
        }

        else if (value === 'percent') {
            if (this.currentInput !== '') {
                this.currentInput = String(Number(this.currentInput) / 100)
                this.justCalculated = false
            }
        }

        else if (value === 'sign') {
            if (this.currentInput !== '') {
                this.currentInput = String((Number(this.currentInput) * - 1))
            }
        }
    }
}

const calculator = new Calculator()

keybord.addEventListener('click', (event) => {
    let key = event.target.closest('button')
    if (!key) return

    let value = key.dataset.type
    calculator.handleInput(value, key.textContent)


    if (!calculator.currentInput) {
        display.textContent = (calculator.firstOperand !== null) ? (`${calculator.firstOperand} ${calculator.operator}`) : '0'
    } else {
        if (calculator.firstOperand !== null) {
            display.textContent = (`${calculator.firstOperand} ${calculator.operator} ${calculator.currentInput}`)
        } else {
            display.textContent = calculator.currentInput
        }
    }
})
