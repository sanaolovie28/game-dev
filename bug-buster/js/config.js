(function (app) {
    const baseSpeed = 1;
    const maxDebugLevel = 10;
    const speedIncrement = 0.3;

    app.CONFIG = Object.freeze({
        bayCount: 9,
        lives: 3,
        pointsPerBug: 100,
        scoreSpeedThreshold: 1000,
        comboStep: 3,
        maxCombo: 4,
        maxDebugLevel,
        baseSpeed,
        speedIncrement,
        maxSpeed: baseSpeed + (maxDebugLevel - 1) * speedIncrement,
        baseBugLifetimeMs: 1400,
        minBugLifetimeMs: 850,
        baseSpawnIntervalMs: 900,
        minSpawnIntervalMs: 200,
        bugSpawnChance: 0.72,
        randomSpawnVarianceMs: 150,
        sparkCount: 8,
        sparkMinRadius: 26,
        sparkRadiusVariance: 22,
        highScoreKey: 'bug_buster_cyber_pwa_best',
        musicVolume: 0.2,
        ranks: [
            { score: 3000, title: 'RANK: ROOT KERNEL GOD' },
            { score: 1800, title: 'RANK: LEAD CYBER ARCHITECT' },
            { score: 900, title: 'RANK: SYSADMIN SPECIALIST' }
        ]
    });
})(window.BugBuster = window.BugBuster || {});
