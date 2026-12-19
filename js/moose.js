let moose;
const mooseImg = new Image();
mooseImg.src = 'moose.png';

export function drawMoose(ctx) {
    ctx.drawImage(mooseImg, moose.x, moose.y, moose.width, moose.height);
}

export function resetMoose(canvasWidth, canvasHeight) {
    moose = {
        x: 50,
        y: canvasHeight / 2,
        width: canvasWidth * 0.05,
        height: canvasWidth * 0.05
    };
}

export function moveMoose(direction, canvasWidth, canvasHeight) {
    switch(direction) {
        case 'ArrowUp':
            if (moose.y > 0) moose.y -= canvasHeight * 0.02;
            break;
        case 'ArrowDown':
            if (moose.y < canvasHeight - moose.height) moose.y += canvasHeight * 0.02;
            break;
        case 'ArrowRight':
            if (moose.x < canvasWidth - moose.width) moose.x += canvasWidth * 0.02;
            break;
        case 'ArrowLeft':
            if (moose.x > 0) moose.x -= canvasWidth * 0.02;
            break;
        case 'checkAdvance':
            return moose.x > canvasWidth - 2*moose.width;
    }
    return false;
}

export function handleKeyPress(e) {
    moveMoose(e.key, window.innerWidth, window.innerHeight);
}

export function getMoosePosition() {
    return { x: moose.x, y: moose.y, width: moose.width, height: moose.height };
}