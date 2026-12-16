document.addEventListener("DOMContentLoaded", function () {

    const elements = document.querySelectorAll(
        ".card, .content-box, .hero-text"
    );

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(function (element) {
        element.classList.add("reveal");
        observer.observe(element);
    });

});
