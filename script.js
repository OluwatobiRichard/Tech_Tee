document.addEventListener("DOMContentLoaded", () => {

    const links = document.querySelectorAll(".nav-link");
    const menu = document.getElementById("menu-toggle");
    const navbar = document.getElementById("navbar");
    const button = document.getElementById("theme-toggle");

    /* Active Nav Link */
    links.forEach(link =>{
        link.addEventListener("click", function(){

            links.forEach(l => l.classList.remove("active"));
            this.classList.add("active");

            navbar.classList.remove("active");
        });
    });

    menu.addEventListener("click", () =>{
    navbar.classList.toggle("active");
});
document.addEventListener("click", (e) => {
    if (!navbar.contains(e.target) && !menu.contains(e.target)) {
        navbar.classList.remove("active");
    }
});

    /* Dark Mode */
    button.addEventListener("click", () =>{
        document.body.classList.toggle("dark-mode");

        if(document.body.classList.contains("dark-mode")){
            button.textContent = "🌙";
        }else{
            button.textContent = "☀️";
        }
    });

});