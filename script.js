const music = document.getElementById("music");
const playBtn = document.getElementById("playBtn");
const volume = document.getElementById("volume");

music.volume = 0.7;

playBtn.addEventListener("click", () => {
    if (music.paused) {
        music.play();
        playBtn.textContent = "⏸ PAUSE";
        document.querySelector(".premium-player")
            .classList.add("playing");
    } else {
        music.pause();
        playBtn.textContent = "▶ PLAY";
        document.querySelector(".premium-player")
            .classList.remove("playing");
    }
});

volume.addEventListener("input", () => {
    music.volume = volume.value;
});