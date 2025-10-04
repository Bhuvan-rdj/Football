class PenaltyGame {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.score = 0;
        this.shots = 0;
        this.gameState = 'ready'; // ready, shooting, result
        this.shotDirection = 'center';
        this.power = 50;
        this.goalkeeperPosition = 'center';
        this.ballPosition = { x: 100, y: 250 };
        this.goalkeeperPosition = { x: 650, y: 200 };
        this.goalPosition = { x: 600, y: 150, width: 200, height: 200 };
        
        this.initializeElements();
        this.setupEventListeners();
        this.gameLoop();
    }
    
    initializeElements() {
        this.scoreElement = document.getElementById('score');
        this.shotsElement = document.getElementById('shots');
        this.powerSlider = document.getElementById('powerSlider');
        this.powerValue = document.getElementById('powerValue');
        this.shootLeftBtn = document.getElementById('shootLeft');
        this.shootCenterBtn = document.getElementById('shootCenter');
        this.shootRightBtn = document.getElementById('shootRight');
        this.resetBtn = document.getElementById('resetGame');
    }
    
    setupEventListeners() {
        // Power slider
        this.powerSlider.addEventListener('input', (e) => {
            this.power = parseInt(e.target.value);
            this.powerValue.textContent = this.power + '%';
        });
        
        // Direction buttons
        this.shootLeftBtn.addEventListener('click', () => {
            this.shotDirection = 'left';
            this.shoot();
        });
        
        this.shootCenterBtn.addEventListener('click', () => {
            this.shotDirection = 'center';
            this.shoot();
        });
        
        this.shootRightBtn.addEventListener('click', () => {
            this.shotDirection = 'right';
            this.shoot();
        });
        
        // Reset button
        this.resetBtn.addEventListener('click', () => {
            this.resetGame();
        });
    }
    
    shoot() {
        if (this.gameState !== 'ready') return;
        
        this.gameState = 'shooting';
        this.shots++;
        this.shotsElement.textContent = this.shots;
        
        // Random goalkeeper AI - chooses left, right, or center
        const goalkeeperChoices = ['left', 'center', 'right'];
        this.goalkeeperPosition = goalkeeperChoices[Math.floor(Math.random() * goalkeeperChoices.length)];
        
        // Determine if shot is successful
        const isGoal = this.determineGoal();
        
        if (isGoal) {
            this.score++;
            this.scoreElement.textContent = this.score;
        }
        
        // Animate the shot
        this.animateShot(isGoal);
    }
    
    determineGoal() {
        // If goalkeeper and shot are in same direction, it's a save
        if (this.goalkeeperPosition === this.shotDirection) {
            return false;
        }
        
        // Higher power increases chance of scoring even if goalkeeper is close
        const powerBonus = this.power / 100;
        const randomFactor = Math.random();
        
        // Base success rate with power bonus
        return randomFactor < (0.7 + powerBonus * 0.2);
    }
    
    animateShot(isGoal) {
        const startX = this.ballPosition.x;
        const startY = this.ballPosition.y;
        
        // Calculate target position based on shot direction
        let targetX, targetY;
        switch (this.shotDirection) {
            case 'left':
                targetX = this.goalPosition.x + 50;
                targetY = this.goalPosition.y + 100;
                break;
            case 'center':
                targetX = this.goalPosition.x + 100;
                targetY = this.goalPosition.y + 100;
                break;
            case 'right':
                targetX = this.goalPosition.x + 150;
                targetY = this.goalPosition.y + 100;
                break;
        }
        
        // If not a goal, ball might be saved
        if (!isGoal) {
            targetY = this.goalPosition.y + 50; // Lower trajectory for saves
        }
        
        // Animate ball movement
        const duration = 1000; // 1 second
        const startTime = Date.now();
        
        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function for smooth animation
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            
            this.ballPosition.x = startX + (targetX - startX) * easeProgress;
            this.ballPosition.y = startY + (targetY - startY) * easeProgress;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                // Animation complete
                setTimeout(() => {
                    this.gameState = 'ready';
                    this.resetBallPosition();
                }, 1000);
            }
        };
        
        animate();
    }
    
    resetBallPosition() {
        this.ballPosition = { x: 100, y: 250 };
    }
    
    resetGame() {
        this.score = 0;
        this.shots = 0;
        this.gameState = 'ready';
        this.shotDirection = 'center';
        this.power = 50;
        this.powerSlider.value = 50;
        this.powerValue.textContent = '50%';
        this.scoreElement.textContent = '0';
        this.shotsElement.textContent = '0';
        this.resetBallPosition();
    }
    
    draw() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw field background
        this.drawField();
        
        // Draw goal
        this.drawGoal();
        
        // Draw goalkeeper
        this.drawGoalkeeper();
        
        // Draw ball
        this.drawBall();
        
        // Draw power indicator
        this.drawPowerIndicator();
    }
    
    drawField() {
        // Field background
        this.ctx.fillStyle = '#4CAF50';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Field lines
        this.ctx.strokeStyle = '#FFFFFF';
        this.ctx.lineWidth = 3;
        
        // Center line
        this.ctx.beginPath();
        this.ctx.moveTo(this.canvas.width / 2, 0);
        this.ctx.lineTo(this.canvas.width / 2, this.canvas.height);
        this.ctx.stroke();
        
        // Center circle
        this.ctx.beginPath();
        this.ctx.arc(this.canvas.width / 2, this.canvas.height / 2, 50, 0, 2 * Math.PI);
        this.ctx.stroke();
        
        // Penalty area
        this.ctx.beginPath();
        this.ctx.rect(500, 100, 200, 300);
        this.ctx.stroke();
    }
    
    drawGoal() {
        // Goal posts
        this.ctx.strokeStyle = '#FFFFFF';
        this.ctx.lineWidth = 8;
        
        // Left post
        this.ctx.beginPath();
        this.ctx.moveTo(this.goalPosition.x, this.goalPosition.y);
        this.ctx.lineTo(this.goalPosition.x, this.goalPosition.y + this.goalPosition.height);
        this.ctx.stroke();
        
        // Right post
        this.ctx.beginPath();
        this.ctx.moveTo(this.goalPosition.x + this.goalPosition.width, this.goalPosition.y);
        this.ctx.lineTo(this.goalPosition.x + this.goalPosition.width, this.goalPosition.y + this.goalPosition.height);
        this.ctx.stroke();
        
        // Crossbar
        this.ctx.beginPath();
        this.ctx.moveTo(this.goalPosition.x, this.goalPosition.y);
        this.ctx.lineTo(this.goalPosition.x + this.goalPosition.width, this.goalPosition.y);
        this.ctx.stroke();
        
        // Goal net
        this.ctx.strokeStyle = '#CCCCCC';
        this.ctx.lineWidth = 1;
        for (let i = 0; i < 10; i++) {
            const x = this.goalPosition.x + (this.goalPosition.width / 10) * i;
            this.ctx.beginPath();
            this.ctx.moveTo(x, this.goalPosition.y);
            this.ctx.lineTo(x + 20, this.goalPosition.y + this.goalPosition.height);
            this.ctx.stroke();
        }
    }
    
    drawGoalkeeper() {
        const gkX = this.goalkeeperPosition.x;
        const gkY = this.goalkeeperPosition.y;
        
        // Goalkeeper body
        this.ctx.fillStyle = '#FF5722';
        this.ctx.fillRect(gkX - 15, gkY, 30, 40);
        
        // Goalkeeper head
        this.ctx.fillStyle = '#FFCCBC';
        this.ctx.beginPath();
        this.ctx.arc(gkX, gkY - 10, 12, 0, 2 * Math.PI);
        this.ctx.fill();
        
        // Goalkeeper arms (position based on dive direction)
        this.ctx.fillStyle = '#FFCCBC';
        if (this.goalkeeperPosition === 'left') {
            this.ctx.fillRect(gkX - 25, gkY + 5, 15, 8);
            this.ctx.fillRect(gkX + 10, gkY + 5, 8, 8);
        } else if (this.goalkeeperPosition === 'right') {
            this.ctx.fillRect(gkX - 18, gkY + 5, 8, 8);
            this.ctx.fillRect(gkX + 10, gkY + 5, 15, 8);
        } else {
            this.ctx.fillRect(gkX - 20, gkY + 5, 8, 8);
            this.ctx.fillRect(gkX + 12, gkY + 5, 8, 8);
        }
        
        // Goalkeeper legs
        this.ctx.fillStyle = '#1976D2';
        this.ctx.fillRect(gkX - 12, gkY + 40, 8, 20);
        this.ctx.fillRect(gkX + 4, gkY + 40, 8, 20);
    }
    
    drawBall() {
        this.ctx.fillStyle = '#FFFFFF';
        this.ctx.beginPath();
        this.ctx.arc(this.ballPosition.x, this.ballPosition.y, 8, 0, 2 * Math.PI);
        this.ctx.fill();
        
        // Ball pattern
        this.ctx.strokeStyle = '#000000';
        this.ctx.lineWidth = 1;
        this.ctx.beginPath();
        this.ctx.arc(this.ballPosition.x, this.ballPosition.y, 8, 0, 2 * Math.PI);
        this.ctx.stroke();
    }
    
    drawPowerIndicator() {
        const indicatorX = 50;
        const indicatorY = 50;
        const indicatorWidth = 200;
        const indicatorHeight = 20;
        
        // Background
        this.ctx.fillStyle = '#333333';
        this.ctx.fillRect(indicatorX, indicatorY, indicatorWidth, indicatorHeight);
        
        // Power bar
        const powerWidth = (this.power / 100) * indicatorWidth;
        this.ctx.fillStyle = this.power > 80 ? '#F44336' : this.power > 50 ? '#FF9800' : '#4CAF50';
        this.ctx.fillRect(indicatorX, indicatorY, powerWidth, indicatorHeight);
        
        // Border
        this.ctx.strokeStyle = '#FFFFFF';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(indicatorX, indicatorY, indicatorWidth, indicatorHeight);
        
        // Label
        this.ctx.fillStyle = '#FFFFFF';
        this.ctx.font = '14px Arial';
        this.ctx.fillText('Power', indicatorX, indicatorY - 5);
    }
    
    gameLoop() {
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    new PenaltyGame();
});
