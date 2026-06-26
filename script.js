// Wait for the DOM elements to load completely
document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('promo-video');
    const toggleBtn = document.getElementById('toggle-btn');

    toggleBtn.addEventListener('click', () => {
        // Check if the HTML5 video instance is currently paused
        if (video.paused) {
            // If it is paused, play the video source immediately
            video.play();
            
            // Ensure the video element is visible
            video.style.display = 'block';
        } else {
            // If it is already playing, hide the video element from view
            video.style.display = 'none';
            
            // Pause the execution stream so audio doesn't keep running in the background
            video.pause();
        }
    });
});