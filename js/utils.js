import { getMoosePosition } from './moose.js';
import { getLasers } from './laser.js';

const canvas = document.getElementById('gameCanvas');

export function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

export function checkCollision() {
    const moose = getMoosePosition();
    const lasers = getLasers();
    return lasers.some(laser => {
        if (!laser.isOn || laser.beamLength === 0) return false;
        let dx = moose.x + moose.width / 2 - laser.x;
        let dy = moose.y + moose.height / 2 - laser.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        let angle = Math.atan2(dy, dx);
        let angleDiff = Math.abs(angle - laser.angle);
        return distance < laser.beamLength && angleDiff < 0.1;
    });
}