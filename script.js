





document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('main-header');
    const nav = document.getElementById('main-nav');
    const menuToggle = document.querySelector('.menu-toggle');


    menuToggle.addEventListener('click', () => {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true' || false;


        nav.classList.toggle('active');


        menuToggle.setAttribute('aria-expanded', !isExpanded);


        const icon = menuToggle.querySelector('i');
        if (icon.classList.contains('fa-bars')) {

            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
            menuToggle.classList.add('is-active');
        } else {

            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
            menuToggle.classList.remove('is-active');
        }
    });


    nav.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 992) {
                nav.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');


                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
                menuToggle.classList.remove('is-active');
            }
        });
    });



    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
});


document.getElementById('current-year').textContent = new Date().getFullYear();







const lazyLoad = () => {
    const lazyImages = document.querySelectorAll('.lazy-img');
    const config = {
        rootMargin: '0px 0px 50px 0px',
        threshold: 0.01
    };

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries, self) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const lazyImage = entry.target;
                    if (lazyImage.dataset.src) {
                        lazyImage.src = lazyImage.dataset.src;
                        lazyImage.classList.add('loaded');
                        lazyImage.removeAttribute('data-src');
                        self.unobserve(lazyImage);
                    }
                }
            });
        }, config);

        lazyImages.forEach(image => observer.observe(image));
    } else {

        lazyImages.forEach(image => {
            if (image.dataset.src) {
                image.src = image.dataset.src;
                image.classList.add('loaded');
            }
        });
    }
};

lazyLoad();







const heroSlider = document.getElementById('hero-slider');
const slides = heroSlider ? heroSlider.querySelectorAll('.slide') : [];
const dotsContainer = document.querySelector('.slider-dots');
let currentSlide = 0;
const intervalTime = 2000;
let slideInterval;

if (slides.length > 0) {

    const showSlide = (index) => {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
        });
        slides[index].classList.add('active');


        dotsContainer.querySelectorAll('.dot').forEach((dot, i) => {
            dot.classList.remove('active');
            if (i === index) {
                dot.classList.add('active');
            }
        });

        currentSlide = index;
    };


    const nextSlide = () => {
        let nextIndex = (currentSlide + 1) % slides.length;
        showSlide(nextIndex);
    };


    const startSlider = () => {
        stopSlider();
        slideInterval = setInterval(nextSlide, intervalTime);
    };


    const stopSlider = () => {
        clearInterval(slideInterval);
    };


    slides.forEach((_, i) => {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        dot.setAttribute('role', 'button');
        dot.setAttribute('tabindex', '0');
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.addEventListener('click', () => {
            stopSlider();
            showSlide(i);
            startSlider();
        });
        dot.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                dot.click();
            }
        });
        dotsContainer.appendChild(dot);
    });


    heroSlider.querySelector('.prev').addEventListener('click', () => {
        stopSlider();
        let prevIndex = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(prevIndex);
        startSlider();
    });

    heroSlider.querySelector('.next').addEventListener('click', () => {
        stopSlider();
        nextSlide();
        startSlider();
    });


    heroSlider.addEventListener('mouseover', stopSlider);
    heroSlider.addEventListener('mouseleave', startSlider);


    showSlide(0);
    startSlider();
}








const galleryCarousel = document.getElementById('gallery-carousel');
const carouselSlides = galleryCarousel ? galleryCarousel.querySelectorAll('.carousel-slide') : [];
let currentCarouselSlide = 0;
const carouselIntervalTime = 2000;
let carouselInterval;

if (carouselSlides.length > 0) {
    const showCarouselSlide = (index) => {
        carouselSlides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (i === index) {
                slide.classList.add('active');
            }
        });
        currentCarouselSlide = index;
    };

    const nextCarouselSlide = () => {
        let nextIndex = (currentCarouselSlide + 1) % carouselSlides.length;
        showCarouselSlide(nextIndex);
    };

    const startCarousel = () => {
        carouselInterval = setInterval(nextCarouselSlide, carouselIntervalTime);
    };


    showCarouselSlide(0);
    startCarousel();
}







const galleryItems = document.querySelectorAll('.gallery-item');
const lightboxModal = document.getElementById('gallery-lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxCaption = document.getElementById('lightbox-caption');
const videoCards = document.querySelectorAll('.video-card');
const videoModal = document.getElementById('video-modal');
const videoPlayerContainer = document.getElementById('video-player-container');
const confirmationModal = document.getElementById('confirmation-modal');
const modalCloseButtons = document.querySelectorAll('.modal-close');


const openModal = (modal) => {
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    modal.focus();
    document.body.style.overflow = 'hidden';
};

const closeModal = (modal) => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
};


