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


let calc = new Calculator
let operator = null
let firstOperand = null


buttons.forEach(button => {
    button.addEventListener('click', () => {
        let value = button.textContent

        if (!isNaN(value) || value === ".") {
            if (value === "." && display.textContent.includes(".")) return;

            if (display.textContent === '0' && value !== ".") {
                display.textContent = value;
            } else {
                display.textContent += value;
            }
        }
        else if (['+', '-', '*', '/'].includes(value)) {
            firstOperand = parseFloat(display.textContent);
            operator = value;
            display.textContent = '0';
        }


        else if (value === '=') {
            let secondOperand = parseFloat(display.textContent);

            switch (operator) {
                case '+': calc.currentValue = firstOperand; calc.add(secondOperand); break;
                case '-': calc.currentValue = firstOperand; calc.subtract(secondOperand); break;
                case '*': calc.currentValue = firstOperand; calc.multiply(secondOperand); break;
                case '/': calc.currentValue = firstOperand; calc.divide(secondOperand); break;
            }

            display.textContent = calc.currentValue;
            operator = null;
        }

        else if (value === 'C') {
            calc.clear();
            firstOperand = null;
            operator = null;
            display.textContent = '0';
        }


    })

});



