 
/* =========================================================
   HEADER SCROLL
========================================================= */

const marketHeader =
    document.getElementById("marketHeader");


window.addEventListener("scroll", () => {

    if (!marketHeader) return;

    if (window.scrollY > 50) {

        marketHeader.classList.add("scrolled");

    } else {

        marketHeader.classList.remove("scrolled");

    }

});



/* =========================================================
   MOBILE MENU
========================================================= */

const hamburger =
    document.getElementById("hamburger");

const mobileMenu =
    document.getElementById("mobileMenu");

const mobileExit =
    document.getElementById("mobileExit");

const mobileLinks =
    document.querySelectorAll(".mobile-link");


function openMobileMenu() {

    if (!mobileMenu) return;

    mobileMenu.classList.add("open");

    document.body.style.overflow = "hidden";

}


function closeMobileMenu() {

    if (!mobileMenu) return;

    mobileMenu.classList.remove("open");

    document.body.style.overflow = "";

}


/* HAMBURGER */

if (hamburger) {

    hamburger.addEventListener(
        "click",
        openMobileMenu
    );

}


/* CLOSE BUTTON */

if (mobileExit) {

    mobileExit.addEventListener(
        "click",
        closeMobileMenu
    );

}


/* MOBILE LINKS */

mobileLinks.forEach(link => {

    link.addEventListener(
        "click",
        closeMobileMenu
    );

});



/* =========================================================
   ESCAPE KEY CLOSE MOBILE MENU
========================================================= */

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        mobileMenu &&
        mobileMenu.classList.contains("open")
    ) {

        closeMobileMenu();

    }

});



/* =========================================================
   HERO VIDEO SLIDER
========================================================= */

const heroVideos =
    document.querySelectorAll(".hero-video");

const videoDots =
    document.querySelectorAll(".video-dot");


let currentVideo = 0;

let videoInterval = null;


function showVideo(index) {

    if (!heroVideos.length) return;

    heroVideos.forEach((video, i) => {

        video.classList.remove(
            "active-video"
        );

        if (i === index) {

            video.classList.add(
                "active-video"
            );

            video.play().catch(() => {});

        } else {

            video.pause();

        }

    });


    videoDots.forEach((dot, i) => {

        dot.classList.toggle(
            "active",
            i === index
        );

    });


    currentVideo = index;

}



function nextVideo() {

    if (!heroVideos.length) return;

    currentVideo++;

    if (
        currentVideo >= heroVideos.length
    ) {

        currentVideo = 0;

    }

    showVideo(currentVideo);

}



function startVideoRotation() {

    if (!heroVideos.length) return;

    clearInterval(videoInterval);

    videoInterval =
        setInterval(
            nextVideo,
            7000
        );

}


/* VIDEO DOTS */

videoDots.forEach(dot => {

    dot.addEventListener(
        "click",
        () => {

            const index =
                Number(
                    dot.dataset.video
                );

            showVideo(index);

            startVideoRotation();

        }
    );

});


/* START VIDEO */

if (heroVideos.length) {

    showVideo(0);

    startVideoRotation();

}



/* =========================================================
   AOS
========================================================= */

if (typeof AOS !== "undefined") {

    AOS.init({

        duration: 850,

        once: true,

        offset: 80,

        easing: "ease-out-cubic"

    });

}



/* =========================================================
   COUNTER ANIMATION
========================================================= */

const counters =
    document.querySelectorAll(
        "[data-count]"
    );


let counterStarted = false;


function animateCounters() {

    if (counterStarted) return;

    if (!counters.length) return;

    counterStarted = true;


    counters.forEach(counter => {

        const target =
            Number(
                counter.dataset.count
            );


        let current = 0;


        const increment =
            Math.max(
                1,
                Math.ceil(
                    target / 90
                )
            );


        const updateCounter = () => {

            current += increment;


            if (current >= target) {

                current = target;

            }


            counter.textContent =
                current.toLocaleString();


            if (current < target) {

                requestAnimationFrame(
                    updateCounter
                );

            }

        };


        updateCounter();

    });

}



/* =========================================================
   COUNTER OBSERVER
========================================================= */

