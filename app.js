// Hamburger Menu Toggle

        const hamburger = document.getElementById('hamburger');
        const navLinks = document.getElementById('navLinks');

        hamburger.addEventListener('click', () => {
            // Toggle the 'active' class on the menu
            navLinks.classList.toggle('active');
            
            // Optional: Animate hamburger to X
            // Aap chaho to yahan hamburger icon ko cross 'X' mein badalne ka code bhi add kar sakte ho
        });

        // Close menu when a link is clicked
        document.querySelectorAll('.nav-links li a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    
        const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1 // Trigger when 10% of the item is visible
    });

    // Target all cards
    document.querySelectorAll('.card').forEach(card => {
        observer.observe(card);
    });





    document.addEventListener('DOMContentLoaded', function() {
    const headers = document.querySelectorAll('.accordion-header');

    headers.forEach(header => {
        header.addEventListener('click', function() {
            const item = this.closest('.accordion-item');
            const content = item.querySelector('.accordion-content');
            const icon = item.querySelector('.icon');
            const isExpanded = item.classList.contains('expanded');

            // Agar pehle se khula hai toh band kar do
            if (isExpanded) {
                item.classList.remove('expanded');
                icon.classList.remove('fa-minus');
                icon.classList.add('fa-plus');
            } else {
                // Agar band hai toh pehle sabko band kar do (Optional: sirf ek hi khula rakhne ke liye)
                document.querySelectorAll('.accordion-item.expanded').forEach(openItem => {
                    if (openItem !== item) {
                        openItem.classList.remove('expanded');
                        openItem.querySelector('.icon').classList.remove('fa-minus');
                        openItem.querySelector('.icon').classList.add('fa-plus');
                    }
                });

                // Phir current item ko khol do
                item.classList.add('expanded');
                icon.classList.remove('fa-plus');
                icon.classList.add('fa-minus');
            }
        });
    });
});



const items = document.querySelectorAll(".accordion-item");

items.forEach(item => {
  const header = item.querySelector(".accordion-header");
  const icon = item.querySelector(".icon");

  header.addEventListener("click", () => {
    const isActive = item.classList.contains("active");

    // close all
    items.forEach(i => {
      i.classList.remove("active");
      i.querySelector(".icon").textContent = "+";
    });

    // open only if it was closed
    if (!isActive) {
      item.classList.add("active");
      icon.textContent = "−";
    }
  });
});



















        document.addEventListener('DOMContentLoaded', () => {
            const wrapper = document.querySelector('.slides-wrapper');
            const slides = document.querySelectorAll('.testimonial-slide');
            const prevBtn = document.querySelector('.prev-btn');
            const nextBtn = document.querySelector('.next-btn');
            const dotsContainer = document.querySelector('.dots-container');
            
            // currentIndex now moves in steps of 2 (0, 2, 4...)
            let currentIndex = 0; 
            const totalSlides = slides.length;
            // Total steps required: e.g., 4 slides / 2 = 2 steps
            const totalSteps = Math.ceil(totalSlides / 2); 

            // Initialize Dots
            dotsContainer.innerHTML = '';
            for(let i = 0; i < totalSteps; i++) {
                const dot = document.createElement('span');
                dot.classList.add('dot');
                if (i === 0) {
                    dot.classList.add('active');
                }
                // Bind dot click to the starting index of that step (0, 2, 4, ...)
                dot.addEventListener('click', () => {
                    goToSlide(i * 2); 
                });
                dotsContainer.appendChild(dot);
            }

            const dots = document.querySelectorAll('.dot');

            // Function to update the visual state 
            function updateSlider() {
                // Calculate offset: Step 0 moves 0%, Step 1 moves -100%
                const currentStep = Math.floor(currentIndex / 2);
                const offset = -currentStep * 100;
                wrapper.style.transform = `translateX(${offset}%)`;

                // Update active dot
                dots.forEach((dot, index) => {
                    dot.classList.remove('active');
                    if (index === currentStep) {
                        dot.classList.add('active');
                    }
                });
                
                // Update active-slide class for elevation on the two visible cards
                slides.forEach((slide, index) => {
                    slide.classList.remove('active-slide');
                    // In desktop view (where 2 are visible), mark the first card as active for CSS elevation
                    if (index === currentIndex) { 
                        slide.classList.add('active-slide');
                    }
                });
                
                // Handle arrow visibility
                prevBtn.disabled = (currentIndex === 0);
                // Disable next button if the next step would go beyond the last available pair
                nextBtn.disabled = (currentIndex >= totalSlides - 2); 
            }

            // Function to move to a specific slide index (must be 0, 2, 4...)
            function goToSlide(index) {
                // Ensure index is valid and is a step start (even number)
                if (index >= 0 && index < totalSlides && index % 2 === 0) {
                    currentIndex = index;
                    updateSlider();
                }
            }

            // Event listeners for arrows
            prevBtn.addEventListener('click', () => {
                goToSlide(currentIndex - 2); 
            });

            nextBtn.addEventListener('click', () => {
                goToSlide(currentIndex + 2); 
            });

            // Initial setup
            updateSlider();
        });





    
// contact us secton javascript

        
    



// end



// slider 


let index = 0;
const slider = document.getElementById("slider");
const dots = document.querySelectorAll(".dot");

function update(){
    slider.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach(dot => dot.classList.remove("active"));
    dots[index].classList.add("active");
}

function next(){
    index = (index + 1) % dots.length;
    update();
}

function prev(){
    index = (index - 1 + dots.length) % dots.length;
    update();
}

function goTo(i){
    index = i;
    update();
}


// end 


















const text = "Navigating the digital landscape for success"; // Aapka text
const speed = 70; // Typing speed (jitna kam, utna fast)
let indexs = 0;
const target = document.getElementById("typing-text");

function type() {
    if (indexs < text.length) {
        // Text dikhana aur aakhir mein cursor lagana
        target.innerHTML = text.substring(0, indexs + 1) + '<span class="cursor"></span>';
        indexs++;
        setTimeout(type, speed);
    } else {
        // Khatam hone par cursor blink karta rahega
        target.innerHTML = text + '<span class="cursor"></span>';
    }
}

// Animation start karein
window.onload = type;