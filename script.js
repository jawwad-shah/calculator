// Get Display 
const display = document.getElementById('display');

// Function to append number
function appendNumber(num){
    display.value += num
}

// Function to append operator
function appendOperator(operator){
    const lastChar = display.value.slice(-1);
    if (['+','-','*','/','%'].includes(lastChar)){
        display.value = display.value.slice(0, -1) + operator;
    }else{
        display.value += operator
    }
}

// Function to append Decimal 
function appendDecimal(){
    const parts = display.value.split(/[\+\-\*\%\/]/);
    if (!parts[parts.length - 1].includes('.')){
        display.value += '.'
    }
}

// Function to clear display 
function clearDisplay(){
    display.value = ''
}

// Function for backspace
function backspace(){
    display.value = display.value.slice(0, -1);
}

// Function to calculate 
function calculate(){
    try{
        display.value = eval(display.value)
    }catch (err){
        display.value = 'Syntax Error'
    }
}
