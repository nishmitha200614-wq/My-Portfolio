document.addEventListener("DOMContentLoaded", function () {

    /* ---------- Scroll reveal (all pages) ---------- */
    var elements = document.querySelectorAll(
        ".card, .content-box, .hero-text, .resume-hero"
    );

    if ("IntersectionObserver" in window) {
        var revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        elements.forEach(function (element) {
            element.classList.add("reveal");
            revealObserver.observe(element);
        });
    }

    /* ---------- Resume page only ---------- */

    // Download as PDF (opens the print dialog; choose "Save as PDF")
    var printBtn = document.getElementById("print-btn");
    if (printBtn) {
        printBtn.addEventListener("click", function () {
            window.print();
        });
    }

    // Highlight the current section in the jump bar
    var jumpLinks = document.querySelectorAll(".resume-nav a");
    var sections = document.querySelectorAll(".resume-section");

    if (jumpLinks.length && sections.length && "IntersectionObserver" in window) {
        var sectionObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    jumpLinks.forEach(function (link) {
                        link.classList.toggle(
                            "current",
                            link.getAttribute("href") === "#" + entry.target.id
                        );
                    });
                }
            });
        }, { rootMargin: "-30% 0px -60% 0px" });

        sections.forEach(function (section) {
            sectionObserver.observe(section);
        });
    }

});
