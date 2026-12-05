
class LightingBackground {

    // ==============================
    // CONSTRUCTOR
    // ==============================

    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext("2d");

        this.isRunning = false;

        // Default color: Blue
        this.nextColor = {
            r: 52,
            g: 180,
            b: 255
        };

        this.resize();

        window.addEventListener("resize", () => {
            this.resize();
        });
    }


    // ==============================
    // RESIZE CANVAS
    // ==============================

    resize() {
        const rect = this.canvas.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;

        this.width = rect.width;
        this.height = rect.height;

        this.canvas.width = Math.round(this.width * dpr);
        this.canvas.height = Math.round(this.height * dpr);

        this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        this.draw();
    }


    // ==============================
    // DRAW LIGHTING EFFECT
    // ==============================

draw() {

    const ctx = this.ctx;

    ctx.clearRect(0, 0, this.width, this.height);

    if (!this.isRunning) return;

    const { r, g, b } = this.nextColor;

    // ==============================
    // RESPONSIVE CENTER
    // ==============================

    const centerX = this.width * 0.5;
    const centerY = this.height * 0.5;


    // ==============================
    // PARENT GAP
    // ==============================

    const gapX = this.width * 0.0;
    const gapY = this.height * 0.0;

    // Available oval dimensions
    const radiusX = (this.width - gapX * 2) / 2 ;
    const radiusY = (this.height - gapY * 2) / 2 ;


    // ==============================
    // MAIN GLOW
    // ==============================

    const glow = ctx.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        radiusX
    );

    glow.addColorStop(0.0, `rgba(${r}, ${g}, ${b}, ${135 / 255})`);
    glow.addColorStop(0.25, `rgba(${r}, ${g}, ${b}, ${80 / 255})`);
    glow.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, ${40 / 255})`);
    glow.addColorStop(1.0, "rgba(0, 0, 0, 0)");


    // ==============================
    // OUTER GLOW
    // ==============================

    const outerGlow = ctx.createRadialGradient(
        centerX,
        centerY,
        radiusX * 0.65,
        centerX,
        centerY,
        radiusX * 1.15
    );

    outerGlow.addColorStop(
        0.0,
        `rgba(${r}, ${g}, ${b}, ${12 / 255})`
    );

    outerGlow.addColorStop(1.0, "rgba(0, 0, 0, 0)");


    // ==============================
    // RESPONSIVE OVAL
    // ==============================

    ctx.save();

    ctx.translate(centerX, centerY);

    ctx.scale(1, radiusY / radiusX);

    ctx.translate(-centerX, -centerY);


    // Outer Glow
    ctx.fillStyle = outerGlow;

    ctx.beginPath();

    ctx.arc(
        centerX,
        centerY,
        radiusX * 1.15,
        0,
        Math.PI * 2
    );

    ctx.fill();


    // Main Glow
    ctx.fillStyle = glow;

    ctx.beginPath();

    ctx.arc(
        centerX,
        centerY,
        radiusX,
        0,
        Math.PI * 2
    );

    ctx.fill();

    ctx.restore();
}



    // ==============================
    // SET GLOW COLOR
    // ==============================

    setGlowColor(r, g, b) {

        this.nextColor = { r, g, b };

        this.draw();
    }


    // ==============================
    // CHANGE COLOR BY MULTIPLIER
    // ==============================

    setMultiplierColor(multiplier) {

        if (multiplier >= 10) {

            // 10.00x and above: Red
            this.setGlowColor(192, 23, 180);

        } else if (multiplier >= 2) {

            // 2.00x - 9.99x: Purple
            this.setGlowColor(145, 62, 248);

        } else {

            // 1.00x - 1.99x: Blue
            this.setGlowColor(50, 180, 255);

        }
    }


    // ==============================
    // START GLOW
    // ==============================

    startGlow() {

        this.isRunning = true;

        this.draw();
    }


    // ==============================
    // STOP GLOW
    // ==============================

    stopGlow() {

        this.isRunning = false;

        this.draw();
    }
}


// ==============================
// CREATE LIGHTING BACKGROUND
// ==============================

const lightingBackground =
    new LightingBackground("lightingCanvas");


// ==============================
// MAKE GLOBALLY ACCESSIBLE
// ==============================

window.lightingBackground = lightingBackground;


// ==============================
// START GLOW
// ==============================

lightingBackground.startGlow();
