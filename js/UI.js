const UI = {
    menu: document.getElementById("menu"), gameScreen: document.getElementById("gameScreen"), complete: document.getElementById("complete"),
    levels: document.getElementById("levels"), levelTitle: document.getElementById("levelTitle"), stars: document.getElementById("stars"), finalScore: document.getElementById("finalScore"),
    init() {
        this.renderLevels();
        document.getElementById("nextButton").onclick = () => {
            const next = LevelManager.current?.id + 1;
            if (next && next <= LEVELS.length) Game.start(next); else this.showMenu();
        };
        document.getElementById("retryButton").onclick = () => Game.start(LevelManager.current.id);
        document.getElementById("menuButton").onclick = () => this.showMenu();
    },
    renderLevels() {
        this.levels.innerHTML = "";
        LEVELS.forEach(level => {
            const unlocked = SaveManager.isLevelUnlocked(level.id), card = document.createElement("button");
            card.type = "button"; card.className = `level${unlocked ? "" : " locked"}`;
            card.disabled = !unlocked;
            card.innerHTML = `<span class="level-number">${unlocked ? String(level.id).padStart(2, "0") : "🔒"}</span><span class="level-name">${level.name}</span><span class="level-hint">${level.hint || level.type}</span><span class="level-stars">${"★".repeat(SaveManager.getStars(level.id))}${"☆".repeat(3 - SaveManager.getStars(level.id))}</span>`;
            if (unlocked) card.onclick = () => Game.start(level.id);
            this.levels.appendChild(card);
        });
    },
    showMenu() {
        Game.running = false; Game.extraBall = null;
        this.complete.classList.add("hidden"); this.gameScreen.classList.add("hidden"); this.menu.classList.remove("hidden"); this.renderLevels();
    },
    hideMenu() { this.menu.classList.add("hidden"); this.gameScreen.classList.remove("hidden"); },
    showComplete(stars, score) { this.showResult(true, score, stars); },
    showResult(won, score, stars = 0) {
        this.complete.classList.remove("hidden");
        this.complete.classList.toggle("result-fail", !won);
        document.querySelector("#complete h1").textContent = won ? "LEVEL CLEAR" : "OUT OF BOUNDS";
        this.stars.textContent = won ? "★".repeat(stars) + "☆".repeat(3 - stars) : "🌪️";
        this.finalScore.innerHTML = won ? `You held on for <b>${score.toLocaleString()}</b> points` : `You scored <b>${score.toLocaleString()}</b> points. Take another run.`;
        const next = document.getElementById("nextButton");
        next.textContent = LevelManager.current.id >= LEVELS.length ? "All levels complete" : "Next level →";
        next.disabled = !won || LevelManager.current.id >= LEVELS.length;
        this.renderLevels();
    },
    hideComplete() { this.complete.classList.add("hidden"); },
    setLevelTitle(name) { this.levelTitle.textContent = name; }
};