galleryItems.forEach(item => {
    const showLightbox = () => {
        const imgSrc = item.getAttribute('data-img');
        const captionText = item.getAttribute('data-caption');

        lightboxImage.src = imgSrc;
        lightboxImage.alt = captionText;


        lightboxImage.style.width = '800px';
        lightboxImage.style.height = '600px';

        lightboxCaption.textContent = captionText;
        openModal(lightboxModal);
    };

    item.addEventListener('click', showLightbox);
    item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            showLightbox();
        }
    });
});



videoCards.forEach(card => {
    const playVideo = () => {
        const videoType = card.getAttribute('data-video-type');
        const videoUrl = card.getAttribute('data-video-url');

        videoPlayerContainer.innerHTML = '';

        let content;
        if (videoType === 'html5') {
            content = document.createElement('video');
            content.setAttribute('src', videoUrl);
            content.setAttribute('controls', '');
            content.setAttribute('autoplay', '');
            content.setAttribute('playsinline', '');
            content.setAttribute('poster', card.querySelector('.video-poster').src || '');
        } else if (videoType === 'iframe') {
            content = document.createElement('iframe');
            content.setAttribute('src', videoUrl);
            content.setAttribute('frameborder', '0');
            content.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
            content.setAttribute('allowfullscreen', '');
        }

        if (content) {
            videoPlayerContainer.appendChild(content);
            openModal(videoModal);
        }
    };

    card.addEventListener('click', playVideo);
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            playVideo();
        }
    });
});


videoModal.querySelector('.modal-close').addEventListener('click', () => {
    videoPlayerContainer.innerHTML = '';
});



modalCloseButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const modal = e.target.closest('.modal');
        if (modal) {
            closeModal(modal);
        }
    });
});


document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.is-open').forEach(modal => {
            closeModal(modal);
        });
    }
});


window.addEventListener('click', (e) => {
    document.querySelectorAll('.modal.is-open').forEach(modal => {
        if (e.target === modal) {
            closeModal(modal);
        }
    });
});








const form = document.getElementById('contact-form');

const fields = [
    { id: 'name', check: (v) => v.trim().length > 0, msg: 'Full Name is required.' },
    { id: 'email', check: (v) => v.match(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/), msg: 'A valid Email is required.' },
    { id: 'subject', check: (v) => v.trim().length > 0, msg: 'Subject is required.' },
    { id: 'message', check: (v) => v.trim().length >= 10, msg: 'Message must be at least 10 characters long.' },
    { id: 'category', check: (v) => v !== '', msg: 'Please select an interested category.' }
];

const validateField = (input, { check, msg }) => {
    const value = input.value;
    const errorElement = document.getElementById(`${input.id}-error`);
    let isValid = true;

    if (input.type === 'radio') {
        const radioGroup = document.getElementsByName(input.name);
        isValid = Array.from(radioGroup).some(radio => radio.checked);
        const radioError = document.querySelector('.form-group-radio').nextElementSibling;
        if (radioError) {
            if (!isValid) {
                radioError.textContent = 'Please select a preferred contact method.';
            } else {
                radioError.textContent = '';
            }
        }
        return isValid;
    }

    if (input.hasAttribute('required') || value.trim() !== '') {
        if (!check(value)) {
            errorElement.textContent = msg;
            input.classList.add('error');
            isValid = false;
        } else {
            errorElement.textContent = '';
            input.classList.remove('error');
        }
    }
    return isValid;
};

const validateForm = () => {
    let isFormValid = true;

    fields.forEach(field => {
        const input = document.getElementById(field.id);
        if (input && !validateField(input, field)) {
            isFormValid = false;
        }
    });

    const radioGroup = document.getElementsByName('contact-method');
    const isRadioSelected = Array.from(radioGroup).some(radio => radio.checked);
    const radioError = document.querySelector('.form-group-radio').nextElementSibling;

    if (radioError) {
        if (!isRadioSelected) {
            radioError.textContent = 'Please select a preferred contact method.';
            isFormValid = false;
        } else {
            radioError.textContent = '';
        }
    }

    return isFormValid;
};


form.querySelectorAll('input, textarea, select').forEach(input => {
    const fieldConfig = fields.find(f => f.id === input.id);
    if (fieldConfig) {
        input.addEventListener('blur', () => validateField(input, fieldConfig));
    } else if (input.name === 'contact-method') {
        input.addEventListener('blur', () => {
            const isRadioSelected = Array.from(document.getElementsByName('contact-method')).some(radio => radio.checked);
            const radioError = document.querySelector('.form-group-radio').nextElementSibling;
            if (radioError) {
                if (!isRadioSelected) {
                    radioError.textContent = 'Please select a preferred contact method.';
                } else {
                    radioError.textContent = '';
                }
            }
        });
    }
});



form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (validateForm()) {
        console.log('Form data is valid. Simulating submission...');
        form.reset();
        openModal(confirmationModal);
    } else {
        console.log('Form validation failed. Please check errors.');
    }
});


document.querySelector('#confirmation-modal .modal-close-btn').addEventListener('click', () => {
    closeModal(confirmationModal);
});
