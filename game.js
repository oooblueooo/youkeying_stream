const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let score = 0;
let timeLeft = 60;

const scoreText = document.getElementById("score");
const timeText = document.getElementById("time");

// 图片
const playerImg = new Image();
playerImg.src = "img/yukeying.png";

const macaronImg = new Image();
macaronImg.src = "img/macaron.png";

const crownImg = new Image();
crownImg.src = "img/crown.png";

const danmuImg = new Image();
danmuImg.src = "img/danmu.png";

const tntImg = new Image();
tntImg.src = "img/tnt.png";


// 主角
const player = {
    x: canvas.width / 2 - 25,
    y: canvas.height - 90,
    width: 50,
    height: 50,
    speed: 7
};


// 掉落物
let items = [];


// 生成掉落物
function spawnItem() {

    let r = Math.random();

    let item = {
        x: Math.random() * (canvas.width - 32),
        y: -32,
        width: 32,
        height: 32,
        speed: 3 + Math.random() * 2
    };

    if (r < 0.4) {
        item.type = "macaron";
        item.score = 1;
        item.img = macaronImg;
    }
    else if (r < 0.7) {
        item.type = "crown";
        item.score = 5;
        item.img = crownImg;
    }
    else if (r < 0.9) {
        item.type = "danmu";
        item.score = -5;
        item.img = danmuImg;
    }
    else {
        item.type = "tnt";
        item.score = -10;
        item.img = tntImg;
    }

    items.push(item);
}


// 碰撞检测
function collide(a, b) {

    return a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y;
}


// 左右移动
let moveLeft = false;
let moveRight = false;

document.addEventListener("keydown", e => {

    if (e.key === "ArrowLeft") moveLeft = true;
    if (e.key === "ArrowRight") moveRight = true;

});

document.addEventListener("keyup", e => {

    if (e.key === "ArrowLeft") moveLeft = false;
    if (e.key === "ArrowRight") moveRight = false;

});


// 手机触摸
canvas.addEventListener("touchstart", e => {

    let x = e.touches[0].clientX;

    if (x < canvas.width / 2) {
        moveLeft = true;
        moveRight = false;
    }
    else {
        moveRight = true;
        moveLeft = false;
    }

});

canvas.addEventListener("touchend", () => {

    moveLeft = false;
    moveRight = false;

});



function update() {

    if (moveLeft) player.x -= player.speed;

    if (moveRight) player.x += player.speed;

    if (player.x < 0) player.x = 0;

    if (player.x > canvas.width - player.width)
        player.x = canvas.width - player.width;


    for (let i = items.length - 1; i >= 0; i--) {

        items[i].y += items[i].speed;

        if (collide(player, items[i])) {

            score += items[i].score;

            scoreText.innerText = score;

            items.splice(i, 1);
        }
        else if (items[i].y > canvas.height) {

            items.splice(i, 1);

        }

    }

}


function draw() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 主角
    ctx.drawImage(
        playerImg,
        player.x,
        player.y,
        player.width,
        player.height
    );


    // 掉落物
    for (let item of items) {

        ctx.drawImage(
            item.img,
            item.x,
            item.y,
            item.width,
            item.height
        );

    }

}


function gameLoop() {

    update();

    draw();

    requestAnimationFrame(gameLoop);

}


// 每0.7秒生成一个物品
setInterval(spawnItem, 700);


// 倒计时
let timer = setInterval(() => {

    timeLeft--;

    timeText.innerText = timeLeft;

    if (timeLeft <= 0) {

        clearInterval(timer);

        alert("直播结束！\n最终得分：" + score);

        location.reload();

    }

}, 1000);


gameLoop();