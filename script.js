// Select elements
const playBtn = document.querySelector(".player-control-icon:nth-child(3)"); // play button
const progressBar = document.querySelector(".progress-bar");
const audio = new Audio("./homework_assets/sample-song.mp3"); // sample audio file

let isPlaying = false;

// Play/Pause functionality
playBtn.addEventListener("click", () => {
    if (!isPlaying) {
        audio.play();
        isPlaying = true;
        playBtn.src = "./assets/pause_icon.png"; // change icon to pause
    } else {
        audio.pause();
        isPlaying = false;
        playBtn.src = "./assets/player_icon3.png"; // change icon to play
    }
});

// Update progress bar as song plays
audio.addEventListener("timeupdate", () => {
    const progressPercent = (audio.currentTime / audio.duration) * 100;
    progressBar.value = progressPercent;
});

// Seek in the song when user moves progress bar
progressBar.addEventListener("input", () => {
    audio.currentTime = (progressBar.value / 100) * audio.duration;
});