const heroSection =
    document.querySelector(
        ".market-hero"
    );


if (
    heroSection &&
    counters.length
) {

    const counterObserver =
        new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        animateCounters();

                        counterObserver.disconnect();

                    }

                });

            },

            {
                threshold: 0.3
            }

        );


    counterObserver.observe(
        heroSection
    );

}



/* =========================================================
   ACTIVE NAV ON SCROLL
========================================================= */

const sections =
    document.querySelectorAll(
        "main section[id]"
    );


const navLinks =
    document.querySelectorAll(
        ".nav-link"
    );


function updateActiveNav() {

    let currentSection = "";


    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;


        if (
            window.scrollY >=
            sectionTop
        ) {

            currentSection =
                section.getAttribute(
                    "id"
                );

        }

    });


    navLinks.forEach(link => {

        link.classList.remove(
            "active"
        );


        if (
            link.getAttribute(
                "href"
            ) ===
            `#${currentSection}`
        ) {

            link.classList.add(
                "active"
            );

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNav
);


/* INITIAL ACTIVE NAV */

updateActiveNav();


/* =========================================================
   FARM FOOTER NEWSLETTER
   Email Validation + Success Message + Redirect
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const newsletterForm =
        document.querySelector(".farm-footer-newsletter-form");

    const emailInput =
        newsletterForm?.querySelector('input[type="email"]');


    if (!newsletterForm || !emailInput) {
        return;
    }


    newsletterForm.addEventListener("submit", function (event) {

        event.preventDefault();


        const email = emailInput.value.trim();


        /* =====================================================
           REMOVE OLD MESSAGE
        ===================================================== */

        const oldMessage =
            newsletterForm.querySelector(".farm-newsletter-message");

        if (oldMessage) {
            oldMessage.remove();
        }


        /* =====================================================
           CREATE MESSAGE FUNCTION
        ===================================================== */

        function showMessage(message, type) {

            const messageElement =
                document.createElement("div");

            messageElement.className =
                "farm-newsletter-message " + type;

            messageElement.textContent = message;

            newsletterForm.appendChild(messageElement);


            /* Automatically remove error message */

            if (type === "error") {

                setTimeout(function () {

                    messageElement.remove();

                }, 3000);

            }

        }


        /* =====================================================
           EMPTY EMAIL VALIDATION
        ===================================================== */

        if (email === "") {

            showMessage(
                "Please enter your email address.",
                "error"
            );

            emailInput.focus();

            return;
        }


        /* =====================================================
           EMAIL FORMAT VALIDATION
        ===================================================== */

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;


        if (!emailPattern.test(email)) {

            showMessage(
                "Please enter a valid email address.",
                "error"
            );

            emailInput.focus();

            return;
        }


        /* =====================================================
           SUCCESS MESSAGE
        ===================================================== */

        showMessage(
            "Successfully subscribed! Redirecting...",
            "success"
        );


        /* =====================================================
           CLEAR FORM
        ===================================================== */

        emailInput.value = "";


        /* =====================================================
           REDIRECT TO 404 PAGE
        ===================================================== */

        setTimeout(function () {

            window.location.href = "404.html";

        }, 1800);

    });

});




document.addEventListener("DOMContentLoaded", function () {

    const navLinks =
        document.querySelectorAll(".nav-link");

    /* Get current page */
    let currentPage =
        window.location.pathname
            .split("/")
            .pop()
            .toLowerCase();


    /* =====================================================
       DEFAULT PAGE
    ===================================================== */

    if (
        currentPage === "" ||
        currentPage === "/"
    ) {
        currentPage = "index.html";
    }


    /* =====================================================
       FIND CURRENT PAGE LINK
    ===================================================== */

    navLinks.forEach(link => {

        let linkPage =
            link.getAttribute("href")
                .split("/")
                .pop()
                .toLowerCase();


        /* Remove active */
        link.classList.remove("active");


        /* Add active to current page */
        if (linkPage === currentPage) {

            link.classList.add("active");

        }

    });

});



/* =========================================================
   STACKLY FARM MARKETPLACE
   CONTACT FORM VALIDATION
========================================================= */

