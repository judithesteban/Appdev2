// ======================================
// PERSONAL INFORMATION
// ======================================

function displayInfo() {

    let fname = document.getElementById("fname").value;
    let age = document.getElementById("age").value;
    let address = document.getElementById("address").value;
    let course = document.getElementById("course").value;

    // Check First Name
    if (fname.trim() === "") {
        alert("Please enter your first name.");
        return;
    }

    // Display personal information
    document.getElementById("information").innerHTML = `
        <h3>Hello, ${fname}!</h3>

        <p>
            <strong>FName:</strong>
            ${fname}
        </p>

        <p>
            <strong>Age:</strong>
            ${age}
        </p>

        <p>
            <strong>Address:</strong>
            ${address}
        </p>

        <p>
            <strong>Course:</strong>
            ${course}
        </p>
    `;
}


// ======================================
// CALCULATOR
// ======================================

let display = document.getElementById("display");


// Add number or operator
function add(value) {
    display.value += value;
}


// Clear calculator
function clearDisplay() {
    display.value = "";
}


// Delete last number
function removeLast() {
    display.value =
        display.value.slice(0, -1);
}


// Calculate answer
function calculate() {

    if (display.value === "") {
        return;
    }

    try {

        display.value =
            eval(display.value);

    } catch (error) {

        display.value = "Error";

    }
}