// Lightweight per-session journey tracking for Contact Us flows
(function () {
    var STORAGE_KEY = 'dl_journey';

    function nowIso() {
        try {
            return new Date().toISOString();
        } catch (e) {
            return '';
        }
    }

    function safeParse(json) {
        if (!json) return [];
        try {
            var arr = JSON.parse(json);
            return Array.isArray(arr) ? arr : [];
        } catch (e) {
            return [];
        }
    }

    function safeStringify(arr) {
        try {
            return JSON.stringify(arr);
        } catch (e) {
            return '[]';
        }
    }

    function getSource() {
        var referrer = document.referrer || '';
        if (referrer) return referrer;
        // Fallback to prevHostUrl from existing UTM logic if available
        try {
            var prevHost = sessionStorage.getItem('prevHostUrl') || '';
            if (prevHost) return prevHost;
        } catch (e) {}
        return 'Direct Visit';
    }

    function loadJourney() {
        try {
            var raw = sessionStorage.getItem(STORAGE_KEY);
            return safeParse(raw);
        } catch (e) {
            return [];
        }
    }

    function saveJourney(journey) {
        // Cap entries to avoid unbounded growth
        if (journey.length > 50) {
            journey = journey.slice(journey.length - 50);
        }
        try {
            sessionStorage.setItem(STORAGE_KEY, safeStringify(journey));
        } catch (e) {}
    }

    function trackPage() {
        if (!window.sessionStorage) return;

        var journey = loadJourney();
        var url = window.location.href.split('#')[0];
        try {
            var u = new URL(url);
            // normalize: drop query string for consistency
            url = u.origin + u.pathname;
        } catch (e) {}

        var title = document.title || '';
        var enteredAt = nowIso();
        var source = getSource();

        var entry = {
            url: url,
            title: title,
            enteredAt: enteredAt,
            leftAt: null,
            timeOnPageSeconds: null,
            source: source
        };

        journey.push(entry);
        saveJourney(journey);

        // Update last entry with time on page when user leaves / hides page
        var startTime = Date.now();
        function finalize() {
            var diffSeconds = Math.max(0, Math.round((Date.now() - startTime) / 1000));
            var current = loadJourney();
            if (!current.length) return;
            var last = current[current.length - 1];
            if (!last.leftAt) {
                last.leftAt = nowIso();
                last.timeOnPageSeconds = diffSeconds;
                saveJourney(current);
            }
        }

        window.addEventListener('beforeunload', finalize);
        document.addEventListener('visibilitychange', function () {
            if (document.visibilityState === 'hidden') {
                finalize();
            }
        });
    }

    // Expose helpers for Contact Us form JS
    window.DLJourney = {
        getJourneyJson: function () {
            var journey = loadJourney();
            return safeStringify(journey);
        },
        clear: function () {
            try {
                sessionStorage.removeItem(STORAGE_KEY);
            } catch (e) {}
        }
    };

    // Initialize tracking on each page load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', trackPage);
    } else {
        trackPage();
    }
})();

