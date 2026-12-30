const playButton = document.getElementById("playButton");

if (playButton) {
    playButton.addEventListener("click", function() {
        localStorage.setItem("restartMusic", "true");
        window.location.href = "shop.html";
    });
}