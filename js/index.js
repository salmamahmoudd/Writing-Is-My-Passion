var form = document.getElementById("contactForm");
var nameInput = document.getElementById("name");
var emailInput = document.getElementById("email");
var messageInput = document.getElementById("message");
var nameError = document.getElementById("nameError");
var emailError = document.getElementById("emailError");
var messageError = document.getElementById("messageError");
var successMessage = document.getElementById("successMessage");

function validateName(){
    var group = nameInput.closest(".form-group");

    if(nameInput.value.trim() === ""){
        group.classList.add("error");
        return false;
    }

    group.classList.remove("error");
    return true;
}

function validateEmail(){
    var group = emailInput.closest(".form-group");
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if(!emailPattern.test(emailInput.value.trim())){
        group.classList.add("error");
        return false;
    }

    group.classList.remove("error");
    return true;
}

function validateMessage(){
    var group = messageInput.closest(".form-group");

    if(messageInput.value.trim() === ""){
        group.classList.add("error");
        return false;
    }

    group.classList.remove("error");
    return true;
}

if(nameInput){
    nameInput.addEventListener("input",validateName);
}

if(emailInput){
    emailInput.addEventListener("input",validateEmail);
}

if(messageInput){
    messageInput.addEventListener("input",validateMessage);
}

if(form){
    form.addEventListener("submit",function(e){
        e.preventDefault();

        var validName = validateName();
        var validEmail = validateEmail();
        var validMessage = validateMessage();

        if(validName && validEmail && validMessage){
            successMessage.classList.add("show");
            form.reset();

            setTimeout(function(){
                successMessage.classList.remove("show");
            },4000);
        }else{
            successMessage.classList.remove("show");
        }
    });
}

var navbar = document.getElementById("mainNavbar");
var backToTop = document.getElementById("backToTop");

window.addEventListener("scroll",function(){

    if(window.scrollY > 60){
        navbar.classList.add("scrolled");
    }else{
        navbar.classList.remove("scrolled");
    }

    if(window.scrollY > 500){
        backToTop.classList.add("show");
    }else{
        backToTop.classList.remove("show");
    }

    updateActiveLink();
});

function updateActiveLink(){

    var sections = document.querySelectorAll("section[id]");
    var links = document.querySelectorAll(".nav-link");

    var current = "";

    sections.forEach(function(section){
        var sectionTop = section.offsetTop - 150;

        if(window.scrollY >= sectionTop){
            current = section.getAttribute("id");
        }
    });

    links.forEach(function(link){
        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){
            link.classList.add("active");
        }
    });
}

if(backToTop){
    backToTop.addEventListener("click",function(){
        window.scrollTo({
            top:0,
            behavior:"smooth"
        });
    });
}

document.querySelectorAll(".nav-link").forEach(function(link){
    link.addEventListener("click",function(){
        var navbarCollapse = document.getElementById("navbarSupportedContent");

        if(navbarCollapse.classList.contains("show")){
            var bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);

            if(bsCollapse){
                bsCollapse.hide();
            }
        }
    });
});

var searchForm = document.getElementById("searchForm");

if(searchForm){
    searchForm.addEventListener("submit",function(e){
        e.preventDefault();

        var search = document.getElementById("search");
        var value = search.value.trim();

        if(value !== ""){
            document.getElementById("awards").scrollIntoView({
                behavior:"smooth"
            });
            search.value = "";
        }
    });
}

var counters = document.querySelectorAll(".counter");
var counterStarted = false;

function startCounters(){

    if(counterStarted){
        return;
    }

    var iconsSection = document.querySelector(".icons");

    if(!iconsSection){
        return;
    }

    var position = iconsSection.getBoundingClientRect();

    if(position.top < window.innerHeight && position.bottom > 0){

        counterStarted = true;

        counters.forEach(function(counter){

            var target = Number(counter.getAttribute("data-target"));
            var current = 0;
            var duration = 1600;
            var increment = target / (duration / 16);

            function updateCounter(){

                current += increment;

                if(current < target){
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                }else{
                    counter.textContent = target + "+";
                }
            }

            updateCounter();
        });
    }
}

window.addEventListener("scroll",startCounters);
startCounters();

var revealElements = document.querySelectorAll(".about-wrapper,.award-card,.stat-card,.contact-wrapper");

revealElements.forEach(function(element){
    element.classList.add("reveal");
});

var observer = new IntersectionObserver(function(entries){

    entries.forEach(function(entry){

        if(entry.isIntersecting){
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }

    });

},{
    threshold:0.12
});

revealElements.forEach(function(element){
    observer.observe(element);
});

window.addEventListener("load",function(){

    var welcome = document.getElementById("welcomeMessage");

    if(welcome){

        setTimeout(function(){
            welcome.classList.add("show");
        },500);

        setTimeout(function(){
            welcome.classList.remove("show");
        },4500);
    }

    document.getElementById("currentYear").textContent = new Date().getFullYear();
});