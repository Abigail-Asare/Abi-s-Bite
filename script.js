document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Smooth Scrolling & Active Link Tracking ---
    const navLinks = document.querySelectorAll('.nav-links a, .btn-main, .btn-order');
    const sections = document.querySelectorAll('section');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Only handle internal anchor links
            if (targetId && targetId.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const offset = 80; // Space for the fixed navbar
                    const targetPosition = targetSection.offsetTop - offset;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Update active link on scroll
    window.addEventListener('scroll', () => {
        let current = "";
        const offset = 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - offset) {
                current = section.getAttribute('id');
            }
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });

        // Sticky Navbar Effect
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('sticky');
        } else {
            navbar.classList.remove('sticky');
        }
    });

    // --- 2. Menu Filtering Logic ---
    const filterBtns = document.querySelectorAll('.filter-list li');
    const menuItems = document.querySelectorAll('.menu-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.filter-list li.active').classList.remove('active');
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            menuItems.forEach(item => {
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    item.style.display = 'flex'; // Use flex to maintain card layout
                    setTimeout(() => { item.style.opacity = '1'; }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.display = 'none';
                }
            });
        });
    });

    // --- 3. Interactive Cart Counter ---
    let cartCount = 0;
    const badge = document.querySelector('.badge');

    document.addEventListener('click', (e) => {
        // Targets both the + button and the "Order Now" buttons in offers
        if (e.target.closest('.add-to-cart-btn') || e.target.closest('.add-btn')) {
            const clickedBtn = e.target.closest('button');
            
            cartCount++;
            badge.innerText = cartCount;

            // Badge Animation
            badge.style.transform = 'scale(1.5)';
            setTimeout(() => { badge.style.transform = 'scale(1)'; }, 200);

            // Button Feedback
            const originalContent = clickedBtn.innerHTML;
            clickedBtn.innerHTML = '<i class="fa fa-check"></i>';
            clickedBtn.classList.add('btn-success');
            
            setTimeout(() => {
                clickedBtn.innerHTML = originalContent;
                clickedBtn.classList.remove('btn-success');
            }, 800);
        }
    });

    // --- 4. Booking & Form Handling ---
    const reservationForm = document.getElementById('reservationForm');
    if (reservationForm) {
        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = reservationForm.querySelector('button[type="submit"]');
            
            submitBtn.innerText = "Confirmed! ✓";
            submitBtn.style.background = "#28a745";

            setTimeout(() => {
                submitBtn.innerText = "Confirm Booking";
                submitBtn.style.background = "#ffbe33";
                reservationForm.reset();
            }, 3000);
        });
    }
});