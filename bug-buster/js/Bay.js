(function (app) {
    class Bay {
        constructor(index, gridElement, onPointerDown) {
            this.index = index;
            this.entity = null;
            this.timer = null;
            this.element = document.createElement('div');
            this.element.className = 'monitor-bay';
            this.element.innerHTML = `
                <div class="bay-top-tag">
                    <span>BAY_0${index + 1}</span>
                    <span class="bay-status-dot"></span>
                </div>
                <div class="bay-content"></div>
            `;
            this.content = this.element.querySelector('.bay-content');
            this.element.addEventListener('pointerdown', (event) => {
                event.preventDefault();
                onPointerDown(index);
            });
            gridElement.appendChild(this.element);
        }

        activate(entity, spriteMarkup, lifetimeMs, onExpire) {
            this.entity = entity;
            this.element.classList.add(entity === 'bug' ? 'bug-active' : 'file-active');
            this.content.innerHTML = spriteMarkup;
            this.timer = setTimeout(() => {
                const expiredEntity = this.entity;
                this.timer = null;
                this.clear();
                onExpire(expiredEntity);
            }, lifetimeMs);
        }

        clear() {
            if (this.timer !== null) {
                clearTimeout(this.timer);
                this.timer = null;
            }
            this.entity = null;
            this.element.classList.remove('bug-active', 'file-active');
            this.content.innerHTML = '';
        }
    }

    app.Bay = Bay;
})(window.BugBuster = window.BugBuster || {});
