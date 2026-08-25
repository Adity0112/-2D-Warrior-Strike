// ============================================================
// LEVEL 1 - WARRIOR STRIKE
// ============================================================

// ===============================
// CANVAS
// ===============================

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");


// ============================================================
// PLAYER
// ============================================================

const player = {

    x: 100,
    y: 580,

    width: 50,
    height: 70,

    speed: 6,

    health: 150,
    maxHealth: 150,

    shield: 100,
    maxShield: 100,

    shieldRecharge: 0.25,
    shieldDelay: 0,

    velocityY: 0,

    jumpPower: 22,
    gravity: 0.6,

    isOnGround: true
};


// ============================================================
// GAME STATE
// ============================================================

let gameWon = false;
let gameOver = false;

let currentLevel = 1;

let level2Started = false;


// ============================================================
// LEVEL COMPLETE
// ============================================================

let levelComplete = false;


// ============================================================
// NOTIFICATION
// ============================================================

let notification = "";
let notificationTimer = 0;


// ============================================================
// KEYBOARD
// ============================================================

const keys = {};

document.addEventListener("keydown", function(event) {

    keys[event.key] = true;


    // Prevent browser scrolling

    if (
        event.key === " " ||
        event.key === "ArrowUp" ||
        event.key === "ArrowDown" ||
        event.key === "ArrowLeft" ||
        event.key === "ArrowRight"
    ) {

        event.preventDefault();
    }


    // ========================================================
    // RESTART
    // ========================================================

    if (event.key.toLowerCase() === "r") {

        location.reload();

        return;
    }


    // ========================================================
    // NEXT LEVEL
    // ========================================================

    if (
        event.key === "Enter" &&
        levelComplete
    ) {

        continueToLevel2();

        return;
    }


    // ========================================================
    // LEVEL 1 ONLY
    // ========================================================

    if (currentLevel !== 1) {

        return;
    }


    // ========================================================
    // JUMP
    // ========================================================

    if (
        event.key === " " &&
        player.isOnGround &&
        !gameOver &&
        !gameWon &&
        !levelComplete
    ) {

        player.velocityY = -player.jumpPower;

        player.isOnGround = false;
    }


    // ========================================================
    // SHOOT
    // ========================================================

    if (
        event.key.toLowerCase() === "f" &&
        !gameOver &&
        !gameWon &&
        !levelComplete
    ) {

        shoot();
    }


    // ========================================================
    // GRENADE
    // ========================================================

    if (
        event.key.toLowerCase() === "g" &&
        !gameOver &&
        !gameWon &&
        !levelComplete
    ) {

        throwGrenade();
    }

});


document.addEventListener("keyup", function(event) {

    keys[event.key] = false;

});


// ============================================================
// PLAYER BULLETS
// ============================================================

const bullets = [];


function shoot() {

    bullets.push({

        x: player.x + player.width,

        y: player.y + 18,

        width: 14,
        height: 5,

        speed: 14
    });


    bullets.push({

        x: player.x + player.width,

        y: player.y + 38,

        width: 14,
        height: 5,

        speed: 14
    });
}


// ============================================================
// GRENADES
// ============================================================

const grenades = [];


function throwGrenade() {

    grenades.push({

        x: player.x + player.width,

        y: player.y + 20,

        width: 12,
        height: 12,

        velocityX: 8,
        velocityY: -10,

        gravity: 0.5,

        timer: 90
    });
}


// ============================================================
// EXPLOSIONS
// ============================================================

const explosions = [];


// ============================================================
// GROUND ENEMIES
// ============================================================

const enemies = [

    {
        x: 450,
        y: 580,
        width: 45,
        height: 60,
        health: 3,
        speed: 0.5
    },

    {
        x: 650,
        y: 580,
        width: 45,
        height: 60,
        health: 3,
        speed: 0.6
    },

    {
        x: 850,
        y: 580,
        width: 45,
        height: 60,
        health: 4,
        speed: 0.7
    },

    {
        x: 1050,
        y: 580,
        width: 45,
        height: 60,
        health: 4,
        speed: 0.7
    },

    {
        x: 1250,
        y: 580,
        width: 45,
        height: 60,
        health: 5,
        speed: 0.8
    },

    {
        x: 1450,
        y: 580,
        width: 45,
        height: 60,
        health: 5,
        speed: 0.8
    },

    {
        x: 1650,
        y: 580,
        width: 50,
        height: 60,
        health: 6,
        speed: 0.9
    },

    {
        x: 1850,
        y: 580,
        width: 50,
        height: 60,
        health: 6,
        speed: 0.9
    }
];


// ============================================================
// FLYING ENEMIES
// ============================================================

const flyingEnemies = [

    {
        x: 600,
        y: 150,
        width: 50,
        height: 35,
        health: 2,
        speed: 1.2,
        direction: 1,
        shootTimer: 0
    },

    {
        x: 900,
        y: 220,
        width: 50,
        height: 35,
        health: 3,
        speed: 1.5,
        direction: -1,
        shootTimer: 0
    },

    {
        x: 1200,
        y: 130,
        width: 55,
        height: 40,
        health: 3,
        speed: 1.7,
        direction: 1,
        shootTimer: 0
    },

    {
        x: 1500,
        y: 250,
        width: 55,
        height: 40,
        health: 4,
        speed: 1.8,
        direction: -1,
        shootTimer: 0
    },

    {
        x: 1750,
        y: 170,
        width: 55,
        height: 40,
        health: 4,
        speed: 2,
        direction: 1,
        shootTimer: 0
    }
];


