// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// CTA button functionality
document.querySelector('.cta-btn').addEventListener('click', function() {
    document.querySelector('#projects').scrollIntoView({
        behavior: 'smooth'
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 100) {
        nav.style.background = 'rgba(51, 51, 51, 0.9)';
    } else {
        nav.style.background = '#333';
    }
});
// Projects Filtering System
const projects = [
    {
        title: "E-commerce Website",
        description: "Ek full-featured online shopping website",
        technologies: ["HTML", "CSS", "JavaScript", "PHP"],
        category: "web",
        demoLink: "#",
        codeLink: "#"
    },
    {
        title: "Weather App", 
        description: "Real-time weather information app",
        technologies: ["JavaScript", "API", "CSS"],
        category: "app",
        demoLink: "#",
        codeLink: "#"
    },
    {
        title: "Task Manager",
        description: "Daily task management application", 
        technologies: ["JavaScript", "LocalStorage", "Bootstrap"],
        category: "app",
        demoLink: "#",
        codeLink: "#"
    }
];

// Dynamic Projects Load Karne Ke Liye
function loadProjects() {
    const grid = document.querySelector('.projects-grid');
    grid.innerHTML = projects.map(project => `
        <div class="project-card" data-category="${project.category}">
            <div class="project-image">
                <img src="${project.image || 'default.jpg'}" alt="${project.title}">
            </div>
            <div class="project-info">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="tech-used">
                    ${project.technologies.map(tech => `<span>${tech}</span>`).join('')}
                </div>
                <div class="project-links">
                    <a href="${project.demoLink}" class="demo-btn">Live Demo</a>
                    <a href="${project.codeLink}" class="code-btn">Source Code</a>
                </div>
            </div>
        </div>
    `).join('');
}