// ============================================================
// LEVEL 2 - SPACESHIP BATTLE
// ============================================================

// ============================================================
// LEVEL 2 STATE
// ============================================================

let level2Active = false;
let level2GameOver = false;
let level2Won = false;

let level2VictoryTimer = 0;


// ============================================================
// SPACE PLAYER
// ============================================================

const spaceship = {

    x: 120,
    y: 300,

    width: 80,
    height: 45,

    speed: 7,

    health: 150,
    maxHealth: 150,

    shield: 100,
    maxShield: 100,

    shieldRecharge: 0.20,
    shieldDelay: 0
};


// ============================================================
// SPACE BULLETS
// ============================================================

const spaceBullets = [];


// ============================================================
// ENEMY BULLETS
// ============================================================

const spaceEnemyBullets = [];


// ============================================================
// SPACE ENEMIES
// ============================================================

const spaceEnemies = [

    {
        x: 500,
        y: 120,
        width: 65,
        height: 40,
        health: 4,
        maxHealth: 4,
        speed: 2,
        shootTimer: 80,
        direction: 1
    },

    {
        x: 750,
        y: 250,
        width: 65,
        height: 40,
        health: 5,
        maxHealth: 5,
        speed: 2.2,
        shootTimer: 120,
        direction: -1
    },

    {
        x: 1000,
        y: 150,
        width: 70,
        height: 45,
        health: 6,
        maxHealth: 6,
        speed: 2.4,
        shootTimer: 100,
        direction: 1
    },

    {
        x: 1250,
        y: 350,
        width: 70,
        height: 45,
        health: 7,
        maxHealth: 7,
        speed: 2.5,
        shootTimer: 140,
        direction: -1
    }
];


// ============================================================
// FINAL BOSS
// ============================================================

const spaceBoss = {

    x: 1350,
    y: 220,

    width: 180,
    height: 120,

    health: 500,
    maxHealth: 500,

    speed: 1,

    shootTimer: 0,
    missileTimer: 0,

    active: false,
    defeated: false
};


// ============================================================
// BOSS MISSILES
// ============================================================

const spaceBossMissiles = [];


// ============================================================
// EXPLOSIONS
// ============================================================

const spaceExplosions = [];


// ============================================================
// START LEVEL 2
// ============================================================

function startSpaceLevel() {

    level2Active = true;

    level2GameOver = false;
    level2Won = false;

    level2VictoryTimer = 0;

    spaceship.x = 120;
    spaceship.y = 300;

    spaceship.health =
        spaceship.maxHealth;

    spaceship.shield =
        spaceship.maxShield;

    spaceship.shieldDelay = 0;

    spaceBullets.length = 0;

    spaceEnemyBullets.length = 0;

    spaceBossMissiles.length = 0;

    spaceExplosions.length = 0;

    spaceBoss.x = 1350;
    spaceBoss.y = 220;

    spaceBoss.health =
        spaceBoss.maxHealth;

    spaceBoss.active = false;
    spaceBoss.defeated = false;

    spaceBoss.shootTimer = 0;
    spaceBoss.missileTimer = 0;

    console.log("🚀 LEVEL 2 STARTED");
}


// ============================================================
// SPACE KEYBOARD CONTROLS
// ============================================================

document.addEventListener("keydown", function(event) {

    if (!level2Active) {
        return;
    }

    if (
        event.key === "ArrowUp" ||
        event.key === "ArrowDown" ||
        event.key === "ArrowLeft" ||
        event.key === "ArrowRight" ||
        event.key === " "
    ) {

        event.preventDefault();
    }

    // Restart

    if (event.key.toLowerCase() === "r") {

        location.reload();

        return;
    }

    // Shoot

    if (
        event.key.toLowerCase() === "f" &&
        !level2GameOver &&
        !level2Won
    ) {

        spaceShoot();
    }

});


// ============================================================
// SHOOT
// ============================================================

function spaceShoot() {

    spaceBullets.push({

        x:
            spaceship.x +
            spaceship.width,

        y:
            spaceship.y + 12,

        width: 20,
        height: 5,

        speed: 14
    });


    spaceBullets.push({

        x:
            spaceship.x +
            spaceship.width,

        y:
            spaceship.y + 30,

        width: 20,
        height: 5,

        speed: 14
    });

}


