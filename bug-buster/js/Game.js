(function (app) {
    class Game {
        constructor(documentRoot) {
            this.document = documentRoot;
            this.arcadeElement = documentRoot.getElementById('arcadeApp');
            this.highScoreStore = new app.HighScoreStore(app.CONFIG.highScoreKey);
            this.state = new app.GameState(this.highScoreStore);
            this.hud = new app.HUD(documentRoot);
            this.audio = new app.AudioManager(
                documentRoot.getElementById('backgroundMusic'),
                (message) => this.hud.setTicker(message)
            );
            this.effects = new app.Effects(this.arcadeElement);
            this.screens = new app.Screens(documentRoot);
            this.grid = new app.BayGrid(
                documentRoot.getElementById('monitorGrid'),
                (index) => this.onBayPointerDown(index)
            );
            this.spawner = new app.Spawner(
                this.grid,
                this.state,
                (bay) => this.onMissedBug(bay)
            );
            this.pwa = new app.PWAManager(
                documentRoot.getElementById('installAppBtn'),
                (message) => this.hud.setTicker(message)
            );
            this.reticle = new app.Reticle(documentRoot.getElementById('plusReticle'));
        }

        initialize() {
            this.grid.initialize();
            this.screens.bindControls({
                onStart: () => this.startProtocol(),
                onPauseToggle: () => this.state.paused
                    ? this.resumeProtocol()
                    : this.pauseProtocol(),
                onResume: () => this.resumeProtocol(),
                onHome: () => this.returnToHomepage(),
                onSfxToggle: () => this.toggleSfx()
            });
            this.pwa.initialize();
            this.reticle.initialize();
            this.screens.showStart();
            this.hud.refresh(this.state);
        }

        startProtocol() {
            this.spawner.stop();
            this.state.reset();
            this.state.running = true;
            this.audio.wake();
            this.audio.playBackgroundMusic(true);
            this.screens.showPlaying();
            this.hud.setTicker('DEBUG: Scanning server bays...');
            this.hud.refresh(this.state);
            this.spawner.start();
        }

        pauseProtocol() {
            if (!this.state.running || this.state.paused) return;
            this.state.paused = true;
            this.audio.pauseBackgroundMusic();
            this.spawner.stop();
            this.screens.showPaused();
            this.hud.setTicker('DEBUG: Protocol paused by operator.');
            this.hud.refresh(this.state);
        }

        resumeProtocol() {
            if (!this.state.running || !this.state.paused) return;
            this.audio.wake();
            this.audio.playBackgroundMusic();
            this.state.paused = false;
            this.screens.showResumed();
            this.hud.setTicker('DEBUG: Resuming server scan...');
            this.hud.refresh(this.state);
            this.spawner.start();
        }

        returnToHomepage() {
            this.spawner.stop();
            this.audio.pauseBackgroundMusic();
            this.state.reset();
            this.screens.showStart();
            this.hud.setTicker('DEBUG: System standing by...');
            this.hud.refresh(this.state);
        }

        onBayPointerDown(index) {
            if (!this.state.running || this.state.paused) return;
            const bay = this.grid.bays[index];
            if (!bay || !bay.entity) return;

            if (bay.entity === 'bug') {
                const result = this.state.purgeBug();
                this.audio.playTone('zap', this.state.combo);
                this.effects.spawnFloat(bay.element, `+${result.points} PTS`, true);
                this.effects.spawnSparks(bay.element, '#ff003c');
                bay.clear();

                if (result.speedIncreased) {
                    this.hud.setTicker(
                        `SPEED UP: Debug level ${String(this.state.speedLevel).padStart(2, '0')} reached at ${this.state.score} PTS!`
                    );
                    this.spawner.speedUp();
                } else {
                    this.hud.setTicker(
                        `DEBUG: Red bug purged at BAY_0${index + 1} (+${result.points})`
                    );
                }
                this.hud.refresh(this.state);
            } else if (bay.entity === 'file') {
                this.state.hitFile();
                const bayLabel = `BAY_0${index + 1}`;
                bay.clear();
                this.damagePlayer(`BLUE SYS_32 DAMAGED AT ${bayLabel}`, bay);
            }
        }

        onMissedBug(bay) {
            this.damagePlayer(`BUG ESCAPED FROM BAY_0${bay.index + 1}`, bay);
        }

        damagePlayer(reason, bay) {
            this.state.takeDamage();
            this.audio.playTone('alarm', this.state.combo);
            this.effects.spawnFloat(bay.element, '-1 INTEGRITY!', false);
            this.effects.spawnSparks(bay.element, '#0088ff');
            this.effects.shake();
            this.hud.setTicker(`ALERT: ${reason} (-1 INTEGRITY)!`);
            this.hud.refresh(this.state);

            if (this.state.lives <= 0) this.finishGame('SYSTEM INTEGRITY DEPLETED');
        }

        finishGame(reason) {
            this.state.running = false;
            this.state.paused = false;
            this.spawner.stop();
            this.audio.pauseBackgroundMusic();
            this.audio.playTone('end', this.state.combo);

            const rank = app.CONFIG.ranks.find((item) => this.state.score >= item.score);
            this.screens.showGameOver({
                reason,
                rank: rank ? rank.title : 'RANK: JUNIOR DEBUGGER',
                score: this.state.score,
                maxCombo: this.state.maxCombo,
                bugsPurged: this.state.bugsPurged,
                filesHit: this.state.filesHit
            });
            this.hud.setTicker(`DEBUG: ${reason}`);
        }

        toggleSfx() {
            const enabled = !this.audio.sfxEnabled;
            this.audio.setSfxEnabled(enabled);
            this.screens.setSfxEnabled(enabled);
            if (enabled) this.audio.wake();
        }
    }

    app.Game = Game;
})(window.BugBuster = window.BugBuster || {});
