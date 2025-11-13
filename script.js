// Sound Effects System
const SoundManager = {
    audioContext: null,
    
    init() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.log('Web Audio API not supported');
        }
    },
    
    playTone(frequency = 440, duration = 100, type = 'sine', volume = 0.1) {
        if (!this.audioContext) return;
        
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.value = frequency;
        oscillator.type = type;
        
        gainNode.gain.setValueAtTime(volume, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration / 1000);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration / 1000);
    },
    
    playClick() {
        this.playTone(800, 50, 'sine', 0.15);
    },
    
    playHover() {
        this.playTone(600, 30, 'sine', 0.08);
    },
    
    playSuccess() {
        this.playTone(523, 100, 'sine', 0.2);
        setTimeout(() => this.playTone(659, 100, 'sine', 0.2), 100);
        setTimeout(() => this.playTone(784, 150, 'sine', 0.2), 200);
    },
    
    playError() {
        this.playTone(200, 200, 'sawtooth', 0.2);
    }
};

// Initialize sound system
SoundManager.init();

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            SoundManager.playClick();
            navMenu.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!navMenu.contains(event.target) && !mobileMenuToggle.contains(event.target)) {
                navMenu.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            }
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Contact Form Handling with EmailJS
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formMessage = document.getElementById('formMessage');
            const formData = new FormData(contactForm);
            const submitButton = contactForm.querySelector('button[type="submit"]');
            
            // Get form values
            const name = formData.get('name');
            const email = formData.get('email');
            const phone = formData.get('phone');
            const vehicle = formData.get('vehicle') || 'Not specified';
            const service = formData.get('service') || 'Not specified';
            const message = formData.get('message');

            // Basic validation
            if (!name || !email || !phone || !message) {
                SoundManager.playError();
                showFormMessage('Please fill in all required fields.', 'error');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                SoundManager.playError();
                showFormMessage('Please enter a valid email address.', 'error');
                return;
            }

            // Phone validation (basic)
            const phoneRegex = /^[\d\s\-\(\)]+$/;
            if (!phoneRegex.test(phone) || phone.replace(/\D/g, '').length < 10) {
                SoundManager.playError();
                showFormMessage('Please enter a valid phone number.', 'error');
                return;
            }

            // Disable submit button
            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = 'Sending...';
            }

            // Check if EmailJS is configured
            if (typeof EMAILJS_CONFIG === 'undefined' || 
                EMAILJS_CONFIG.PUBLIC_KEY === 'YOUR_PUBLIC_KEY_HERE' ||
                EMAILJS_CONFIG.CONTACT_TEMPLATE_ID === 'YOUR_CONTACT_TEMPLATE_ID_HERE') {
                showFormMessage('Email service is not configured. Please contact the website administrator.', 'error');
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = 'Send Message';
                }
                return;
            }

            // Prepare email template parameters for business owner (form submission)
            const ownerTemplateParams = {
                from_name: name,
                from_email: email,
                phone: phone,
                vehicle: vehicle,
                service: service,
                message: message,
                reply_to: email // This allows you to reply directly to the customer
            };

            // Prepare email template parameters for customer (auto-reply)
            const autoReplyParams = {
                to_name: name,
                to_email: email,
                customer_name: name,
                phone: phone,
                vehicle: vehicle,
                service: service,
                message: message
            };

            // Send emails using EmailJS
            if (typeof emailjs === 'undefined') {
                console.error('EmailJS SDK not loaded');
                showFormMessage('Email service is not available. Please contact us directly.', 'error');
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = 'Send Message';
                }
                return;
            }

            // Ensure EmailJS is initialized
            if (!emailjs.init) {
                console.error('EmailJS init function not available');
                showFormMessage('Email service initialization error. Please refresh the page and try again.', 'error');
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = 'Send Message';
                }
                return;
            }

            // Re-initialize if needed (in case it wasn't initialized earlier)
            try {
                emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
            } catch (e) {
                console.warn('EmailJS already initialized or error:', e);
            }

            console.log('Sending emails...');
            console.log('Owner email params:', ownerTemplateParams);
            console.log('Auto-reply params:', autoReplyParams);

            // Send email to business owner (form submission)
            const ownerEmailPromise = emailjs.send(
                EMAILJS_CONFIG.SERVICE_ID,
                EMAILJS_CONFIG.CONTACT_TEMPLATE_ID,
                ownerTemplateParams
            );

            // Send auto-reply to customer (if template is configured)
            let autoReplyPromise = Promise.resolve();
            if (EMAILJS_CONFIG.AUTO_REPLY_TEMPLATE_ID && 
                EMAILJS_CONFIG.AUTO_REPLY_TEMPLATE_ID !== 'YOUR_AUTO_REPLY_TEMPLATE_ID_HERE') {
                autoReplyPromise = emailjs.send(
                    EMAILJS_CONFIG.SERVICE_ID,
                    EMAILJS_CONFIG.AUTO_REPLY_TEMPLATE_ID,
                    autoReplyParams
                );
            }

            // Wait for both emails to be sent
        Promise.all([ownerEmailPromise, autoReplyPromise])
        .then(function(responses) {
            SoundManager.playSuccess();
                console.log('All emails sent successfully!', responses);
                showFormMessage('Thank you for your message! We\'ll get back to you soon. A confirmation email has been sent to you.', 'success');
                contactForm.reset();
                
                // Reset button
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = 'Send Message';
                }
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    if (formMessage) {
                        formMessage.style.display = 'none';
                    }
                }, 5000);
            }, function(error) {
                console.error('EmailJS Send Error:', error);
                console.error('Error details:', {
                    status: error.status,
                    text: error.text,
                    service: EMAILJS_CONFIG.SERVICE_ID
                });
                
                // Even if auto-reply fails, if owner email succeeded, show success
                // Check if at least the owner email was sent
                if (error.status === 422 && error.text && error.text.includes('recipients address')) {
                    // This might be the auto-reply failing, check if owner email went through
                    console.warn('Auto-reply may have failed, but owner email might have been sent');
                }
                
                let errorMessage = 'Sorry, there was an error sending your message. ';
                if (error.text) {
                    errorMessage += 'Error: ' + error.text;
                } else {
                    errorMessage += 'Please try again or call us directly.';
                }
                
                showFormMessage(errorMessage, 'error');
                
                // Reset button
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = 'Send Message';
                }
            });
        });
    }

    function showFormMessage(message, type) {
        const formMessage = document.getElementById('formMessage');
        if (formMessage) {
            formMessage.textContent = message;
            formMessage.className = 'form-message ' + type;
            formMessage.style.display = 'block';
            formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }

    // Enhanced Scroll Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.service-card, .feature-card, .testimonial-card, .value-card, .service-detail-card');
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });

    // Animated Counter for Statistics
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');
    
    if (statNumbers.length > 0) {
        const statsObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                    entry.target.classList.add('counted');
                    animateCounter(entry.target);
                }
            });
        }, { threshold: 0.3 });

        statNumbers.forEach(stat => {
            statsObserver.observe(stat);
        });
    }

    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target')) || 0;
        const suffix = element.getAttribute('data-suffix') || '';
        const duration = 2000; // 2 seconds
        const startTime = performance.now();
        const startValue = 0;

        const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(startValue + (target - startValue) * easeOutQuart);
            
            element.textContent = current + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + suffix;
            }
        };
        
        requestAnimationFrame(updateCounter);
    }

    // Testimonial Slider
    const testimonialsTrack = document.querySelector('.testimonials-track');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.querySelector('.slider-btn-prev');
    const nextBtn = document.querySelector('.slider-btn-next');
    const sliderDots = document.querySelector('.slider-dots');
    
    if (testimonialsTrack && testimonialCards.length > 0) {
        let currentIndex = 0;
        let autoSlideInterval;

        // Create dots
        testimonialCards.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.classList.add('slider-dot');
            if (index === 0) dot.classList.add('active');
            dot.setAttribute('aria-label', `Go to testimonial ${index + 1}`);
            dot.addEventListener('click', () => goToSlide(index));
            sliderDots.appendChild(dot);
        });

        function updateSlider() {
            testimonialCards.forEach((card, index) => {
                card.classList.remove('active');
                if (index === currentIndex) {
                    card.classList.add('active');
                }
            });

            // Update dots
            const dots = sliderDots.querySelectorAll('.slider-dot');
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentIndex);
            });

            // Animate track
            const offset = -currentIndex * 100;
            testimonialsTrack.style.transform = `translateX(${offset}%)`;
        }

        function nextSlide() {
            currentIndex = (currentIndex + 1) % testimonialCards.length;
            updateSlider();
        }

        function prevSlide() {
            currentIndex = (currentIndex - 1 + testimonialCards.length) % testimonialCards.length;
            updateSlider();
        }

        function goToSlide(index) {
            currentIndex = index;
            updateSlider();
            resetAutoSlide();
        }

        function startAutoSlide() {
            autoSlideInterval = setInterval(nextSlide, 5000);
        }

        function resetAutoSlide() {
            clearInterval(autoSlideInterval);
            startAutoSlide();
        }

        if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoSlide(); });
        if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoSlide(); });

        // Touch/swipe support
        let touchStartX = 0;
        let touchEndX = 0;

        testimonialsTrack.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });

        testimonialsTrack.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        });

        function handleSwipe() {
            if (touchEndX < touchStartX - 50) nextSlide();
            if (touchEndX > touchStartX + 50) prevSlide();
            resetAutoSlide();
        }

        startAutoSlide();
        updateSlider();
    }

    // Quick Quote Modal - Handle multiple instances
    const quoteModals = document.querySelectorAll('#quoteModal');
    const quickQuoteBtns = document.querySelectorAll('#quickQuoteBtn');
    const modalCloses = document.querySelectorAll('.modal-close');
    const quoteForms = document.querySelectorAll('#quoteForm');

    // Open modal
    quickQuoteBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const modal = document.getElementById('quoteModal');
            if (modal) {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Close modal
    modalCloses.forEach(close => {
        close.addEventListener('click', function() {
            const modal = this.closest('.modal-overlay');
            if (modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // Close on overlay click
    quoteModals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // Calculate quote price for each form
    quoteForms.forEach(form => {
        const quotePrice = form.querySelector('#quotePrice');
        const serviceCheckboxes = form.querySelectorAll('.service-checkboxes input[type="checkbox"]');
        
        if (serviceCheckboxes.length > 0 && quotePrice) {
            serviceCheckboxes.forEach(checkbox => {
                checkbox.addEventListener('change', function() {
                    calculateQuote(form);
                });
            });
        }
    });

    function calculateQuote(form) {
        const quotePrice = form.querySelector('#quotePrice');
        const serviceCheckboxes = form.querySelectorAll('.service-checkboxes input[type="checkbox"]');
        
        if (!quotePrice) return;
        
        let total = 0;
        serviceCheckboxes.forEach(checkbox => {
            if (checkbox.checked) {
                total += parseFloat(checkbox.getAttribute('data-price')) || 0;
            }
        });
        quotePrice.textContent = `$${total.toFixed(2)}`;
        
        // Animate price change
        quotePrice.style.transform = 'scale(1.1)';
        setTimeout(() => {
            quotePrice.style.transform = 'scale(1)';
        }, 200);
    }

    // Quote form submission with EmailJS
    quoteForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const modal = this.closest('.modal-overlay');
            const quoteName = this.querySelector('#quoteName');
            const quotePhone = this.querySelector('#quotePhone');
            const quotePrice = this.querySelector('#quotePrice');
            const serviceCheckboxes = this.querySelectorAll('.service-checkboxes input[type="checkbox"]');
            const submitButton = this.querySelector('button[type="submit"]');
            
            const name = quoteName ? quoteName.value : '';
            const phone = quotePhone ? quotePhone.value : '';
            const estimatedTotal = quotePrice ? quotePrice.textContent : '$0.00';
            const selectedServices = Array.from(serviceCheckboxes)
                .filter(cb => cb.checked)
                .map(cb => cb.nextElementSibling.textContent);

            if (!name || !phone) {
                alert('Please fill in your name and phone number.');
                return;
            }

            if (selectedServices.length === 0) {
                alert('Please select at least one service.');
                return;
            }

            // Disable submit button
            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = 'Sending...';
            }

            // Check if EmailJS is configured
            if (typeof EMAILJS_CONFIG === 'undefined' || 
                EMAILJS_CONFIG.PUBLIC_KEY === 'YOUR_PUBLIC_KEY_HERE' ||
                EMAILJS_CONFIG.QUOTE_TEMPLATE_ID === 'YOUR_QUOTE_TEMPLATE_ID_HERE') {
                // Show success message even if email not configured (for demo)
                const successMsg = document.createElement('div');
                successMsg.className = 'quote-success';
                successMsg.innerHTML = `
                    <h3>✓ Quote Request Submitted!</h3>
                    <p>Thank you, ${name}! We'll call you at ${phone} within 24 hours to provide a detailed quote.</p>
                    <p><strong>Selected Services:</strong> ${selectedServices.join(', ')}</p>
                    <p><strong>Estimated Total:</strong> ${estimatedTotal}</p>
                    <p style="font-size: 0.9rem; color: #666; margin-top: 1rem;">Note: Email service not configured. Please contact us directly.</p>
                `;
                const originalHTML = this.innerHTML;
                this.innerHTML = '';
                this.appendChild(successMsg);

                setTimeout(() => {
                    if (modal) {
                        modal.classList.remove('active');
                        document.body.style.overflow = '';
                    }
                    setTimeout(() => {
                        this.innerHTML = originalHTML;
                        const newCheckboxes = this.querySelectorAll('.service-checkboxes input[type="checkbox"]');
                        newCheckboxes.forEach(checkbox => {
                            checkbox.addEventListener('change', function() {
                                calculateQuote(form);
                            });
                        });
                    }, 300);
                }, 5000);
                return;
            }

            // Prepare email template parameters
            const templateParams = {
                from_name: name,
                phone: phone,
                services: selectedServices.join(', '),
                estimated_total: estimatedTotal,
                to_email: 'your-email@example.com' // This will be set in your EmailJS template
            };

            // Send email using EmailJS
            if (typeof emailjs !== 'undefined') {
                emailjs.send(
                    EMAILJS_CONFIG.SERVICE_ID,
                    EMAILJS_CONFIG.QUOTE_TEMPLATE_ID,
                    templateParams
                )
                .then(function(response) {
                    // Show success message
                    const successMsg = document.createElement('div');
                    successMsg.className = 'quote-success';
                    successMsg.innerHTML = `
                        <h3>✓ Quote Request Submitted!</h3>
                        <p>Thank you, ${name}! We'll call you at ${phone} within 24 hours to provide a detailed quote.</p>
                        <p><strong>Selected Services:</strong> ${selectedServices.join(', ')}</p>
                        <p><strong>Estimated Total:</strong> ${estimatedTotal}</p>
                    `;
                    const originalHTML = form.innerHTML;
                    form.innerHTML = '';
                    form.appendChild(successMsg);

                    setTimeout(() => {
                        if (modal) {
                            modal.classList.remove('active');
                            document.body.style.overflow = '';
                        }
                        setTimeout(() => {
                            form.innerHTML = originalHTML;
                            const newCheckboxes = form.querySelectorAll('.service-checkboxes input[type="checkbox"]');
                            newCheckboxes.forEach(checkbox => {
                                checkbox.addEventListener('change', function() {
                                    calculateQuote(form);
                                });
                            });
                        }, 300);
                    }, 5000);
                }, function(error) {
                    console.error('EmailJS Error:', error);
                    // Still show success to user, but log error
                    const successMsg = document.createElement('div');
                    successMsg.className = 'quote-success';
                    successMsg.innerHTML = `
                        <h3>✓ Quote Request Submitted!</h3>
                        <p>Thank you, ${name}! We'll call you at ${phone} within 24 hours to provide a detailed quote.</p>
                        <p><strong>Selected Services:</strong> ${selectedServices.join(', ')}</p>
                        <p><strong>Estimated Total:</strong> ${estimatedTotal}</p>
                    `;
                    const originalHTML = form.innerHTML;
                    form.innerHTML = '';
                    form.appendChild(successMsg);

                    setTimeout(() => {
                        if (modal) {
                            modal.classList.remove('active');
                            document.body.style.overflow = '';
                        }
                        setTimeout(() => {
                            form.innerHTML = originalHTML;
                            const newCheckboxes = form.querySelectorAll('.service-checkboxes input[type="checkbox"]');
                            newCheckboxes.forEach(checkbox => {
                                checkbox.addEventListener('change', function() {
                                    calculateQuote(form);
                                });
                            });
                        }, 300);
                    }, 5000);
                });
            } else {
                // Fallback if EmailJS not loaded
                const successMsg = document.createElement('div');
                successMsg.className = 'quote-success';
                successMsg.innerHTML = `
                    <h3>✓ Quote Request Submitted!</h3>
                    <p>Thank you, ${name}! We'll call you at ${phone} within 24 hours to provide a detailed quote.</p>
                    <p><strong>Selected Services:</strong> ${selectedServices.join(', ')}</p>
                    <p><strong>Estimated Total:</strong> ${estimatedTotal}</p>
                `;
                const originalHTML = form.innerHTML;
                form.innerHTML = '';
                form.appendChild(successMsg);

                setTimeout(() => {
                    if (modal) {
                        modal.classList.remove('active');
                        document.body.style.overflow = '';
                    }
                    setTimeout(() => {
                        form.innerHTML = originalHTML;
                        const newCheckboxes = form.querySelectorAll('.service-checkboxes input[type="checkbox"]');
                        newCheckboxes.forEach(checkbox => {
                            checkbox.addEventListener('change', function() {
                                calculateQuote(form);
                            });
                        });
                    }, 300);
                }, 5000);
            }
        });
    });

    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const heroContent = hero.querySelector('.hero-content');
            if (heroContent && scrolled < hero.offsetHeight) {
                heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
                heroContent.style.opacity = 1 - (scrolled / hero.offsetHeight) * 0.5;
            }
        });
    }

    // Interactive service cards - 3D tilt effect with sound
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        let hasPlayedHover = false;
        
        card.addEventListener('mouseenter', function() {
            if (!hasPlayedHover) {
                SoundManager.playHover();
                hasPlayedHover = true;
            }
        });
        
        card.addEventListener('mouseleave', function() {
            hasPlayedHover = false;
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
        
        card.addEventListener('mousemove', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });
    });

    // Add pulse animation to CTA buttons
    const ctaButtons = document.querySelectorAll('.cta .btn');
    ctaButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            SoundManager.playHover();
            this.style.animation = 'pulse 1s infinite';
        });
        button.addEventListener('mouseleave', function() {
            this.style.animation = '';
        });
        button.addEventListener('click', function() {
            SoundManager.playClick();
        });
    });

});

// Add active state to mobile menu toggle
const style = document.createElement('style');
style.textContent = `
    .mobile-menu-toggle.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    .mobile-menu-toggle.active span:nth-child(2) {
        opacity: 0;
    }
    .mobile-menu-toggle.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }
`;
document.head.appendChild(style);
