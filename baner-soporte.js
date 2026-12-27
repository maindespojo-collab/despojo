(function () {
    if (document.getElementById("despojo-banner-crisis")) return;

    const style = document.createElement("style");
    style.id = "despojo-banner-crisis-style";
    style.textContent = `
        #despojo-banner-crisis {
            position: fixed;
            bottom: calc(env(safe-area-inset-bottom) + 84px);
            left: 50%;
            transform: translateX(-50%);
            width: calc(100% - 28px);
            max-width: 340px;
            overflow: hidden;
            white-space: nowrap;
            z-index: 120;
            pointer-events: none;
            font-family: 'Montserrat', sans-serif;
            font-size: 11px;
            font-weight: 600;
            letter-spacing: 0.9px;
            line-height: 1.4;
            color: #e3d3b4;
            background: rgba(10, 12, 16, 0.84);
            border: 1px solid rgba(196, 164, 108, 0.35);
            border-radius: 999px;
            padding: 6px 0;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.75);
            text-shadow: 0 2px 8px rgba(0, 0, 0, 0.95);
        }
        #despojo-banner-crisis .track {
            display: flex;
            width: max-content;
            will-change: transform;
            animation: despojoCrisisMarquee 20s linear infinite;
        }
        #despojo-banner-crisis .grupo {
            display: flex;
            align-items: center;
            flex-shrink: 0;
        }
        #despojo-banner-crisis .item {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            padding-right: 28px;
        }
        #despojo-banner-crisis .sep {
            color: rgba(196, 164, 108, 0.6);
            padding-right: 28px;
        }
        #despojo-banner-crisis .crisis {
            color: #ffd166;
            font-weight: 700;
            text-transform: uppercase;
            text-shadow: 0 0 10px rgba(255, 209, 102, 0.45);
        }
        #despojo-banner-crisis a {
            color: #ff5c5c;
            font-weight: 700;
            text-decoration: underline;
            pointer-events: auto;
        }
        #despojo-banner-crisis:hover .track,
        #despojo-banner-crisis:active .track {
            animation-play-state: paused;
        }
        @keyframes despojoCrisisMarquee {
            0% { transform: translate3d(0, 0, 0); }
            100% { transform: translate3d(-50%, 0, 0); }
        }
        @media (prefers-reduced-motion: reduce) {
            #despojo-banner-crisis .track { animation: none; }
        }
    `;
    document.head.appendChild(style);

    const banner = document.createElement("div");
    banner.id = "despojo-banner-crisis";
    banner.setAttribute("aria-label", "Aviso de soporte ante crisis");
    banner.innerHTML = `
        <div class="track">
            <div class="grupo">
                <span class="item">
                    Ante cualquier <span class="crisis">crisis</span> dirigirse a
                    <a href="soporte.html">SOPORTE</a>
                </span>
                <span class="sep" aria-hidden="true">·</span>
            </div>
            <div class="grupo" aria-hidden="true">
                <span class="item">
                    Ante cualquier <span class="crisis">crisis</span> dirigirse a
                    <a href="soporte.html">SOPORTE</a>
                </span>
                <span class="sep">·</span>
            </div>
        </div>
    `;
    document.body.appendChild(banner);
})();
