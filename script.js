function add(a,b){
    return a+b;
}

function subtract(a,b){
    return a - b;
    
}

function multiply(a,b){
    return a*b;
}

function calc(){
   
    var a = Number(prompt("Enter the first number: "));
    var b = Number(prompt("Enter the second number:"));

    document.getElementById("result").innerText = `Addition = ${add(a,b)}
    subtraction  = ${subtract(a,b)} 
    multiply = ${multiply(a,b)}`
}



const tempCalc = {
    celsius:0,
    read(){
        this.celsius = Number(prompt("Enter temperature in Celsius"));

    },
    toFahr(){
        return (this.celsius*(9/5))+32;
    },
    toKelvin(){
        return this.celsius+273.15;
    },
    display(){
        document.getElementById("result").innerText = `
        Celsius : ${this.celsius}
        Fahrenheit : ${this.toFahr()}
        Kelvin: ${this.toKelvin()}`
    }
}

function convertTemp(){
    tempCalc.read();
    tempCalc.display();
}