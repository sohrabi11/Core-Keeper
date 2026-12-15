const Renderer = {
    draw(ctx, game) {
        const w = innerWidth, h = innerHeight, arena = game.arena;
        ctx.clearRect(0, 0, w, h);
        const bg = ctx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, "#0b1628"); bg.addColorStop(.55, "#101d32"); bg.addColorStop(1, "#211b39");
        ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
        ctx.save();
        ctx.globalAlpha = .15; ctx.strokeStyle = "#91a9d8"; ctx.lineWidth = 1;
        const step = 42, offset = (game.pulse * 5) % step;
        for (let x = -step + offset; x < w; x += step) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
        for (let y = -step + offset; y < h; y += step) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
        ctx.restore();

        const glow = ctx.createRadialGradient(arena.x, arena.y, arena.radius * .3, arena.x, arena.y, arena.radius * 1.7);
        glow.addColorStop(0, "rgba(67,224,220,.13)"); glow.addColorStop(1, "rgba(67,224,220,0)");
        ctx.fillStyle = glow; ctx.fillRect(arena.x - arena.radius * 2, arena.y - arena.radius * 2, arena.radius * 4, arena.radius * 4);
        ctx.beginPath(); ctx.arc(arena.x, arena.y, arena.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(13,34,52,.45)"; ctx.fill();
        ctx.save(); ctx.setLineDash([5, 9]); ctx.lineWidth = 1; ctx.strokeStyle = "rgba(169,220,232,.28)";
        ctx.beginPath(); ctx.arc(arena.x, arena.y, arena.radius - 19, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
        ctx.shadowColor = "#53e4de"; ctx.shadowBlur = 22; ctx.lineWidth = 3; ctx.strokeStyle = "#68e8df"; ctx.stroke(); ctx.shadowBlur = 0;
        ctx.lineWidth = 1; ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.beginPath(); ctx.arc(arena.x, arena.y, arena.radius + 6, 0, Math.PI * 2); ctx.stroke();

        if (game.mechanic?.draw) game.mechanic.draw(ctx);
        this.drawBall(ctx, game.ball, "#87f1e7", "#41a7e7");
        if (game.extraBall) this.drawBall(ctx, game.extraBall, "#ffd887", "#fa8d68");
        if (Input.active) {
            ctx.beginPath(); ctx.arc(Input.x, Input.y, 13 + Math.sin(game.pulse * 7) * 2, 0, Math.PI * 2);
            ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 2; ctx.stroke();
            ctx.beginPath(); ctx.arc(Input.x, Input.y, 3, 0, Math.PI * 2); ctx.fillStyle = "#fff"; ctx.fill();
        }
    },
    drawBall(ctx, ball, light, dark) {
        ctx.save(); ctx.shadowColor = light; ctx.shadowBlur = 24;
        const g = ctx.createRadialGradient(ball.x - 5, ball.y - 6, 2, ball.x, ball.y, ball.radius);
        g.addColorStop(0, "#fff"); g.addColorStop(.22, light); g.addColorStop(1, dark);
        ctx.beginPath(); ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
        ctx.restore();
        ctx.beginPath(); ctx.arc(ball.x - 5, ball.y - 6, 3, 0, Math.PI * 2); ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.fill();
    }
};
