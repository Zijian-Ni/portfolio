/**
 * main.js — Core interactivity
 * Typewriter, navigation, language toggle, filters, cursor glow
 */

(function () {
    'use strict';

    // ============================
    // Cursor Glow
    // ============================
    const cursorGlow = document.getElementById('cursor-glow');
    if (cursorGlow && window.innerWidth > 768) {
        let glowX = 0, glowY = 0, currentX = 0, currentY = 0;

        document.addEventListener('mousemove', (e) => {
            glowX = e.clientX;
            glowY = e.clientY;
        });

        function updateGlow() {
            currentX += (glowX - currentX) * 0.1;
            currentY += (glowY - currentY) * 0.1;
            cursorGlow.style.left = currentX + 'px';
            cursorGlow.style.top = currentY + 'px';
            requestAnimationFrame(updateGlow);
        }
        requestAnimationFrame(updateGlow);
    } else if (cursorGlow) {
        cursorGlow.style.display = 'none';
    }

    // ============================
    // Typewriter Effect
    // ============================
    const typewriterEl = document.getElementById('typewriter-text');

    const phrasesEN = [
        'intelligent AI agents 🤖',
        'the Aurora Universe ✨',
        'memory systems for AI 🧠',
        'LLM security firewalls 🛡️',
        'Chinese metaphysics algorithms ☯️',
        'full-stack web platforms 🌐',
        'Minecraft AI companions ⛏️',
        'search engines from scratch 🔍',
        'game AI with 87.5% win rate 🎮',
    ];

    const phrasesZH = [
        '智能AI Agent 🤖',
        '极光宇宙 ✨',
        'AI记忆系统 🧠',
        'LLM安全防火墙 🛡️',
        '玄学算法库 ☯️',
        '全栈Web平台 🌐',
        'Minecraft AI伙伴 ⛏️',
        '从零搜索引擎 🔍',
        '87.5%胜率的游戏AI 🎮',
    ];

    let currentLang = 'en';
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeTimer;

    function getPhrases() {
        return currentLang === 'zh' ? phrasesZH : phrasesEN;
    }

    function typewrite() {
        const phrases = getPhrases();
        const phrase = phrases[phraseIndex % phrases.length];

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            typewriterEl.textContent = phrase;
            return;
        }

        if (!isDeleting) {
            typewriterEl.textContent = phrase.slice(0, charIndex + 1);
            charIndex++;
            if (charIndex >= phrase.length) {
                isDeleting = true;
                typeTimer = setTimeout(typewrite, 2000);
                return;
            }
            typeTimer = setTimeout(typewrite, 60 + Math.random() * 40);
        } else {
            typewriterEl.textContent = phrase.slice(0, charIndex - 1);
            charIndex--;
            if (charIndex <= 0) {
                isDeleting = false;
                phraseIndex++;
                typeTimer = setTimeout(typewrite, 500);
                return;
            }
            typeTimer = setTimeout(typewrite, 30);
        }
    }

    // ============================
    // Navigation
    // ============================
    const navbar = document.getElementById('navbar');
    const navLinks = document.getElementById('nav-links');
    const menuToggle = document.getElementById('menu-toggle');

    // Scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link highlighting
        const sections = document.querySelectorAll('.section');
        let current = '';
        sections.forEach((s) => {
            if (scrollY >= s.offsetTop - 200) {
                current = s.id;
            }
        });
        navLinks.querySelectorAll('a').forEach((a) => {
            a.classList.toggle('active', a.getAttribute('href') === '#' + current);
        });

        lastScroll = scrollY;
    });

    // Mobile menu
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        menuToggle.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
            navLinks.classList.remove('open');
            menuToggle.classList.remove('active');
        });
    });

    // ============================
    // Language Toggle
    // ============================
    const langToggle = document.getElementById('lang-toggle');
    const langLabel = document.getElementById('lang-label');

    function switchLanguage(lang) {
        currentLang = lang;
        document.documentElement.setAttribute('data-lang', lang);

        // Update all [data-en] / [data-zh] elements
        document.querySelectorAll('[data-en]').forEach((el) => {
            const text = lang === 'zh' ? el.getAttribute('data-zh') : el.getAttribute('data-en');
            if (text) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    // skip — placeholders
                } else if (el.children.length === 0 || el.classList.contains('about-text')) {
                    el.innerHTML = text;
                } else {
                    // Elements with child nodes: update text content carefully
                    el.innerHTML = text;
                }
            }
        });

        langLabel.textContent = lang === 'zh' ? 'EN' : '中';
        document.getElementById('command-input')?.setAttribute(
            'placeholder',
            lang === 'zh' ? '导航或搜索项目…' : 'Navigate or search projects…'
        );

        // Reset typewriter
        clearTimeout(typeTimer);
        charIndex = 0;
        isDeleting = false;
        typewriterEl.textContent = '';
        setTimeout(typewrite, 300);
    }

    langToggle.addEventListener('click', () => {
        switchLanguage(currentLang === 'en' ? 'zh' : 'en');
    });

    // ============================
    // Tech Stack Filters
    // ============================
    const techFilters = document.querySelectorAll('.tech-filter');
    const techCards = document.querySelectorAll('.tech-card');

    techFilters.forEach((btn) => {
        btn.addEventListener('click', () => {
            techFilters.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            techCards.forEach((card) => {
                if (filter === 'all' || (card.getAttribute('data-category') || '').split(/\s+/).includes(filter)) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // ============================
    // Project Filters
    // ============================
    const projectFilters = document.querySelectorAll('.project-filter');
    const projectCards = document.querySelectorAll('.project-card');

    projectFilters.forEach((btn) => {
        btn.addEventListener('click', () => {
            projectFilters.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            projectCards.forEach((card) => {
                if (filter === 'all' || (card.getAttribute('data-category') || '').split(/\s+/).includes(filter)) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // ============================
    // Back to Top
    // ============================
    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ============================
    // Scroll Progress
    // ============================
    const progressBar = document.getElementById('scroll-progress-bar');
    let scrollTicking = false;

    function updateScrollProgress() {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
        progressBar?.style.setProperty('transform', `scaleX(${Math.min(1, progress)})`);
        scrollTicking = false;
    }

    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            requestAnimationFrame(updateScrollProgress);
            scrollTicking = true;
        }
    }, { passive: true });
    updateScrollProgress();

    // ============================
    // Magnetic Controls & Card Tilt
    // ============================
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (finePointer.matches && !reducedMotion.matches) {
        document.querySelectorAll('.magnetic').forEach((element) => {
            element.addEventListener('pointermove', (event) => {
                const rect = element.getBoundingClientRect();
                const x = (event.clientX - rect.left - rect.width / 2) * 0.16;
                const y = (event.clientY - rect.top - rect.height / 2) * 0.16;
                element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
            });
            element.addEventListener('pointerleave', () => {
                element.style.transform = '';
            });
        });

        projectCards.forEach((card) => {
            card.addEventListener('pointermove', (event) => {
                const rect = card.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width;
                const y = (event.clientY - rect.top) / rect.height;
                const rotateX = (0.5 - y) * 5;
                const rotateY = (x - 0.5) * 5;
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
                card.style.setProperty('--card-x', `${x * 100}%`);
                card.style.setProperty('--card-y', `${y * 100}%`);
            });
            card.addEventListener('pointerleave', () => {
                card.style.transform = '';
            });
        });
    } else {
        projectCards.forEach((card) => {
            card.setAttribute('tabindex', '0');
            const toggleCard = () => card.classList.toggle('flipped');
            card.addEventListener('click', (event) => {
                if (!event.target.closest('a')) toggleCard();
            });
            card.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    toggleCard();
                }
            });
        });
    }

    // ============================
    // Command Palette
    // ============================
    const commandPalette = document.getElementById('command-palette');
    const commandInput = document.getElementById('command-input');
    const commandResults = document.getElementById('command-results');
    let commandSelection = 0;

    const sectionCommands = [
        ['about', 'fa-user-astronaut', 'About', '关于'],
        ['vision', 'fa-lightbulb', 'Vision', '愿景'],
        ['techstack', 'fa-code', 'Tech Stack', '技术栈'],
        ['projects', 'fa-layer-group', 'Projects', '项目'],
        ['agent-systems', 'fa-diagram-project', 'Agent Systems', 'Agent 系统'],
        ['aurora', 'fa-circle-nodes', 'Aurora Universe', '极光宇宙'],
        ['roadmap', 'fa-route', 'Roadmap', '路线图'],
        ['principles', 'fa-scale-balanced', 'How I Build', '我如何构建'],
        ['education', 'fa-graduation-cap', 'Education', '教育'],
        ['blog', 'fa-pen-nib', 'Blog', '随笔'],
        ['github-stats', 'fa-code-branch', 'GitHub Analytics', 'GitHub 统计'],
        ['contact', 'fa-paper-plane', 'Contact / Opportunities', '联系 / 工作机会'],
    ].map(([target, icon, en, zh]) => ({ target, icon, en, zh, type: 'section' }));

    const projectCommands = Array.from(projectCards).map((card, index) => ({
        target: index,
        icon: 'fa-cube',
        en: card.querySelector('h3')?.textContent.trim() || `Project ${index + 1}`,
        zh: card.querySelector('h3')?.textContent.trim() || `项目 ${index + 1}`,
        type: 'project',
    }));

    function getVisibleCommands() {
        const query = commandInput?.value.trim().toLowerCase() || '';
        return [...sectionCommands, ...projectCommands].filter((item) =>
            `${item.en} ${item.zh}`.toLowerCase().includes(query)
        ).slice(0, 12);
    }

    function renderCommandResults() {
        if (!commandResults) return;
        const commands = getVisibleCommands();
        commandSelection = Math.min(commandSelection, Math.max(0, commands.length - 1));
        commandResults.innerHTML = commands.length
            ? commands.map((item, index) => `
                <button class="command-item ${index === commandSelection ? 'active' : ''}" role="option" aria-selected="${index === commandSelection}" data-command-index="${index}">
                    <i class="fas ${item.icon}"></i>
                    <span class="command-item-copy">
                        <strong>${currentLang === 'zh' ? item.zh : item.en}</strong>
                        <small>${item.type === 'project' ? (currentLang === 'zh' ? '项目' : 'Project') : (currentLang === 'zh' ? '页面导航' : 'Navigate')}</small>
                    </span>
                    <small>${item.type === 'project' ? '↗' : `#${item.target}`}</small>
                </button>
            `).join('')
            : `<p class="command-empty">${currentLang === 'zh' ? '没有匹配结果' : 'No matching destinations'}</p>`;

        commandResults.querySelectorAll('.command-item').forEach((button) => {
            button.addEventListener('click', () => executeCommand(commands[Number(button.dataset.commandIndex)]));
        });
    }

    function openCommandPalette() {
        commandPalette?.classList.add('open');
        commandPalette?.setAttribute('aria-hidden', 'false');
        document.body.classList.add('command-open');
        commandSelection = 0;
        if (commandInput) commandInput.value = '';
        renderCommandResults();
        setTimeout(() => commandInput?.focus(), 50);
    }

    function closeCommandPalette() {
        commandPalette?.classList.remove('open');
        commandPalette?.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('command-open');
    }

    function executeCommand(item) {
        if (!item) return;
        closeCommandPalette();
        if (item.type === 'section') {
            document.getElementById(item.target)?.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth' });
            return;
        }

        projectFilters.forEach((button) => button.classList.toggle('active', button.dataset.filter === 'all'));
        projectCards.forEach((card) => card.classList.remove('hidden'));
        const card = projectCards[item.target];
        card?.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'center' });
        card?.classList.add('spotlight');
        setTimeout(() => card?.classList.remove('spotlight'), 1800);
    }

    document.getElementById('command-trigger')?.addEventListener('click', openCommandPalette);
    document.querySelectorAll('[data-open-command]').forEach((button) => button.addEventListener('click', openCommandPalette));
    document.querySelectorAll('[data-command-close]').forEach((button) => button.addEventListener('click', closeCommandPalette));
    commandInput?.addEventListener('input', () => {
        commandSelection = 0;
        renderCommandResults();
    });
    document.addEventListener('keydown', (event) => {
        const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
        if (event.key === '/' && !typing && !commandPalette?.classList.contains('open')) {
            event.preventDefault();
            openCommandPalette();
        } else if (event.key === 'Escape') {
            closeCommandPalette();
        } else if (commandPalette?.classList.contains('open') && ['ArrowDown', 'ArrowUp', 'Enter'].includes(event.key)) {
            event.preventDefault();
            const commands = getVisibleCommands();
            if (event.key === 'ArrowDown') commandSelection = Math.min(commands.length - 1, commandSelection + 1);
            if (event.key === 'ArrowUp') commandSelection = Math.max(0, commandSelection - 1);
            if (event.key === 'Enter') executeCommand(commands[commandSelection]);
            else renderCommandResults();
            commandResults?.querySelector('.command-item.active')?.scrollIntoView({ block: 'nearest' });
        }
    });

    // Keep public GitHub highlights fresh; static values remain as a resilient fallback.
    fetch('https://api.github.com/users/Zijian-Ni/repos?per_page=100&type=owner&sort=updated')
        .then((response) => response.ok ? response.json() : Promise.reject())
        .then((repos) => {
            const owned = repos.filter((repo) => !repo.fork);
            const stars = owned.reduce((total, repo) => total + repo.stargazers_count, 0);
            const repoMetric = document.querySelector('[data-github-repos]');
            const starMetric = document.querySelector('[data-github-stars]');
            if (repoMetric) repoMetric.textContent = owned.length;
            if (starMetric) starMetric.textContent = `${stars}+`;
        })
        .catch(() => {});

    // ============================
    // Smooth Anchor Scroll
    // ============================
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ============================
    // Init
    // ============================
    document.addEventListener('DOMContentLoaded', () => {
        typewrite();
    });

    // Start typewriter immediately if DOM is already loaded
    if (document.readyState !== 'loading') {
        typewrite();
    }
})();
