import Vector from "./Vector.js";

export default class Ball {

    constructor(x, y, radius) {

        this.origin = new Vector(x, y);

        this.radius = radius;

        this.position = new Vector(x, y);
        this.velocity = new Vector(0, 0);
        this.force = new Vector(0, 0);


        this.mass = 1;
        this.elasticity = 0.8;

        this.dragCoefficient = 0.47;
        this.friction = 0.8;
    }

    update(dt, world) {
        const on_ground = this.position.y + this.radius >= world.height

        const area = Math.PI * this.radius**2

        let gravityForce = new Vector(
            0,
            this.mass * world.gravity
        )
        this.applyForce(gravityForce)

        const relative_air_velocity = this.velocity.sub(world.wind)
        const speed = relative_air_velocity.magnitude()

        const drag_force = (
            relative_air_velocity.mul(
               -0.5
               * world.air_density
               * this.dragCoefficient
               * area
               * speed )
          )

        this.applyForce(drag_force)

        if (on_ground) {
            const combined_friction = (this.friction + world.floor_friction) / 2
            const friction_force = combined_friction * this.mass * world.gravity
            if (Math.abs(this.velocity.x) < 0.1) {
                this.velocity.x = 0
            } else if (this.velocity.x > 0) {
                this.applyForce(new Vector(-friction_force, 0))
            } else if (this.velocity.x < 0) {
                this.applyForce(new Vector(friction_force, 0))
            }
        }


        const maxAcceleration = 10000;

        let acceleration = this.force.div(this.mass);

        if (acceleration.magnitude() > maxAcceleration) {
            acceleration = acceleration
                .normalize()
                .mul(maxAcceleration);
        }

        this.velocity = this.velocity.add(
            acceleration.mul(dt)
        )

        this.position = this.position.add(
            this.velocity.mul(dt)
        )

        this.force = Vector.zero()

        if (this.position.y >= world.height - this.radius) {
               this.position.y = world.height - this.radius

               if (Math.abs(this.velocity.y) > 0.1) {
                    this.velocity.y = -this.velocity.y * this.elasticity
               } else {
                    this.velocity.y = 0
               }
        }      
          
        if (this.position.y <= 0 + this.radius) {
               this.position.y = 0 + this.radius
               this.velocity.y = -this.velocity.y * this.elasticity
        }
          
        if (this.position.x >= world.width - this.radius) {
               this.position.x = world.width - this.radius
               this.velocity.x = -this.velocity.x * this.elasticity
        }
          
        if (this.position.x <= 0 + this.radius) {
               this.position.x = 0 + this.radius
               this.velocity.x = -this.velocity.x * this.elasticity
        }
    }

    applyForce(force) {
        this.force = this.force.add(force)
    }

}