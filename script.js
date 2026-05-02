// script.js
const projectsData = {
    'project1': {
        img: 'project1.png',
        titleKey: 'p1_title',
        indKey: 'p1_ind',
        descKey: 'p1_desc',
        probKey: 'p1_prob',
        solKey: 'p1_sol',
        resKey: 'p1_res',
        link: './nexusflow.html',
        github: 'https://github.com/mohamedhatem/nexusflow-landing'
    },
    'project2': {
        img: 'project2.png',
        titleKey: 'p2_title',
        indKey: 'p2_ind',
        descKey: 'p2_desc',
        probKey: 'p2_prob',
        solKey: 'p2_sol',
        resKey: 'p2_res',
        link: './lumiere.html',
        github: 'https://github.com/mohamedhatem/lumiere-restaurant'
    },
    'project3': {
        img: 'project3.png',
        titleKey: 'p3_title',
        indKey: 'p3_ind',
        descKey: 'p3_desc',
        probKey: 'p3_prob',
        solKey: 'p3_sol',
        resKey: 'p3_res',
        link: './datapulse.html',
        github: 'https://github.com/mohamedhatem/datapulse-ui'
    }
};

// Modal Logic
function openModal(id) {
    const data = projectsData[id];
    const lang = document.documentElement.lang || 'en';
    const t = translations[lang];
    
    document.getElementById('modalContent').innerHTML = `
        <img src="${data.img}" alt="Project" class="modal-image-full">
        <div class="modal-body">
            <div style="display:flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                <span class="project-category">${t[data.indKey]}</span>
            </div>
            <h2 style="font-size: 2rem; margin-bottom: 0.5rem; color: var(--text-main);">${t[data.titleKey]}</h2>
            <p style="font-size: 1.1rem; color: var(--text-muted); margin-bottom: 2rem;">${t[data.descKey]}</p>
            
            <div class="modal-section">
                <h3><i class="fas fa-exclamation-circle" style="color: #ef4444; margin-right: 8px;"></i> ${lang === 'ar' ? 'المشكلة' : 'The Problem'}</h3>
                <p>${t[data.probKey]}</p>
            </div>
            
            <div class="modal-section">
                <h3><i class="fas fa-lightbulb" style="color: #eab308; margin-right: 8px;"></i> ${lang === 'ar' ? 'الحل' : 'The Solution'}</h3>
                <p>${t[data.solKey]}</p>
            </div>
            
            <div class="modal-section">
                <h3><i class="fas fa-chart-line" style="color: #22c55e; margin-right: 8px;"></i> ${lang === 'ar' ? 'النتيجة' : 'The Outcome'}</h3>
                <p style="font-weight: 500; color: #f8fafc;">${t[data.resKey]}</p>
            </div>
            
            <div class="modal-actions" style="margin-top: 3rem; display: flex; gap: 1rem;">
                <a href="${data.link}" target="_blank" class="btn btn-primary" style="flex: 1;"><i class="fas fa-external-link-alt"></i> ${t.btn_live}</a>
            </div>
        </div>
    `;
    
    document.getElementById('projectModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('projectModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
document.getElementById('projectModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // --- i18n Logic ---
    const langToggle = document.getElementById('langToggle');
    let currentLang = localStorage.getItem('portfolio_lang') || 'en';

    function setLanguage(lang) {
        currentLang = lang;
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        
        // Update toggle button text
        langToggle.innerText = lang === 'ar' ? 'English' : 'عربي';

        // Update all translatable elements
        const elements = document.querySelectorAll('[data-i18n]');
        const t = translations[lang];
        
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (t[key]) {
                el.innerHTML = t[key];
            }
        });

        localStorage.setItem('portfolio_lang', lang);
    }

    // Initialize Language
    setLanguage(currentLang);

    langToggle.addEventListener('click', () => {
        setLanguage(currentLang === 'en' ? 'ar' : 'en');
    });

    // --- Sticky Header ---
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll('.reveal');
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); 
            }
        });
    };

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
    revealElements.forEach(el => revealObserver.observe(el));

    // --- Mobile Menu Toggle ---
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'rgba(9, 9, 11, 0.95)';
                navLinks.style.padding = '2rem';
                navLinks.style.backdropFilter = 'blur(10px)';
            }
        });
    }

    // --- Active Navigation Highlight ---
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').includes(current)) {
                item.classList.add('active');
            }
        });
    });
});

