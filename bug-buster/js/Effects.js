(function (app) {
    class Effects {
        constructor(arcadeElement) {
            this.arcadeElement = arcadeElement;
        }

        spawnFloat(parent, text, isHit) {
            const element = document.createElement('div');
            element.className = `combat-float ${isHit ? 'hit' : 'penalty'}`;
            element.textContent = text;
            parent.appendChild(element);
            setTimeout(() => element.remove(), 650);
        }

        spawnSparks(parent, color) {
            const { sparkCount, sparkMinRadius, sparkRadiusVariance } = app.CONFIG;
            for (let i = 0; i < sparkCount; i++) {
                const spark = document.createElement('span');
                spark.className = 'spark';
                spark.style.background = color;
                spark.style.boxShadow = `0 0 6px ${color}`;
                spark.style.left = '50%';
                spark.style.top = '50%';
                const angle = (Math.PI * 2 * i) / sparkCount;
                const radius = sparkMinRadius + Math.random() * sparkRadiusVariance;
                spark.style.setProperty('--tx', `${Math.cos(angle) * radius}px`);
                spark.style.setProperty('--ty', `${Math.sin(angle) * radius}px`);
                parent.appendChild(spark);
                setTimeout(() => spark.remove(), 460);
            }
        }

        shake() {
            this.arcadeElement.classList.remove('shake');
            void this.arcadeElement.offsetWidth;
            this.arcadeElement.classList.add('shake');
            if (navigator.vibrate) navigator.vibrate(100);
        }
    }

    app.Effects = Effects;
})(window.BugBuster = window.BugBuster || {});
