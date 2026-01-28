
document.addEventListener('DOMContentLoaded', () => {
    // Current Year for Footer
    document.getElementById('current-year').textContent = new Date().getFullYear();

    // Sticky CTA Logic
    const stickyCta = document.getElementById('sticky-cta');
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > header.offsetHeight - 100) {
            stickyCta.classList.remove('-translate-y-full');
            stickyCta.classList.add('translate-y-0');
        } else {
            stickyCta.classList.add('-translate-y-full');
            stickyCta.classList.remove('translate-y-0');
        }
    });

    // Accordion Logic
    const accordionItems = document.querySelectorAll('.accordion-item');
    
    accordionItems.forEach(item => {
        const button = item.querySelector('button');
        const content = item.querySelector('.accordion-content');
        const icon = button.querySelector('svg');
        
        button.addEventListener('click', () => {
            const isOpen = !content.classList.contains('hidden');
            
            // Close all other items (optional, but cleaner)
            accordionItems.forEach(otherItem => {
                otherItem.querySelector('.accordion-content').classList.add('hidden');
                otherItem.querySelector('svg').classList.remove('rotate-180');
            });
            
            if (!isOpen) {
                content.classList.remove('hidden');
                icon.classList.add('rotate-180');
            } else {
                content.classList.add('hidden');
                icon.classList.remove('rotate-180');
            }
        });
    });

    // Modal Controls
    const modal = document.getElementById('message-modal');
    window.openModal = () => {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
        setTimeout(() => {
            modal.querySelector('.relative').classList.remove('scale-95');
            modal.querySelector('.relative').classList.add('scale-100');
        }, 10);
    };

    window.closeModal = () => {
        modal.querySelector('.relative').classList.remove('scale-100');
        modal.querySelector('.relative').classList.add('scale-95');
        setTimeout(() => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            document.body.style.overflow = 'auto';
        }, 200);
    };

    // Form Validation & Submission
    const form = document.getElementById('registration-form');
    const toast = document.getElementById('toast');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Basic Validation is handled by HTML5 required
        const formData = {
            name: document.getElementById('full_name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            goal: form.querySelector('input[name="goal"]:checked').value,
            message: document.getElementById('message').value
        };

        console.log('Submission Received:', formData);
        
        // Success Toast
        showToast();
        form.reset();
    });

    function showToast() {
        toast.classList.remove('hidden');
        toast.classList.add('fade-in-up');
        
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 4000);
    }

    // Back to Top
    const backToTopBtn = document.getElementById('back-to-top');
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.benefit-card, .pricing-card, section h2, section h3').forEach(el => {
        observer.observe(el);
    });
});
