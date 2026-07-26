/**
 * animations.js — Scroll-triggered animations using Intersection Observer
 * Handles: fade-in elements, skill bars, growth bars, aurora constellation canvas
 */

(function () {
    'use strict';

    // ============================
    // Scroll Fade-in Animations
    // ============================
    function initScrollAnimations() {
        // Tag all animatable elements
        const selectors = [
            '.about-grid', '.about-left', '.about-right', '.about-quote',
            '.tech-card', '.project-card', '.timeline-item',
            '.edu-card', '.growth-chart', '.interest-card', '.blog-card',
            '.github-card', '.contact-form', '.contact-links',
            '.aurora-intro', '.mesh-status', '.hero-metrics', '.contact-intro',
        ];

        selectors.forEach((sel) => {
            document.querySelectorAll(sel).forEach((el, i) => {
                el.classList.add('anim-fade');
                el.style.transitionDelay = `${Math.min(i * 0.08, 0.5)}s`;
            });
        });

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
        );

        document.querySelectorAll('.anim-fade').forEach((el) => observer.observe(el));
    }

    // ============================
    // Skill Bar Animations
    // ============================
    function initSkillBars() {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const bars = entry.target.querySelectorAll('.tech-bar-fill');
                        bars.forEach((bar) => {
                            const level = bar.getAttribute('data-level');
                            bar.style.setProperty('--level', level + '%');
                            bar.classList.add('animated');
                        });
                    }
                });
            },
            { threshold: 0.2 }
        );

        const techSection = document.getElementById('techstack');
        if (techSection) observer.observe(techSection);
    }

    // ============================
    // Growth Bar Animations
    // ============================
    function initGrowthBars() {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const bars = entry.target.querySelectorAll('.growth-fill');
                        bars.forEach((bar) => {
                            const level = bar.getAttribute('data-level');
                            bar.style.setProperty('--level', level + '%');
                            bar.classList.add('animated');
                        });
                    }
                });
            },
            { threshold: 0.3 }
        );

        document.querySelectorAll('.growth-chart').forEach((el) => observer.observe(el));
    }

    // ============================
    // Aurora Constellation Canvas
    // ============================
    function initAuroraConstellation() {
        const canvas = document.getElementById('aurora-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let hoveredNode = -1;
        let animationFrame;
        let visible = false;

        function resize() {
            const rect = canvas.parentElement.getBoundingClientRect();
            canvas.width = rect.width;
            canvas.height = rect.height;
        }

        resize();
        window.addEventListener('resize', resize);

        // Aurora's live mesh and supporting systems.
        const nodes = [
            { label: '落雨阁', x: 0.08, y: 0.52 },
            { label: '小落 · Brain', x: 0.28, y: 0.48, project: 'Aurora Xiaoluo' },
            { label: '小晨 · Edge', x: 0.47, y: 0.18 },
            { label: '小雨 · Mac', x: 0.47, y: 0.42 },
            { label: '小恋 · Tokyo', x: 0.47, y: 0.72 },
            { label: 'Memory', x: 0.67, y: 0.24, project: 'Agent Memory' },
            { label: 'MCP', x: 0.67, y: 0.52, project: 'MCP Gateway' },
            { label: 'Minecraft', x: 0.67, y: 0.78, project: 'Aurora Xiaoyu' },
            { label: 'Aurora Mesh', x: 0.9, y: 0.5 },
        ];

        const links = [
            [0, 1], [1, 2], [1, 3], [1, 4], [1, 5], [1, 6],
            [2, 8], [3, 8], [4, 8], [5, 8], [6, 8], [7, 8],
        ];

        function draw(time = 0) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const w = canvas.width;
            const h = canvas.height;

            // Draw links
            links.forEach(([a, b]) => {
                const na = nodes[a], nb = nodes[b];
                const active = hoveredNode === a || hoveredNode === b;
                ctx.beginPath();
                ctx.moveTo(na.x * w, na.y * h);
                ctx.lineTo(nb.x * w, nb.y * h);
                ctx.strokeStyle = active ? 'rgba(0, 217, 255, 0.72)' : 'rgba(162, 119, 255, 0.22)';
                ctx.lineWidth = active ? 1.8 : 1;
                ctx.stroke();
            });

            // Draw nodes
            nodes.forEach((n, i) => {
                const px = n.x * w;
                const py = n.y * h;
                const active = i === hoveredNode;
                const pulse = (active ? 7 : 4) + (reduceMotion ? 0 : Math.sin(time * 0.002 + i) * 1.6);

                // Glow
                ctx.beginPath();
                ctx.arc(px, py, pulse + (active ? 12 : 7), 0, Math.PI * 2);
                ctx.fillStyle = active ? 'rgba(0, 217, 255, 0.24)' : 'rgba(162, 119, 255, 0.14)';
                ctx.fill();

                // Core
                ctx.beginPath();
                ctx.arc(px, py, pulse, 0, Math.PI * 2);
                ctx.fillStyle = active || i === 8 ? '#00D9FF' : '#A277FF';
                ctx.fill();

                // Label
                ctx.font = `${active ? '600' : '400'} 12px Inter, sans-serif`;
                ctx.fillStyle = active ? '#ffffff' : '#9ca3af';
                ctx.textAlign = 'center';
                ctx.fillText(n.label, px, py + pulse + 18);
            });

            if (visible && !reduceMotion) animationFrame = requestAnimationFrame(draw);
        }

        function nodeAt(clientX, clientY) {
            const rect = canvas.getBoundingClientRect();
            const scaleX = canvas.width / rect.width;
            const scaleY = canvas.height / rect.height;
            const x = (clientX - rect.left) * scaleX;
            const y = (clientY - rect.top) * scaleY;
            return nodes.findIndex((node) => Math.hypot(node.x * canvas.width - x, node.y * canvas.height - y) < 24);
        }

        canvas.addEventListener('pointermove', (event) => {
            const nextNode = nodeAt(event.clientX, event.clientY);
            if (nextNode !== hoveredNode) {
                hoveredNode = nextNode;
                canvas.style.cursor = hoveredNode >= 0 && nodes[hoveredNode].project ? 'pointer' : 'crosshair';
                if (reduceMotion) draw(0);
            }
        });
        canvas.addEventListener('pointerleave', () => {
            hoveredNode = -1;
            canvas.style.cursor = 'crosshair';
            if (reduceMotion) draw(0);
        });
        canvas.addEventListener('click', (event) => {
            const selected = nodes[nodeAt(event.clientX, event.clientY)];
            if (!selected?.project) return;
            const project = Array.from(document.querySelectorAll('.project-card')).find((card) =>
                card.textContent.toLowerCase().includes(selected.project.toLowerCase())
            );
            if (!project) return;
            document.querySelectorAll('.project-filter').forEach((button) =>
                button.classList.toggle('active', button.dataset.filter === 'all')
            );
            document.querySelectorAll('.project-card').forEach((card) => card.classList.remove('hidden'));
            project.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
            project.classList.add('spotlight');
            setTimeout(() => project.classList.remove('spotlight'), 1800);
        });

        // Animate only while the constellation is visible.
        const observer = new IntersectionObserver(
            (entries) => {
                visible = entries[0].isIntersecting;
                if (visible) {
                    if (reduceMotion) draw(0);
                    else if (!animationFrame) animationFrame = requestAnimationFrame(draw);
                } else if (animationFrame) {
                    cancelAnimationFrame(animationFrame);
                    animationFrame = null;
                }
            },
            { threshold: 0.2 }
        );

        observer.observe(canvas.parentElement);
    }

    // ============================
    // Init All
    // ============================
    document.addEventListener('DOMContentLoaded', () => {
        initScrollAnimations();
        initSkillBars();
        initGrowthBars();
        initAuroraConstellation();
    });
})();
