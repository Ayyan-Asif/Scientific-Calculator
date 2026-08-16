const display = document.getElementById("display");

function append(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

function square() {
    display.value = Math.pow(display.value, 2);
}

function sqrt() {
    display.value = Math.sqrt(display.value);
}

/* Dark / Light Mode */
function toggleTheme() {
    document.body.classList.toggle("light");
}

/* Keyboard Support */
document.addEventListener("keydown", (e) => {
    if ("0123456789+-*/.".includes(e.key)) append(e.key);
    if (e.key === "Enter") calculate();
    if (e.key === "Backspace") deleteLast();
    if (e.key === "Escape") clearDisplay();
});
