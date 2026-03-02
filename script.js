document.addEventListener('DOMContentLoaded', () => {
    // -----------------------------------------
    // 1. Mascot Gimmick: Eyes follow cursor
    // -----------------------------------------
    const mascotConfig = {
        leftPupil: document.getElementById('pupil-left'),
        rightPupil: document.getElementById('pupil-right'),
        container: document.getElementById('mascot'),
        svg: document.getElementById('cat-svg'),
        pupilRadius: 3,
        eyeRadius: 8,
        eyeCenters: {
            left: { x: 35, y: 55 },
            right: { x: 65, y: 55 }
        }
    };

    document.addEventListener('mousemove', (e) => {
        if (!mascotConfig.svg) return;

        const rect = mascotConfig.svg.getBoundingClientRect();
        // Calculate the center of the SVG relative to the viewport
        const svgCenterX = rect.left + rect.width / 2;
        const svgCenterY = rect.top + rect.height / 2;

        // Angle from center of SVG to mouse
        const angle = Math.atan2(e.clientY - svgCenterY, e.clientX - svgCenterX);

        // Calculate distance the pupil should move. 
        // Max travel is eyeRadius - pupilRadius
        const distance = Math.min(mascotConfig.eyeRadius - mascotConfig.pupilRadius, 4);

        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance;

        // Apply transformations relative to the original center
        if (mascotConfig.leftPupil) {
            mascotConfig.leftPupil.setAttribute('cx', mascotConfig.eyeCenters.left.x + dx);
            mascotConfig.leftPupil.setAttribute('cy', mascotConfig.eyeCenters.left.y + dy);
        }

        if (mascotConfig.rightPupil) {
            mascotConfig.rightPupil.setAttribute('cx', mascotConfig.eyeCenters.right.x + dx);
            mascotConfig.rightPupil.setAttribute('cy', mascotConfig.eyeCenters.right.y + dy);
        }
    });

    // Mascot click animation
    if (mascotConfig.container) {
        mascotConfig.container.addEventListener('click', () => {
            mascotConfig.container.classList.add('batting');
            setTimeout(() => {
                mascotConfig.container.classList.remove('batting');
            }, 500); // matches CSS animation duration
        });
    }

    // -----------------------------------------
    // 2. Projects Showcase: Scanner Interface
    // -----------------------------------------
    const projectData = {
        agent: {
            title: "AI Debugging Agent",
            desc: "An intelligent autonomous debugging agent built to analyze complex codebase errors and propose targeted fixes. Utilizes AST parsing and large language models for context-aware resolutions.",
            tech: ["Python", "LLMs", "AST", "Node.js"]
        },
        share: {
            title: "ShareSphere",
            desc: "A full-stack community resource exchange application enabling users to list, discover, and request community resources seamlessly with real-time notifications.",
            tech: ["React", "Express", "MongoDB", "Socket.io"]
        },
        realestate: {
            title: "Full-Stack Real Estate Platform",
            desc: "A robust real estate management interface featuring dynamic filtering, map integration, and an advanced property administrative dashboard.",
            tech: ["Next.js", "PostgreSQL", "Prisma", "TailwindCSS"]
        },
        kaggle: {
            title: "Predictive Modeling & Kaggle",
            desc: "Extensive experience processing large datasets, handling missing values, conducting feature engineering, and employing ensemble methods like XGBoost for optimal ranking in Kaggle competitions.",
            tech: ["Python", "Pandas", "Scikit-Learn", "XGBoost"]
        }
    };

    const projectBtns = document.querySelectorAll('.project-btn');
    const scannerDisplay = document.getElementById('scanner-display');
    const projectDetails = document.getElementById('project-details');

    projectBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all project buttons
            projectBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const projectId = btn.getAttribute('data-project');
            const data = projectData[projectId];

            // Trigger scanner animation
            scannerDisplay.classList.remove('scanning');
            projectDetails.classList.add('hidden');

            // Force reflow
            void scannerDisplay.offsetWidth;

            scannerDisplay.classList.add('scanning');

            // Wait for half the scan line animation before revealing text
            setTimeout(() => {
                projectDetails.innerHTML = `
                    <h3>${data.title}</h3>
                    <p>${data.desc}</p>
                    <div class="tech-stack">
                        ${data.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
                    </div>
                `;
                projectDetails.classList.remove('hidden');
            }, 750); // half of 1.5s scanLine animation
        });
    });

    // Optionally load the first project by default
    if (projectBtns.length > 0) {
        // give it a brief delay for dramatic effect
        setTimeout(() => projectBtns[0].click(), 500);
    }

    // -----------------------------------------
    // 3. Easter Egg: Breaking Bad Chemistry Flask
    // -----------------------------------------
    const flaskIcon = document.getElementById('flask-icon');
    if (flaskIcon) {
        flaskIcon.addEventListener('mouseenter', () => {
            document.body.classList.add('bb-active');
        });

        flaskIcon.addEventListener('mouseleave', () => {
            document.body.classList.remove('bb-active');
        });
    }

    // -----------------------------------------
    // 4. Contact Form Default Prevent
    // -----------------------------------------
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = document.getElementById('submit-btn');
            const originalText = btn.innerHTML;
            btn.innerHTML = 'Data Transmitted.';
            setTimeout(() => {
                btn.innerHTML = originalText;
                contactForm.reset();
            }, 3000);
        });
    }

    // -----------------------------------------
    // 5. Code Runner Mini-Game
    // -----------------------------------------
    const canvas = document.getElementById('game-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        const overlay = document.getElementById('game-overlay');
        const overlayTitle = document.getElementById('game-title');
        const finalScoreDisplay = document.getElementById('final-score');
        const scoreDisplayDiv = document.getElementById('game-score-display');
        const currentScoreDisplay = document.getElementById('current-score');

        let gameActive = false;
        let animationId;
        let score = 0;
        let frameCount = 0;

        const player = {
            width: 30,
            height: 30,
            x: canvas.width / 2 - 15,
            y: canvas.height - 40,
            speed: 5,
            dx: 0,
            color: '#b533ff'
        };

        const bugs = [];

        document.addEventListener('keydown', (e) => {
            if (e.code === 'ArrowLeft' && gameActive) {
                player.dx = -player.speed;
                e.preventDefault(); // Prevent scrolling
            } else if (e.code === 'ArrowRight' && gameActive) {
                player.dx = player.speed;
                e.preventDefault(); // Prevent scrolling
            } else if (e.code === 'Space') {
                if (!gameActive) {
                    startGame();
                }
                e.preventDefault(); // Prevent scrolling
            }
        });

        document.addEventListener('keyup', (e) => {
            if (e.code === 'ArrowLeft' || e.code === 'ArrowRight') {
                player.dx = 0;
            }
        });

        overlay.addEventListener('click', () => {
            if (!gameActive) startGame();
        });

        function createBug() {
            const size = Math.random() * 20 + 15;
            bugs.push({
                x: Math.random() * (canvas.width - size),
                y: -size,
                width: size,
                height: size,
                speed: Math.random() * 2 + 2, // 2 to 4
                color: '#ff003c'
            });
        }

        function drawPlayer() {
            ctx.fillStyle = player.color;
            ctx.fillRect(player.x, player.y, player.width, player.height);
            // Draw a little 'screen' to look like a dev
            ctx.fillStyle = '#fff';
            ctx.fillRect(player.x + 5, player.y + 5, player.width - 10, 10);
        }

        function drawBugs() {
            bugs.forEach(bug => {
                ctx.fillStyle = bug.color;
                // Draw a simple bug shape (like a little spider/invader)
                ctx.beginPath();
                ctx.arc(bug.x + bug.width / 2, bug.y + bug.height / 2, bug.width / 2, 0, Math.PI * 2);
                ctx.fill();

                // legs
                ctx.strokeStyle = bug.color;
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(bug.x, bug.y + bug.height / 2);
                ctx.lineTo(bug.x - 5, bug.y + bug.height / 2 - 5);
                ctx.moveTo(bug.x + bug.width, bug.y + bug.height / 2);
                ctx.lineTo(bug.x + bug.width + 5, bug.y + bug.height / 2 - 5);
                ctx.stroke();
            });
        }

        function updatePlayer() {
            player.x += player.dx;

            // Wall collision
            if (player.x < 0) player.x = 0;
            if (player.x + player.width > canvas.width) player.x = canvas.width - player.width;
        }

        function updateBugs() {
            for (let i = 0; i < bugs.length; i++) {
                bugs[i].y += bugs[i].speed;

                // Scoring
                if (bugs[i].y > canvas.height) {
                    bugs.splice(i, 1);
                    score += 10;
                    currentScoreDisplay.innerText = score;
                    i--;
                }
            }
        }

        function checkCollision() {
            for (let i = 0; i < bugs.length; i++) {
                const bug = bugs[i];
                if (player.x < bug.x + bug.width &&
                    player.x + player.width > bug.x &&
                    player.y < bug.y + bug.height &&
                    player.y + player.height > bug.y) {
                    // Collision detected
                    gameOver();
                }
            }
        }

        function draw() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw grid background for retro feel
            ctx.strokeStyle = '#222';
            ctx.lineWidth = 1;
            for (let i = 0; i < canvas.width; i += 40) {
                ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, canvas.height); ctx.stroke();
            }
            for (let i = 0; i < canvas.height; i += 40) {
                ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(canvas.width, i); ctx.stroke();
            }

            drawPlayer();
            drawBugs();
        }

        function update() {
            if (!gameActive) return;

            frameCount++;
            // Make game slightly faster over time by spawning more bugs
            const spawnRate = Math.max(15, 40 - Math.floor(score / 50));
            if (frameCount % spawnRate === 0) {
                createBug();
            }

            updatePlayer();
            updateBugs();
            checkCollision();
            draw();

            if (gameActive) {
                animationId = requestAnimationFrame(update);
            }
        }

        function startGame() {
            gameActive = true;
            score = 0;
            frameCount = 0;
            bugs.length = 0; // Clear bugs
            player.x = canvas.width / 2 - 15;
            currentScoreDisplay.innerText = score;

            overlay.classList.add('hidden');
            scoreDisplayDiv.classList.add('hidden');

            // Focus on canvas so spacebar doesn't scroll before event listener catches it 
            // Better yet, event.preventDefault() handles it, we added it to keydown.

            cancelAnimationFrame(animationId);
            update();
        }

        function gameOver() {
            gameActive = false;
            cancelAnimationFrame(animationId);

            overlay.classList.remove('hidden');
            overlayTitle.innerText = "Game Over! Bugs got you.";
            scoreDisplayDiv.classList.remove('hidden');
            finalScoreDisplay.innerText = score;
        }

        // Initial drawing
        draw();
    }

    // -----------------------------------------
    // 6. Smooth Scroll Reveals
    // -----------------------------------------
    const revealElements = document.querySelectorAll('.reveal');

    if (revealElements.length > 0) {
        const revealOptions = {
            threshold: 0.15,
            rootMargin: "0px 0px -50px 0px"
        };

        const revealOnScroll = new IntersectionObserver(function (entries, observer) {
            entries.forEach(entry => {
                if (!entry.isIntersecting) {
                    return;
                } else {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, revealOptions);

        revealElements.forEach(el => {
            revealOnScroll.observe(el);
        });
    }

});
