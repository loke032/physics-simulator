export default class Vector {

    constructor(x, y) {
        this.x = x;
        this.y = y;
    }

    add(other) {
        return new Vector(
            this.x + other.x,
            this.y + other.y
        );
    }

    sub(other) {
        return new Vector(
            this.x - other.x,
            this.y - other.y
        );
    }

    mul(number) {
        return new Vector(
            this.x * number,
            this.y * number
        );
    }

    div(number) {
        return new Vector(
            this.x / number,
            this.y / number
        );
    }

    magnitude() {
        return Math.sqrt(
            this.x ** 2 + this.y ** 2
        );
    }

    normalize() {
        let length = this.magnitude();

        if (length !== 0) {
            return this.mul(1 / length);
        }

        return new Vector(0,0);
    }

    dot(other) {
        return this.x * other.x + this.y * other.y;
    }

    negative() {
        return new Vector(
            -this.x,
            -this.y
        );
    }

    copy() {
        return new Vector(this.x, this.y);
    }

    static zero() {
        return new Vector(0,0);
    }
}