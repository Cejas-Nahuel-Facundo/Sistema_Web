const form = document.getElementById("Form-2");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (email === "" || password === "") {
        alert("Complete todos los campos");
        return;
    }

    const response = await fetch("/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (data.success) 
    {
        localStorage.setItem("isLoggedIn", "true"); // Guardamos que está logueado
        window.location.href = "index.html";
    }
     else 
    {
        alert(data.message);
    }
    
});



