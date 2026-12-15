class Storm {
    constructor(count = 4, power = 150) {
        this.winds = []; this.power = power; this.timer = 0;
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            this.winds.push({ x: Math.cos(angle) * power, y: Math.sin(angle) * power });
        }
    }
    update(dt) {
        this.timer += dt;
        if (this.timer > 2.2) {
            this.timer = 0;
            for (const w of this.winds) { const a = Math.atan2(w.y, w.x) + (Math.random() - .5) * 1.5; w.x = Math.cos(a) * this.power; w.y = Math.sin(a) * this.power; }
        }
    }
    draw(ctx) {
        ctx.save();
        this.winds.forEach((w, i) => {
            const angle = Math.atan2(w.y, w.x), x = Game.arena.x + Math.cos(angle) * Game.arena.radius * .66, y = Game.arena.y + Math.sin(angle) * Game.arena.radius * .66;
            ctx.translate(x, y); ctx.rotate(angle); ctx.strokeStyle = `rgba(255,157,127,${.5 + Math.sin(Game.pulse * 5 + i) * .18})`; ctx.lineWidth = 3;
            for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.moveTo(-20, j * 7); ctx.bezierCurveTo(-8, j * 7 - 8, 5, j * 7 + 8, 20, j * 7); ctx.stroke(); }
            ctx.setTransform(1, 0, 0, 1, 0, 0);
        });
        ctx.restore();
    }
    apply(ball, dt) { for (const w of this.winds) Physics.applyForce(ball, w.x, w.y, dt); }
}
