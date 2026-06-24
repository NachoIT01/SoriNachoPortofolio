
window.addEventListener("load", () => {
    document.querySelector(".hero").style.opacity = "1";
});

const counters = document.querySelectorAll(".counter");
const logos = document.querySelectorAll(".logos img");

let started = false;

function startCounting() {
    if (started) return;

    const section = document.querySelector(".stats");
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop < window.innerHeight - 100) {
        started = true;

        counters.forEach(counter => {
            const target = +counter.getAttribute("data-target");
            let count = 0;

            const update = () => {
                const increment = target / 50;

                if (count < target) {
                    count += increment;
                    counter.innerText = Math.ceil(count);
                    setTimeout(update, 30);
                } else {
                    counter.innerText = target + "+";
                }
            };

            update();
        });

       
        logos.forEach((logo, index) => {
            setTimeout(() => {
                logo.classList.add("show");
            }, index * 150);
        });
    }
}

window.addEventListener("scroll", startCounting);

const testimonials = document.querySelectorAll(".testimonial");
let current = 0;

function changeTestimonial() {
    testimonials[current].classList.remove("active");

    current = (current + 1) % testimonials.length;

    testimonials[current].classList.add("active");
}


setInterval(changeTestimonial, 8000);