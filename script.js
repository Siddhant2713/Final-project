// Get all the sound buttons
const buttons = document.querySelectorAll("button[data-sound]");

// Volume slider and mute button
const volumeSlider = document.getElementById("volume");
const muteBtn = document.getElementById("muteBtn");

let currentVolume = 1;
let isMuted = false;

// Play sound when a button is clicked
buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        let soundFile = button.getAttribute("data-sound");
        let audio = new Audio(soundFile);

        if (isMuted) {
            audio.volume = 0;
        } else {
            audio.volume = currentVolume;
        }

        audio.play();
    });
});

// Change volume
volumeSlider.addEventListener("input", function() {
    currentVolume = volumeSlider.value;
});

// Toggle mute
muteBtn.addEventListener("click", function() {
    isMuted = !isMuted;
});
