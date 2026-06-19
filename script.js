document.getElementById("userForm").addEventListener("submit", function(event){

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const age = document.getElementById("age").value;
    const message = document.getElementById("message");

    if(name.length < 3){
        message.style.color = "red";
        message.textContent = "Name must be at least 3 characters.";
        return;
    }

    if(password.length < 8){
        message.style.color = "red";
        message.textContent = "Password must be at least 8 characters.";
        return;
    }

    if(age < 18){
        message.style.color = "red";
        message.textContent = "Age must be 18 or above.";
        return;
    }

    message.style.color = "green";
    message.textContent = "Form submitted successfully!";
});