(function (app) {
    class Screens {
        constructor(documentRoot) {
            this.startModal = documentRoot.getElementById('startModal');
            this.pauseModal = documentRoot.getElementById('pauseModal');
            this.gameOverModal = documentRoot.getElementById('gameOverModal');
            this.pauseButton = documentRoot.getElementById('pauseBtn');
            this.sfxButton = documentRoot.getElementById('sfxBtn');
            this.endReasonTag = documentRoot.getElementById('endReasonTag');
            this.rankTitle = documentRoot.getElementById('rankTitle');
            this.reportScore = documentRoot.getElementById('repScore');
            this.reportCombo = documentRoot.getElementById('repCombo');
            this.reportBugs = documentRoot.getElementById('repBugs');
            this.reportFiles = documentRoot.getElementById('repFiles');
            this.buttons = {
                start: documentRoot.getElementById('startBtn'),
                restart: documentRoot.getElementById('restartBtn'),
                pause: this.pauseButton,
                resume: documentRoot.getElementById('resumeBtn'),
                pauseHome: documentRoot.getElementById('pauseHomeBtn'),
                gameOverHome: documentRoot.getElementById('overHomeBtn'),
                sfx: this.sfxButton
            };
        }

        bindControls(handlers) {
            this.buttons.start.addEventListener('click', handlers.onStart);
            this.buttons.restart.addEventListener('click', handlers.onStart);
            this.buttons.pause.addEventListener('click', handlers.onPauseToggle);
            this.buttons.resume.addEventListener('click', handlers.onResume);
            this.buttons.pauseHome.addEventListener('click', handlers.onHome);
            this.buttons.gameOverHome.addEventListener('click', handlers.onHome);
            this.buttons.sfx.addEventListener('click', handlers.onSfxToggle);
        }

        showStart() {
            this.startModal.classList.remove('hidden');
            this.pauseModal.classList.add('hidden');
            this.gameOverModal.classList.add('hidden');
            this.pauseButton.style.display = 'none';
        }

        showPlaying() {
            this.startModal.classList.add('hidden');
            this.pauseModal.classList.add('hidden');
            this.gameOverModal.classList.add('hidden');
            this.pauseButton.style.display = 'inline-block';
            this.pauseButton.textContent = 'PAUSE';
        }

        showPaused() {
            this.pauseButton.textContent = 'RESUME';
            this.pauseModal.classList.remove('hidden');
        }

        showResumed() {
            this.pauseButton.textContent = 'PAUSE';
            this.pauseModal.classList.add('hidden');
        }

        showGameOver(report) {
            this.pauseButton.style.display = 'none';
            this.pauseModal.classList.add('hidden');
            this.endReasonTag.textContent = report.reason;
            this.rankTitle.textContent = report.rank;
            this.reportScore.textContent = report.score;
            this.reportCombo.textContent = `x${report.maxCombo}`;
            this.reportBugs.textContent = report.bugsPurged;
            this.reportFiles.textContent = report.filesHit;
            this.gameOverModal.classList.remove('hidden');
        }

        setSfxEnabled(enabled) {
            this.sfxButton.textContent = enabled ? 'SFX:ON' : 'SFX:OFF';
        }
    }

    app.Screens = Screens;
})(window.BugBuster = window.BugBuster || {});
