  // Initialize EmailJS
        (function(){
            emailjs.init("64TyaJnH8Ic2J1btE"); // Remplacez par votre clé publique EmailJS
        })();
        
        // Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
        
        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
                // Close mobile menu if open
                mobileMenu.classList.add('hidden');
            });
        });
        
        // Scroll to contact function
        function scrollToContact() {
            document.getElementById('contact').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
        
        // Form submission
        document.querySelector('form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const nom = formData.get('nom');
            const email = formData.get('email');
            const telephone = formData.get('telephone');
            const service = formData.get('service');
            const message = formData.get('message');
            
            // Simple validation
            if (!nom || !email || !message) {
                alert('Veuillez remplir tous les champs obligatoires.');
                return;
            }
            
            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Envoi en cours...';
            submitBtn.disabled = true;
            
            // Prepare email content
            const emailSubject = `Nouveau message de ${nom} - STE MARCH FORWARD`;
            const emailBody = `
Nouveau message reçu depuis le site web STE MARCH FORWARD

INFORMATIONS DU CLIENT:
- Nom: ${nom}
- Email: ${email}
- Téléphone: ${telephone || 'Non renseigné'}
- Service demandé: ${service || 'Non spécifié'}

MESSAGE:
${message}

---
Ce message a été envoyé depuis le formulaire de contact du site web.
Vous pouvez répondre directement à ${email}
            `.trim();
            
            // Use EmailJS to send email
            emailjs.send('service_gmail', 'template_contact', {
                to_email: 'Ekimfrankey@gmail.com',
                from_name: nom,
                from_email: email,
                phone: telephone || 'Non renseigné',
                service: service || 'Non spécifié',
                message: message,
                subject: emailSubject
            }).then(function(response) {
                // Success
                alert(`Merci ${nom} ! Votre message a été envoyé avec succès. Nous vous contacterons bientôt à l'adresse ${email}.`);
                
                // Reset form
                document.querySelector('form').reset();
                
            }, function(error) {
                // Fallback to mailto if EmailJS fails
                console.log('EmailJS failed, using mailto fallback');
                
                const mailtoLink = `mailto:Ekimfrankey@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
                
                // Open default email client
                window.location.href = mailtoLink;
                
                alert(`Votre client email va s'ouvrir pour envoyer le message. Si cela ne fonctionne pas, veuillez nous contacter directement à Ekimfrankey@gmail.com`);
                
                // Reset form
                document.querySelector('form').reset();
            }).finally(function() {
                // Restore button state
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            });
        });
        
        // Add scroll effect to navbar
        window.addEventListener('scroll', function() {
            const navbar = document.querySelector('nav');
            if (window.scrollY > 50) {
                navbar.classList.add('shadow-xl');
            } else {
                navbar.classList.remove('shadow-xl');
            }
        });
        
        // Animate elements on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fade-in');
                }
            });
        }, observerOptions);
        
        // Observe service cards
        document.querySelectorAll('.service-card').forEach(card => {
            observer.observe(card);
        });
        
        // Carrousel functionality
        let currentSlide = 0;
        const totalSlides = 5;
        const carousel = document.getElementById('carousel');
        const indicators = document.querySelectorAll('.carousel-indicator');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        // Auto-slide every 5 seconds
        let autoSlideInterval = setInterval(nextSlide, 5000);
        
        function updateCarousel() {
            carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
            
            // Update indicators
            indicators.forEach((indicator, index) => {
                if (index === currentSlide) {
                    indicator.classList.remove('bg-opacity-50');
                    indicator.classList.add('bg-opacity-100');
                } else {
                    indicator.classList.remove('bg-opacity-100');
                    indicator.classList.add('bg-opacity-50');
                }
            });
        }
        
        function nextSlide() {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateCarousel();
        }
        
        function prevSlide() {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            updateCarousel();
        }
        
        function goToSlide(slideIndex) {
            currentSlide = slideIndex;
            updateCarousel();
        }
        
        // Event listeners
        nextBtn.addEventListener('click', () => {
            nextSlide();
            // Reset auto-slide timer
            clearInterval(autoSlideInterval);
            autoSlideInterval = setInterval(nextSlide, 5000);
        });
        
        prevBtn.addEventListener('click', () => {
            prevSlide();
            // Reset auto-slide timer
            clearInterval(autoSlideInterval);
            autoSlideInterval = setInterval(nextSlide, 5000);
        });
        
        // Indicator click events
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                goToSlide(index);
                // Reset auto-slide timer
                clearInterval(autoSlideInterval);
                autoSlideInterval = setInterval(nextSlide, 5000);
            });
        });
        
        // Pause auto-slide on hover
        const carouselContainer = document.querySelector('#carousel').parentElement;
        carouselContainer.addEventListener('mouseenter', () => {
            clearInterval(autoSlideInterval);
        });
        
        carouselContainer.addEventListener('mouseleave', () => {
            autoSlideInterval = setInterval(nextSlide, 5000);
        });
        
        // Initialize carousel
        updateCarousel();
        
        // Hero background carousel
        let currentHeroBg = 0;
        const totalHeroBgs = 5;
        const heroBgSlides = document.querySelectorAll('.hero-bg-slide');
        const heroBgIndicators = document.querySelectorAll('.hero-bg-indicator');
        
        function updateHeroBackground() {
            // Hide all slides
            heroBgSlides.forEach((slide, index) => {
                if (index === currentHeroBg) {
                    slide.style.opacity = '1';
                } else {
                    slide.style.opacity = '0';
                }
            });
            
            // Update indicators
            heroBgIndicators.forEach((indicator, index) => {
                if (index === currentHeroBg) {
                    indicator.classList.remove('bg-opacity-50');
                    indicator.classList.add('bg-opacity-100');
                } else {
                    indicator.classList.remove('bg-opacity-100');
                    indicator.classList.add('bg-opacity-50');
                }
            });
        }
        
        function nextHeroBackground() {
            currentHeroBg = (currentHeroBg + 1) % totalHeroBgs;
            updateHeroBackground();
        }
        
        // Auto-change hero background every 5 seconds
        setInterval(nextHeroBackground, 5000);
        
        // Initialize hero background
        updateHeroBackground();
   
<script>(function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'96b7e7814709e2c5',t:'MTc1NDU4MTU2MC4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();</script></body>