// ============================================================
// ENEMY BULLETS
// ============================================================

const enemyBullets = [];


// ============================================================
// FINAL BOSS
// ============================================================

const boss = {

    x: 1450,
    y: 490,

    width: 110,
    height: 150,

    health: 300,
    maxHealth: 300,

    shootTimer: 0,
    missileTimer: 0,

    active: false,
    defeated: false
};


// ============================================================
// BOSS BULLETS
// ============================================================

const bossBullets = [];


// ============================================================
// BOSS MISSILES
// ============================================================

const bossMissiles = [];


// ============================================================
// NOTIFICATION
// ============================================================

function showNotification(message, duration = 120) {

    notification = message;

    notificationTimer = duration;
}


function updateNotification() {

    if (notificationTimer > 0) {

        notificationTimer--;
    }
}


// ============================================================
// DRAW PLAYER
// ============================================================

function drawPlayer() {

    // Shield

    if (player.shield > 0) {

        ctx.strokeStyle = "cyan";

        ctx.lineWidth = 4;

        ctx.beginPath();

        ctx.arc(
            player.x + player.width / 2,
            player.y + player.height / 2,
            48,
            0,
            Math.PI * 2
        );

        ctx.stroke();

        ctx.lineWidth = 1;
    }


    // Legs

    ctx.fillStyle = "#222";

    ctx.fillRect(
        player.x + 5,
        player.y + 50,
        15,
        25
    );

    ctx.fillRect(
        player.x + 30,
        player.y + 50,
        15,
        25
    );


    // Boots

    ctx.fillStyle = "black";

    ctx.fillRect(
        player.x,
        player.y + 68,
        22,
        8
    );

    ctx.fillRect(
        player.x + 30,
        player.y + 68,
        22,
        8
    );


    // Body

    ctx.fillStyle = "#26351f";

    ctx.fillRect(
        player.x,
        player.y + 15,
        player.width,
        40
    );


    // Armor

    ctx.fillStyle = "#111";

    ctx.fillRect(
        player.x + 8,
        player.y + 22,
        34,
        25
    );


    // Armor plate

    ctx.fillStyle = "#555";

    ctx.fillRect(
        player.x + 17,
        player.y + 25,
        16,
        18
    );


    // Head

    ctx.fillStyle = "#c68642";

    ctx.fillRect(
        player.x + 12,
        player.y - 10,
        26,
        27
    );


    // Helmet

    ctx.fillStyle = "#182515";

    ctx.fillRect(
        player.x + 7,
        player.y - 17,
        36,
        10
    );

    ctx.fillRect(
        player.x + 12,
        player.y - 22,
        26,
        8
    );


    // Eyes

    ctx.fillStyle = "black";

    ctx.fillRect(
        player.x + 17,
        player.y - 1,
        4,
        4
    );

    ctx.fillRect(
        player.x + 29,
        player.y - 1,
        4,
        4
    );


    // Scarf

    ctx.fillStyle = "#111";

    ctx.fillRect(
        player.x + 10,
        player.y + 12,
        30,
        6
    );


    // Arms

    ctx.fillStyle = "#c68642";

    ctx.fillRect(
        player.x + 32,
        player.y + 18,
        20,
        8
    );

    ctx.fillRect(
        player.x + 32,
        player.y + 35,
        20,
        8
    );


    // Guns

    ctx.fillStyle = "#050505";

    ctx.fillRect(
        player.x + 45,
        player.y + 13,
        42,
        8
    );

    ctx.fillRect(
        player.x + 80,
        player.y + 15,
        18,
        5
    );

    ctx.fillRect(
        player.x + 45,
        player.y + 32,
        42,
        8
    );

    ctx.fillRect(
        player.x + 80,
        player.y + 34,
        18,
        5
    );
}


// ============================================================
// DRAW GROUND ENEMY
// ============================================================

function drawEnemy(enemy) {

    ctx.fillStyle = "#8b0000";

    ctx.fillRect(
        enemy.x,
        enemy.y,
        enemy.width,
        50
    );


    ctx.fillStyle = "#333";

    ctx.fillRect(
        enemy.x + 5,
        enemy.y + 10,
        35,
        25
    );


    ctx.fillStyle = "#5c2e00";

    ctx.fillRect(
        enemy.x + 8,
        enemy.y - 18,
        29,
        20
    );


    ctx.fillStyle = "#111";

    ctx.fillRect(
        enemy.x + 5,
        enemy.y - 22,
        35,
        8
    );


    ctx.fillStyle = "red";

    ctx.fillRect(
        enemy.x + 13,
        enemy.y - 10,
        5,
        5
    );

    ctx.fillRect(
        enemy.x + 27,
        enemy.y - 10,
        5,
        5
    );


    ctx.fillStyle = "#050505";

    ctx.fillRect(
        enemy.x - 30,
        enemy.y + 15,
        30,
        8
    );


    // Health

    ctx.fillStyle = "black";

    ctx.fillRect(
        enemy.x,
        enemy.y - 32,
        enemy.width,
        5
    );

    ctx.fillStyle = "red";

    ctx.fillRect(
        enemy.x,
        enemy.y - 32,
        enemy.width * (enemy.health / 6),
        5
    );
}


