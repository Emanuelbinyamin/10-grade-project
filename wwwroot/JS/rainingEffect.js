window.rainingEffect = {
    initRainingEffect: function () {
        const chars = ['0', '1'];
        const codingBackground = document.querySelector('.coding-background');

        function createRaindrop() {
            const raindrop = document.createElement('div');
            raindrop.classList.add('raindrop');
            raindrop.textContent = chars[Math.floor(Math.random() * chars.length)];

            const position = Math.random() * window.innerWidth;
            const duration = Math.random() * 3 + 1;
            raindrop.style.left = `${position}px`;
            raindrop.style.animationDuration = `${duration}s`;

            return raindrop;
        }

        function updateBackground() {
            const raindrop = createRaindrop();
            codingBackground.appendChild(raindrop);

            setTimeout(() => {
                raindrop.remove();
            }, 4000);
        }

        setInterval(updateBackground, 10);
    }
};
