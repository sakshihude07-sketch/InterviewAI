console.log("AI Interview Agent Loaded Successfully!");

function openLogin() {
    document.body.classList.add("page-exit");

    setTimeout(() => {
        window.location.href = "login.html";
    }, 500);
}

document.getElementById("loginBtn").addEventListener("click", (e) => {
    e.preventDefault();
    openLogin();
});

document.getElementById("startBtn").addEventListener("click", openLogin);