// ============================================================
// DRAW FLYING ENEMY
// ============================================================

function drawFlyingEnemy(enemy) {

    ctx.fillStyle = "#550000";

    ctx.beginPath();

    ctx.moveTo(
        enemy.x,
        enemy.y + 10
    );

    ctx.lineTo(
        enemy.x - 35,
        enemy.y - 25
    );

    ctx.lineTo(
        enemy.x + 5,
        enemy.y + 25
    );

    ctx.fill();


    ctx.beginPath();

    ctx.moveTo(
        enemy.x + enemy.width,
        enemy.y + 10
    );

    ctx.lineTo(
        enemy.x + enemy.width + 35,
        enemy.y - 25
    );

    ctx.lineTo(
        enemy.x + enemy.width - 5,
        enemy.y + 25
    );

    ctx.fill();


    ctx.fillStyle = "#651fff";

    ctx.fillRect(
        enemy.x,
        enemy.y,
        enemy.width,
        enemy.height
    );


    ctx.fillStyle = "#8b0000";

    ctx.fillRect(
        enemy.x + 12,
        enemy.y - 15,
        26,
        20
    );


    ctx.fillStyle = "yellow";

    ctx.fillRect(
        enemy.x + 16,
        enemy.y - 8,
        5,
        5
    );

    ctx.fillRect(
        enemy.x + 29,
        enemy.y - 8,
        5,
        5
    );
}


// ============================================================
// DRAW BOSS
// ============================================================

function drawBoss() {

    if (
        !boss.active ||
        boss.defeated
    ) {

        return;
    }


    // Legs

    ctx.fillStyle = "#111";

    ctx.fillRect(
        boss.x + 15,
        boss.y + 110,
        25,
        40
    );

    ctx.fillRect(
        boss.x + 65,
        boss.y + 110,
        25,
        40
    );


    // Body

    ctx.fillStyle = "#3a0000";

    ctx.fillRect(
        boss.x,
        boss.y + 20,
        boss.width,
        100
    );


    // Armor

    ctx.fillStyle = "#222";

    ctx.fillRect(
        boss.x + 10,
        boss.y + 30,
        90,
        65
    );


    ctx.fillStyle = "#770000";

    ctx.fillRect(
        boss.x + 35,
        boss.y + 40,
        40,
        45
    );


    // Head

    ctx.fillStyle = "#6b3a20";

    ctx.fillRect(
        boss.x + 20,
        boss.y - 25,
        70,
        50
    );


    // Helmet

    ctx.fillStyle = "#080808";

    ctx.fillRect(
        boss.x + 12,
        boss.y - 32,
        86,
        15
    );


    // Eyes

    ctx.fillStyle = "red";

    ctx.fillRect(
        boss.x + 32,
        boss.y - 5,
        10,
        8
    );

    ctx.fillRect(
        boss.x + 68,
        boss.y - 5,
        10,
        8
    );


    // Arms

    ctx.fillStyle = "#222";

    ctx.fillRect(
        boss.x - 30,
        boss.y + 35,
        30,
        20
    );

    ctx.fillRect(
        boss.x + boss.width,
        boss.y + 35,
        30,
        20
    );


    // Guns

    ctx.fillStyle = "#050505";

    ctx.fillRect(
        boss.x - 65,
        boss.y + 40,
        40,
        12
    );

    ctx.fillRect(
        boss.x + boss.width + 25,
        boss.y + 40,
        40,
        12
    );


    // Health bar

    ctx.fillStyle = "black";

    ctx.fillRect(
        boss.x - 20,
        boss.y - 55,
        boss.width + 40,
        12
    );

    ctx.fillStyle = "red";

    ctx.fillRect(
        boss.x - 20,
        boss.y - 55,
        (boss.width + 40) *
        (boss.health / boss.maxHealth),
        12
    );


    ctx.fillStyle = "white";

    ctx.font = "20px Arial";

    ctx.fillText(
        "DREAD COMMANDER",
        boss.x - 20,
        boss.y - 65
    );
}


// ============================================================
// PLAYER MOVEMENT
// ============================================================

function movePlayer() {

    if (
        gameOver ||
        gameWon ||
        levelComplete ||
        currentLevel !== 1
    ) {

        return;
    }


    if (
        keys["ArrowLeft"] ||
        keys["a"] ||
        keys["A"]
    ) {

        player.x -= player.speed;
    }


    if (
        keys["ArrowRight"] ||
        keys["d"] ||
        keys["D"]
    ) {

        player.x += player.speed;
    }


    player.velocityY += player.gravity;

    player.y += player.velocityY;


    if (player.y >= 580) {

        player.y = 580;

        player.velocityY = 0;

        player.isOnGround = true;
    }


    if (player.x < 0) {

        player.x = 0;
    }


    if (
        player.x + player.width >
        canvas.width
    ) {

        player.x =
            canvas.width -
            player.width;
    }
}


