/**
 * Water Tank Visualizer Logic
 * Implements the Trapping Rain Water algorithm with SVG visualization
 */

document.addEventListener('DOMContentLoaded', () => {
    const heightInput = document.getElementById('heightInput');
    const visualizeBtn = document.getElementById('visualizeBtn');
    const svg = document.getElementById('svgCanvas');
    const waterValueDisplay = document.getElementById('waterValue');

    const UNIT_SIZE = 40;
    const GRID_COLOR = 'grid-line';
    const BLOCK_CLASS = 'block';
    const WATER_CLASS = 'water';

    function clearVisualization() {
        while (svg.firstChild) {
            svg.removeChild(svg.firstChild);
        }
    }

    function drawLine(x1, y1, x2, y2, className) {
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", x1);
        line.setAttribute("y1", y1);
        line.setAttribute("x2", x2);
        line.setAttribute("y2", y2);
        line.setAttribute("class", className);
        svg.appendChild(line);
    }

    function drawRect(x, y, w, h, className, delay = 0) {
        const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        rect.setAttribute("x", x);
        rect.setAttribute("y", y);
        rect.setAttribute("width", w);
        rect.setAttribute("height", h);
        rect.setAttribute("class", className);
        
        if (delay > 0) {
            rect.style.animationDelay = `${delay}ms`;
        }
        
        svg.appendChild(rect);
    }

    function visualize() {
        // Parse input
        const inputString = heightInput.value;
        const input = inputString.split(',')
            .map(s => parseInt(s.trim()))
            .filter(n => !isNaN(n));

        if (input.length === 0) return;

        clearVisualization();

        const n = input.length;
        const maxHeight = Math.max(...input, 1);
        const width = n * UNIT_SIZE;
        const height = (maxHeight + 1) * UNIT_SIZE;

        svg.setAttribute('width', width);
        svg.setAttribute('height', height);
        svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

        // Algorithm: Trapping Rain Water (Pre-calculation method)
        const leftMax = new Array(n).fill(0);
        const rightMax = new Array(n).fill(0);
        let totalWater = 0;

        leftMax[0] = input[0];
        for (let i = 1; i < n; i++) {
            leftMax[i] = Math.max(input[i], leftMax[i - 1]);
        }

        rightMax[n - 1] = input[n - 1];
        for (let i = n - 2; i >= 0; i--) {
            rightMax[i] = Math.max(input[i], rightMax[i + 1]);
        }

        // Draw Grid Lines
        for (let x = 0; x <= width; x += UNIT_SIZE) {
            drawLine(x, 0, x, height, GRID_COLOR);
        }
        for (let y = 0; y <= height; y += UNIT_SIZE) {
            drawLine(0, y, width, y, GRID_COLOR);
        }

        // Render Blocks and Water
        input.forEach((h, i) => {
            const x = i * UNIT_SIZE;
            const waterLevel = Math.min(leftMax[i], rightMax[i]);
            const trappedWater = waterLevel - h;

            // Draw Block (Immediate)
            if (h > 0) {
                drawRect(x, height - (h * UNIT_SIZE), UNIT_SIZE, h * UNIT_SIZE, BLOCK_CLASS);
            }

            // Draw Water (With animation delay for visual sequence)
            if (trappedWater > 0) {
                totalWater += trappedWater;
                drawRect(x, height - (waterLevel * UNIT_SIZE), UNIT_SIZE, trappedWater * UNIT_SIZE, WATER_CLASS, i * 50);
            }
        });

        // Update Stats with a small count-up effect
        updateWaterDisplay(totalWater);
    }

    function updateWaterDisplay(target) {
        let current = 0;
        const duration = 1000; // 1s
        const stepTime = 20;
        const increment = target / (duration / stepTime);

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                waterValueDisplay.innerText = target;
                clearInterval(timer);
            } else {
                waterValueDisplay.innerText = Math.floor(current);
            }
        }, stepTime);
    }

    // Event Listeners
    visualizeBtn.addEventListener('click', visualize);
    heightInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') visualize();
    });

    // Initial Visualization
    visualize();
});
