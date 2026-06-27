document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('promo-video');
    const btn = document.getElementById('toggle-btn');
    const wrapper = document.getElementById('video-wrapper');

    btn.addEventListener('click', () => {
        if (video.paused) {
            wrapper.classList.remove('hidden');
            video.play();
            btn.textContent = '⏸ Hide Video';
        } else {
            video.pause();
            wrapper.classList.add('hidden');
            btn.textContent = '▶ Play Video';
        }
    });
});