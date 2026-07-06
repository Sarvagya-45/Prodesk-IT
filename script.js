//..LOADER..//

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    loader.style.opacity = "0";

    setTimeout(() => {

        loader.style.display = "none";

    }, 300);

});

//..DARK MODE..//

const themeToggle =
document.getElementById("themeToggle");

const savedTheme =
localStorage.getItem("theme");

if(savedTheme === "dark"){

    document.body.classList.add("dark");

    themeToggle.innerHTML =
    '<i class="fa-solid fa-sun"></i>';

}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(
        document.body.classList.contains("dark")
    ){

        localStorage.setItem(
            "theme",
            "dark"
        );

        themeToggle.innerHTML =
        '<i class="fa-solid fa-sun"></i>';

    }
    else{

        localStorage.setItem(
            "theme",
            "light"
        );

        themeToggle.innerHTML =
        '<i class="fa-solid fa-moon"></i>';

    }

});

//..MOBILE MENU..//

const menuBtn =
document.getElementById("menuBtn");

const navLinks =
document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle(
        "mobile-open"
    );

});

// Close menu when link clicked

document
.querySelectorAll(".nav-links a")
.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove(
            "mobile-open"
        );

    });

});

//..ACTIVE NAVIGATION..//

const sections =
document.querySelectorAll("section");

const navItems =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
        section.offsetTop - 150;

        const sectionHeight =
        section.offsetHeight;

        if(
            pageYOffset >= sectionTop &&
            pageYOffset <
            sectionTop + sectionHeight
        ){
            current =
            section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove(
            "active-link"
        );

        if(
            link.getAttribute("href")
            === `#${current}`
        ){

            link.classList.add(
                "active-link"
            );

        }

    });

});

//..COUNTER ANIMATION..//

const counters =
document.querySelectorAll(".counter");

const counterObserver =
new IntersectionObserver(

(entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            const counter =
            entry.target;

            const target =
            +counter.dataset.target;

            let count = 0;

            const increment =
            target / 100;

            const updateCounter = () => {

                if(count < target){

                    count += increment;

                    counter.innerText =
                    Math.ceil(count);

                    requestAnimationFrame(
                        updateCounter
                    );

                }
                else{

                    if(target === 98){

                        counter.innerText =
                        target + "%";

                    }
                    else if(target === 24){

                        counter.innerText =
                        target + "/7";

                    }
                    else{

                        counter.innerText =
                        target + "+";

                    }

                }

            };

            updateCounter();

            counterObserver.unobserve(
                counter
            );

        }

    });

},
{
    threshold:0.5
}

);

counters.forEach(counter => {

    counterObserver.observe(counter);

});

//..SCROLL REVEAL ANIMATION..//

const revealElements =
document.querySelectorAll(
`
.service-card,
.step,
.portfolio-card,
.testimonial,
.cta-box
`
);

const revealObserver =
new IntersectionObserver(

(entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";

            entry.target.style.transform =
            "translateY(0)";

        }

    });

},
{
    threshold:0.15
}

);

revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform =
    "translateY(60px)";

    element.style.transition =
    "all .8s ease";

    revealObserver.observe(element);

});

//..CONTACT FORM..//

const contactForm =
document.getElementById("contactForm");

contactForm.addEventListener(
"submit",
(e) => {

    e.preventDefault();

    const name =
    contactForm
    .querySelector(
        'input[type="text"]'
    )
    .value
    .trim();

    const email =
    contactForm
    .querySelector(
        'input[type="email"]'
    )
    .value
    .trim();

    const phone =
    contactForm
    .querySelector(
        'input[type="tel"]'
    )
    .value
    .trim();

    const message =
    contactForm
    .querySelector(
        "textarea"
    )
    .value
    .trim();

    if(
        !name ||
        !email ||
        !phone ||
        !message
    ){

        alert(
            "Please fill all fields."
        );

        return;
    }

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(
        !emailPattern.test(email)
    ){

        alert(
            "Please enter a valid email."
        );

        return;
    }

    alert(
        "Thank you! Your message has been submitted successfully."
    );

    contactForm.reset();

});

//..NAVBAR SCROLL EFFECT..//

const navbar =
document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        navbar.style.padding =
        "14px 8%";

        navbar.style.boxShadow =
        "0 10px 30px rgba(0,0,0,.15)";

    }
    else{

        navbar.style.padding =
        "18px 8%";

        navbar.style.boxShadow =
        "none";

    }

});

//..SMOOTH BUTTON GLOW..//

const buttons =
document.querySelectorAll(
".primary-btn"
);

buttons.forEach(button => {

    button.addEventListener(
    "mouseenter",
    () => {

        button.style.boxShadow =
        "0 0 30px rgba(255,255,255,.4)";

    });

    button.addEventListener(
    "mouseleave",
    () => {

        button.style.boxShadow =
        "none";

    });

});

//..CURRENT YEAR AUTO UPDATE..//

const copyright =
document.querySelector(
".copyright"
);

if(copyright){

    const year =
    new Date().getFullYear();

    copyright.innerHTML =
    `© ${year} Prodesk IT. All Rights Reserved.`;

}

const backToTop =
document.getElementById(
"backToTop"
);

window.addEventListener(
"scroll",
() => {

    if(window.scrollY > 500){

        backToTop.style.opacity = "1";

    }
    else{

        backToTop.style.opacity = "0";

    }

});