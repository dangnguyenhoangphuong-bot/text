
/**
 * SexEdu by Trang - Landing Page Logic
 * Optimized for ES6 Module and Production Deployment
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Cập nhật năm hiện tại cho Footer
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear().toString();

    // 2. Sticky CTA Bar Logic
    const stickyCta = document.getElementById('sticky-cta');
    const header = document.querySelector('header');
    
    if (stickyCta && header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > header.clientHeight - 80) {
                stickyCta.classList.remove('-translate-y-full');
                stickyCta.classList.add('translate-y-0');
            } else {
                stickyCta.classList.add('-translate-y-full');
                stickyCta.classList.remove('translate-y-0');
            }
        });
    }

    // 3. Accordion (FAQ) Logic
    const faqContainer = document.getElementById('faq-container');
    if (faqContainer) {
        faqContainer.addEventListener('click', (e) => {
            const button = (e.target as HTMLElement).closest('button');
            if (!button) return;

            const item = button.parentElement;
            const content = item?.querySelector('.accordion-content');
            const icon = button.querySelector('svg');
            
            if (content) {
                const isOpen = !content.classList.contains('hidden');
                
                // Đóng tất cả các mục khác (optional)
                faqContainer.querySelectorAll('.accordion-content').forEach(c => c.classList.add('hidden'));
                faqContainer.querySelectorAll('button svg').forEach(s => s.classList.remove('rotate-180'));
                
                if (!isOpen) {
                    content.classList.remove('hidden');
                    icon?.classList.add('rotate-180');
                }
            }
        });
    }

    // 4. Modal Logic
    const modal = document.getElementById('message-modal');
    const modalBox = modal?.querySelector('.relative');
    const openBtn = document.getElementById('open-modal-btn');
    const openCard = document.getElementById('message-card-trigger');
    const closeBtn = document.getElementById('close-modal-btn');
    const overlay = document.getElementById('modal-overlay');
    const modalCta = document.getElementById('modal-cta');

    const openModal = () => {
        if (!modal) return;
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
        setTimeout(() => modalBox?.classList.replace('scale-95', 'scale-100'), 10);
    };

    const closeModal = () => {
        if (!modal) return;
        modalBox?.classList.replace('scale-100', 'scale-95');
        setTimeout(() => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            document.body.style.overflow = 'auto';
        }, 250);
    };

    openBtn?.addEventListener('click', openModal);
    openCard?.addEventListener('click', openModal);
    closeBtn?.addEventListener('click', closeModal);
    overlay?.addEventListener('click', closeModal);
    modalCta?.addEventListener('click', () => {
        closeModal();
        document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
    });

    // 5. Form Handling & Toast
    const form = document.getElementById('registration-form') as HTMLFormElement;
    const toast = document.getElementById('toast');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Ở đây bạn có thể thêm logic gửi dữ liệu đi (Fetch API)
            // Ví dụ: await fetch('your-endpoint', { method: 'POST', body: new FormData(form) });
            
            showToast();
            form.reset();
        });
    }

    function showToast() {
        if (!toast) return;
        toast.classList.remove('hidden');
        toast.classList.add('animate-bounce');
        
        setTimeout(() => {
            toast.classList.add('hidden');
            toast.classList.remove('animate-bounce');
        }, 4000);
    }

    // 6. Back to Top Button
    const backToTopBtn = document.getElementById('back-to-top');
    backToTopBtn?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 7. Scroll Reveal Animations (Intersection Observer)
    const observerOptions = { threshold: 0.15 };
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.benefit-card, .pricing-card, section h2, .message-card').forEach(el => {
        revealObserver.observe(el);
    });
});
