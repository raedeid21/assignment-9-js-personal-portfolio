


//         theme            //

let switchbtn = document.getElementById("theme-toggle-button")

switchbtn.addEventListener("click", function () {
    switchbtn.classList.toggle("flex-none");
    document.querySelector("html").classList.toggle("dark")
})






//             nav             //


let navLinks = document.querySelectorAll("#header .nav-links a");

window.addEventListener("scroll", function () {

    navLinks.forEach(function (link) {

        let section = document.querySelector(link.getAttribute("href"));

        if (!section) return;

        let top = section.offsetTop;
        let height = section.offsetHeight;
        let scroll = window.scrollY;

        if (scroll >= top - 150 && scroll < top + height - 150) {

            navLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            link.classList.add("active");

        }

    });

});






//            nav&tap            //


let navtabBtn = document.querySelectorAll("#portfolio-filters button");

let portfolioItems = document.querySelectorAll(".portfolio-item");

for (let i = 0; i < navtabBtn.length; i++) {

    navtabBtn[i].addEventListener("click", function () {

        let category = navtabBtn[i].getAttribute("data-filter");

        
        for (let j = 0; j < navtabBtn.length; j++) {

            navtabBtn[j].classList.remove(
                "active",
                "bg-linear-to-r",
                "from-primary",
                "to-secondary",
                "text-white"
            );

            navtabBtn[j].classList.add(
                "bg-white",
                "dark:bg-slate-800",
                "text-slate-600",
                "dark:text-slate-300",
                "border",
                "border-slate-300",
                "dark:border-slate-700"
            );

            navtabBtn[j].setAttribute("aria-pressed", "false");
        }

        navtabBtn[i].classList.remove(
            "bg-white",
            "dark:bg-slate-800",
            "text-slate-600",
            "dark:text-slate-300",
            "border",
            "border-slate-300",
            "dark:border-slate-700"
        );

        navtabBtn[i].classList.add(
            "active",
            "bg-linear-to-r",
            "from-primary",
            "to-secondary",
            "text-white"
        );

        navtabBtn[i].setAttribute("aria-pressed", "true");

        
        let items = document.querySelectorAll(
            category === "all"
                ? ".portfolio-item"
                : `.portfolio-item[data-category="${category}"]`
        );

        portfolioItems.forEach(function (item) {
            item.style.display = "none";
        });

        items.forEach(function (item) {
            item.style.display = "";
        });

    });

}








//          carosiol        //






let carousel = document.getElementById("testimonials-carousel");

let nextbtn = document.getElementById("next-testimonial");

let prevbtn = document.getElementById("prev-testimonial");

let testimonials = document.querySelectorAll(".testimonial-card");

let indicators = document.querySelectorAll(".carousel-indicator");

let currentIndex = 0;



function updateIndicators() {

    for (let i = 0; i < indicators.length; i++) {

        indicators[i].classList.add("bg-slate-400", "dark:bg-slate-600");
        indicators[i].classList.remove("bg-accent", "scale-125");

    }

    indicators[currentIndex].classList.remove("bg-slate-400", "dark:bg-slate-600");
    indicators[currentIndex].classList.add("bg-accent", "scale-125");

}



nextbtn.addEventListener("click", function () {

    currentIndex++;

    if (currentIndex == 4) {
        currentIndex = 0;
    }

    carousel.style.transform = `translateX(${currentIndex * 33.33}%)`;

    updateIndicators();

});




prevbtn.addEventListener("click", function () {

    currentIndex--;

    if (currentIndex == -1) {
        currentIndex = 3;
    }

    carousel.style.transform = `translateX(${currentIndex * 33.33}%)`;

    updateIndicators();

});

for (let i = 0; i < indicators.length; i++) {

    indicators[i].addEventListener("click", function (e) {

        currentIndex = Number(e.target.getAttribute("data-index"));

        carousel.style.transform = `translateX(${currentIndex * 33.33}%)`;

        updateIndicators();

    });

}













//         setting side            //




let settingsButton = document.getElementById("settings-toggle");
let settingsSidebar = document.getElementById("settings-sidebar");
let closeSettingsButton = document.getElementById("close-settings");

settingsButton.addEventListener("click", function () {
    settingsButton.style.right = "20rem";
    settingsSidebar.classList.remove("translate-x-full");
    settingsSidebar.classList.add("translate-x-0");

    settingsButton.setAttribute("aria-expanded", "true");
    settingsSidebar.setAttribute("aria-hidden", "false");
});

