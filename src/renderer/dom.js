import { world, ctx } from "../main.js";
import Vector from "../physics/Vector.js";
import Ball from "../physics/Ball.js";

const PIXELS_PER_METER = 100

const planet = document.querySelector("#planet");
const gravity = document.querySelector("#gravity");

const windX = document.querySelector("#windX");
const windY = document.querySelector("#windY");

const floor = document.querySelector("#floor");
const floorFriction = document.querySelector("#floorFriction");

const material = document.querySelector("#material");
const radius = document.querySelector("#radius");
const mass = document.querySelector("#mass");
const elasticity = document.querySelector("#elasticity");
const friction = document.querySelector("#friction");

const addBall = document.querySelector("#addBall");
const reset = document.querySelector("#reset");

const pushForce = document.querySelector("#pushForce");

export let selectedBall = null;

const selectedRadius = document.querySelector("#selectedRadius");
const selectedMass = document.querySelector("#selectedMass");
const selectedElasticity = document.querySelector("#selectedElasticity");
const selectedFriction = document.querySelector("#selectedFriction");

const airDensity = document.querySelector("#airDensity");

const resetWorld = document.querySelector("#resetWorld");

const pause = document.querySelector("#pause");

export let paused = false;

pause.addEventListener("click", () => {

    paused = !paused;

    pause.textContent = paused
        ? "Resume"
        : "Pause";

});

let force = 500
pushForce.addEventListener("change", () => {
    force = Number(pushForce.value)
})


window.addEventListener("keydown", (event) => {

    if (event.code === "KeyR") {
        world.reset()
    }

    if (!selectedBall) return;


    if (event.key === "ArrowRight") {
        selectedBall.applyForce(
            new Vector(force,0)
        );
    }


    if (event.key === "ArrowLeft") {
        selectedBall.applyForce(
            new Vector(-force,0)
        );
    }


    if (event.key === "ArrowUp") {
        selectedBall.applyForce(
            new Vector(0,-force)
        );
    }


    if (event.key === "ArrowDown") {
        selectedBall.applyForce(
            new Vector(0,force)
        );
    }

});

export let placingBall = null;
let isPlacing = false;

let mousePosition = new Vector(0, 0);

const planets = {

    earth: {
        gravity: 9.81,
        windX: 0,
        windY: 0,
        airDensity: 1.225
    },

    moon: {
        gravity: 1.62,
        windX: 0,
        windY: 0,
        airDensity: 0
    },

    mars: {
        gravity: 3.71,
        windX: 0,
        windY: 0,
        airDensity: 0.02
    },

    jupiter: {
        gravity: 24.79,
        windX: 0,
        windY: 0,
        airDensity: 5.0
    },

    space: {
        gravity: 0,
        windX: 0,
        windY: 0,
        airDensity: 0
    }

};

planet.addEventListener("change", () => {
    if (planet.value === "custom") {
        return;
    }

    const selected = planets[planet.value];

    gravity.value = selected.gravity;

    windX.value = selected.windX;
    windY.value = selected.windY;

    airDensity.value = selected.airDensity;

    world.gravity = selected.gravity;

    world.wind.x = selected.windX;
    world.wind.y = selected.windY;

    world.air_density = selected.airDensity;
});

gravity.addEventListener("input", () => {
    planet.value = "custom";

    let value = Number(gravity.value);

    value = Math.max(0, Math.min(1000, value));

    gravity.value = value;

    world.gravity = value;
});

airDensity.addEventListener("input", () => {
    planet.value = "custom";

    let value = Number(airDensity.value);

    value = Math.max(0, Math.min(100, value));

    airDensity.value = value;

    world.air_density = value;
});

windX.addEventListener("input", () => {
    planet.value = "custom";

    world.wind.x = Number(windX.value);
});

windY.addEventListener("input", () => {
    planet.value = "custom";

    world.wind.y = Number(windY.value);
});

const floors = {

    concrete: {
        friction: 0.8
    },

    wood: {
        friction: 0.5
    },

    ice: {
        friction: 0.05
    },

    rubber: {
        friction: 1.0
    },

    sand: {
        friction: 1.5
    }

};

floor.addEventListener("change", () => {
    if (floor.value === "custom") {
        return;
    }

    const selected = floors[floor.value];

    floorFriction.value = selected.friction;

    world.floor_friction = selected.friction;
    console.log(world.floor_friction)
});

floorFriction.addEventListener("input", () => {
    floor.value = "custom";

    let value = Number(floorFriction.value);

    value = Math.max(0, Math.min(2, value));

    floorFriction.value = value;

    world.floor_friction = value;
});


const materials = {

    rubber: {
        density: 1100,
        elasticity: 0.9,
        friction: 0.8
    },

    steel: {
        density: 7850,
        elasticity: 0.6,
        friction: 0.3
    },

    wood: {
        density: 700,
        elasticity: 0.4,
        friction: 0.6
    }

};

