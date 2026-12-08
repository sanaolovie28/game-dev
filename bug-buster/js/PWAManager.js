(function (app) {
    class PWAManager {
        constructor(installButton, onError) {
            this.installButton = installButton;
            this.onError = onError;
            this.deferredPrompt = null;
        }

        initialize() {
            this.setupManifest();
            window.addEventListener('beforeinstallprompt', (event) => {
                event.preventDefault();
                this.deferredPrompt = event;
                this.installButton.style.display = 'inline-block';
            });

            this.installButton.addEventListener('click', () => this.install());
        }

        setupManifest() {
            try {
                const iconSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="28" fill="#050911"/><ellipse cx="64" cy="74" rx="28" ry="34" fill="#ff003c"/><circle cx="64" cy="36" r="15" fill="#991b1b"/><path d="M36 52L14 38M30 74L10 74M36 96L14 110M92 52L114 38M98 74L118 74M92 96L114 110" stroke="#ff2a55" stroke-width="7" stroke-linecap="round"/></svg>';
                const iconUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(iconSvg)}`;
                const manifest = {
                    name: 'Bug Buster // System Debug Protocol',
                    short_name: 'Bug Buster',
                    start_url: '.',
                    display: 'standalone',
                    background_color: '#050911',
                    theme_color: '#050911',
                    icons: [{ src: iconUrl, sizes: '192x192', type: 'image/svg+xml' }]
                };
                const blob = new Blob([JSON.stringify(manifest)], { type: 'application/manifest+json' });
                const link = document.createElement('link');
                link.rel = 'manifest';
                link.href = URL.createObjectURL(blob);
                document.head.appendChild(link);
            } catch (error) {
                console.error('Could not initialize the app manifest.', error);
                this.onError('PWA ERROR: Could not initialize the app manifest.');
            }
        }

        async install() {
            if (!this.deferredPrompt) return;
            try {
                await this.deferredPrompt.prompt();
                await this.deferredPrompt.userChoice;
                this.installButton.style.display = 'none';
            } catch (error) {
                console.error('Could not install the app.', error);
                this.onError('PWA ERROR: App installation could not be completed.');
            } finally {
                this.deferredPrompt = null;
            }
        }
    }

    app.PWAManager = PWAManager;
})(window.BugBuster = window.BugBuster || {});
