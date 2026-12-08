(function (app) {
    class HUD {
        constructor(documentRoot) {
            this.scoreValue = documentRoot.getElementById('scoreVal');
            this.highScoreValue = documentRoot.getElementById('highScoreVal');
            this.integrityBars = documentRoot.getElementById('integrityBars');
            this.comboValue = documentRoot.getElementById('comboVal');
            this.levelValue = documentRoot.getElementById('levelVal');
            this.purgedValue = documentRoot.getElementById('purgedVal');
            this.terminalTicker = documentRoot.getElementById('terminalTicker');
        }

        refresh(state) {
            this.scoreValue.textContent = String(state.score).padStart(4, '0');
            this.highScoreValue.textContent = String(state.highScore).padStart(4, '0');
            this.comboValue.textContent = `x${state.combo}`;
            this.comboValue.classList.toggle('combo-hot', state.combo >= 2);
            this.levelValue.textContent = String(state.getDebugLevel()).padStart(2, '0');
            this.purgedValue.textContent = String(state.bugsPurged).padStart(2, '0');

            const cells = this.integrityBars.querySelectorAll('.life-cell');
            cells.forEach((cell, index) => {
                cell.classList.toggle('lost', index >= state.lives);
            });
        }

        setTicker(message) {
            this.terminalTicker.textContent = message;
        }
    }

    app.HUD = HUD;
})(window.BugBuster = window.BugBuster || {});