document.addEventListener("DOMContentLoaded", function () {


    /* =====================================================
       CONTACT FORM
    ====================================================== */

    const contactForm =
        document.querySelector(".farm-contact-form");


    if (contactForm) {

        const nameInput =
            document.getElementById("contactName");

        const emailInput =
            document.getElementById("contactEmail");

        const phoneInput =
            document.getElementById("contactPhone");

        const subjectInput =
            document.getElementById("contactSubject");

        const messageInput =
            document.getElementById("contactMessage");

        const agreementCheckbox =
            contactForm.querySelector(
                '.farm-contact-checkbox input[type="checkbox"]'
            );

        const submitButton =
            contactForm.querySelector(".farm-contact-submit");


        /* =================================================
           CREATE ERROR MESSAGE
        ================================================== */

        function showError(input, message) {

            removeError(input);

            const group =
                input.closest(".farm-form-group");

            if (!group) {
                return;
            }

            const error =
                document.createElement("small");

            error.className = "farm-validation-error";

            error.textContent = message;

            group.appendChild(error);

            input.classList.add(
                "farm-input-error"
            );
        }


        /* =================================================
           REMOVE ERROR
        ================================================== */

        function removeError(input) {

            const group =
                input.closest(".farm-form-group");

            if (group) {

                const error =
                    group.querySelector(
                        ".farm-validation-error"
                    );

                if (error) {
                    error.remove();
                }
            }

            input.classList.remove(
                "farm-input-error"
            );
        }


        /* =================================================
           CHECK NAME
           Alphabetic characters + spaces only
        ================================================== */

        function validateName() {

            const name =
                nameInput.value.trim();


            if (name === "") {

                showError(
                    nameInput,
                    "Please enter your full name."
                );

                return false;
            }


            /*
             * Only A-Z, a-z and spaces
             */

            const namePattern =
                /^[A-Za-z]+(?:\s+[A-Za-z]+)*$/;


            if (!namePattern.test(name)) {

                showError(
                    nameInput,
                    "Name should contain only alphabets."
                );

                return false;
            }


            if (name.length < 2) {

                showError(
                    nameInput,
                    "Please enter a valid name."
                );

                return false;
            }


            removeError(nameInput);

            return true;
        }


        /* =================================================
           CHECK EMAIL
        ================================================== */

        function validateEmail() {

            const email =
                emailInput.value.trim();


            if (email === "") {

                showError(
                    emailInput,
                    "Please enter your email address."
                );

                return false;
            }


            /*
             * Email format
             * example@gmail.com
             */

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;


            if (!emailPattern.test(email)) {

                showError(
                    emailInput,
                    "Please enter a valid email address."
                );

                return false;
            }


            removeError(emailInput);

            return true;
        }


        /* =================================================
           CHECK PHONE
           Exactly 10 digits
        ================================================== */

        function validatePhone() {

            const phone =
                phoneInput.value.trim();


            if (phone === "") {

                showError(
                    phoneInput,
                    "Please enter your phone number."
                );

                return false;
            }


            /*
             * Exactly 10 digits
             */

            const phonePattern =
                /^[0-9]{10}$/;


            if (!phonePattern.test(phone)) {

                showError(
                    phoneInput,
                    "Phone number must contain exactly 10 digits."
                );

                return false;
            }


            /*
             * Don't allow all zeros
             */

            if (/^0{10}$/.test(phone)) {

                showError(
                    phoneInput,
                    "Please enter a valid phone number."
                );

                return false;
            }


            removeError(phoneInput);

            return true;
        }


        /* =================================================
           CHECK SUBJECT
        ================================================== */

        function validateSubject() {

            const subject =
                subjectInput.value.trim();


            if (subject === "") {

                showError(
                    subjectInput,
                    "Please select a subject."
                );

                return false;
            }


            removeError(subjectInput);

            return true;
        }


        /* =================================================
           CHECK MESSAGE
        ================================================== */

        function validateMessage() {

            const message =
                messageInput.value.trim();


            if (message === "") {

                showError(
                    messageInput,
                    "Please enter your message."
                );

                return false;
            }


            if (message.length < 10) {

                showError(
                    messageInput,
                    "Message must contain at least 10 characters."
                );

                return false;
            }


            removeError(messageInput);

            return true;
        }


        /* =================================================
           CHECK AGREEMENT
        ================================================== */

        function validateAgreement() {

            const oldError =
                contactForm.querySelector(
                    ".farm-checkbox-error"
                );


            if (oldError) {
                oldError.remove();
            }


            if (!agreementCheckbox.checked) {

                const error =
                    document.createElement("small");

                error.className =
                    "farm-checkbox-error";

                error.textContent =
                    "Please agree to the terms before submitting.";

                agreementCheckbox
                    .closest(".farm-contact-checkbox")
                    .appendChild(error);

                return false;
            }


            return true;
        }


        /* =================================================
           NAME INPUT
           Only alphabets and spaces
        ================================================== */

        nameInput.addEventListener(
            "input",
            function () {

                this.value =
                    this.value.replace(
                        /[^A-Za-z ]/g,
                        ""
                    );


                /*
                 * Prevent multiple spaces
                 */

                this.value =
                    this.value.replace(
                        /\s{2,}/g,
                        " "
                    );


                removeError(this);
            }
        );


        /* =================================================
           PHONE INPUT
           Only numbers
        ================================================== */

        phoneInput.addEventListener(
            "input",
            function () {

                this.value =
                    this.value.replace(
                        /[^0-9]/g,
                        ""
                    );


                /*
                 * Maximum 10 digits
                 */

                if (this.value.length > 10) {

                    this.value =
                        this.value.substring(
                            0,
                            10
                        );
                }


                removeError(this);
            }
        );


        /* =================================================
           EMAIL LIVE ERROR REMOVE
        ================================================== */

        emailInput.addEventListener(
            "input",
            function () {

                removeError(this);
            }
        );


        /* =================================================
           SUBJECT CHANGE
        ================================================== */

        subjectInput.addEventListener(
            "change",
            function () {

                removeError(this);
            }
        );


        /* =================================================
           MESSAGE LIVE ERROR REMOVE
        ================================================== */

        messageInput.addEventListener(
            "input",
            function () {

                removeError(this);
            }
        );


        /* =================================================
           CHECKBOX CHANGE
        ================================================== */

        agreementCheckbox.addEventListener(
            "change",
            function () {

                const error =
                    contactForm.querySelector(
                        ".farm-checkbox-error"
                    );

                if (error) {
                    error.remove();
                }
            }
        );


        /* =================================================
           FORM SUBMIT
        ================================================== */

        contactForm.addEventListener(
            "submit",
            function (event) {

                /*
                 * Stop normal form submission
                 */

                event.preventDefault();


                /* -----------------------------------------
                   VALIDATE ALL FIELDS
                ------------------------------------------ */

                const nameValid =
                    validateName();

                const emailValid =
                    validateEmail();

                const phoneValid =
                    validatePhone();

                const subjectValid =
                    validateSubject();

                const messageValid =
                    validateMessage();

                const agreementValid =
                    validateAgreement();


                /* -----------------------------------------
                   STOP IF INVALID
                ------------------------------------------ */

                if (
                    !nameValid ||
                    !emailValid ||
                    !phoneValid ||
                    !subjectValid ||
                    !messageValid ||
                    !agreementValid
                ) {

                    /*
                     * Find first invalid field
                     */

                    const firstError =
                        contactForm.querySelector(
                            ".farm-input-error"
                        );


                    if (firstError) {

                        firstError.focus();

                        firstError.scrollIntoView({
                            behavior: "smooth",
                            block: "center"
                        });
                    }


                    return;
                }


                /* =================================================
                   VALID FORM
                ================================================== */

                submitButton.disabled = true;

                submitButton.classList.add(
                    "farm-submit-loading"
                );


                submitButton.innerHTML = `
                    <i class="fa-solid fa-spinner fa-spin"></i>
                    Sending Message...
                `;


                /* -----------------------------------------
                   SHOW SUCCESS MESSAGE
                ------------------------------------------ */

                setTimeout(function () {

                    /*
                     * Create success message
                     */

                    const successMessage =
                        document.createElement("div");

                    successMessage.className =
                        "farm-form-success";

                    successMessage.innerHTML = `
                        <i class="fa-solid fa-circle-check"></i>
                        <span>
                            Message sent successfully!
                            Redirecting...
                        </span>
                    `;


                    contactForm.insertBefore(
                        successMessage,
                        submitButton
                    );


                    /* -------------------------------------
                       CLEAR FORM
                    -------------------------------------- */

                    contactForm.reset();


                    /*
                     * Remove any validation classes
                     */

                    [
                        nameInput,
                        emailInput,
                        phoneInput,
                        subjectInput,
                        messageInput
                    ].forEach(function (input) {

                        removeError(input);

                    });


                    /* -------------------------------------
                       REDIRECT TO 404
                    -------------------------------------- */

                    setTimeout(function () {

                        window.location.href =
                            "404.html";

                    }, 1800);


                }, 800);

            }
        );

    }


    /* =========================================================
       AOS INITIALIZATION
    ========================================================== */

    if (typeof AOS !== "undefined") {

        AOS.init({

            duration: 900,

            once: true,

            offset: 80,

            easing:
                "ease-out-cubic"

        });

    }

});



