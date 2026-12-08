(function (app) {
    function redBugSVG() {
        return `
            <svg width="46" height="46" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <path d="M25 11L19 4M39 11L45 4" stroke="#ff758f" stroke-width="3" stroke-linecap="round"/>
                <path d="M18 26L7 19M15 37L5 37M18 48L7 55M46 26L57 19M49 37L59 37M46 48L57 55" stroke="#ff003c" stroke-width="3.5" stroke-linecap="round"/>
                <ellipse cx="32" cy="37" rx="14" ry="18" fill="#ff003c"/>
                <path d="M32 19V55" stroke="#7f1d1d" stroke-width="2.5"/>
                <circle cx="25" cy="32" r="2.8" fill="#ffccd5"/>
                <circle cx="39" cy="42" r="2.8" fill="#ffccd5"/>
                <circle cx="32" cy="17" r="8" fill="#b91c1c"/>
                <circle cx="28.5" cy="15" r="2.3" fill="#ffffff"/>
                <circle cx="35.5" cy="15" r="2.3" fill="#ffffff"/>
            </svg>
        `;
    }

    function blueFileSVG() {
        return `
            <svg width="44" height="44" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <path d="M16 8H38L50 20V54C50 56.2 48.2 58 46 58H16C13.8 58 12 56.2 12 54V12C12 9.8 13.8 8 16 8Z" fill="#0088ff"/>
                <path d="M38 8V20H50L38 8Z" fill="#93c5fd"/>
                <rect x="19" y="28" width="14" height="3.5" rx="1.75" fill="#e0f2fe"/>
                <rect x="19" y="36" width="23" height="3.5" rx="1.75" fill="#bae6fd"/>
                <rect x="19" y="44" width="18" height="3.5" rx="1.75" fill="#e0f2fe"/>
            </svg>
        `;
    }

    app.Sprites = { redBugSVG, blueFileSVG };
})(window.BugBuster = window.BugBuster || {});
