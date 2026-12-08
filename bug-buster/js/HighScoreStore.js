(function (app) {
    class HighScoreStore {
        constructor(key) {
            this.key = key;
        }

        load() {
            try {
                const saved = window.localStorage.getItem(this.key);
                return saved ? parseInt(saved, 10) || 0 : 0;
            } catch (error) {
                console.warn('Could not load the saved high score.', error);
                return 0;
            }
        }

        save(score) {
            try {
                window.localStorage.setItem(this.key, String(score));
            } catch (error) {
                console.warn('Could not save the high score.', error);
            }
        }
    }

    app.HighScoreStore = HighScoreStore;
})(window.BugBuster = window.BugBuster || {});
