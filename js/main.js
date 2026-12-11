let  numbtn = document.querySelectorAll("[data-number]")
let operatorbtn = document.querySelectorAll("[data-operator]")
let actionbtn = document.querySelectorAll("[data-action]")
const previousEl = document.getElementById("previous");
const currentEl  = document.getElementById("current");

let currentValue = "";
let operator = null;
let firstNumber = "";

numbtn.forEach(btn => {
    btn.addEventListener("click", ()=>{
        const value = btn.dataset.number;   // "7"
        currentValue += value;
        currentEl.textContent = currentValue;
    })

})

operatorbtn.forEach(btn =>{
    btn.addEventListener("click" , ()=>{
        if (currentValue !== "") {
            firstNumber = currentValue;            // عدد اول رو نگه دار
            operator = btn.dataset.operator;       // اپراتور رو نگه دار
            currentValue = "";                     // جا برای عدد دوم

            previousEl.textContent = `${firstNumber} ${operator}`;
            currentEl.textContent = "0";
            
        }
    })
})

function calculate(a,b,op){
    switch (op) {
        case "+":return a+b
        case "-":return a-b
        case "*":return a*b
        case "/":return  b === 0 ? null : a / b;
            break;
    }

}


actionbtn.forEach(btn =>{
    btn.addEventListener("click" , ()=>{
        const action = btn.dataset.action;

        switch (action) {

        case "clear":
            currentValue = "";
            firstNumber = "";
            operator = null;
            previousEl.textContent = "";
            currentEl.textContent = "0";
            break;

        case "delete":
            currentValue = currentValue.slice(0, -1);   // آخرین کاراکتر رو بردار
            currentEl.textContent = currentValue || "0";
            break;

        case "percent":
            if (currentValue === "") return;
            currentValue = String(Number(currentValue) / 100);
            currentEl.textContent = currentValue;
            break;

        case "decimal":
            if (currentValue.includes(".")) return;      // فقط یک نقطه
            currentValue = (currentValue || "0") + ".";  // "" بشه "0."
            currentEl.textContent = currentValue;
            break;

        case "equals": {
            if (firstNumber === "" || currentValue === "" || !operator) return;

            const result = calculate(Number(firstNumber), Number(currentValue), operator);

            // تقسیم بر صفر
            if (result === null) {
            const display = document.querySelector(".calc-display");
            currentEl.textContent = "خطا";
            previousEl.textContent = "";
            display.classList.add("error");
            setTimeout(() => display.classList.remove("error"), 400);
            currentValue = "";
            firstNumber = "";
            operator = null;
            return;
            }

            const rounded = parseFloat(result.toFixed(10));  // 0.1+0.2 بشه 0.3
            previousEl.textContent = `${firstNumber} ${operator} ${currentValue} =`;
            currentValue = String(rounded);
            currentEl.textContent = currentValue;
            firstNumber = "";
            operator = null;
            break;
        }
        }
    })
})

