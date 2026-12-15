class BasicWind {
    constructor(power = 80, changeTime = 3) {
        this.power = power;
        this.changeTime = changeTime;
        this.timer = 0;
        this.change();
    }
    change() {
        const angle = Math.random() * Math.PI * 2;
        this.x = Math.cos(angle) * this.power;
        this.y = Math.sin(angle) * this.power;
    }
    update(dt) {
        this.timer += dt;
        if (this.rotating) { const a = dt * .9; const x = this.x; this.x = x * Math.cos(a) - this.y * Math.sin(a); this.y = x * Math.sin(a) + this.y * Math.cos(a); }
        if (this.timer > this.changeTime) { this.timer = 0; this.change(); }
    }
    draw(ctx) {
        const cx = Game.arena.x, cy = Game.arena.y, angle = Math.atan2(this.y, this.x);
        ctx.save(); ctx.strokeStyle = "rgba(145,232,231,.45)"; ctx.lineWidth = 2;
        for (let i = 0; i < 4; i++) {
            const t = (Game.pulse * 75 + i * 53) % Math.max(1, Game.arena.radius * 1.7);
            const x = cx + Math.cos(angle) * t, y = cy + Math.sin(angle) * t;
            ctx.beginPath(); ctx.moveTo(x - Math.cos(angle) * 20, y - Math.sin(angle) * 20); ctx.lineTo(x + Math.cos(angle) * 20, y + Math.sin(angle) * 20); ctx.stroke();
        }
        ctx.restore();
    }
    apply(ball, dt) { Physics.applyForce(ball, this.x, this.y, dt); }
}
