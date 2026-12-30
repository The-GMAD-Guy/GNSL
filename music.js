(function () {

    // MUSIC SETTINGS
    const volumeSetting = localStorage.getItem("gmadMusicVolume");
    const musicVolume = volumeSetting === null ? 0.4 : Number(volumeSetting);

    const menuButton = document.getElementById("playButton");

    if (menuButton) {

        // MAIN MENU MUSIC
        const menuAudio = new Audio("main-menu.mp3");

        menuAudio.loop = true;
        menuAudio.volume = musicVolume;
        menuAudio.preload = "auto";

        window.menuMusic = menuAudio;

        // TRY AUTOPLAY IMMEDIATELY
        menuAudio.play().catch(function (error) {
            console.log("Menu autoplay blocked:", error);

        });

        // FALLBACK: PLAY AFTER FIRST INTERACTION
        document.addEventListener("pointerdown", function () {
            if (menuAudio.paused) {
                menuAudio.play().catch(console.error);
            }
        }, true);

        document.addEventListener("keydown", function () {
            if (menuAudio.paused) {
                menuAudio.play().catch(console.error);
            }
        });

    } else {

        // SHOP MUSIC
        const shopAudio = new Audio("background.mp3");

        shopAudio.loop = true;
        shopAudio.volume = musicVolume;
        shopAudio.preload = "auto";

        const restart = localStorage.getItem("restartMusic");

        if (restart === "true") {
            shopAudio.currentTime = 0;
            localStorage.removeItem("restartMusic");
        } else {
            const previousTime = localStorage.getItem("musicTime");

            if (previousTime) {
                shopAudio.currentTime = Number(previousTime);
            }
        }

        shopAudio.play().catch(console.error);

        document.addEventListener("click", function () {
            if (shopAudio.paused) {
                shopAudio.play().catch(console.error);
            }
        }, { once: true });

        window.addEventListener("pagehide", function () {
            localStorage.setItem("musicTime", shopAudio.currentTime);
        });

    }

})();