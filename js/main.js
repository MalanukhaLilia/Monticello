"use strict";

document.addEventListener('DOMContentLoaded', () => {

    const slides = document.querySelectorAll('.hero__slide');
    const dots = document.querySelectorAll('.hero__dot');
    const scrollBtn = document.getElementById('hero-scroll-btn');
    let currentSlide = 0;
    let slideInterval;
    const slideSpeed = 5000;

    function showSlide(index) {
        if (index >= slides.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slides.length - 1;
        } else {
            currentSlide = index;
        }

        slides.forEach((slide, i) => {
            if (i === currentSlide) {
                slide.classList.add('hero__slide--active');
            } else {
                slide.classList.remove('hero__slide--active');
            }
        });

        dots.forEach((dot, i) => {
            if (i === currentSlide) {
                dot.classList.add('hero__dot--active');
            } else {
                dot.classList.remove('hero__dot--active');
            }
        });
    }

    function startAutoPlay() {
        stopAutoPlay();
        slideInterval = setInterval(() => {
            showSlide(currentSlide + 1);
        }, slideSpeed);
    }

    function stopAutoPlay() {
        if (slideInterval) {
            clearInterval(slideInterval);
        }
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            startAutoPlay();
        });
    });

    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.addEventListener('mouseenter', stopAutoPlay);
        heroSection.addEventListener('mouseleave', startAutoPlay);
    }

    if (scrollBtn) {
        scrollBtn.addEventListener('click', () => {
            const aboutSection = document.getElementById('about');
            if (aboutSection) {
                aboutSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    if (slides.length > 0) {
        startAutoPlay();
    }


    const newsGrid = document.querySelector('.news__grid');
    const newsItems = document.querySelectorAll('.news__item');
    const newsDots = document.querySelectorAll('.news__dot');
    const newsPrevBtn = document.querySelector('.news__arrow--prev');
    const newsNextBtn = document.querySelector('.news__arrow--next');
    let currentNewsIndex = 0;

    function getVisibleCardsCount() {
        if (window.innerWidth <= 768) return 1;
        if (window.innerWidth <= 992) return 2;
        return 3;
    }

    function getMaxIndex() {
        const visibleCards = getVisibleCardsCount();
        return Math.max(0, newsItems.length - visibleCards);
    }

    function updateDotsVisibility() {
        const maxIndex = getMaxIndex();
        newsDots.forEach((dot, i) => {
            if (i > maxIndex) {
                dot.style.display = 'none';
            } else {
                dot.style.display = 'block';
            }
        });
    }

    function showNews(index) {
        const maxIndex = getMaxIndex();

        if (index > maxIndex) {
            currentNewsIndex = 0;
        } else if (index < 0) {
            currentNewsIndex = maxIndex;
        } else {
            currentNewsIndex = index;
        }

        if (newsItems.length > 0) {
            const itemWidth = newsItems[0].getBoundingClientRect().width;
            const gap = 30;
            const offset = currentNewsIndex * (itemWidth + gap);
            newsGrid.style.transform = `translateX(-${offset}px)`;
        }


        newsDots.forEach((dot, i) => {
            if (i === currentNewsIndex) {
                dot.classList.add('news__dot--active');
            } else {
                dot.classList.remove('news__dot--active');
            }
        });

        updateDotsVisibility();
    }

    if (newsPrevBtn) {
        newsPrevBtn.addEventListener('click', () => {
            showNews(currentNewsIndex - 1);
        });
    }

    if (newsNextBtn) {
        newsNextBtn.addEventListener('click', () => {
            showNews(currentNewsIndex + 1);
        });
    }

    newsDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showNews(index);
        });
    });

    window.addEventListener('resize', () => {
        showNews(currentNewsIndex);
    });


    if (newsItems.length > 0) {
        showNews(0);
    }


    let galleryItems = Array.from(document.querySelectorAll('.gallery__item'));
    const lightbox = document.getElementById('gallery-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.querySelector('.lightbox__close');
    const lightboxPrev = document.querySelector('.lightbox__arrow--prev');
    const lightboxNext = document.querySelector('.lightbox__arrow--next');
    let currentImgIndex = 0;
    let imagesData = [];

    function updateImagesData() {
        galleryItems = Array.from(document.querySelectorAll('.gallery__item'));
        imagesData = galleryItems.map((item, index) => {
            const img = item.querySelector('img.gallery__img');
            return {
                src: img.getAttribute('src') || img.src,
                alt: img.getAttribute('alt') || `Gallery Image ${index + 1}`,
                element: item
            };
        });

        imagesData.forEach((data, index) => {
            if (!data.element.dataset.hasLightboxListener) {
                data.element.addEventListener('click', () => {
                    openLightbox(index);
                });
                data.element.dataset.hasLightboxListener = 'true';
            }
        });
    }

    function updateLightboxImage() {
        if (imagesData.length > 0) {
            lightboxImg.src = imagesData[currentImgIndex].src;
            lightboxImg.alt = imagesData[currentImgIndex].alt;
            lightboxCaption.textContent = `Image ${currentImgIndex + 1} of ${imagesData.length}`;
        }
    }

    function openLightbox(index) {
        currentImgIndex = index;
        updateLightboxImage();
        lightbox.classList.add('lightbox--open');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('lightbox--open');
        document.body.style.overflow = '';
    }

    function nextImage() {
        currentImgIndex = (currentImgIndex + 1) % imagesData.length;
        updateLightboxImage();
    }

    function prevImage() {
        currentImgIndex = (currentImgIndex - 1 + imagesData.length) % imagesData.length;
        updateLightboxImage();
    }

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', prevImage);
    }

    if (lightboxNext) {
        lightboxNext.addEventListener('click', nextImage);
    }


    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }


    document.addEventListener('keydown', (e) => {
        if (lightbox && lightbox.classList.contains('lightbox--open')) {
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowRight') {
                nextImage();
            } else if (e.key === 'ArrowLeft') {
                prevImage();
            }
        }
    });


    updateImagesData();


    const seeMoreBtn = document.getElementById('gallery-see-more-btn');
    if (seeMoreBtn) {
        seeMoreBtn.addEventListener('click', () => {
            const hiddenItems = document.querySelectorAll('.gallery__item--hidden');
            hiddenItems.forEach((item) => {
                item.classList.remove('gallery__item--hidden');
                item.classList.add('gallery__item--show-animation');
            });

            seeMoreBtn.style.display = 'none';

            updateImagesData();
        });
    }


    const projectCards = document.querySelectorAll('.projects .card');
    const projectModal = document.getElementById('project-details-modal');

    if (projectModal) {
        const modalClose = projectModal.querySelector('.modal__close');
        const modalImg = projectModal.querySelector('.modal__img');
        const modalSubtitleTop = projectModal.querySelector('.modal__subtitle__top');
        const modalSubtitleMain = projectModal.querySelector('.modal__subtitle__main');
        const modalText = projectModal.querySelector('.modal__text');
        const modalAddress = projectModal.querySelector('.modal__address');

        function openProjectModal(card) {
            const img = card.querySelector('.card__img-wrapper img');
            const subtitleTop = card.querySelector('.content__subtitle__top');
            const subtitleMain = card.querySelector('.content__subtitle__main');
            const text = card.querySelector('.content__text');
            const address = card.querySelector('.content__location');

            if (img && modalImg) modalImg.src = img.src;
            if (subtitleTop && modalSubtitleTop) modalSubtitleTop.textContent = subtitleTop.textContent;
            if (subtitleMain && modalSubtitleMain) modalSubtitleMain.textContent = subtitleMain.textContent;
            if (text && modalText) modalText.textContent = text.textContent;
            if (address && modalAddress) modalAddress.textContent = address.textContent;

            projectModal.classList.add('modal--open');
            document.body.style.overflow = 'hidden';
        }

        function closeProjectModal() {
            projectModal.classList.remove('modal--open');
            document.body.style.overflow = '';
        }

        projectCards.forEach((card) => {
            const moreBtn = card.querySelector('.btn--more');
            if (moreBtn) {
                moreBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    openProjectModal(card);
                });
            }
        });

        if (modalClose) {
            modalClose.addEventListener('click', closeProjectModal);
        }

        projectModal.addEventListener('click', (e) => {
            if (e.target === projectModal) {
                closeProjectModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (projectModal.classList.contains('modal--open')) {
                if (e.key === 'Escape') {
                    closeProjectModal();
                }
            }
        });
    }


    const contactForm = document.querySelector('.contact__form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = contactForm.querySelector('input[name="name"]');
            const emailInput = contactForm.querySelector('input[name="email"]');
            const submitBtn = contactForm.querySelector('.btn--submit');

            const name = nameInput.value.trim();
            const email = emailInput.value.trim();

            if (name === '' || email === '') {
                alert('Please fill in all required fields.');
                return;
            }

            nameInput.disabled = true;
            emailInput.disabled = true;
            submitBtn.disabled = true;
            submitBtn.textContent = 'SENDING...';

            setTimeout(() => {
                contactForm.innerHTML = `
                    <div class="contact__success">
                        <div class="contact__success-icon-wrapper">
                            <svg width="24" height="18" viewBox="0 0 24 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M2 9L9 16L22 2" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>
                        <h3 class="contact__success-title">Thank you, ${name}!</h3>
                        <p class="contact__success-text">Your message has been sent successfully. We will contact you at <strong>${email}</strong> soon.</p>
                    </div>
                `;
            }, 1000);
        });
    }
});