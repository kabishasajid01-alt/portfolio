document.addEventListener('DOMContentLoaded', function () {

    var hamburger = document.getElementById('hamburger');
    var navLinks  = document.getElementById('navLinks');

    // Hamburger click — menu open/close
    hamburger.addEventListener('click', function () {
        var isOpen = navLinks.classList.toggle('open');
        hamburger.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', isOpen);
    });

    // Kisi bhi link par click karne se menu band ho jaye
    var links = navLinks.querySelectorAll('a');
    links.forEach(function (link) {
        link.addEventListener('click', function () {
            navLinks.classList.remove('open');
            hamburger.classList.remove('open');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });

    // Page ke kisi aur jagah click karne se bhi band ho
    document.addEventListener('click', function (e) {
        if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
            navLinks.classList.remove('open');
            hamburger.classList.remove('open');
            hamburger.setAttribute('aria-expanded', 'false');
        }
    });

});


// right navbar

const sections = document.querySelectorAll("section");
const links = document.querySelectorAll(".nav-links");

const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      links.forEach(link=>link.classList.remove("active"));

      document
        .querySelector(`a[href="#${entry.target.id}"]`)
        .classList.add("active");
    }
  });
},{threshold:0.5});

sections.forEach(section=>observer.observe(section));


// skill

document.addEventListener("DOMContentLoaded", function () {

    let circles = document.querySelectorAll(".circlee");

    circles.forEach(circle => {
        let percent = circle.getAttribute("data-percent");

        // span directly select (no class)
        let number = circle.querySelector("span");

        number.innerHTML = percent + "%";

        let color;
        if (percent < 50) color = "#7FA26A";
        else if (percent < 80) color = "#7FA26A";
        else color = "#7FA26A";

        circle.style.background = `conic-gradient(${color} ${percent}%, #ddd ${percent}%)`;
    });

});