// ============================================================
// MOVE SPACESHIP
// ============================================================

function moveSpaceship() {

    if (
        level2GameOver ||
        level2Won
    ) {

        return;
    }


    if (
        keys["ArrowUp"] ||
        keys["w"] ||
        keys["W"]
    ) {

        spaceship.y -=
            spaceship.speed;
    }


    if (
        keys["ArrowDown"] ||
        keys["s"] ||
        keys["S"]
    ) {

        spaceship.y +=
            spaceship.speed;
    }


    if (
        keys["ArrowLeft"] ||
        keys["a"] ||
        keys["A"]
    ) {

        spaceship.x -=
            spaceship.speed;
    }


    if (
        keys["ArrowRight"] ||
        keys["d"] ||
        keys["D"]
    ) {

        spaceship.x +=
            spaceship.speed;
    }


    // Boundaries

    if (spaceship.x < 10) {

        spaceship.x = 10;
    }


    if (
        spaceship.x +
        spaceship.width >
        canvas.width - 10
    ) {

        spaceship.x =
            canvas.width -
            spaceship.width -
            10;
    }


    if (spaceship.y < 60) {

        spaceship.y = 60;
    }


    if (
        spaceship.y +
        spaceship.height >
        canvas.height - 20
    ) {

        spaceship.y =
            canvas.height -
            spaceship.height -
            20;
    }

}


// ============================================================
// MOVE PLAYER BULLETS
// ============================================================

function moveSpaceBullets() {

    for (
        let i = spaceBullets.length - 1;
        i >= 0;
        i--
    ) {

        spaceBullets[i].x +=
            spaceBullets[i].speed;


        if (
            spaceBullets[i].x >
            canvas.width
        ) {

            spaceBullets.splice(i, 1);
        }

    }

}


// ============================================================
// MOVE ENEMIES
// ============================================================

function moveSpaceEnemies() {

    if (
        level2GameOver ||
        level2Won
    ) {

        return;
    }


    spaceEnemies.forEach(enemy => {

        enemy.x -= enemy.speed;


        enemy.y +=
            enemy.direction *
            1.5;


        if (enemy.y < 60) {

            enemy.direction = 1;
        }


        if (
            enemy.y >
            canvas.height - 120
        ) {

            enemy.direction = -1;
        }


        if (enemy.x < -100) {

            enemy.x =
                canvas.width + 100;

            enemy.y =
                80 +
                Math.random() * 450;
        }


        enemy.shootTimer--;


        if (enemy.shootTimer <= 0) {

            spaceEnemyShoot(enemy);

            enemy.shootTimer =
                100 +
                Math.random() * 80;
        }

    });

}


// ============================================================
// ENEMY SHOOT
// ============================================================

function spaceEnemyShoot(enemy) {

    spaceEnemyBullets.push({

        x: enemy.x,

        y:
            enemy.y +
            enemy.height / 2,

        width: 14,
        height: 6,

        speed: 6
    });

}


// ============================================================
// MOVE ENEMY BULLETS
// ============================================================

function moveSpaceEnemyBullets() {

    for (
        let i =
            spaceEnemyBullets.length - 1;
        i >= 0;
        i--
    ) {

        spaceEnemyBullets[i].x -=
            spaceEnemyBullets[i].speed;


        if (
            spaceEnemyBullets[i].x <
            -50
        ) {

            spaceEnemyBullets.splice(i, 1);
        }

    }

}


// ============================================================
// CHECK ENEMIES DEFEATED
// ============================================================

function checkSpaceEnemies() {

    for (
        let i =
            spaceEnemies.length - 1;
        i >= 0;
        i--
    ) {

        if (
            spaceEnemies[i].health <= 0
        ) {

            createSpaceExplosion(
                spaceEnemies[i].x,
                spaceEnemies[i].y
            );

            spaceEnemies.splice(i, 1);
        }

    }


    // Activate boss

    if (
        spaceEnemies.length === 0 &&
        !spaceBoss.active &&
        !spaceBoss.defeated
    ) {

        spaceBoss.active = true;

        console.log(
            "⚠ FINAL SPACE BOSS ACTIVATED"
        );
    }

}


