/* ==========================================
   Sendora Documentation — Script
   ========================================== */

(function () {
    'use strict';

    /* --- DOM References --- */
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    const menuToggle = document.getElementById('menuToggle');
    const themeToggle = document.getElementById('themeToggle');
    const backToTop = document.getElementById('backToTop');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    const navLinks = document.querySelectorAll('.nav-link[data-section]');
    const copyBtns = document.querySelectorAll('.copy-btn');
    const faqItems = document.querySelectorAll('.faq-item');
    const toast = document.getElementById('toast');

    /* --- Mobile Sidebar Toggle --- */
    function openSidebar() {
        sidebar.classList.add('open');
        sidebarOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    function closeSidebar() {
        sidebar.classList.remove('open');
        sidebarOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    menuToggle.addEventListener('click', function () {
        sidebar.classList.contains('open') ? closeSidebar() : openSidebar();
    });
    sidebarOverlay.addEventListener('click', closeSidebar);

    /* Close sidebar on nav click (mobile) */
    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            if (window.innerWidth <= 900) {
                closeSidebar();
            }
        });
    });

    /* --- Theme Toggle --- */
    var currentTheme = localStorage.getItem('sendora-docs-theme') || 'dark';

    function applyTheme(theme) {
        currentTheme = theme;
        document.body.classList.toggle('light-theme', theme === 'light');
        themeToggle.innerHTML = theme === 'light'
            ? '<i class="fa-solid fa-sun"></i>'
            : '<i class="fa-solid fa-moon"></i>';
        localStorage.setItem('sendora-docs-theme', theme);
    }

    applyTheme(currentTheme);

    themeToggle.addEventListener('click', function () {
        applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });

    /* --- Back to Top Button --- */
    window.addEventListener('scroll', function () {
        backToTop.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    /* --- Active Nav Link on Scroll (Intersection Observer) --- */
    var sections = [];
    navLinks.forEach(function (link) {
        var id = link.getAttribute('data-section');
        var el = document.getElementById(id);
        if (el) sections.push({ id: id, el: el, link: link });
    });

    var observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    };

    var sectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                navLinks.forEach(function (l) { l.classList.remove('active'); });
                var match = sections.find(function (s) { return s.el === entry.target; });
                if (match) match.link.classList.add('active');
            }
        });
    }, observerOptions);

    sections.forEach(function (s) { sectionObserver.observe(s.el); });

    /* --- Copy to Clipboard --- */
    var toastTimer = null;

    function showToast(message) {
        toast.querySelector('span').textContent = message || 'Copied to clipboard';
        toast.classList.add('visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toast.classList.remove('visible');
        }, 2000);
    }

    copyBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var targetId = btn.getAttribute('data-copy');
            var targetEl = document.getElementById(targetId);
            if (!targetEl) return;

            var text = targetEl.textContent || targetEl.innerText;

            navigator.clipboard.writeText(text).then(function () {
                btn.classList.add('copied');
                btn.innerHTML = '<i class="fa-solid fa-check"></i> Copied';
                showToast('Copied to clipboard');
                setTimeout(function () {
                    btn.classList.remove('copied');
                    btn.innerHTML = '<i class="fa-regular fa-clipboard"></i> Copy';
                }, 2000);
            }).catch(function () {
                /* Fallback for older browsers */
                var ta = document.createElement('textarea');
                ta.value = text;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                document.body.removeChild(ta);
                showToast('Copied to clipboard');
            });
        });
    });

    /* --- FAQ Accordion --- */
    faqItems.forEach(function (item) {
        var question = item.querySelector('.faq-question');
        question.addEventListener('click', function () {
            var isOpen = item.classList.contains('open');

            /* Close all others */
            faqItems.forEach(function (other) {
                other.classList.remove('open');
                other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            });

            if (!isOpen) {
                item.classList.add('open');
                question.setAttribute('aria-expanded', 'true');
            }
        });
    });

    /* --- Search Functionality --- */
    var searchData = [];

    /* Build search index from sections */
    sections.forEach(function (s) {
        var text = s.el.textContent || '';
        /* Truncate for search snippet */
        var lines = text.split('\n').filter(function (l) { return l.trim().length > 0; });
        var snippet = lines.slice(0, 4).join(' ').substring(0, 120);
        searchData.push({
            id: s.id,
            title: s.el.querySelector('h1, h2') ? s.el.querySelector('h1, h2').textContent.trim() : s.id,
            text: text,
            snippet: snippet
        });
    });

    var highlightedIndex = -1;

    function renderSearchResults(query) {
        searchResults.innerHTML = '';

        if (!query || query.length < 2) {
            searchResults.classList.remove('visible');
            return;
        }

        var q = query.toLowerCase();
        var matches = searchData.filter(function (item) {
            return item.text.toLowerCase().indexOf(q) !== -1;
        });

        if (matches.length === 0) {
            searchResults.innerHTML = '<div class="search-no-result">No results found</div>';
            searchResults.classList.add('visible');
            highlightedIndex = -1;
            return;
        }

        highlightedIndex = -1;

        matches.forEach(function (match, idx) {
            var btn = document.createElement('button');
            btn.className = 'search-result-item';
            btn.setAttribute('data-idx', idx);
            btn.innerHTML = '<div class="sr-section">' + escapeHtml(match.title) + '</div>' +
                '<div>' + escapeHtml(match.snippet) + '...</div>';
            btn.addEventListener('click', function () {
                navigateToSection(match.id);
                closeSearch();
            });
            searchResults.appendChild(btn);
        });

        searchResults.classList.add('visible');
    }

    function navigateToSection(id) {
        var el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    function closeSearch() {
        searchResults.classList.remove('visible');
        searchInput.value = '';
        highlightedIndex = -1;
    }

    function escapeHtml(str) {
        var div = document.createElement('div');
        div.appendChild(document.createTextNode(str));
        return div.innerHTML;
    }

    var searchDebounce = null;
    searchInput.addEventListener('input', function () {
        clearTimeout(searchDebounce);
        searchDebounce = setTimeout(function () {
            renderSearchResults(searchInput.value.trim());
        }, 200);
    });

    /* Keyboard navigation in search results */
    searchInput.addEventListener('keydown', function (e) {
        var items = searchResults.querySelectorAll('.search-result-item');
        if (!items.length) return;

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            highlightedIndex = Math.min(highlightedIndex + 1, items.length - 1);
            updateHighlight(items);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            highlightedIndex = Math.max(highlightedIndex - 1, 0);
            updateHighlight(items);
        } else if (e.key === 'Enter' && highlightedIndex >= 0) {
            e.preventDefault();
            items[highlightedIndex].click();
        } else if (e.key === 'Escape') {
            closeSearch();
            searchInput.blur();
        }
    });

    function updateHighlight(items) {
        items.forEach(function (item, i) {
            item.classList.toggle('highlighted', i === highlightedIndex);
            if (i === highlightedIndex) {
                item.scrollIntoView({ block: 'nearest' });
            }
        });
    }

    /* Close search on outside click */
    document.addEventListener('click', function (e) {
        if (!document.getElementById('searchWrapper').contains(e.target)) {
            searchResults.classList.remove('visible');
        }
    });

    /* Ctrl+K shortcut */
    document.addEventListener('keydown', function (e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            searchInput.focus();
            searchInput.select();
        }
    });

    /* --- Section Reveal on Scroll --- */
    var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.05 });

    document.querySelectorAll('.doc-section').forEach(function (section) {
        section.style.animationPlayState = 'paused';
        revealObserver.observe(section);
    });

    /* Make the first (hero) section visible immediately */
    var heroSection = document.getElementById('overview');
    if (heroSection) {
        heroSection.style.animationPlayState = 'running';
    }

})();