(function (app) {
    class BayGrid {
        constructor(rootElement, onBayPointerDown) {
            this.rootElement = rootElement;
            this.onBayPointerDown = onBayPointerDown;
            this.bays = [];
        }

        initialize() {
            this.rootElement.innerHTML = '';
            this.bays = [];
            for (let index = 0; index < app.CONFIG.bayCount; index++) {
                this.bays.push(new app.Bay(index, this.rootElement, this.onBayPointerDown));
            }
        }

        getFreeBays() {
            return this.bays.filter((bay) => bay.entity === null);
        }

        clearAll() {
            this.bays.forEach((bay) => bay.clear());
        }
    }

    app.BayGrid = BayGrid;
})(window.BugBuster = window.BugBuster || {});