// ============================================================
// BULLET COLLISION WITH ENEMIES
// ============================================================

function spaceBulletEnemyCollision() {

    for (
        let i =
            spaceBullets.length - 1;
        i >= 0;
        i--
    ) {

        let hit = false;


        for (
            let j =
                spaceEnemies.length - 1;
            j >= 0;
            j--
        ) {

            if (
                collision(
                    spaceBullets[i],
                    spaceEnemies[j]
                )
            ) {

                spaceEnemies[j].health--;

                createSpaceExplosion(
                    spaceBullets[i].x,
                    spaceBullets[i].y
                );

                spaceBullets.splice(i, 1);

                hit = true;

                break;
            }

        }


        if (hit) {
            continue;
        }

    }

}


// ============================================================
// BULLET VS BOSS
// ============================================================

function spaceBulletBossCollision() {

    if (
        !spaceBoss.active ||
        spaceBoss.defeated
    ) {

        return;
    }


    for (
        let i =
            spaceBullets.length - 1;
        i >= 0;
        i--
    ) {

        if (
            collision(
                spaceBullets[i],
                spaceBoss
            )
        ) {

            spaceBoss.health -= 2;

            createSpaceExplosion(
                spaceBullets[i].x,
                spaceBullets[i].y
            );

            spaceBullets.splice(i, 1);

        }

    }

}


// ============================================================
// BOSS MOVEMENT
// ============================================================

function moveSpaceBoss() {

    if (
        !spaceBoss.active ||
        spaceBoss.defeated ||
        level2GameOver ||
        level2Won
    ) {

        return;
    }


    // Boss stays mostly on right side

    spaceBoss.x = 1350;


    // Vertical movement

    spaceBoss.y +=
        Math.sin(
            Date.now() / 600
        ) * 1.5;


    // Shooting

    spaceBoss.shootTimer++;


    if (
        spaceBoss.shootTimer >
        55
    ) {

        spaceBossShoot();

        spaceBoss.shootTimer = 0;
    }


    // Missiles

    spaceBoss.missileTimer++;


    if (
        spaceBoss.missileTimer >
        150
    ) {

        spaceBossLaunchMissile();

        spaceBoss.missileTimer = 0;
    }


    // Boss defeated

    if (
        spaceBoss.health <= 0
    ) {

        spaceBoss.health = 0;

        spaceBoss.defeated = true;

        spaceBoss.active = false;

        level2Won = true;

        level2VictoryTimer = 0;

        createSpaceExplosion(
            spaceBoss.x,
            spaceBoss.y
        );

        console.log(
            "🏆 LEVEL 2 COMPLETED"
        );
    }

}


// ============================================================
// BOSS SHOOT
// ============================================================

function spaceBossShoot() {

    spaceEnemyBullets.push({

        x: spaceBoss.x,

        y:
            spaceBoss.y + 35,

        width: 25,
        height: 10,

        speed: 8
    });


    spaceEnemyBullets.push({

        x: spaceBoss.x,

        y:
            spaceBoss.y + 80,

        width: 25,
        height: 10,

        speed: 8
    });

}


// ============================================================
// BOSS MISSILE
// ============================================================

function spaceBossLaunchMissile() {

    spaceBossMissiles.push({

        x:
            spaceBoss.x,

        y:
            spaceBoss.y + 50,

        width: 22,
        height: 40,

        speed: 5
    });

}


// ============================================================
// MOVE BOSS MISSILES
// ============================================================

function moveSpaceBossMissiles() {

    for (
        let i =
            spaceBossMissiles.length - 1;
        i >= 0;
        i--
    ) {

        spaceBossMissiles[i].x -=
            spaceBossMissiles[i].speed;


        if (
            spaceBossMissiles[i].x <
            -100
        ) {

            spaceBossMissiles.splice(i, 1);
        }

    }

}


// ============================================================
// DAMAGE PLAYER
// ============================================================

