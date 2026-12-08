import './style.css'

import Vector from './physics/Vector.js';
import Ball from "./physics/Ball.js";
import World from './physics/World.js';
import Renderer from "./renderer/Renderer.js";
import * as DOM from './renderer/dom.js';
import { paused } from "./renderer/dom.js";

const velocityDisplay = document.querySelector("#velocityDisplay")

console.log("Physics simulator started")

const PIXELS_PER_METER = 100;

const canvas = document.querySelector("#canvas")
export const ctx = canvas.getContext("2d")

export let world;

function resizeCanvas() {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;

    if (world) {
        world.width = canvas.width / PIXELS_PER_METER;
        world.height = canvas.height / PIXELS_PER_METER;
    }
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


const renderer = new Renderer(canvas);


world = new World(canvas)

let lastTime = 0;

function loop(time) {

    let dt = (time - lastTime) / 1000;
    lastTime = time;

    if (!paused) {
        world.update(dt);
    }


    renderer.draw(
        world,
        DOM.placingBall,
        DOM.selectedBall
    );
    

    if(DOM.selectedBall){
        velocityDisplay.textContent =
        `Velocity: ${DOM.selectedBall.velocity.magnitude().toFixed(2)} m/s`;
    }

    requestAnimationFrame(loop);
}


requestAnimationFrame(loop);





