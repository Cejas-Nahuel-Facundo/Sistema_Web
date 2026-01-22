// Verificar si el usuario tiene permiso
if (localStorage.getItem("isLoggedIn") !== "true") {
    alert("Acceso no autorizado. Por favor, inicia sesión.");
    window.location.href = "login.html";
}

// Lógica del botón cerrar sesión
const logoutBtn = document.getElementById("logout");
if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("isLoggedIn"); // Borramos la marca
        window.location.href = "login.html";
    });
}