/* =========================================================
   CUSTOM SUBJECT DROPDOWN
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const customSelect =
        document.getElementById("farmSubjectSelect");

    const trigger =
        document.getElementById("farmSelectTrigger");

    const selectedText =
        document.getElementById("farmSelectedSubject");

    const hiddenInput =
        document.getElementById("contactSubject");

    const options =
        document.querySelectorAll(
            ".farm-select-option"
        );


    /* =====================================================
       SAFETY CHECK
    ====================================================== */

    if (
        !customSelect ||
        !trigger ||
        !selectedText ||
        !hiddenInput
    ) {
        return;
    }


    /* =====================================================
       OPEN / CLOSE DROPDOWN
    ====================================================== */

    trigger.addEventListener(
        "click",
        function (event) {

            event.stopPropagation();

            customSelect.classList.toggle("open");

            trigger.classList.toggle(
                "active"
            );

        }
    );


    /* =====================================================
       SELECT OPTION
    ====================================================== */

    options.forEach(function (option) {

        option.addEventListener(
            "click",
            function (event) {

                event.stopPropagation();


                const value =
                    this.getAttribute(
                        "data-value"
                    );

                const text =
                    this.textContent.trim();


                /* -----------------------------------------
                   UPDATE DISPLAY
                ------------------------------------------ */

                selectedText.textContent =
                    text;


                selectedText.style.color =
                    "#18251d";


                trigger.classList.add(
                    "selected"
                );


                /* -----------------------------------------
                   UPDATE HIDDEN INPUT
                ------------------------------------------ */

                hiddenInput.value =
                    value;


                /* -----------------------------------------
                   REMOVE OLD SELECTED
                ------------------------------------------ */

                options.forEach(
                    function (item) {

                        item.classList.remove(
                            "selected"
                        );

                    }
                );


                /* -----------------------------------------
                   ADD SELECTED
                ------------------------------------------ */

                this.classList.add(
                    "selected"
                );


                /* -----------------------------------------
                   CLOSE
                ------------------------------------------ */

                customSelect.classList.remove(
                    "open"
                );

                trigger.classList.remove(
                    "active"
                );


                /*
                 * Remove validation error
                 * if your form validation uses it.
                 */

                hiddenInput.dispatchEvent(
                    new Event("change", {
                        bubbles: true
                    })
                );

            }
        );

    });


    /* =====================================================
       CLOSE WHEN CLICKING OUTSIDE
    ====================================================== */

    document.addEventListener(
        "click",
        function () {

            customSelect.classList.remove(
                "open"
            );

            trigger.classList.remove(
                "active"
            );

        }
    );


    /* =====================================================
       KEYBOARD SUPPORT
    ====================================================== */

    trigger.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {

                event.preventDefault();

                customSelect.classList.toggle(
                    "open"
                );

                trigger.classList.toggle(
                    "active"
                );

            }


            if (event.key === "Escape") {

                customSelect.classList.remove(
                    "open"
                );

                trigger.classList.remove(
                    "active"
                );

            }

        }
    );

});




