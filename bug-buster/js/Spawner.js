(function (app) {
    class Spawner {
        constructor(grid, state, onMissedBug) {
            this.grid = grid;
            this.state = state;
            this.onMissedBug = onMissedBug;
            this.spawnTimer = null;
        }

        start() {
            clearTimeout(this.spawnTimer);
            this.spawnWave();
        }

        speedUp() {
            clearTimeout(this.spawnTimer);
            this.spawnWave();
        }

        stop() {
            clearTimeout(this.spawnTimer);
            this.spawnTimer = null;
            this.grid.clearAll();
        }

        spawnWave() {
            if (!this.state.running || this.state.paused) return;

            const freeBays = this.grid.getFreeBays();
            if (freeBays.length > 0) {
                const bay = freeBays[Math.floor(Math.random() * freeBays.length)];
                const isBug = Math.random() < app.CONFIG.bugSpawnChance;
                const entity = isBug ? 'bug' : 'file';
                const spriteMarkup = isBug
                    ? `<div class="bay-sprite bug-sprite">${app.Sprites.redBugSVG()}<span class="sprite-label">BUG_ERR</span></div>`
                    : `<div class="bay-sprite file-sprite">${app.Sprites.blueFileSVG()}<span class="sprite-label">SYS_32</span></div>`;
                const speed = this.state.getSpeedMultiplier();
                const lifetimeMs = Math.max(
                    app.CONFIG.minBugLifetimeMs,
                    app.CONFIG.baseBugLifetimeMs / speed
                ) + Math.random() * app.CONFIG.randomSpawnVarianceMs;

                bay.activate(entity, spriteMarkup, lifetimeMs, (expiredEntity) => {
                    if (expiredEntity === 'bug' && this.state.running && !this.state.paused) {
                        this.onMissedBug(bay);
                    }
                });
            }

            const speed = this.state.getSpeedMultiplier();
            const nextSpawnMs = Math.max(
                app.CONFIG.minSpawnIntervalMs,
                app.CONFIG.baseSpawnIntervalMs / speed
            ) + Math.random() * app.CONFIG.randomSpawnVarianceMs;
            this.spawnTimer = setTimeout(() => this.spawnWave(), nextSpawnMs);
        }
    }

    app.Spawner = Spawner;
})(window.BugBuster = window.BugBuster || {});