function calculateMass(radius, density) {

    const volume = (4 / 3) * Math.PI * radius ** 3;

    return Math.round((volume * density) * 100) / 100;

}

material.addEventListener("change", () => {
    if (material.value === "custom") {
        return;
    }

    const selected = materials[material.value];

    const r = Number(radius.value);

    mass.value = calculateMass(
        r,
        selected.density
    );

    elasticity.value = selected.elasticity;
    friction.value = selected.friction;
});

radius.addEventListener("input", () => {
    if (material.value === "custom") {
        return;
    }

    const selected = materials[material.value];

    mass.value = calculateMass(
        Number(radius.value),
        selected.density
    );
});

mass.addEventListener("input", () => {
    material.value = "custom";
});

elasticity.addEventListener("input", () => {

    let value = Number(elasticity.value);

    value = Math.max(0, Math.min(1, value));

    elasticity.value = value;

    material.value = "custom";

});

friction.addEventListener("input", () => {
    let value = Number(friction.value);

    value = Math.max(0, Math.min(2, value));

    friction.value = value;

    material.value = "custom";
});

addBall.addEventListener("click", () => {
    placingBall = new Ball(
        mousePosition.x,
        mousePosition.y,
        Number(radius.value)
    );

    placingBall.mass = Number(mass.value);
    placingBall.elasticity = Number(elasticity.value);
    placingBall.friction = Number(friction.value);

    isPlacing = true;
});

reset.addEventListener("click", () => {
    world.reset()
})


canvas.addEventListener("mousemove", (event) => {

    const rect = canvas.getBoundingClientRect();

    mousePosition.x = (event.clientX - rect.left) / PIXELS_PER_METER;
    mousePosition.y = (event.clientY - rect.top) / PIXELS_PER_METER;


    if (placingBall) {
        placingBall.position = mousePosition.copy();
    }

});

canvas.addEventListener("click", (event) => {

    const rect = canvas.getBoundingClientRect();

    const mouseX = (event.clientX - rect.left) / PIXELS_PER_METER;
    const mouseY = (event.clientY - rect.top) / PIXELS_PER_METER;


    // Place new ball
    if (isPlacing) {

        placingBall.origin = placingBall.position.copy();

        world.add_ball(placingBall);

        placingBall = null;
        isPlacing = false;

        return; // important!
    }


    // Select existing ball
    selectedBall = null;


    for (let ball of world.balls) {

        const distance = Math.sqrt(
            (ball.position.x - mouseX) ** 2 +
            (ball.position.y - mouseY) ** 2
        );


        if (distance <= ball.radius + 0.2) {

            selectedBall = ball;

            selectedRadius.value = ball.radius.toFixed(2);
            selectedMass.value = ball.mass.toFixed(2);
            selectedElasticity.value = ball.elasticity;
            selectedFriction.value = ball.friction;

            break;
        }
    }

});
selectedRadius.addEventListener("input", () => {

    if (!selectedBall) return;

    selectedBall.radius = Number(selectedRadius.value);

});

selectedMass.addEventListener("input", () => {

    if (!selectedBall) return;

    selectedBall.mass = Number(selectedMass.value);

});

selectedElasticity.addEventListener("input", () => {

    if (!selectedBall) return;

    let value = Number(selectedElasticity.value);

    value = Math.max(0, Math.min(1, value));

    selectedElasticity.value = value;

    selectedBall.elasticity = value;

});

selectedFriction.addEventListener("input", () => {
    if (!selectedBall) return;

    let value = Number(selectedFriction.value);

    value = Math.max(0, Math.min(2, value));

    selectedFriction.value = value;

    selectedBall.friction = value;
});

function resetSimulation() {

    // Remove all balls
    world.balls = [];


    // Reset environment
    planet.value = "earth";

    gravity.value = 9.81;

    windX.value = 0;
    windY.value = 0;

    floor.value = "concrete";
    floorFriction.value = 0.8;

    airDensity.value = 1.225;


    world.gravity = 9.81;

    world.wind.x = 0;
    world.wind.y = 0;

    world.floor_friction = 0.8;

    world.air_density = 1.225;


    // Reset add ball settings
    material.value = "custom";

    radius.value = 0.2;

    mass.value = 1

    elasticity.value = 0.8;

    friction.value = 0.8;


    // Remove selection
    selectedBall = null;


    // Remove placement preview
    placingBall = null;
    isPlacing = false;

    // Reset selected ball panel
    selectedRadius.value = "";
    selectedMass.value = "";
    selectedElasticity.value = "";
    selectedFriction.value = "";


    // Reset push force
    pushForce.value = 500;
    force = 500;


}

resetWorld.addEventListener("click", () => {

    resetSimulation();

});