function damageSpacePlayer(amount) {

    if (
        level2GameOver ||
        level2Won
    ) {

        return;
    }


    if (
        spaceship.shield > 0
    ) {

        spaceship.shield -=
            amount * 0.7;

        spaceship.health -=
            amount * 0.3;

        spaceship.shieldDelay = 100;

    } else {

        spaceship.health -=
            amount;
    }


    if (
        spaceship.shield < 0
    ) {

        spaceship.shield = 0;
    }


    if (
        spaceship.health < 0
    ) {

        spaceship.health = 0;
    }

}


// ============================================================
// SHIELD RECHARGE
// ============================================================

function rechargeSpaceShield() {

    if (
        spaceship.shieldDelay > 0
    ) {

        spaceship.shieldDelay--;

        return;
    }


    if (
        spaceship.shield <
        spaceship.maxShield
    ) {

        spaceship.shield +=
            spaceship.shieldRecharge;


        if (
            spaceship.shield >
            spaceship.maxShield
        ) {

            spaceship.shield =
                spaceship.maxShield;
        }

    }

}


// ============================================================
// BULLET VS PLAYER
// ============================================================

function spaceEnemyBulletCollision() {

    for (
        let i =
            spaceEnemyBullets.length - 1;
        i >= 0;
        i--
    ) {

        if (
            collision(
                spaceEnemyBullets[i],
                spaceship
            )
        ) {

            damageSpacePlayer(10);

            spaceEnemyBullets.splice(i, 1);
        }

    }

}


// ============================================================
// MISSILE VS PLAYER
// ============================================================

function spaceMissilePlayerCollision() {

    for (
        let i =
            spaceBossMissiles.length - 1;
        i >= 0;
        i--
    ) {

        if (
            collision(
                spaceBossMissiles[i],
                spaceship
            )
        ) {

            damageSpacePlayer(25);

            createSpaceExplosion(
                spaceship.x,
                spaceship.y
            );

            spaceBossMissiles.splice(i, 1);
        }

    }

}


// ============================================================
// ENEMY SHIP VS PLAYER
// ============================================================

function spaceEnemyPlayerCollision() {

    spaceEnemies.forEach(enemy => {

        if (
            collision(
                enemy,
                spaceship
            )
        ) {

            damageSpacePlayer(2);
        }

    });

}


// ============================================================
// PLAYER DEATH
// ============================================================

function checkSpacePlayerDeath() {

    if (
        spaceship.health <= 0
    ) {

        spaceship.health = 0;

        level2GameOver = true;

        level2Active = true;

    }

}


// ============================================================
// EXPLOSION
// ============================================================

function createSpaceExplosion(x, y) {

    spaceExplosions.push({

        x: x,
        y: y,

        radius: 10,

        life: 25
    });

}


// ============================================================
// UPDATE EXPLOSIONS
// ============================================================

function updateSpaceExplosions() {

    for (
        let i =
            spaceExplosions.length - 1;
        i >= 0;
        i--
    ) {

        spaceExplosions[i].radius += 4;

        spaceExplosions[i].life--;


        if (
            spaceExplosions[i].life <= 0
        ) {

            spaceExplosions.splice(i, 1);
        }

    }

}


// ============================================================
// DRAW SPACE BACKGROUND
// ============================================================

function drawSpaceBackground() {

    ctx.fillStyle = "#02020b";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    // Stars

    ctx.fillStyle = "white";

    for (
        let i = 0;
        i < 100;
        i++
    ) {

        const x =
            (i * 157) %
            canvas.width;

        const y =
            (i * 83) %
            canvas.height;

        ctx.fillRect(
            x,
            y,
            2,
            2
        );
    }


    // Planet

    ctx.fillStyle = "#24105e";

    ctx.beginPath();

    ctx.arc(
        1250,
        100,
        90,
        0,
        Math.PI * 2
    );

    ctx.fill();


    // Planet ring

    ctx.strokeStyle = "#673ab7";

    ctx.lineWidth = 8;

    ctx.beginPath();

    ctx.ellipse(
        1250,
        100,
        140,
        30,
        -0.2,
        0,
        Math.PI * 2
    );

    ctx.stroke();

    ctx.lineWidth = 1;

}


// ============================================================
// DRAW SPACESHIP
// ============================================================

