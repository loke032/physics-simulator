import Vector from "../physics/Vector.js";

export default class World {
    constructor (canvas) {
        this.width = canvas.width / 100
        this.height = canvas.height / 100

        this.gravity = 9.81
        this.balls = []

        this.wind = new Vector(0, 0)

        this.air_density = 1.225
        this.floor_friction = 0.6
    }

    add_ball(ball) {
        this.balls.push(ball);
    }

    update(dt) {
        for (const ball of this.balls) {
            ball.update(dt, this)
        }

        this.solve_collisions()
    }

    check_collision(ball1, ball2) {
        const distance_vector = ball1.position.sub(ball2.position) 
        const distance = distance_vector.magnitude()

        if (distance < ball1.radius + ball2.radius) {
            return true
        } else {
            return false
        }
    }

    solve_collisions() {
        for (let i=0; i < this.balls.length; i++) {
            for (let j=i+1; j < this.balls.length; j++) {
                const ball_a = this.balls[i]
                const ball_b = this.balls[j]

                if (this.check_collision(ball_a, ball_b)) {

                    const direction = ball_b.position.sub(ball_a.position)
                    const distance = direction.magnitude()
                    const normal = direction.normalize()

                    const overlap = ball_a.radius + ball_b.radius - distance

                    if (overlap > 0) {
                        const correction = normal.mul(overlap / 2)

                        ball_a.position = ball_a.position.sub(correction)
                        ball_b.position = ball_b.position.add(correction)
                    }

                    const relative_velocity = ball_b.velocity.sub(ball_a.velocity)
                    const velocity_along_normal = relative_velocity.dot(normal)

                    if (velocity_along_normal < 0) {
                        const e = Math.min(ball_a.elasticity, ball_b.elasticity)

                        let j = -(1 + e) * velocity_along_normal
                        j = j / (1 / ball_a.mass + 1 / ball_b.mass)

                        const impulse = normal.mul(j)

                        ball_a.velocity = ball_a.velocity.sub(impulse.div(ball_a.mass))
                        ball_b.velocity = ball_b.velocity.add(impulse.div(ball_b.mass))
                    }
                }
            }
        }
    }

    reset() {
        for (const ball of this.balls) {
            ball.position = ball.origin.copy()
            ball.velocity = Vector.zero()
            ball.force = Vector.zero()
        }
    }
}