closeSettingsButton.addEventListener("click", function () {
    settingsButton.style.right = "0";
    settingsSidebar.classList.add("translate-x-full");
    settingsSidebar.classList.remove("translate-x-0");

    settingsButton.setAttribute("aria-expanded", "false");
    settingsSidebar.setAttribute("aria-hidden", "true");
});

let bodyElement = document.querySelector("body");
let htmlElement = document.documentElement;

let fontButtons = document.querySelectorAll(".font-option");

fontButtons[1].classList.add("active", "border-primary", "bg-slate-50", "dark:bg-slate-800");
fontButtons[1].classList.remove("border-slate-200", "dark:border-slate-700");

for (let i = 0; i < fontButtons.length; i++) {

    fontButtons[i].addEventListener("click", function () {

        for (let j = 0; j < fontButtons.length; j++) {
            fontButtons[j].classList.add("border-slate-200", "dark:border-slate-700");
            fontButtons[j].classList.remove("active", "border-primary", "bg-slate-50", "dark:bg-slate-800");
        }

        this.classList.add("active", "border-primary", "bg-slate-50", "dark:bg-slate-800");

        bodyElement.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
        bodyElement.classList.add(`font-${this.getAttribute("data-font")}`);

    });
}


let themeButtons = document.querySelectorAll("#theme-colors-grid button");

for (let i = 0; i < themeButtons.length; i++) {

    themeButtons[i].addEventListener("click", function () {

        for (let j = 0; j < themeButtons.length; j++) {
            themeButtons[j].classList.remove(
                "ring-2",
                "ring-primary",
                "ring-offset-2",
                "ring-offset-white",
                "dark:ring-offset-slate-900"
            );
        }

        this.classList.add(
            "ring-2",
            "ring-primary",
            "ring-offset-2",
            "ring-offset-white",
            "dark:ring-offset-slate-900"
        );

        htmlElement.style.setProperty("--color-primary", this.getAttribute("data-primary"));
        htmlElement.style.setProperty("--color-secondary", this.getAttribute("data-secondary"));
        htmlElement.style.setProperty("--color-accent", this.getAttribute("data-accent"));

    });
}


let resetButton = document.getElementById("reset-settings");

resetButton.addEventListener("click", function () {

    

    for (let i = 0; i < fontButtons.length; i++) {

        fontButtons[i].classList.add("border-slate-200", "dark:border-slate-700");

        fontButtons[i].classList.remove(
            "active",
            "border-primary",
            "bg-slate-50",
            "dark:bg-slate-800"
        );
    }

    fontButtons[1].classList.add("active", "border-primary", "bg-slate-50", "dark:bg-slate-800");
    fontButtons[1].classList.remove("border-slate-200", "dark:border-slate-700");

    bodyElement.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
    bodyElement.classList.add("font-tajawal");

    for (let i = 0; i < themeButtons.length; i++) {

        themeButtons[i].classList.remove(
            "ring-2",
            "ring-primary",
            "ring-offset-2",
            "ring-offset-white",
            "dark:ring-offset-slate-900"
        );
    }
    themeButtons[0].classList.add(
        "ring-2",
        "ring-primary",
        "ring-offset-2",
        "ring-offset-white",
        "dark:ring-offset-slate-900"
    );
    htmlElement.style.setProperty("--color-primary", themeButtons[0].getAttribute("data-primary"));
    htmlElement.style.setProperty("--color-secondary", themeButtons[0].getAttribute("data-secondary"));
    htmlElement.style.setProperty("--color-accent", themeButtons[0].getAttribute("data-accent"));

    settingsButton.style.right = "0";

    settingsSidebar.classList.add("translate-x-full");
    settingsSidebar.classList.remove("translate-x-0");

    settingsButton.setAttribute("aria-expanded", "false");
    settingsSidebar.setAttribute("aria-hidden", "true");

});









           //      rocket      //

let  rokcet = document.getElementById("scroll-to-top")
let herosec = document.getElementById("hero-section")
function herosection() {
  if (window.scrollY < herosec.offsetHeight) {
    rokcet
.classList.remove("visible");
    rokcet
.classList.add("invisible", "opacity-0");
  } else {
    rokcet
.classList.remove("invisible", "opacity-0");
    rokcet
.classList.add("visible");
  }
}

function gotop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

rokcet.onclick = function () {
  gotop();
};

window.onscroll = function () {
  herosection()
}