function drawSpaceship() {

    // Shield

    if (
        spaceship.shield > 0
    ) {

        ctx.strokeStyle = "cyan";

        ctx.lineWidth = 4;

        ctx.beginPath();

        ctx.arc(
            spaceship.x + 40,
            spaceship.y + 22,
            55,
            0,
            Math.PI * 2
        );

        ctx.stroke();

        ctx.lineWidth = 1;
    }


    // Main body

    ctx.fillStyle = "#2874a6";

    ctx.beginPath();

    ctx.moveTo(
        spaceship.x,
        spaceship.y + 22
    );

    ctx.lineTo(
        spaceship.x + 65,
        spaceship.y
    );

    ctx.lineTo(
        spaceship.x + 80,
        spaceship.y + 22
    );

    ctx.lineTo(
        spaceship.x + 65,
        spaceship.y + 45
    );

    ctx.closePath();

    ctx.fill();


    // Cockpit

    ctx.fillStyle = "#00e5ff";

    ctx.beginPath();

    ctx.arc(
        spaceship.x + 48,
        spaceship.y + 22,
        13,
        0,
        Math.PI * 2
    );

    ctx.fill();


    // Wings

    ctx.fillStyle = "#154360";

    ctx.fillRect(
        spaceship.x + 20,
        spaceship.y - 10,
        35,
        12
    );

    ctx.fillRect(
        spaceship.x + 20,
        spaceship.y + 43,
        35,
        12
    );


    // Engine

    ctx.fillStyle = "orange";

    ctx.fillRect(
        spaceship.x - 12,
        spaceship.y + 12,
        15,
        8
    );

    ctx.fillRect(
        spaceship.x - 12,
        spaceship.y + 27,
        15,
        8
    );

}


// ============================================================
// DRAW ENEMY SHIP
// ============================================================

function drawSpaceEnemy(enemy) {

    ctx.fillStyle = "#8b0000";

    ctx.beginPath();

    ctx.moveTo(
        enemy.x,
        enemy.y + 20
    );

    ctx.lineTo(
        enemy.x + 50,
        enemy.y
    );

    ctx.lineTo(
        enemy.x + enemy.width,
        enemy.y + 20
    );

    ctx.lineTo(
        enemy.x + 50,
        enemy.y + enemy.height
    );

    ctx.closePath();

    ctx.fill();


    ctx.fillStyle = "#ff1744";

    ctx.fillRect(
        enemy.x + 20,
        enemy.y + 15,
        25,
        10
    );


    // Health

    ctx.fillStyle = "#111";

    ctx.fillRect(
        enemy.x,
        enemy.y - 10,
        enemy.width,
        5
    );


    ctx.fillStyle = "lime";

    ctx.fillRect(
        enemy.x,
        enemy.y - 10,
        enemy.width *
        (
            enemy.health /
            enemy.maxHealth
        ),
        5
    );

}


// ============================================================
// DRAW BOSS
// ============================================================

function drawSpaceBoss() {

    if (
        !spaceBoss.active ||
        spaceBoss.defeated
    ) {

        return;
    }


    // Outer body

    ctx.fillStyle = "#350000";

    ctx.beginPath();

    ctx.moveTo(
        spaceBoss.x,
        spaceBoss.y + 60
    );

    ctx.lineTo(
        spaceBoss.x + 45,
        spaceBoss.y
    );

    ctx.lineTo(
        spaceBoss.x + 140,
        spaceBoss.y
    );

    ctx.lineTo(
        spaceBoss.x + spaceBoss.width,
        spaceBoss.y + 60
    );

    ctx.lineTo(
        spaceBoss.x + 140,
        spaceBoss.y + 120
    );

    ctx.lineTo(
        spaceBoss.x + 45,
        spaceBoss.y + 120
    );

    ctx.closePath();

    ctx.fill();


    // Armor

    ctx.fillStyle = "#151515";

    ctx.fillRect(
        spaceBoss.x + 45,
        spaceBoss.y + 20,
        90,
        80
    );


    // Core

    ctx.fillStyle = "red";

    ctx.beginPath();

    ctx.arc(
        spaceBoss.x + 90,
        spaceBoss.y + 60,
        25,
        0,
        Math.PI * 2
    );

    ctx.fill();


    ctx.fillStyle = "yellow";

    ctx.beginPath();

    ctx.arc(
        spaceBoss.x + 90,
        spaceBoss.y + 60,
        10,
        0,
        Math.PI * 2
    );

    ctx.fill();


    // Guns

    ctx.fillStyle = "#050505";

    ctx.fillRect(
        spaceBoss.x - 35,
        spaceBoss.y + 40,
        40,
        15
    );

    ctx.fillRect(
        spaceBoss.x + spaceBoss.width - 5,
        spaceBoss.y + 40,
        40,
        15
    );


    // Boss health bar

    ctx.fillStyle = "#111";

    ctx.fillRect(
        450,
        30,
        700,
        25
    );


    ctx.fillStyle = "red";

    ctx.fillRect(
        450,
        30,
        700 *
        (
            spaceBoss.health /
            spaceBoss.maxHealth
        ),
        25
    );


    ctx.fillStyle = "white";

    ctx.font = "22px Arial";

    ctx.textAlign = "center";

    ctx.fillText(
        "DREAD SPACE COMMANDER",
        canvas.width / 2,
        25
    );

    ctx.textAlign = "left";

}


