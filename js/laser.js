let lasers = [];

export function drawLasers(ctx) {
    lasers.forEach(laser => {
        // Draw laser base
        ctx.save();
        ctx.translate(laser.x, laser.y);
        ctx.rotate(laser.angle);
        ctx.fillStyle = 'gray';
        ctx.fillRect(-15, -15, 30, 30);
        ctx.restore();

        // Draw laser beam
        if (laser.isOn && laser.beamLength > 0) {
            ctx.beginPath();
            ctx.moveTo(laser.x, laser.y);
            let endX = laser.x + Math.cos(laser.angle) * laser.beamLength;
            let endY = laser.y + Math.sin(laser.angle) * laser.beamLength;
            ctx.lineTo(endX, endY);
            ctx.strokeStyle = 'rgba(255, 0, 0, 0.7)';
            ctx.lineWidth = 6;
            ctx.stroke();
        }
    });
}

// set the laser width as a global
let laserWidth = 50;

export function updateLasers(canvasWidth) {
    lasers.forEach(laser => {
        if (laser.isOn) {
            laser.beamLength += laserWidth;  // Laser travels at 20 pixels per frame
            if (laser.beamLength > canvasWidth) {
                laser.isOn = false;
                laser.beamLength = 0;
            }
        } else if (Math.random() < 0.02) {  // 2% chance to start firing each frame
            laser.isOn = true;
            laser.beamLength = 0;
        }
        if (Math.random() < 0.01) {  // 1% chance to change angle each frame
            laser.angle += (Math.random() - 0.5) * Math.PI / 4;  // Rotate up to 45 degrees
        }
    });
}

export function resetLasers(level, canvasWidth, canvasHeight) {
    lasers = [];
    for (let i = 0; i < level + 1; i++) {
        lasers.push({ 
            x: Math.random() * (canvasWidth - 200) + 200, 
            y: Math.random() * canvasHeight,
            angle: Math.random() * Math.PI * 2,
            isOn: false,
            beamLength: 0
        });
    }
}

export function getLasers() {
    return lasers;
}