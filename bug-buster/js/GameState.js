(function (app) {
    class GameState {
        constructor(highScoreStore) {
            this.highScoreStore = highScoreStore;
            this.highScore = highScoreStore.load();
            this.reset();
        }

        reset() {
            this.score = 0;
            this.lives = app.CONFIG.lives;
            this.combo = 1;
            this.streak = 0;
            this.maxCombo = 1;
            this.bugsPurged = 0;
            this.filesHit = 0;
            this.speedLevel = 1;
            this.running = false;
            this.paused = false;
        }

        getDebugLevel() {
            return this.speedLevel;
        }

        getSpeedMultiplier() {
            const { baseSpeed, maxSpeed, speedIncrement } = app.CONFIG;
            return Math.min(maxSpeed, baseSpeed + (this.speedLevel - 1) * speedIncrement);
        }

        purgeBug() {
            this.streak += 1;
            this.combo = Math.min(
                app.CONFIG.maxCombo,
                1 + Math.floor(this.streak / app.CONFIG.comboStep)
            );
            this.maxCombo = Math.max(this.maxCombo, this.combo);

            const points = app.CONFIG.pointsPerBug * this.combo;
            const previousLevel = this.speedLevel;
            this.score += points;
            this.bugsPurged += 1;
            this.speedLevel = Math.min(
                app.CONFIG.maxDebugLevel,
                Math.max(
                    this.speedLevel,
                    1 + Math.floor(this.score / app.CONFIG.scoreSpeedThreshold)
                )
            );

            if (this.score > this.highScore) {
                this.highScore = this.score;
                this.highScoreStore.save(this.highScore);
            }

            return {
                points,
                speedIncreased: this.speedLevel > previousLevel
            };
        }

        hitFile() {
            this.filesHit += 1;
        }

        takeDamage() {
            this.lives = Math.max(0, this.lives - 1);
            this.streak = 0;
            this.combo = 1;
        }
    }

    app.GameState = GameState;
})(window.BugBuster = window.BugBuster || {});