// ============================================================
// DRAW BULLETS
// ============================================================

function drawSpaceBullets() {

    spaceBullets.forEach(bullet => {

        ctx.fillStyle = "cyan";

        ctx.fillRect(
            bullet.x,
            bullet.y,
            bullet.width,
            bullet.height
        );

    });

}


// ============================================================
// DRAW ENEMY BULLETS
// ============================================================

function drawSpaceEnemyBullets() {

    spaceEnemyBullets.forEach(bullet => {

        ctx.fillStyle = "red";

        ctx.fillRect(
            bullet.x,
            bullet.y,
            bullet.width,
            bullet.height
        );

    });

}


// ============================================================
// DRAW MISSILES
// ============================================================

function drawSpaceMissiles() {

    spaceBossMissiles.forEach(missile => {

        ctx.fillStyle = "#555";

        ctx.fillRect(
            missile.x,
            missile.y,
            missile.width,
            missile.height
        );


        ctx.fillStyle = "orange";

        ctx.fillRect(
            missile.x - 8,
            missile.y + 30,
            10,
            15
        );

    });

}


// ============================================================
// DRAW EXPLOSIONS
// ============================================================

function drawSpaceExplosions() {

    spaceExplosions.forEach(explosion => {

        ctx.fillStyle = "orange";

        ctx.beginPath();

        ctx.arc(
            explosion.x,
            explosion.y,
            explosion.radius,
            0,
            Math.PI * 2
        );

        ctx.fill();


        ctx.fillStyle = "yellow";

        ctx.beginPath();

        ctx.arc(
            explosion.x,
            explosion.y,
            explosion.radius / 2,
            0,
            Math.PI * 2
        );

        ctx.fill();

    });

}


// ============================================================
// LEVEL 2 HEALTH UI
// ============================================================

function drawSpaceHealth() {

    ctx.font = "20px Arial";

    ctx.fillStyle = "white";

    ctx.fillText(
        "SHIP HEALTH",
        20,
        30
    );


    ctx.fillStyle = "#222";

    ctx.fillRect(
        20,
        40,
        250,
        15
    );


    ctx.fillStyle = "red";

    ctx.fillRect(
        20,
        40,
        250 *
        (
            spaceship.health /
            spaceship.maxHealth
        ),
        15
    );


    ctx.fillStyle = "white";

    ctx.fillText(
        "SHIELD",
        20,
        80
    );


    ctx.fillStyle = "#222";

    ctx.fillRect(
        20,
        90,
        250,
        15
    );


    ctx.fillStyle = "cyan";

    ctx.fillRect(
        20,
        90,
        250 *
        (
            spaceship.shield /
            spaceship.maxShield
        ),
        15
    );

}


// ============================================================
// LEVEL 2 CONTROLS
// ============================================================

function drawSpaceControls() {

    ctx.fillStyle = "white";

    ctx.font = "17px Arial";

    ctx.fillText(
        "W / ↑ = UP",
        20,
        135
    );

    ctx.fillText(
        "S / ↓ = DOWN",
        20,
        160
    );

    ctx.fillText(
        "A / ← = LEFT",
        20,
        185
    );

    ctx.fillText(
        "D / → = RIGHT",
        20,
        210
    );

    ctx.fillText(
        "F = FIRE",
        20,
        235
    );

    ctx.fillText(
        "R = RESTART",
        20,
        260
    );

}


