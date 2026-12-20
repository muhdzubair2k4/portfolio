/* Portfolio v2 interactions
   - Mobile navigation
   - Sticky header state
   - Rotating role text
   - Scroll reveal + active section highlighting
*/

(() => {
    "use strict";

    const doc = document;
    const body = doc.body;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    /* ----------------------------------------------------------------------
       Header scroll state
       ---------------------------------------------------------------------- */
    const header = doc.querySelector("[data-header]");

    const updateHeader = () => {
        if (!header) return;
        header.classList.toggle("is-scrolled", window.scrollY > 12);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });

    /* ----------------------------------------------------------------------
       Mobile navigation
       ---------------------------------------------------------------------- */
    const navToggle = doc.querySelector("[data-nav-toggle]");
    const nav = doc.querySelector("[data-nav]");
    const navBackdrop = doc.querySelector("[data-nav-backdrop]");

    const setNavOpen = (open) => {
        if (!navToggle || !nav) return;

        body.classList.toggle("nav-open", open);
        navToggle.setAttribute("aria-expanded", String(open));
        navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");

        if (open) {
            const firstLink = nav.querySelector("a");
            if (firstLink) {
                nav.getBoundingClientRect();
                firstLink.focus({ preventScroll: true });
            }
        } else if (nav.contains(doc.activeElement)) {
            navToggle.focus();
        }
    };

    if (navToggle && nav) {
        navToggle.addEventListener("click", () => {
            setNavOpen(!body.classList.contains("nav-open"));
        });

        nav.addEventListener("click", (event) => {
            if (event.target.closest("a") && window.matchMedia("(max-width: 900px)").matches) {
                setNavOpen(false);
            }
        });

        if (navBackdrop) {
            navBackdrop.addEventListener("click", () => setNavOpen(false));
        }

        doc.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && body.classList.contains("nav-open")) {
                setNavOpen(false);
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 900 && body.classList.contains("nav-open")) {
                setNavOpen(false);
            }
        });
    }

    /* ----------------------------------------------------------------------
       Rotating role text
       ---------------------------------------------------------------------- */
    const typedEl = doc.querySelector("[data-words]");

    if (typedEl) {
        const words = (typedEl.dataset.words || typedEl.textContent || "")
            .split("|")
            .map((word) => word.trim())
            .filter(Boolean);

        if (words.length > 1) {
            let wordIndex = 0;
            let charIndex = words[0].length;
            let deleting = true;
            let typeTimer = null;
            let started = false;

            const clearTyping = () => {
                window.clearTimeout(typeTimer);
                typeTimer = null;
                started = false;
            };

            const resetTyping = () => {
                clearTyping();
                wordIndex = 0;
                charIndex = words[0].length;
                deleting = true;
                typedEl.textContent = words[0];
            };

            const tick = () => {
                const word = words[wordIndex];

                if (deleting) {
                    charIndex -= 1;
                    typedEl.textContent = word.slice(0, Math.max(charIndex, 0));

                    if (charIndex <= 0) {
                        deleting = false;
                        wordIndex = (wordIndex + 1) % words.length;
                        typeTimer = window.setTimeout(tick, 350);
                    } else {
                        typeTimer = window.setTimeout(tick, 55);
                    }
                    return;
                }

                charIndex += 1;
                typedEl.textContent = word.slice(0, charIndex);

                if (charIndex >= word.length) {
                    deleting = true;
                    typeTimer = window.setTimeout(tick, 1900);
                } else {
                    typeTimer = window.setTimeout(tick, 95);
                }
            };

            const startTyping = () => {
                if (started || reduceMotion.matches) return;
                started = true;
                typeTimer = window.setTimeout(() => {
                    deleting = true;
                    tick();
                }, 2200);
            };

            if (reduceMotion.matches) {
                resetTyping();
            } else {
                startTyping();
            }

            if (typeof reduceMotion.addEventListener === "function") {
                reduceMotion.addEventListener("change", (event) => {
                    if (event.matches) {
                        resetTyping();
                    } else {
                        startTyping();
                    }
                });
            }
        }
    }

    /* ----------------------------------------------------------------------
       Scroll reveal
       ---------------------------------------------------------------------- */
    const revealEls = doc.querySelectorAll(".reveal");

    if (revealEls.length) {
        if (!("IntersectionObserver" in window)) {
            revealEls.forEach((el) => el.classList.add("is-visible"));
        } else {
            const revealObserver = new IntersectionObserver(
                (entries, observer) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add("is-visible");
                            observer.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
            );

            revealEls.forEach((el) => revealObserver.observe(el));
        }
    }

    /* ----------------------------------------------------------------------
       Active nav link
       ---------------------------------------------------------------------- */
    const navLinks = Array.from(doc.querySelectorAll(".nav-link"));
    const sections = navLinks
        .map((link) => {
            const id = link.getAttribute("href");
            return id && id.startsWith("#") ? doc.querySelector(id) : null;
        })
        .filter(Boolean);

    if (navLinks.length && sections.length && "IntersectionObserver" in window) {
        const setActive = (id) => {
            navLinks.forEach((link) => {
                const isActive = link.getAttribute("href") === `#${id}`;
                link.classList.toggle("active", isActive);
                if (isActive) {
                    link.setAttribute("aria-current", "page");
                } else {
                    link.removeAttribute("aria-current");
                }
            });
        };

        const sectionObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActive(entry.target.id);
                    }
                });
            },
            { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
        );

        sections.forEach((section) => sectionObserver.observe(section));
    }
})();