// ============================================================
// SHIELD
// ============================================================

function rechargeShield() {

    if (
        gameOver ||
        gameWon ||
        levelComplete ||
        currentLevel !== 1
    ) {

        return;
    }


    if (player.shieldDelay > 0) {

        player.shieldDelay--;

        return;
    }


    if (
        player.shield <
        player.maxShield
    ) {

        player.shield +=
            player.shieldRecharge;


        if (
            player.shield >
            player.maxShield
        ) {

            player.shield =
                player.maxShield;
        }
    }
}


// ============================================================
// DAMAGE PLAYER
// ============================================================

function damagePlayer(amount) {

    if (
        gameOver ||
        gameWon ||
        levelComplete
    ) {

        return;
    }


    if (player.shield > 0) {

        player.shield -= amount * 0.7;

        player.health -= amount * 0.3;

        player.shieldDelay = 120;

    } else {

        player.health -= amount;
    }


    if (player.shield < 0) {

        player.shield = 0;
    }


    if (player.health < 0) {

        player.health = 0;
    }
}


// ============================================================
// MOVE BULLETS
// ============================================================

function moveBullets() {

    if (levelComplete) {
        return;
    }

    for (
        let i = bullets.length - 1;
        i >= 0;
        i--
    ) {

        bullets[i].x += bullets[i].speed;


        if (
            bullets[i].x >
            canvas.width
        ) {

            bullets.splice(i, 1);
        }
    }
}


// ============================================================
// MOVE GRENADES
// ============================================================

function moveGrenades() {

    if (levelComplete) {
        return;
    }

    for (
        let i = grenades.length - 1;
        i >= 0;
        i--
    ) {

        const grenade = grenades[i];

        grenade.x += grenade.velocityX;

        grenade.y += grenade.velocityY;

        grenade.velocityY += grenade.gravity;

        grenade.timer--;


        if (grenade.y >= 580) {

            grenade.y = 580;

            grenade.velocityX = 0;

            grenade.velocityY = 0;
        }


        if (grenade.timer <= 0) {

            createExplosion(
                grenade.x,
                grenade.y
            );

            grenades.splice(i, 1);
        }
    }
}


// ============================================================
// DRAW GRENADES
// ============================================================

function drawGrenades() {

    grenades.forEach(grenade => {

        ctx.fillStyle = "#1d1d1d";

        ctx.beginPath();

        ctx.arc(
            grenade.x,
            grenade.y,
            7,
            0,
            Math.PI * 2
        );

        ctx.fill();


        ctx.fillStyle = "yellow";

        ctx.fillRect(
            grenade.x + 5,
            grenade.y - 5,
            5,
            3
        );
    });
}


// ============================================================
// EXPLOSION
// ============================================================

function createExplosion(x, y) {

    explosions.push({

        x: x,
        y: y,

        radius: 10,
        maxRadius: 80,

        life: 20
    });


    enemies.forEach(enemy => {

        const distance =
            Math.abs(enemy.x - x);

        if (distance < 120) {

            enemy.health -= 4;
        }
    });


    flyingEnemies.forEach(enemy => {

        const distance =
            Math.abs(enemy.x - x) +
            Math.abs(enemy.y - y);

        if (distance < 150) {

            enemy.health -= 4;
        }
    });


    if (
        boss.active &&
        !boss.defeated
    ) {

        const distance =
            Math.abs(boss.x - x) +
            Math.abs(boss.y - y);

        if (distance < 180) {

            boss.health -= 20;
        }
    }


    for (
        let i = enemies.length - 1;
        i >= 0;
        i--
    ) {

        if (enemies[i].health <= 0) {

            enemies.splice(i, 1);
        }
    }


    for (
        let i = flyingEnemies.length - 1;
        i >= 0;
        i--
    ) {

        if (flyingEnemies[i].health <= 0) {

            flyingEnemies.splice(i, 1);
        }
    }
}


// ============================================================
// UPDATE EXPLOSIONS
// ============================================================

function updateExplosions() {

    for (
        let i = explosions.length - 1;
        i >= 0;
        i--
    ) {

        explosions[i].radius += 4;

        explosions[i].life--;


        if (explosions[i].life <= 0) {

            explosions.splice(i, 1);
        }
    }
}


// ============================================================
// DRAW EXPLOSIONS
// ============================================================