// ============================================================
// LEVEL 2 TITLE
// ============================================================

function drawSpaceLevelTitle() {

    ctx.fillStyle = "cyan";

    ctx.font = "22px Arial";

    ctx.fillText(
        "LEVEL 2 - SPACESHIP BATTLE",
        canvas.width - 370,
        30
    );

}


// ============================================================
// LEVEL 2 GAME OVER
// ============================================================

function drawSpaceGameOver() {

    if (!level2GameOver) {

        return;
    }


    ctx.fillStyle =
        "rgba(0,0,0,0.85)";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    ctx.textAlign = "center";


    ctx.fillStyle = "red";

    ctx.font = "70px Arial";

    ctx.fillText(
        "SHIP DESTROYED",
        canvas.width / 2,
        300
    );


    ctx.fillStyle = "white";

    ctx.font = "28px Arial";

    ctx.fillText(
        "Press R to restart",
        canvas.width / 2,
        360
    );


    ctx.textAlign = "left";

}


// ============================================================
// LEVEL 2 VICTORY
// ============================================================

function drawLevel2Victory() {

    if (!level2Won) {

        return;
    }


    ctx.fillStyle =
        "rgba(0,0,0,0.82)";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    ctx.textAlign = "center";


    ctx.fillStyle = "yellow";

    ctx.font = "65px Arial";

    ctx.fillText(
        "🎉 CONGRATULATIONS! 🎉",
        canvas.width / 2,
        260
    );


    ctx.fillStyle = "cyan";

    ctx.font = "45px Arial";

    ctx.fillText(
        "LEVEL 2 COMPLETE",
        canvas.width / 2,
        330
    );


    ctx.fillStyle = "white";

    ctx.font = "28px Arial";

    ctx.fillText(
        "DREAD SPACE COMMANDER DEFEATED!",
        canvas.width / 2,
        385
    );


    ctx.fillStyle = "lime";

    ctx.font = "30px Arial";

    ctx.fillText(
        "🚀 NEXT LEVEL UNLOCKED 🚀",
        canvas.width / 2,
        440
    );


    ctx.fillStyle = "white";

    ctx.font = "22px Arial";

    ctx.fillText(
        "Press R to play again",
        canvas.width / 2,
        500
    );


    ctx.textAlign = "left";

}


// ============================================================
// LEVEL 2 GAME LOOP
// ============================================================

function level2GameLoop() {

    // ----------------------------------------
    // CLEAR
    // ----------------------------------------

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    // ----------------------------------------
    // BACKGROUND
    // ----------------------------------------

    drawSpaceBackground();


    // ----------------------------------------
    // UPDATE
    // ----------------------------------------

    if (
        !level2GameOver &&
        !level2Won
    ) {

        moveSpaceship();

        moveSpaceBullets();

        moveSpaceEnemies();

        moveSpaceEnemyBullets();

        moveSpaceBoss();

        moveSpaceBossMissiles();

        rechargeSpaceShield();

        updateSpaceExplosions();


        // Collision

        spaceBulletEnemyCollision();

        spaceBulletBossCollision();

        spaceEnemyBulletCollision();

        spaceMissilePlayerCollision();

        spaceEnemyPlayerCollision();


        checkSpaceEnemies();

        checkSpacePlayerDeath();

    } else {

        updateSpaceExplosions();
    }


    // ----------------------------------------
    // DRAW
    // ----------------------------------------

    drawSpaceship();


    spaceEnemies.forEach(enemy => {

        drawSpaceEnemy(enemy);

    });


    drawSpaceBoss();

    drawSpaceBullets();

    drawSpaceEnemyBullets();

    drawSpaceMissiles();

    drawSpaceExplosions();

    drawSpaceHealth();

    drawSpaceControls();

    drawSpaceLevelTitle();

    drawSpaceGameOver();

    drawLevel2Victory();

}


// ============================================================
// LEVEL 2 READY
// ============================================================

console.log(
    "🚀 LEVEL 2 JS LOADED"
);