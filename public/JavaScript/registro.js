const form = document.getElementById("Form-3");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (name === "" || email === "" || password === "") {
        alert("Complete todos los campos");
        return;
    }

    const response = await fetch("/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({name, email, password })
    });

    const data = await response.json();

    if (data.success) {
        alert("Registro exitoso");
        window.location.href = "login.html";
    } else {
        alert(data.message);
    }
});

