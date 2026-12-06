
document.addEventListener("DOMContentLoaded", function () {

    // HEADER AND HERO
    document.getElementById("brand-name").textContent =
        portfolioConfig.name;

    document.getElementById("hero-name").textContent =
        portfolioConfig.name;

    document.getElementById("hero-designation").textContent =
        portfolioConfig.designation;

    document.getElementById("hero-description").textContent =
        portfolioConfig.description;

    document.getElementById("hero-image").src =
        portfolioConfig.profileImage;

    document.getElementById("hero-contact").href =
        portfolioConfig.contactFormUrl;


    // ABOUT SECTION
    document.getElementById("about-heading").textContent =
        portfolioConfig.about.heading;

    document.getElementById("about-description").textContent =
        portfolioConfig.about.description;

    document.getElementById("about-highlights").innerHTML =
        portfolioConfig.about.highlights.map(item => `
            <div class="highlight-item">
                <span class="highlight-icon">✓</span>
                <span>${item}</span>
            </div>
        `).join("");


    // EDUCATION SECTION
    document.getElementById("education-list").innerHTML =
        portfolioConfig.education.map(item => `
            <div class="timeline-item">
                <div class="timeline-card">
                    <span class="timeline-date">${item.year}</span>
                    <h3>${item.degree}</h3>
                    <h4>${item.institution}</h4>
                    <p>${item.description}</p>
                </div>
            </div>
        `).join("");


    // EXPERIENCE SECTION
    document.getElementById("experience-list").innerHTML =
        portfolioConfig.experience.map(item => `
            <div class="timeline-item">
                <div class="timeline-card">
                    <span class="timeline-date">${item.duration}</span>
                    <h3>${item.designation}</h3>
                    <h4>${item.company}</h4>
                    <p>${item.description}</p>
                </div>
            </div>
        `).join("");


    // SKILLS SECTION
    document.getElementById("skills-list").innerHTML =
        portfolioConfig.skills.map(item => `
            <div class="col-md-6 col-lg-4">
                <div class="skill-card">
                    <span class="skill-category">${item.category}</span>
                    <h3>${item.name}</h3>
                </div>
            </div>
        `).join("");


    // MOBILE NAVIGATION
    document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {
        link.addEventListener("click", function () {

            const navbar = document.getElementById("mainNavbar");

            if (navbar.classList.contains("show")) {
                bootstrap.Collapse
                    .getOrCreateInstance(navbar)
                    .hide();
            }
        });
    });
/*
    // PROJECTS SECTION
    document.getElementById("projects-list").innerHTML =
        portfolioConfig.projects.map(item => `
            <div class="col-md-6">
                <div class="project-card">
                    <div class="project-image">
                        <img src="${item.image}" alt="${item.title}"
                             loading="lazy">
                    </div>

                    <div class="project-content">
                        <span class="skill-category">${item.category}</span>
                        <h3>${item.title}</h3>
                        <p>${item.description}</p>
                        <a href="${item.link}"
                           class="project-link"
                           target="_blank"
                           rel="noopener noreferrer">
                            View Project →
                        </a>
                    </div>
                </div>
            </div>
        `).join("");
*/

    // ACHIEVEMENTS SECTION
    document.getElementById("achievements-list").innerHTML =
        portfolioConfig.achievements.map(item => `
            <div class="col-md-6 col-lg-4">
                <div class="achievement-card">
                    <div class="achievement-icon">★</div>
                    <span class="timeline-date">${item.year}</span>
                    <h3>${item.title}</h3>
                    <p>${item.organization}</p>
                </div>
            </div>
        `).join("");


    // CONTACT SECTION
    document.getElementById("contact-heading").textContent =
        portfolioConfig.contact.heading;

    document.getElementById("contact-description").textContent =
        portfolioConfig.contact.description;

    document.getElementById("contact-email").textContent =
        portfolioConfig.contact.email;

    document.getElementById("contact-email").href =
        "mailto:" + portfolioConfig.contact.email;

    document.getElementById("contact-location").textContent =
        portfolioConfig.contact.location;

    document.getElementById("contact-form-button").href =
        portfolioConfig.contactFormUrl;


    // FOOTER
    document.getElementById("footer-name").textContent =
        portfolioConfig.name;

    document.getElementById("current-year").textContent =
        new Date().getFullYear();

});
