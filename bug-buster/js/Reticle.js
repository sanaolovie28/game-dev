(function (app) {
    class Reticle {
        constructor(element) {
            this.element = element;
        }

        initialize() {
            if (!this.element) return;
            window.addEventListener('pointermove', (event) => {
                if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
                    this.element.style.left = `${event.clientX}px`;
                    this.element.style.top = `${event.clientY}px`;
                }
            });
            window.addEventListener('pointerdown', () => this.element.classList.add('pulse'));
            window.addEventListener('pointerup', () => this.element.classList.remove('pulse'));
        }
    }

    app.Reticle = Reticle;
})(window.BugBuster = window.BugBuster || {});
