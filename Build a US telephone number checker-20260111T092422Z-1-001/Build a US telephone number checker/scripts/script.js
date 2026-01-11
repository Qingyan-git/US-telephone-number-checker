const inputBtn = document.getElementById("user-input");
const checkBtn = document.getElementById("check-btn");
const clearBtn = document.getElementById("clear-btn");
const results = document.getElementById("results-div");

const numberCheck = () => {
    const input = inputBtn.value.trim();
    console.log(`Input : ${input}`);

    if (input===""){
        alert("Please provide a phone number");
        return;
    }

    let testResult = true;

    const regex = /^(?:1\s?)?(?:\(\d{3}\)|\d{3})[-\s]?\d{3}[-\s]?\d{4}$/;
    if (!regex.test(input)){
        testResult = false;
        console.log("regex check fail");
    }

    if (testResult){
        const valid = document.createElement("p");
        valid.textContent = `Valid US number: ${input}`;
        results.appendChild(valid);
    } else {
        const invalid = document.createElement("p");
        invalid.textContent = `Invalid US number: ${input}`;
        results.appendChild(invalid);
    }

    return;
};

const clearOutput = () => {
    results.innerHTML = "";
    return;
}

checkBtn.addEventListener("click",numberCheck);
clearBtn.addEventListener("click",clearOutput);