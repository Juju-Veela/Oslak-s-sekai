const SECRET_PASSWORD = "migu";

let targetUrl = "";

function openPasswordModal(url) {
    targetUrl = url;
    const modal = document.getElementById('passwordModal');
    const input = document.getElementById('passwordInput');
    const errorMsg = document.getElementById('errorMsg');
    
    input.value = "";
    errorMsg.classList.remove('active');
    modal.classList.add('active');
    
    setTimeout(() => input.focus(), 100);
}

function closePasswordModal() {
    const modal = document.getElementById('passwordModal');
    modal.classList.remove('active');
    targetUrl = "";
}

function verifyPassword() {
    const input = document.getElementById('passwordInput');
    const errorMsg = document.getElementById('errorMsg');

    if (input.value === SECRET_PASSWORD) {
        // Redirige a la página privada seleccionada
        window.location.href = targetUrl;
    } else {
        // Muestra error
        errorMsg.classList.add('active');
        input.value = "";
    }
}

// Permitir presionar "Enter" en el teclado para confirmar
document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('passwordInput');
    if (input) {
        input.addEventListener('keyup', (event) => {
            if (event.key === 'Enter') {
                verifyPassword();
            }
        });
    }
});