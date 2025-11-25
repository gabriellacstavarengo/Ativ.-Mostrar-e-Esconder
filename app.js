const botao = document.getElementById("botao-toggle")
const info = document.getElementById("info")

botao.addEventListener("click", () => {

    if (info.classList.contains("oculto")) {
       
        info.classList.replace("oculto", "visivel")
        botao.textContent = "Esconder informações 🚫"
    } else {
        info.classList.replace("visivel", "oculto")
        botao.textContent = "Mostrar informações 📂"
    }
})