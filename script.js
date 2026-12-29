const music = document.getElementById("music");
const playBtn = document.getElementById("playBtn");
const volume = document.getElementById("volume");

music.volume = 0.7;

playBtn.addEventListener("click", () => {
    if (music.paused) {
        music.play();
        playBtn.textContent = "⏸ Pause";
    } else {
        music.pause();
        playBtn.textContent = "▶ Play";
    }
});

volume.addEventListener("input", () => {
    music.volume = volume.value;
});