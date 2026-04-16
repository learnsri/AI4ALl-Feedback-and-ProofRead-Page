function load_header_footer() {
    const header = document.getElementById("header_main");
    const footer = document.getElementById("footer_main");

    // Load header once
    const xhr1 = new XMLHttpRequest();
    xhr1.open("GET", "templates/header.php", true);
    xhr1.onload = function() {
        if(xhr1.status == 200){
            header.innerHTML = xhr1.responseText;
        }
    }
    xhr1.send();

    // Function to load footer with retry
    function loadFooter(retries = 5, delay = 1000) {
        const xhr2 = new XMLHttpRequest();
        xhr2.open("GET", "templates/footer.php", true);
        xhr2.onload = function() {
            if(xhr2.status == 200){
                footer.innerHTML = xhr2.responseText;
            } else if(retries > 0){
                setTimeout(() => loadFooter(retries - 1, delay), delay);
            }
        }
        xhr2.onerror = function() {
            if(retries > 0){
                setTimeout(() => loadFooter(retries - 1, delay), delay);
            }
        }
        xhr2.send();
    }

    // Start loading footer
    loadFooter();
}


load_header_footer();

document.addEventListener('DOMContentLoaded', function() {
    setTimeout(function() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        if (hamburger && navMenu) {
            hamburger.addEventListener('click', function() {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
            });
        }
        
        const langButtons = document.querySelectorAll('.lang-btn');
        
        if (langButtons.length > 0) {
            langButtons.forEach(button => {
                button.addEventListener('click', function() {
                    langButtons.forEach(btn => btn.classList.remove('active'));
                    this.classList.add('active');
                });
            });
        }
        
        window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 40) {
            navbar.style.boxShadow = '0 10px 24px rgba(10, 31, 54, 0.07)';
            navbar.style.borderBottomColor = 'rgba(15, 31, 52, 0.10)';
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            navbar.style.boxShadow = '0 6px 18px rgba(10, 31, 54, 0.04)';
            navbar.style.borderBottomColor = 'rgba(15, 31, 52, 0.08)';
            navbar.style.background = 'rgba(255, 255, 255, 0.97)';
        }
    }
});
        
        const searchButton = document.querySelector('.search-bar button');
        const searchInput = document.querySelector('.search-bar input');
        
        if (searchButton && searchInput) {
            searchButton.addEventListener('click', function() {
                if (searchInput.value.trim() !== '') {
                    alert('Searching for: ' + searchInput.value);
                    searchInput.value = '';
                }
            });
        }
        
        // const featureItems = document.querySelectorAll('.feature-item');
        
        // if (featureItems.length > 0) {
        //     featureItems.forEach(item => {
        //         item.addEventListener('mouseenter', function() {
        //             this.style.transform = 'translateY(-5px)';
        //             this.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)';
        //         });
                
        //         item.addEventListener('mouseleave', function() {
        //             this.style.transform = 'translateY(0)';
        //             this.style.boxShadow = 'none';
        //         });
        //     });
        // }
    }, 1000);
});