function drawExplosions() {

    explosions.forEach(explosion => {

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
// MOVE GROUND ENEMIES
// ============================================================

function moveEnemies() {

    if (
        gameOver ||
        gameWon ||
        levelComplete ||
        currentLevel !== 1
    ) {

        return;
    }


    enemies.forEach(enemy => {

        if (enemy.x > player.x + 50) {

            enemy.x -= enemy.speed;

        } else if (
            enemy.x <
            player.x - 50
        ) {

            enemy.x += enemy.speed;
        }
    });
}


// ============================================================
// MOVE FLYING ENEMIES
// ============================================================

function moveFlyingEnemies() {

    if (
        gameOver ||
        gameWon ||
        levelComplete ||
        currentLevel !== 1
    ) {

        return;
    }


    flyingEnemies.forEach(enemy => {

        enemy.x -= enemy.speed;

        enemy.y +=
            enemy.direction * 1.5;


        if (enemy.y <= 70) {

            enemy.direction = 1;
        }


        if (enemy.y >= 280) {

            enemy.direction = -1;
        }


        if (enemy.x < -100) {

            enemy.x =
                canvas.width + 100;

            enemy.y =
                80 +
                Math.random() * 180;
        }


        enemy.shootTimer++;


        if (enemy.shootTimer > 130) {

            enemyShoot(enemy);

            enemy.shootTimer = 0;
        }
    });
}


// ============================================================
// ENEMY SHOOT
// ============================================================

function enemyShoot(enemy) {

    enemyBullets.push({

        x:
            enemy.x +
            enemy.width / 2,

        y:
            enemy.y +
            enemy.height,

        width: 7,
        height: 14,

        speed: 4
    });
}


// ============================================================
// MOVE ENEMY BULLETS
// ============================================================

function moveEnemyBullets() {

    if (levelComplete) {
        return;
    }

    for (
        let i = enemyBullets.length - 1;
        i >= 0;
        i--
    ) {

        enemyBullets[i].y +=
            enemyBullets[i].speed;


        if (
            enemyBullets[i].y >
            canvas.height
        ) {

            enemyBullets.splice(i, 1);
        }
    }
}


// ============================================================
// ACTIVATE BOSS
// ============================================================

function activateBoss() {

    if (
        currentLevel !== 1 ||
        boss.active ||
        boss.defeated ||
        levelComplete
    ) {

        return;
    }


    if (
        enemies.length === 0 &&
        flyingEnemies.length === 0
    ) {

        boss.active = true;

        showNotification(
            "⚠ FINAL BOSS APPROACHING ⚠",
            180
        );
    }
}


// ============================================================
// MOVE BOSS
// ============================================================

function moveBoss() {

    if (
        !boss.active ||
        boss.defeated ||
        gameOver ||
        gameWon ||
        levelComplete ||
        currentLevel !== 1
    ) {

        return;
    }


    // Boss does not move

    boss.x = 1450;


    boss.shootTimer++;


    if (boss.shootTimer > 80) {

        bossShoot();

        boss.shootTimer = 0;
    }


    boss.missileTimer++;


    if (boss.missileTimer > 200) {

        bossMissile();

        boss.missileTimer = 0;
    }


    // Boss defeated

    if (boss.health <= 0) {

        boss.health = 0;

        boss.defeated = true;

        boss.active = false;

        // SHOW CONGRATULATIONS

        startLevel2();
    }
}


// ============================================================
// LEVEL COMPLETE SCREEN
// ============================================================

function startLevel2() {

    if (
        level2Started ||
        levelComplete
    ) {

        return;
    }


    console.log("================================");
    console.log("BOSS DEFEATED");
    console.log("jeet gy👌🎆😎");
    console.log("================================");


    // Show congratulations

    levelComplete = true;

    gameOver = false;

    gameWon = false;


    // Clear attacks

    bullets.length = 0;

    grenades.length = 0;

    enemyBullets.length = 0;

    bossBullets.length = 0;

    bossMissiles.length = 0;

    explosions.length = 0;
}


// ============================================================
// CONTINUE TO LEVEL 2
// ============================================================

function continueToLevel2() {

    if (
        !levelComplete ||
        level2Started
    ) {

        return;
    }


    console.log("================================");
    console.log("STARTING LEVEL 2...");
    console.log("================================");


    levelComplete = false;

    currentLevel = 2;

    level2Started = true;

    gameOver = false;

    gameWon = false;


    // Reset player

    player.x = 100;

    player.y = 300;

    player.velocityY = 0;

    player.health =
        player.maxHealth;

    player.shield =
        player.maxShield;

    player.shieldDelay = 0;


    // Clear Level 1 objects

    bullets.length = 0;

    grenades.length = 0;

    enemyBullets.length = 0;

    bossBullets.length = 0;

    bossMissiles.length = 0;

    explosions.length = 0;


    // Start Level 2

    if (
        typeof startSpaceLevel ===
        "function"
    ) {

        startSpaceLevel();

        level2Active = true;

        console.log(
            "LEVEL 2 ACTIVE"
        );

    } else {

        console.error(
            "ERROR: startSpaceLevel() NOT FOUND"
        );
    }
}


// ============================================================
// BOSS SHOOT
// ============================================================

function bossShoot() {

    bossBullets.push({

        x: boss.x,

        y: boss.y + 50,

        width: 12,
        height: 7,

        speed: 6
    });


    bossBullets.push({

        x: boss.x,

        y: boss.y + 80,

        width: 12,
        height: 7,

        speed: 6
    });
}


// ============================================================
// BOSS MISSILE
// ============================================================

function bossMissile() {

    bossMissiles.push({

        x: boss.x,

        y: boss.y + 70,

        width: 15,
        height: 30,

        speed: 4
    });
}


// ============================================================
// MOVE BOSS BULLETS
// ============================================================

function moveBossBullets() {

    if (levelComplete) {
        return;
    }

    for (
        let i = bossBullets.length - 1;
        i >= 0;
        i--
    ) {

        bossBullets[i].x -=
            bossBullets[i].speed;


        if (bossBullets[i].x < 0) {

            bossBullets.splice(i, 1);
        }
    }
}


// ============================================================
// MOVE MISSILES
// ============================================================

function moveBossMissiles() {

    if (levelComplete) {
        return;
    }

    for (
        let i = bossMissiles.length - 1;
        i >= 0;
        i--
    ) {

        bossMissiles[i].x -=
            bossMissiles[i].speed;


        if (bossMissiles[i].x < 0) {

            bossMissiles.splice(i, 1);
        }
    }
}


// ============================================================
// BULLET VS ENEMY
// ============================================================

function bulletEnemyCollision() {

    if (levelComplete) {
        return;
    }

    for (
        let i = bullets.length - 1;
        i >= 0;
        i--
    ) {

        for (
            let j = enemies.length - 1;
            j >= 0;
            j--
        ) {

            if (
                collision(
                    bullets[i],
                    enemies[j]
                )
            ) {

                enemies[j].health--;

                bullets.splice(i, 1);


                if (enemies[j].health <= 0) {

                    enemies.splice(j, 1);
                }

                break;
            }
        }
    }
}


// ============================================================
// BULLET VS FLYING ENEMY
// ============================================================

function bulletFlyingEnemyCollision() {

    if (levelComplete) {
        return;
    }

    for (
        let i = bullets.length - 1;
        i >= 0;
        i--
    ) {

        for (
            let j = flyingEnemies.length - 1;
            j >= 0;
            j--
        ) {

            if (
                collision(
                    bullets[i],
                    flyingEnemies[j]
                )
            ) {

                flyingEnemies[j].health--;

                bullets.splice(i, 1);


                if (
                    flyingEnemies[j].health <= 0
                ) {

                    flyingEnemies.splice(j, 1);
                }

                break;
            }
        }
    }
}


// ============================================================
// BULLET VS BOSS
// ============================================================

function bulletBossCollision() {

    if (
        !boss.active ||
        boss.defeated ||
        levelComplete
    ) {

        return;
    }


    for (
        let i = bullets.length - 1;
        i >= 0;
        i--
    ) {

        if (
            collision(
                bullets[i],
                boss
            )
        ) {

            boss.health--;

            bullets.splice(i);
        }
    }
}


// ============================================================
// ENEMY BULLET VS PLAYER
// ============================================================

function enemyBulletPlayerCollision() {

    if (levelComplete) {
        return;
    }

    for (
        let i = enemyBullets.length - 1;
        i >= 0;
        i--
    ) {

        if (
            collision(
                enemyBullets[i],
                player
            )
        ) {

            damagePlayer(10);

            enemyBullets.splice(i, 1);
        }
    }
}


// ============================================================
// BOSS BULLET VS PLAYER
// ============================================================

function bossBulletPlayerCollision() {

    if (levelComplete) {
        return;
    }

    for (
        let i = bossBullets.length - 1;
        i >= 0;
        i--
    ) {

        if (
            collision(
                bossBullets[i],
                player
            )
        ) {

            damagePlayer(12);

            bossBullets.splice(i, 1);
        }
    }
}


// ============================================================
// MISSILE VS PLAYER
// ============================================================

function missilePlayerCollision() {

    if (levelComplete) {
        return;
    }

    for (
        let i = bossMissiles.length - 1;
        i >= 0;
        i--
    ) {

        if (
            collision(
                bossMissiles[i],
                player
            )
        ) {

            damagePlayer(20);

            bossMissiles.splice(i, 1);
        }
    }
}


// ============================================================
// ENEMY VS PLAYER
// ============================================================

function enemyPlayerCollision() {

    if (levelComplete) {
        return;
    }

    enemies.forEach(enemy => {

        if (
            collision(
                player,
                enemy
            )
        ) {

            damagePlayer(1);
        }
    });
}


// ============================================================
// PLAYER DEATH
// ============================================================

function checkPlayerDeath() {

    if (
        player.health <= 0 &&
        !gameWon &&
        !levelComplete
    ) {

        player.health = 0;

        gameOver = true;
    }
}


// ============================================================
// COLLISION
// ============================================================

function collision(a, b) {

    return (

        a.x <
        b.x + b.width &&

        a.x + a.width >
        b.x &&

        a.y <
        b.y + b.height &&

        a.y + a.height >
        b.y
    );
}


// ============================================================
// DRAW BULLETS
// ============================================================

function drawBullets() {

    bullets.forEach(bullet => {

        ctx.fillStyle = "yellow";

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

function drawEnemyBullets() {

    enemyBullets.forEach(bullet => {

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
// DRAW BOSS BULLETS
// ============================================================

function drawBossBullets() {

    bossBullets.forEach(bullet => {

        ctx.fillStyle = "orange";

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

function drawBossMissiles() {

    bossMissiles.forEach(missile => {

        ctx.fillStyle = "red";

        ctx.fillRect(
            missile.x,
            missile.y,
            missile.width,
            missile.height
        );


        ctx.fillStyle = "orange";

        ctx.fillRect(
            missile.x + 3,
            missile.y + missile.height,
            9,
            10
        );
    });
}


// ============================================================
// BACKGROUND
// ============================================================

function drawBackground() {

    ctx.fillStyle = "#080808";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    // Moon

    ctx.fillStyle = "#777";

    ctx.beginPath();

    ctx.arc(
        1100,
        90,
        45,
        0,
        Math.PI * 2
    );

    ctx.fill();


    // Mountains

    ctx.fillStyle = "#181818";

    ctx.beginPath();

    ctx.moveTo(0, 500);

    ctx.lineTo(200, 300);

    ctx.lineTo(400, 500);

    ctx.lineTo(650, 280);

    ctx.lineTo(900, 500);

    ctx.lineTo(1150, 300);

    ctx.lineTo(1400, 500);

    ctx.lineTo(1600, 280);

    ctx.lineTo(1600, 700);

    ctx.lineTo(0, 700);

    ctx.fill();


    // Ground

    ctx.fillStyle = "#222";

    ctx.fillRect(
        0,
        640,
        canvas.width,
        60
    );


    // Fire

    ctx.fillStyle = "red";

    ctx.fillRect(280, 610, 20, 30);
    ctx.fillRect(700, 615, 20, 25);
    ctx.fillRect(1100, 610, 20, 30);
    ctx.fillRect(1400, 610, 20, 30);


    ctx.fillStyle = "orange";

    ctx.fillRect(290, 600, 15, 40);
    ctx.fillRect(705, 600, 10, 40);
    ctx.fillRect(1105, 595, 12, 45);
    ctx.fillRect(1405, 595, 12, 45);
}


// ============================================================
// HEALTH UI
// ============================================================

function drawHealth() {

    ctx.font = "20px Arial";


    ctx.fillStyle = "white";

    ctx.fillText(
        "HEALTH",
        20,
        30
    );


    ctx.fillStyle = "#222";

    ctx.fillRect(
        20,
        40,
        220,
        15
    );


    ctx.fillStyle = "red";

    ctx.fillRect(
        20,
        40,
        220 *
        (
            player.health /
            player.maxHealth
        ),
        15
    );


    ctx.fillStyle = "white";

    ctx.fillText(
        "SHIELD",
        20,
        85
    );


    ctx.fillStyle = "#222";

    ctx.fillRect(
        20,
        95,
        220,
        15
    );


    ctx.fillStyle = "cyan";

    ctx.fillRect(
        20,
        95,
        220 *
        (
            player.shield /
            player.maxShield
        ),
        15
    );
}


// ============================================================
// CONTROLS
// ============================================================

function drawControls() {

    ctx.fillStyle = "white";

    ctx.font = "18px Arial";


    ctx.fillText(
        "F = TWO GUNS",
        20,
        145
    );


    ctx.fillText(
        "G = GRENADE",
        20,
        170
    );


    ctx.fillText(
        "SPACE = JUMP",
        20,
        195
    );


    ctx.fillText(
        "R = RESTART",
        20,
        220
    );
}


// ============================================================
// LEVEL
// ============================================================

function drawLevel() {

    ctx.fillStyle = "white";

    ctx.font = "22px Arial";

    ctx.fillText(
        "LEVEL " + currentLevel,
        canvas.width - 130,
        30
    );
}


// ============================================================
// BOSS WARNING
// ============================================================

function drawBossWarning() {

    if (
        boss.active &&
        !boss.defeated &&
        !gameOver &&
        !levelComplete
    ) {

        ctx.fillStyle = "red";

        ctx.font = "28px Arial";

        ctx.textAlign = "center";

        ctx.fillText(
            "⚠ DREAD COMMANDER ⚠",
            canvas.width / 2,
            40
        );

        ctx.textAlign = "left";
    }
}


// ============================================================
// NOTIFICATION
// ============================================================

function drawNotification() {

    if (
        notificationTimer <= 0 ||
        levelComplete
    ) {

        return;
    }


    ctx.textAlign = "center";


    ctx.fillStyle =
        "rgba(0,0,0,0.75)";

    ctx.fillRect(
        canvas.width / 2 - 300,
        70,
        600,
        60
    );


    ctx.strokeStyle = "red";

    ctx.lineWidth = 3;

    ctx.strokeRect(
        canvas.width / 2 - 300,
        70,
        600,
        60
    );


    ctx.fillStyle = "red";

    ctx.font = "28px Arial";

    ctx.fillText(
        notification,
        canvas.width / 2,
        108
    );


    ctx.lineWidth = 1;

    ctx.textAlign = "left";
}


// ============================================================
// LEVEL COMPLETE SCREEN
// ============================================================

function drawLevelComplete() {

    if (!levelComplete) {

        return;
    }


    // Dark overlay

    ctx.fillStyle =
        "rgba(0,0,0,0.88)";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    ctx.textAlign = "center";


    // Congratulations

    ctx.fillStyle = "lime";

    ctx.font = "70px Arial";

    ctx.fillText(
        "🎉 CONGRATULATIONS! 🎉",
        canvas.width / 2,
        210
    );


    // Level complete

    ctx.fillStyle = "yellow";

    ctx.font = "45px Arial";

    ctx.fillText(
        "LEVEL 1 COMPLETE",
        canvas.width / 2,
        290
    );


    // Boss defeated

    ctx.fillStyle = "white";

    ctx.font = "28px Arial";

    ctx.fillText(
        "DREAD COMMANDER DEFEATED!",
        canvas.width / 2,
        350
    );


    // Next level

    ctx.fillStyle = "cyan";

    ctx.font = "36px Arial";

    ctx.fillText(
        "🚀 NEXT LEVEL UNLOCKED 🚀",
        canvas.width / 2,
        425
    );


    // Enter instruction

    ctx.fillStyle = "white";

    ctx.font = "28px Arial";

    ctx.fillText(
        "PRESS ENTER TO CONTINUE",
        canvas.width / 2,
        495
    );


    // Restart instruction

    ctx.fillStyle = "#aaa";

    ctx.font = "20px Arial";

    ctx.fillText(
        "Press R to restart the game",
        canvas.width / 2,
        545
    );


    ctx.textAlign = "left";
}


// ============================================================
// GAME OVER
// ============================================================

function drawGameOver() {

    if (!gameOver) {

        return;
    }


    ctx.fillStyle =
        "rgba(0,0,0,0.8)";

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
        "GAME OVER",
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
// VICTORY
// ============================================================

function drawVictory() {

    if (!gameWon) {

        return;
    }


    ctx.fillStyle =
        "rgba(0,0,0,0.8)";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    ctx.textAlign = "center";


    ctx.fillStyle = "yellow";

    ctx.font = "60px Arial";

    ctx.fillText(
        "MISSION COMPLETE!",
        canvas.width / 2,
        300
    );


    ctx.fillStyle = "white";

    ctx.font = "30px Arial";

    ctx.fillText(
        "MISSION COMPLETE",
        canvas.width / 2,
        360
    );


    ctx.font = "24px Arial";

    ctx.fillText(
        "Press R to play again",
        canvas.width / 2,
        420
    );


    ctx.textAlign = "left";
}


// ============================================================
// LEVEL 1 GAME LOOP
// ============================================================

function level1GameLoop() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    drawBackground();


    // ========================================================
    // UPDATE GAME
    // ========================================================

    if (!levelComplete) {

        movePlayer();

        moveBullets();

        moveGrenades();

        moveEnemies();

        moveFlyingEnemies();

        moveEnemyBullets();

        moveBoss();

        moveBossBullets();

        moveBossMissiles();

        rechargeShield();

        updateExplosions();

        updateNotification();


        // ====================================================
        // COLLISIONS
        // ====================================================

        bulletEnemyCollision();

        bulletFlyingEnemyCollision();

        bulletBossCollision();

        enemyBulletPlayerCollision();

        bossBulletPlayerCollision();

        missilePlayerCollision();

        enemyPlayerCollision();


        activateBoss();

        checkPlayerDeath();

    }


    // ========================================================
    // DRAW
    // ========================================================

    drawPlayer();


    enemies.forEach(enemy => {

        drawEnemy(enemy);

    });


    flyingEnemies.forEach(enemy => {

        drawFlyingEnemy(enemy);

    });


    drawBoss();

    drawBullets();

    drawEnemyBullets();

    drawBossBullets();

    drawBossMissiles();

    drawGrenades();

    drawExplosions();

    drawHealth();

    drawControls();

    drawLevel();

    drawBossWarning();

    drawNotification();

    drawGameOver();

    drawVictory();

    // Congratulations screen must be LAST

    drawLevelComplete();
}


// ============================================================
// MAIN GAME LOOP
// ============================================================

function gameLoop() {

    // ========================================================
    // LEVEL 2
    // ========================================================

    if (currentLevel === 2) {

        if (
            typeof level2GameLoop ===
            "function"
        ) {

            level2GameLoop();

        } else {

            ctx.clearRect(
                0,
                0,
                canvas.width,
                canvas.height
            );


            ctx.fillStyle = "black";

            ctx.fillRect(
                0,
                0,
                canvas.width,
                canvas.height
            );


            ctx.fillStyle = "cyan";

            ctx.font = "40px Arial";

            ctx.textAlign = "center";

            ctx.fillText(
                "🚀 LEVEL 2",
                canvas.width / 2,
                280
            );


            ctx.fillStyle = "white";

            ctx.font = "24px Arial";

            ctx.fillText(
                "SPACESHIP BATTLE",
                canvas.width / 2,
                330
            );


            ctx.font = "18px Arial";

            ctx.fillText(
                "LEVEL 2 FUNCTION NOT FOUND",
                canvas.width / 2,
                370
            );


            ctx.font = "16px Arial";

            ctx.fillText(
                "Check browser console",
                canvas.width / 2,
                400
            );


            ctx.textAlign = "left";
        }


        requestAnimationFrame(gameLoop);

        return;
    }


    // ========================================================
    // LEVEL 1
    // ========================================================

    level1GameLoop();


    requestAnimationFrame(gameLoop);
}


// ============================================================
// START GAME
// ============================================================

console.log("LEVEL 1 GAME LOADED");

gameLoop();