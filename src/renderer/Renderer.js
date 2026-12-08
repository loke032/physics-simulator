export default class Renderer {

    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");

        this.PIXELS_PER_METER = 100;
    }


    clear() {
        this.ctx.fillStyle = "rgb(30,30,30)";

        this.ctx.fillRect(
            0,
            0,
            this.canvas.width,
            this.canvas.height
        );
    }


    drawBall(ball, selected = false) {

        if (selected) {
            this.ctx.strokeStyle = "white";
            this.ctx.lineWidth = 3;

            this.ctx.beginPath();
            this.ctx.arc(
                ball.position.x * this.PIXELS_PER_METER,
                ball.position.y * this.PIXELS_PER_METER,
                ball.radius * this.PIXELS_PER_METER + 5,
                0,
                Math.PI * 2
            );
            this.ctx.stroke();
        }


        this.ctx.fillStyle = "white";

        this.ctx.beginPath();

        this.ctx.arc(
            ball.position.x * this.PIXELS_PER_METER,
            ball.position.y * this.PIXELS_PER_METER,
            ball.radius * this.PIXELS_PER_METER,
            0,
            Math.PI * 2
        );

        this.ctx.fill();
    }


    draw(world, previewBall, selectedBall) {

        this.clear();

        for (let ball of world.balls) {

            this.drawBall(
                ball,
                ball === selectedBall
            );

        }


        if (previewBall) {
            this.drawPreviewBall(previewBall);
        }
    }

    drawPreviewBall(ball) {

        this.ctx.fillStyle = "rgba(255,255,255,0.5)";

        this.ctx.beginPath();

        this.ctx.arc(
            ball.position.x * this.PIXELS_PER_METER,
            ball.position.y * this.PIXELS_PER_METER,
            ball.radius * this.PIXELS_PER_METER,
            0,
            Math.PI * 2
        );

        this.ctx.fill();
    }
}