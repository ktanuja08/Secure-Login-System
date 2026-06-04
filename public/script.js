const password =
document.getElementById("password");

const bar =
document.getElementById("strengthBar");

const text =
document.getElementById("strengthText");

password.addEventListener("input", () => {

    const value = password.value;

    let score = 0;

    // Condition 1
    if(value.length >= 8){
        score++;
    }

    // Condition 2
    if(/[!@#$%^&*(),.?":{}|<>]/.test(value)){
        score++;
    }

    // Condition 3
    if(/[0-9]/.test(value)){
        score++;
    }

    if(value.length === 0){

        bar.style.width = "0%";
        text.textContent = "";
        return;
    }

    // Weak (0 or 1 condition)
    if(score <= 1){

        bar.style.width = "33%";
        bar.style.background = "#ef4444";

        text.textContent = "Weak Password";
        text.style.color = "#ef4444";
    }

    // Medium (2 conditions)
    else if(score === 2){

        bar.style.width = "66%";
        bar.style.background = "#f59e0b";

        text.textContent = "Medium Password";
        text.style.color = "#f59e0b";
    }

    // Strong (all 3 conditions)
    else{

        bar.style.width = "100%";
        bar.style.background = "#22c55e";

        text.textContent = "Strong Password";
        text.style.color = "#22c55e";
    }

});