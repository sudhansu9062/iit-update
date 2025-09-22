// main.js
// Enhanced interactivity for IIT Kharagpur Physics Department website

document.addEventListener('DOMContentLoaded', function() {
    
    // Navigation Active State Management
    function setActiveNavigation() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav a');
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === currentPage || 
                (currentPage === '' && href === 'index.html') ||
                (currentPage === 'index.html' && href === 'index.html')) {
                link.classList.add('active');
            }
        });
    }
    
    // Set active navigation on page load
    setActiveNavigation();
    
    // Enhanced navigation hover effects with smooth transitions
    const navLinks = document.querySelectorAll('.nav a');
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'translateY(-1px)';
            }
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.scrollY;
        
        if (currentScroll > 50) {
            header.classList.add('scrolled');
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            header.classList.remove('scrolled');
            header.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });

    // Enhanced button interactivity for announcements
    const announcementBtn = document.querySelector('.announcements button');
    if (announcementBtn) {
        announcementBtn.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
                showAnnouncementModal();
            }, 150);
        });
    }
    
    function showAnnouncementModal() {
        // Create a simple modal for announcements
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0,0,0,0.5); display: flex; align-items: center;
            justify-content: center; z-index: 1000;
        `;
        
        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: white; padding: 30px; border-radius: 8px;
            max-width: 500px; width: 90%; text-align: center;
            box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        `;
        
        modalContent.innerHTML = `
            <h3 style="color: #003366; margin-bottom: 20px;">All Announcements</h3>
            <p>Latest announcements and updates will be displayed here.</p>
            <button style="background: #003366; color: white; border: none; 
                          padding: 10px 20px; border-radius: 5px; cursor: pointer;
                          margin-top: 15px;">Close</button>
        `;
        
        modal.appendChild(modalContent);
        document.body.appendChild(modal);
        
        // Close modal functionality
        const closeBtn = modalContent.querySelector('button');
        closeBtn.addEventListener('click', () => modal.remove());
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    }

    // Enhanced Faculty Page Functionality
    const facultyData = [
        {
            name: 'Prof. Anil Kumar Sharma',
            title: 'Professor',
            area: 'Theoretical Physics, Quantum Mechanics',
            email: 'anil.sharma@iitkgp.ac.in',
            photo: 'faculty1.jpg',
            type: 'professors'
        },
        {
            name: 'Prof. Priya Mehta',
            title: 'Professor',
            area: 'Condensed Matter Physics, Materials Science',
            email: 'priya.mehta@iitkgp.ac.in',
            photo: 'faculty2.jpg',
            type: 'professors'
        },
        {
            name: 'Dr. Rajesh Gupta',
            title: 'Associate Professor',
            area: 'Optics & Photonics, Laser Physics',
            email: 'rajesh.gupta@iitkgp.ac.in',
            photo: 'faculty3.jpg',
            type: 'associate'
        },
        {
            name: 'Dr. Kavitha Reddy',
            title: 'Assistant Professor',
            area: 'Nuclear Physics, Particle Physics',
            email: 'kavitha.reddy@iitkgp.ac.in',
            photo: 'faculty4.jpg',
            type: 'assistant'
        },
        {
            name: 'Prof. Suresh Chandra',
            title: 'Professor',
            area: 'High Energy Physics, Cosmology',
            email: 'suresh.chandra@iitkgp.ac.in',
            photo: 'faculty5.jpg',
            type: 'professors'
        },
        {
            name: 'Dr. Neha Singh',
            title: 'Associate Professor',
            area: 'Biophysics, Medical Physics',
            email: 'neha.singh@iitkgp.ac.in',
            photo: 'faculty6.jpg',
            type: 'associate'
        }
    ];

    function renderFacultyList(tab, filter) {
        const list = document.getElementById('faculty-list');
        if (!list) return;
        
        let filtered = facultyData;
        if (tab && tab !== 'all') {
            filtered = filtered.filter(f => f.type === tab);
        }
        if (filter) {
            filtered = filtered.filter(f => f.area.toLowerCase().includes(filter.toLowerCase()));
        }
        
        list.innerHTML = filtered.map(f => `
            <div class="faculty-card" data-aos="fade-up">
                <img src="${f.photo}" alt="${f.name}" class="faculty-photo" />
                <div class="faculty-info">
                    <h4>${f.name}</h4>
                    <div class="faculty-title">${f.title}</div>
                    <div class="faculty-area">${f.area}</div>
                    <a href="mailto:${f.email}" class="faculty-email">${f.email}</a>
                </div>
            </div>
        `).join('');
        
        // Enhanced hover effects for faculty cards
        document.querySelectorAll('.faculty-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-5px)';
                card.style.boxShadow = '0 8px 25px rgba(0,51,102,0.15)';
                card.style.transition = 'all 0.3s ease';
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0)';
                card.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
            });
        });
    }

    // Faculty page tab and filter functionality
    if (document.getElementById('faculty-list')) {
        let currentTab = 'all';
        let currentFilter = '';
        renderFacultyList(currentTab, currentFilter);
        
        document.querySelectorAll('.faculty-tab').forEach(tabBtn => {
            tabBtn.addEventListener('click', function() {
                document.querySelectorAll('.faculty-tab').forEach(b => b.classList.remove('active'));
                tabBtn.classList.add('active');
                currentTab = tabBtn.getAttribute('data-tab');
                renderFacultyList(currentTab, currentFilter);
                
                // Smooth animation for tab switching
                tabBtn.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    tabBtn.style.transform = 'scale(1)';
                }, 150);
            });
        });
        
        const filterInput = document.querySelector('.faculty-filter');
        if (filterInput) {
            filterInput.addEventListener('input', function() {
                currentFilter = filterInput.value;
                renderFacultyList(currentTab, currentFilter);
            });
        }
    }

    // Enhanced Research Page Functionality
    const researchBtn = document.querySelector('.research-btn');
    if (researchBtn) {
        researchBtn.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
                showResearchModal();
            }, 150);
        });
    }
    
    function showResearchModal() {
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0,0,0,0.5); display: flex; align-items: center;
            justify-content: center; z-index: 1000;
        `;
        
        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: white; padding: 30px; border-radius: 8px;
            max-width: 600px; width: 90%; text-align: center;
            box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        `;
        
        modalContent.innerHTML = `
            <h3 style="color: #003366; margin-bottom: 20px;">Research Highlights</h3>
            <p>Explore our cutting-edge research in quantum physics, condensed matter, and theoretical physics.</p>
            <button style="background: #003366; color: white; border: none; 
                          padding: 10px 20px; border-radius: 5px; cursor: pointer;
                          margin-top: 15px;">Close</button>
        `;
        
        modal.appendChild(modalContent);
        document.body.appendChild(modal);
        
        const closeBtn = modalContent.querySelector('button');
        closeBtn.addEventListener('click', () => modal.remove());
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    }
    
    // Enhanced hover effects for research items
    document.querySelectorAll('.research-item').forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateY(-3px)';
            item.style.boxShadow = '0 8px 25px rgba(0,51,102,0.15)';
            item.style.transition = 'all 0.3s ease';
        });
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateY(0)';
            item.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
        });
        
        // Add click handler for research items
        item.addEventListener('click', function(e) {
            // Allow Research Areas link to work normally
            if (this.getAttribute('href') === 'research-areas.html') {
                return; // Don't prevent default for this link
            }
            
            e.preventDefault();
            const title = this.querySelector('strong').textContent;
            showResearchDetailModal(title, this);
        });
    });

    function showResearchDetailModal(title, element) {
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0,0,0,0.5); display: flex; align-items: center;
            justify-content: center; z-index: 1000;
        `;
        
        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: white; padding: 30px; border-radius: 8px;
            max-width: 600px; width: 90%; text-align: left;
            box-shadow: 0 4px 20px rgba(0,0,0,0.3);
            max-height: 80vh; overflow-y: auto;
        `;
        
        const content = element.innerHTML.replace('<strong>', '<h3 style="color: #003366; margin-bottom: 15px;">').replace('</strong><br>', '</h3><p>') + '</p>';
        
        modalContent.innerHTML = `
            ${content}
            <div style="text-align: center; margin-top: 20px;">
                <button style="background: #003366; color: white; border: none; 
                              padding: 10px 20px; border-radius: 5px; cursor: pointer;">
                    Close
                </button>
            </div>
        `;
        
        modal.appendChild(modalContent);
        document.body.appendChild(modal);
        
        const closeBtn = modalContent.querySelector('button');
        closeBtn.addEventListener('click', () => modal.remove());
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    }

    // Enhanced Academics Page Functionality
    document.querySelectorAll('.academics-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px)';
            card.style.boxShadow = '0 8px 25px rgba(0,51,102,0.15)';
            card.style.transition = 'all 0.3s ease';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
        });
    });

    // Enhanced download button functionality
    document.querySelectorAll('.academics-download').forEach(link => {
        link.addEventListener('click', function(e) {
            if (link.getAttribute('href') === '#') {
                e.preventDefault();
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                    showDownloadModal();
                }, 150);
            }
        });
    });
    
    function showDownloadModal() {
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0,0,0,0.5); display: flex; align-items: center;
            justify-content: center; z-index: 1000;
        `;
        
        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: white; padding: 30px; border-radius: 8px;
            max-width: 500px; width: 90%; text-align: center;
            box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        `;
        
        modalContent.innerHTML = `
            <h3 style="color: #003366; margin-bottom: 20px;">Download Resources</h3>
            <p>Academic documents and resources will be available for download soon.</p>
            <button style="background: #003366; color: white; border: none; 
                          padding: 10px 20px; border-radius: 5px; cursor: pointer;
                          margin-top: 15px;">Close</button>
        `;
        
        modal.appendChild(modalContent);
        document.body.appendChild(modal);
        
        const closeBtn = modalContent.querySelector('button');
        closeBtn.addEventListener('click', () => modal.remove());
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    }

    // News items hover effects
    document.querySelectorAll('.news-item').forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateY(-2px)';
            item.style.boxShadow = '0 6px 20px rgba(0,51,102,0.12)';
            item.style.transition = 'all 0.3s ease';
        });
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateY(0)';
            item.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)';
        });
    });

    // Research highlights hover effects
    document.querySelectorAll('.highlight').forEach(highlight => {
        highlight.addEventListener('mouseenter', () => {
            highlight.style.transform = 'translateY(-5px)';
            highlight.style.boxShadow = '0 8px 25px rgba(0,51,102,0.15)';
            highlight.style.transition = 'all 0.3s ease';
        });
        highlight.addEventListener('mouseleave', () => {
            highlight.style.transform = 'translateY(0)';
            highlight.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)';
        });
    });

    // Smooth scroll for internal links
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
        });
    });

    // Logo animation on click
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    }

    // Enhanced Research Areas Page Functionality
    function initResearchAreasPage() {
        // Simplified animation observer
        const observerOptions = {
            threshold: 0.2,
            rootMargin: '0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                    observer.unobserve(entry.target); // Stop observing once animated
                }
            });
        }, observerOptions);

        // Observe all research area items
        document.querySelectorAll('.research-area-item').forEach((item, index) => {
            // Set initial state
            item.style.opacity = '0';
            item.style.transform = 'translateX(-30px)';
            item.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
            
            observer.observe(item);
        });

        // Enhanced click functionality for research areas
        document.querySelectorAll('.research-area-item').forEach((item, index) => {
            item.addEventListener('click', function(e) {
                // Check if this item has a link (href attribute)
                if (this.hasAttribute('href') || this.classList.contains('research-area-link')) {
                    // Allow the link to work normally - don't prevent default
                    return;
                }
                
                e.preventDefault();
                
                // Simple click feedback
                this.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);

                // Show simple modal
                showSimpleResearchModal(item);
            });
        });
    }

    function showSimpleResearchModal(item) {
        const title = item.querySelector('h3').textContent;
        const description = item.querySelector('p').textContent;
        const icon = item.querySelector('.research-area-icon span').textContent;

        // Check if modal already exists and remove it
        const existingModal = document.querySelector('.research-modal');
        if (existingModal) {
            existingModal.remove();
        }

        const modal = document.createElement('div');
        modal.className = 'research-modal';
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0,0,0,0.5); display: flex; align-items: center;
            justify-content: center; z-index: 2000;
            opacity: 0; transition: opacity 0.3s ease;
        `;

        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: white; padding: 30px; border-radius: 15px; 
            max-width: 600px; width: 90%; max-height: 80vh; overflow-y: auto;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            transform: translateY(20px); transition: transform 0.3s ease;
        `;

        modalContent.innerHTML = `
            <div style="display: flex; align-items: center; margin-bottom: 20px;">
                <div style="width: 50px; height: 50px; background: #1e3c72;
                           border-radius: 10px; display: flex; align-items: center; 
                           justify-content: center; margin-right: 15px; font-size: 20px;">${icon}</div>
                <h2 style="color: #1e3c72; margin: 0; font-size: 1.5rem;">${title}</h2>
            </div>
            <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">${description}</p>
            <div style="text-align: center;">
                <button id="closeBtn" style="background: #1e3c72; color: white; border: none; 
                       padding: 10px 25px; border-radius: 5px; cursor: pointer;">Close</button>
            </div>
        `;

        modal.appendChild(modalContent);
        document.body.appendChild(modal);

        // Animate in
        requestAnimationFrame(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'translateY(0)';
        });

        // Close functionality
        const closeBtn = modalContent.querySelector('#closeBtn');
        const closeModal = () => {
            modal.style.opacity = '0';
            modalContent.style.transform = 'translateY(20px)';
            setTimeout(() => modal.remove(), 300);
        };

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        // Close on Escape key
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);
    }

    // Enhanced Astrophysics Page Functionality
    function initAstrophysicsPage() {
        // Parallax effect for hero section
        const hero = document.querySelector('.astrophysics-hero-bg');
        if (hero) {
            window.addEventListener('scroll', () => {
                const scrolled = window.pageYOffset;
                const rate = scrolled * -0.5;
                hero.style.transform = `translateY(${rate}px)`;
            });
        }

        // Intersection Observer for animations
        const observerOptions = {
            threshold: 0.2,
            rootMargin: '0px 0px -50px 0px'
        };

        const animationObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    animationObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Animate research topics
        document.querySelectorAll('.research-topic').forEach((topic, index) => {
            topic.style.opacity = '0';
            topic.style.transform = 'translateY(50px)';
            topic.style.transition = `opacity 0.8s ease ${index * 0.2}s, transform 0.8s ease ${index * 0.2}s`;
            animationObserver.observe(topic);
        });

        // Animate faculty members
        document.querySelectorAll('.faculty-member').forEach((member, index) => {
            member.style.opacity = '0';
            member.style.transform = 'translateY(50px)';
            member.style.transition = `opacity 0.8s ease ${index * 0.15}s, transform 0.8s ease ${index * 0.15}s`;
            animationObserver.observe(member);
        });

        // Animate research highlights
        document.querySelectorAll('.highlight-item').forEach((highlight, index) => {
            highlight.style.opacity = '0';
            highlight.style.transform = 'translateY(50px)';
            highlight.style.transition = `opacity 0.8s ease ${index * 0.2}s, transform 0.8s ease ${index * 0.2}s`;
            animationObserver.observe(highlight);
        });

        // Enhanced faculty member interactions
        document.querySelectorAll('.faculty-member').forEach(member => {
            member.addEventListener('mouseenter', function() {
                this.style.setProperty('--glow-color', '#1e3c72');
                this.style.boxShadow = '0 15px 40px rgba(30, 60, 114, 0.2), 0 0 20px rgba(30, 60, 114, 0.1)';
            });

            member.addEventListener('mouseleave', function() {
                this.style.boxShadow = '0 6px 20px rgba(30, 60, 114, 0.08)';
            });

            // Add click interaction for faculty members
            member.addEventListener('click', function() {
                const facultyName = this.querySelector('h3').textContent;
                const facultyTitle = this.querySelector('.faculty-title').textContent;
                const facultySpecialization = this.querySelector('.faculty-specialization').textContent;
                const facultyEmail = this.querySelector('.faculty-email').textContent;
                
                showFacultyModal(facultyName, facultyTitle, facultySpecialization, facultyEmail);
            });
        });

        // Research topic interactions
        document.querySelectorAll('.research-topic').forEach(topic => {
            topic.addEventListener('mouseenter', function() {
                this.style.background = 'linear-gradient(145deg, #f0f8ff 0%, #e8f4fd 100%)';
            });

            topic.addEventListener('mouseleave', function() {
                this.style.background = 'linear-gradient(145deg, #ffffff 0%, #f8fafe 100%)';
            });

            topic.addEventListener('click', function() {
                const topicTitle = this.querySelector('h3').textContent;
                const topicDescription = this.querySelector('p').textContent;
                showResearchTopicModal(topicTitle, topicDescription);
            });
        });

        // Cosmic twinkling effect enhancement
        createStarField();
    }

    function showFacultyModal(name, title, specialization, email) {
        const modal = document.createElement('div');
        modal.className = 'faculty-modal';
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0,0,0,0.7); display: flex; align-items: center;
            justify-content: center; z-index: 3000; opacity: 0;
            transition: opacity 0.3s ease;
        `;

        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: linear-gradient(145deg, #ffffff 0%, #f8fafe 100%);
            padding: 40px; border-radius: 20px; max-width: 500px; width: 90%;
            box-shadow: 0 20px 60px rgba(30, 60, 114, 0.3);
            transform: translateY(30px); transition: transform 0.3s ease;
            text-align: center; border: 2px solid #e8f1ff;
        `;

        modalContent.innerHTML = `
            <div style="margin-bottom: 20px;">
                <div style="width: 100px; height: 100px; background: linear-gradient(145deg, #1e3c72, #2a5490);
                           border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center;
                           justify-content: center; color: white; font-size: 2rem; font-weight: bold;">
                    ${name.split(' ').map(n => n[0]).join('')}
                </div>
                <h2 style="color: #1e3c72; margin-bottom: 10px; font-size: 1.8rem;">${name}</h2>
                <p style="color: #2a5490; font-size: 1.2rem; margin-bottom: 15px; font-weight: 500;">${title}</p>
                <p style="color: #666; line-height: 1.6; margin-bottom: 20px; font-style: italic;">${specialization}</p>
                <a href="mailto:${email}" style="color: #1e3c72; text-decoration: none; 
                   font-weight: 500; padding: 10px 20px; border: 2px solid #1e3c72; 
                   border-radius: 25px; display: inline-block; transition: all 0.3s ease;"
                   onmouseover="this.style.background='#1e3c72'; this.style.color='white';"
                   onmouseout="this.style.background='transparent'; this.style.color='#1e3c72';">
                    📧 ${email}
                </a>
            </div>
            <button id="closeFacultyModal" style="background: #1e3c72; color: white; border: none; 
                   padding: 12px 30px; border-radius: 25px; cursor: pointer; font-size: 1rem;
                   transition: all 0.3s ease; margin-top: 20px;"
                   onmouseover="this.style.background='#2a5490'; this.style.transform='translateY(-2px)';"
                   onmouseout="this.style.background='#1e3c72'; this.style.transform='translateY(0)';">
                Close
            </button>
        `;

        modal.appendChild(modalContent);
        document.body.appendChild(modal);

        // Animate in
        requestAnimationFrame(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'translateY(0)';
        });

        // Close functionality
        const closeBtn = modalContent.querySelector('#closeFacultyModal');
        const closeModal = () => {
            modal.style.opacity = '0';
            modalContent.style.transform = 'translateY(30px)';
            setTimeout(() => modal.remove(), 300);
        };

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        document.addEventListener('keydown', function handleEscape(e) {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', handleEscape);
            }
        });
    }

    function showResearchTopicModal(title, description) {
        const modal = document.createElement('div');
        modal.className = 'research-topic-modal';
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0,0,0,0.7); display: flex; align-items: center;
            justify-content: center; z-index: 3000; opacity: 0;
            transition: opacity 0.3s ease;
        `;

        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: linear-gradient(145deg, #1e3c72 0%, #2a5490 100%);
            color: white; padding: 40px; border-radius: 20px; max-width: 600px; width: 90%;
            box-shadow: 0 20px 60px rgba(30, 60, 114, 0.4);
            transform: translateY(30px); transition: transform 0.3s ease;
            text-align: center;
        `;

        modalContent.innerHTML = `
            <div style="margin-bottom: 20px;">
                <div style="width: 80px; height: 80px; background: rgba(255,255,255,0.2);
                           border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center;
                           justify-content: center; font-size: 2rem;">🌌</div>
                <h2 style="color: white; margin-bottom: 20px; font-size: 1.8rem;">${title}</h2>
                <p style="color: rgba(255,255,255,0.9); line-height: 1.7; font-size: 1.1rem;">${description}</p>
            </div>
            <button id="closeTopicModal" style="background: rgba(255,255,255,0.2); color: white; 
                   border: 2px solid white; padding: 12px 30px; border-radius: 25px; cursor: pointer; 
                   font-size: 1rem; transition: all 0.3s ease; margin-top: 20px;"
                   onmouseover="this.style.background='white'; this.style.color='#1e3c72';"
                   onmouseout="this.style.background='rgba(255,255,255,0.2)'; this.style.color='white';">
                Close
            </button>
        `;

        modal.appendChild(modalContent);
        document.body.appendChild(modal);

        // Animate in
        requestAnimationFrame(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'translateY(0)';
        });

        // Close functionality
        const closeBtn = modalContent.querySelector('#closeTopicModal');
        const closeModal = () => {
            modal.style.opacity = '0';
            modalContent.style.transform = 'translateY(30px)';
            setTimeout(() => modal.remove(), 300);
        };

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        document.addEventListener('keydown', function handleEscape(e) {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', handleEscape);
            }
        });
    }

    function createStarField() {
        const hero = document.querySelector('.astrophysics-hero');
        if (!hero) return;

        // Create additional floating stars
        for (let i = 0; i < 20; i++) {
            const star = document.createElement('div');
            star.style.cssText = `
                position: absolute;
                width: ${Math.random() * 3 + 1}px;
                height: ${Math.random() * 3 + 1}px;
                background: white;
                border-radius: 50%;
                opacity: ${Math.random() * 0.8 + 0.2};
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                z-index: 2;
                animation: twinkle ${Math.random() * 3 + 2}s ease-in-out infinite;
            `;
            hero.appendChild(star);
        }

        // Add twinkling animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes twinkle {
                0%, 100% { opacity: 0.2; transform: scale(1); }
                50% { opacity: 1; transform: scale(1.2); }
            }
        `;
        document.head.appendChild(style);
    }

    // Enhanced Condensed Matter Page Functionality
    function initCondensedMatterPage() {
        // Floating animation for laboratory equipment background
        const hero = document.querySelector('.condensed-matter-hero-bg');
        if (hero) {
            let animationId;
            
            function floatingAnimation() {
                const time = Date.now() * 0.001;
                const offset = Math.sin(time) * 5;
                hero.style.backgroundPosition = `center, ${offset}px ${offset}px`;
                animationId = requestAnimationFrame(floatingAnimation);
            }
            
            floatingAnimation();
            
            // Cleanup on page leave
            window.addEventListener('beforeunload', () => {
                if (animationId) cancelAnimationFrame(animationId);
            });
        }

        // Intersection Observer for staggered animations
        const observerOptions = {
            threshold: 0.2,
            rootMargin: '0px 0px -30px 0px'
        };

        const staggeredAnimationObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                    staggeredAnimationObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Animate research topics with staggered delay
        document.querySelectorAll('.research-topic').forEach((topic, index) => {
            topic.style.opacity = '0';
            topic.style.transform = 'translateY(60px) scale(0.9)';
            topic.style.transition = `opacity 0.8s ease ${index * 0.15}s, transform 0.8s ease ${index * 0.15}s`;
            staggeredAnimationObserver.observe(topic);
        });

        // Animate facility items with wave effect
        document.querySelectorAll('.facility-item').forEach((facility, index) => {
            facility.style.opacity = '0';
            facility.style.transform = 'translateY(50px) rotateX(15deg)';
            facility.style.transition = `opacity 0.9s ease ${index * 0.1}s, transform 0.9s ease ${index * 0.1}s`;
            staggeredAnimationObserver.observe(facility);
        });

        // Animate faculty members
        document.querySelectorAll('.faculty-member').forEach((member, index) => {
            member.style.opacity = '0';
            member.style.transform = 'translateY(40px)';
            member.style.transition = `opacity 0.8s ease ${index * 0.12}s, transform 0.8s ease ${index * 0.12}s`;
            staggeredAnimationObserver.observe(member);
        });

        // Animate research highlights
        document.querySelectorAll('.highlight-item').forEach((highlight, index) => {
            highlight.style.opacity = '0';
            highlight.style.transform = 'translateY(50px)';
            highlight.style.transition = `opacity 0.8s ease ${index * 0.2}s, transform 0.8s ease ${index * 0.2}s`;
            staggeredAnimationObserver.observe(highlight);
        });

        // Enhanced facility item interactions
        document.querySelectorAll('.facility-item').forEach(facility => {
            const icon = facility.querySelector('.facility-icon');
            
            facility.addEventListener('mouseenter', function() {
                this.style.background = 'linear-gradient(145deg, #f0f7ff 0%, #e3f2fd 100%)';
                icon.style.transform = 'scale(1.2) rotateY(180deg)';
                icon.style.transition = 'transform 0.4s ease';
            });

            facility.addEventListener('mouseleave', function() {
                this.style.background = 'linear-gradient(145deg, #ffffff 0%, #f8fbff 100%)';
                icon.style.transform = 'scale(1) rotateY(0deg)';
            });

            facility.addEventListener('click', function() {
                const facilityTitle = this.querySelector('h3').textContent;
                const facilityDescription = this.querySelector('p').textContent;
                const facilityIcon = this.querySelector('.facility-icon').textContent;
                
                showFacilityModal(facilityTitle, facilityDescription, facilityIcon);
            });
        });

        // Enhanced faculty member interactions
        document.querySelectorAll('.faculty-member').forEach(member => {
            member.addEventListener('mouseenter', function() {
                this.style.background = 'linear-gradient(145deg, #f0f7ff 0%, #e8f4fd 100%)';
                this.style.boxShadow = '0 15px 40px rgba(13, 71, 161, 0.2), 0 0 20px rgba(13, 71, 161, 0.1)';
            });

            member.addEventListener('mouseleave', function() {
                this.style.background = 'linear-gradient(145deg, #ffffff 0%, #f8fafe 100%)';
                this.style.boxShadow = '0 6px 20px rgba(30, 60, 114, 0.08)';
            });

            member.addEventListener('click', function() {
                const facultyName = this.querySelector('h3').textContent;
                const facultyTitle = this.querySelector('.faculty-title').textContent;
                const facultySpecialization = this.querySelector('.faculty-specialization').textContent;
                const facultyEmail = this.querySelector('.faculty-email').textContent;
                
                showCondensedMatterFacultyModal(facultyName, facultyTitle, facultySpecialization, facultyEmail);
            });
        });

        // Research topic interactions
        document.querySelectorAll('.research-topic').forEach(topic => {
            topic.addEventListener('mouseenter', function() {
                this.style.background = 'linear-gradient(145deg, #f0f7ff 0%, #e3f2fd 100%)';
            });

            topic.addEventListener('mouseleave', function() {
                this.style.background = 'linear-gradient(145deg, #ffffff 0%, #f8fbff 100%)';
            });

            topic.addEventListener('click', function() {
                const topicTitle = this.querySelector('h3').textContent;
                const topicDescription = this.querySelector('p').textContent;
                showCondensedMatterTopicModal(topicTitle, topicDescription);
            });
        });

        // Add laboratory equipment particle effect
        createLabEquipmentParticles();
    }

    function showFacilityModal(title, description, icon) {
        const modal = document.createElement('div');
        modal.className = 'facility-modal';
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(13,71,161,0.8); display: flex; align-items: center;
            justify-content: center; z-index: 3000; opacity: 0;
            transition: opacity 0.3s ease; backdrop-filter: blur(5px);
        `;

        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: linear-gradient(145deg, #ffffff 0%, #f8fbff 100%);
            padding: 50px; border-radius: 25px; max-width: 600px; width: 90%;
            box-shadow: 0 25px 70px rgba(13, 71, 161, 0.4);
            transform: translateY(40px) scale(0.9); transition: transform 0.4s ease;
            text-align: center; border: 3px solid #e3f2fd;
        `;

        modalContent.innerHTML = `
            <div style="margin-bottom: 25px;">
                <div style="width: 120px; height: 120px; background: linear-gradient(145deg, #0d47a1, #1976d2);
                           border-radius: 50%; margin: 0 auto 25px; display: flex; align-items: center;
                           justify-content: center; font-size: 3rem; animation: facilityPulse 2s ease-in-out infinite;">
                    ${icon}
                </div>
                <h2 style="color: #0d47a1; margin-bottom: 15px; font-size: 2rem; font-weight: 700;">${title}</h2>
                <p style="color: #666; line-height: 1.7; margin-bottom: 25px; font-size: 1.1rem;">${description}</p>
                <div style="background: linear-gradient(145deg, #e3f2fd, #f0f7ff); padding: 20px; 
                           border-radius: 15px; margin: 20px 0; border-left: 4px solid #0d47a1;">
                    <p style="color: #0d47a1; margin: 0; font-weight: 500; font-style: italic;">
                        "Advanced experimental capabilities for cutting-edge condensed matter research"
                    </p>
                </div>
            </div>
            <button id="closeFacilityModal" style="background: linear-gradient(145deg, #0d47a1, #1976d2); 
                   color: white; border: none; padding: 15px 35px; border-radius: 30px; cursor: pointer; 
                   font-size: 1.1rem; transition: all 0.3s ease; box-shadow: 0 4px 15px rgba(13, 71, 161, 0.3);"
                   onmouseover="this.style.transform='translateY(-3px)'; this.style.boxShadow='0 8px 25px rgba(13, 71, 161, 0.4)';"
                   onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 4px 15px rgba(13, 71, 161, 0.3)';">
                Close
            </button>
        `;

        modal.appendChild(modalContent);
        document.body.appendChild(modal);

        // Add facility pulse animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes facilityPulse {
                0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(13, 71, 161, 0.4); }
                50% { transform: scale(1.05); box-shadow: 0 0 0 20px rgba(13, 71, 161, 0); }
            }
        `;
        document.head.appendChild(style);

        // Animate in
        requestAnimationFrame(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'translateY(0) scale(1)';
        });

        // Close functionality
        const closeBtn = modalContent.querySelector('#closeFacilityModal');
        const closeModal = () => {
            modal.style.opacity = '0';
            modalContent.style.transform = 'translateY(40px) scale(0.9)';
            setTimeout(() => {
                modal.remove();
                style.remove();
            }, 400);
        };

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        document.addEventListener('keydown', function handleEscape(e) {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', handleEscape);
            }
        });
    }

    function showCondensedMatterFacultyModal(name, title, specialization, email) {
        const modal = document.createElement('div');
        modal.className = 'condensed-matter-faculty-modal';
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(13,71,161,0.85); display: flex; align-items: center;
            justify-content: center; z-index: 3000; opacity: 0;
            transition: opacity 0.3s ease; backdrop-filter: blur(8px);
        `;

        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: linear-gradient(145deg, #ffffff 0%, #f3f8ff 100%);
            padding: 45px; border-radius: 25px; max-width: 550px; width: 90%;
            box-shadow: 0 30px 80px rgba(13, 71, 161, 0.4);
            transform: translateY(50px) scale(0.8); transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
            text-align: center; border: 3px solid #e3f2fd;
        `;

        modalContent.innerHTML = `
            <div style="margin-bottom: 25px;">
                <div style="width: 110px; height: 110px; background: linear-gradient(145deg, #0d47a1, #1976d2);
                           border-radius: 50%; margin: 0 auto 25px; display: flex; align-items: center;
                           justify-content: center; color: white; font-size: 2.2rem; font-weight: bold;
                           box-shadow: 0 8px 25px rgba(13, 71, 161, 0.3);">
                    ${name.split(' ').map(n => n[0]).join('')}
                </div>
                <h2 style="color: #0d47a1; margin-bottom: 12px; font-size: 1.9rem; font-weight: 700;">${name}</h2>
                <p style="color: #1976d2; font-size: 1.3rem; margin-bottom: 18px; font-weight: 600;">${title}</p>
                <p style="color: #666; line-height: 1.6; margin-bottom: 25px; font-style: italic; 
                          background: linear-gradient(145deg, #f0f7ff, #e8f4fd); padding: 15px; 
                          border-radius: 12px; border-left: 4px solid #0d47a1;">${specialization}</p>
                <a href="mailto:${email}" style="color: #0d47a1; text-decoration: none; 
                   font-weight: 600; padding: 12px 25px; border: 2px solid #0d47a1; 
                   border-radius: 30px; display: inline-block; transition: all 0.3s ease;
                   background: linear-gradient(145deg, transparent, rgba(13, 71, 161, 0.05));"
                   onmouseover="this.style.background='linear-gradient(145deg, #0d47a1, #1976d2)'; this.style.color='white'; this.style.transform='translateY(-2px)';"
                   onmouseout="this.style.background='linear-gradient(145deg, transparent, rgba(13, 71, 161, 0.05))'; this.style.color='#0d47a1'; this.style.transform='translateY(0)';">
                    📧 ${email}
                </a>
            </div>
            <button id="closeCondensedMatterFacultyModal" style="background: linear-gradient(145deg, #0d47a1, #1976d2); 
                   color: white; border: none; padding: 14px 32px; border-radius: 30px; cursor: pointer; 
                   font-size: 1.1rem; transition: all 0.3s ease; margin-top: 25px;
                   box-shadow: 0 6px 20px rgba(13, 71, 161, 0.3);"
                   onmouseover="this.style.transform='translateY(-3px)'; this.style.boxShadow='0 10px 30px rgba(13, 71, 161, 0.4)';"
                   onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 6px 20px rgba(13, 71, 161, 0.3)';">
                Close
            </button>
        `;

        modal.appendChild(modalContent);
        document.body.appendChild(modal);

        // Animate in
        requestAnimationFrame(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'translateY(0) scale(1)';
        });

        // Close functionality
        const closeBtn = modalContent.querySelector('#closeCondensedMatterFacultyModal');
        const closeModal = () => {
            modal.style.opacity = '0';
            modalContent.style.transform = 'translateY(50px) scale(0.8)';
            setTimeout(() => modal.remove(), 400);
        };

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        document.addEventListener('keydown', function handleEscape(e) {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', handleEscape);
            }
        });
    }

    function showCondensedMatterTopicModal(title, description) {
        const modal = document.createElement('div');
        modal.className = 'condensed-matter-topic-modal';
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(13,71,161,0.9); display: flex; align-items: center;
            justify-content: center; z-index: 3000; opacity: 0;
            transition: opacity 0.3s ease; backdrop-filter: blur(10px);
        `;

        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: linear-gradient(145deg, #0d47a1 0%, #1976d2 100%);
            color: white; padding: 45px; border-radius: 25px; max-width: 650px; width: 90%;
            box-shadow: 0 30px 80px rgba(13, 71, 161, 0.6);
            transform: translateY(50px) scale(0.8); transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
            text-align: center; border: 3px solid rgba(255,255,255,0.2);
        `;

        modalContent.innerHTML = `
            <div style="margin-bottom: 25px;">
                <div style="width: 100px; height: 100px; background: rgba(255,255,255,0.15);
                           border-radius: 50%; margin: 0 auto 25px; display: flex; align-items: center;
                           justify-content: center; font-size: 3rem; border: 3px solid rgba(255,255,255,0.3);
                           box-shadow: 0 8px 25px rgba(0,0,0,0.2);">⚛️</div>
                <h2 style="color: white; margin-bottom: 20px; font-size: 2rem; font-weight: 700; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);">${title}</h2>
                <p style="color: rgba(255,255,255,0.95); line-height: 1.8; font-size: 1.15rem; 
                          background: rgba(255,255,255,0.1); padding: 20px; border-radius: 15px; 
                          border: 1px solid rgba(255,255,255,0.2); backdrop-filter: blur(10px);">${description}</p>
            </div>
            <button id="closeCondensedMatterTopicModal" style="background: rgba(255,255,255,0.2); 
                   color: white; border: 2px solid white; padding: 14px 32px; border-radius: 30px; 
                   cursor: pointer; font-size: 1.1rem; transition: all 0.3s ease; margin-top: 20px;
                   backdrop-filter: blur(10px);"
                   onmouseover="this.style.background='white'; this.style.color='#0d47a1'; this.style.transform='translateY(-3px)';"
                   onmouseout="this.style.background='rgba(255,255,255,0.2)'; this.style.color='white'; this.style.transform='translateY(0)';">
                Close
            </button>
        `;

        modal.appendChild(modalContent);
        document.body.appendChild(modal);

        // Animate in
        requestAnimationFrame(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'translateY(0) scale(1)';
        });

        // Close functionality
        const closeBtn = modalContent.querySelector('#closeCondensedMatterTopicModal');
        const closeModal = () => {
            modal.style.opacity = '0';
            modalContent.style.transform = 'translateY(50px) scale(0.8)';
            setTimeout(() => modal.remove(), 400);
        };

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        document.addEventListener('keydown', function handleEscape(e) {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', handleEscape);
            }
        });
    }

    function createLabEquipmentParticles() {
        const hero = document.querySelector('.condensed-matter-hero');
        if (!hero) return;

        // Create floating laboratory equipment particles
        const equipmentSymbols = ['🔬', '⚗️', '🧪', '🔧', '⚡', '🌡️'];
        
        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                font-size: ${Math.random() * 20 + 15}px;
                opacity: ${Math.random() * 0.6 + 0.2};
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                z-index: 2;
                pointer-events: none;
                animation: labFloat ${Math.random() * 20 + 15}s linear infinite;
            `;
            particle.textContent = equipmentSymbols[Math.floor(Math.random() * equipmentSymbols.length)];
            hero.appendChild(particle);
        }

        // Add floating animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes labFloat {
                0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
                10% { opacity: 1; }
                90% { opacity: 1; }
                100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }

    // Enhanced Nuclear and High Energy Physics Page Functionality
    function initNuclearPhysicsPage() {
        // Particle accelerator rotation animation
        const hero = document.querySelector('.nuclear-physics-hero-bg');
        if (hero) {
            let rotationAngle = 0;
            
            function acceleratorRotation() {
                rotationAngle += 0.5;
                hero.style.transform = `rotate(${rotationAngle}deg)`;
                requestAnimationFrame(acceleratorRotation);
            }
            
            // Start subtle rotation for particle accelerator effect
            // acceleratorRotation();
        }

        // Advanced Intersection Observer for particle-like animations
        const particleObserverOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -40px 0px'
        };

        const particleAnimationObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) rotateY(0deg)';
                    particleAnimationObserver.unobserve(entry.target);
                }
            });
        }, particleObserverOptions);

        // Animate research topics with particle physics theme
        document.querySelectorAll('.research-topic').forEach((topic, index) => {
            topic.style.opacity = '0';
            topic.style.transform = 'translateY(60px) rotateY(45deg)';
            topic.style.transition = `opacity 1s ease ${index * 0.2}s, transform 1s ease ${index * 0.2}s`;
            particleAnimationObserver.observe(topic);
        });

        // Animate experimental programs with energy burst effect
        document.querySelectorAll('.program-item').forEach((program, index) => {
            program.style.opacity = '0';
            program.style.transform = 'translateY(80px) scale(0.8)';
            program.style.transition = `opacity 1.2s ease ${index * 0.15}s, transform 1.2s ease ${index * 0.15}s`;
            particleAnimationObserver.observe(program);
        });

        // Animate faculty members
        document.querySelectorAll('.faculty-member').forEach((member, index) => {
            member.style.opacity = '0';
            member.style.transform = 'translateY(50px)';
            member.style.transition = `opacity 0.9s ease ${index * 0.1}s, transform 0.9s ease ${index * 0.1}s`;
            particleAnimationObserver.observe(member);
        });

        // Animate collaboration items
        document.querySelectorAll('.collaboration-item').forEach((collab, index) => {
            collab.style.opacity = '0';
            collab.style.transform = 'translateY(70px) rotateX(15deg)';
            collab.style.transition = `opacity 1.1s ease ${index * 0.25}s, transform 1.1s ease ${index * 0.25}s`;
            particleAnimationObserver.observe(collab);
        });

        // Animate research highlights
        document.querySelectorAll('.highlight-item').forEach((highlight, index) => {
            highlight.style.opacity = '0';
            highlight.style.transform = 'translateY(60px)';
            highlight.style.transition = `opacity 1s ease ${index * 0.2}s, transform 1s ease ${index * 0.2}s`;
            particleAnimationObserver.observe(highlight);
        });

        // Enhanced experimental program interactions
        document.querySelectorAll('.program-item').forEach(program => {
            const icon = program.querySelector('.program-icon');
            
            program.addEventListener('mouseenter', function() {
                this.style.background = 'linear-gradient(145deg, #faf5ff 0%, #f3e5f5 100%)';
                icon.style.transform = 'scale(1.3) rotate(360deg)';
                icon.style.transition = 'transform 0.6s ease';
                
                // Add particle burst effect
                createParticleBurst(this, '⚛️');
            });

            program.addEventListener('mouseleave', function() {
                this.style.background = 'linear-gradient(145deg, #ffffff 0%, #faf5ff 100%)';
                icon.style.transform = 'scale(1) rotate(0deg)';
            });

            program.addEventListener('click', function() {
                const programTitle = this.querySelector('h3').textContent;
                const programDescription = this.querySelector('p').textContent;
                const programIcon = this.querySelector('.program-icon').textContent;
                
                showExperimentalProgramModal(programTitle, programDescription, programIcon);
            });
        });

        // Enhanced faculty member interactions
        document.querySelectorAll('.faculty-member').forEach(member => {
            member.addEventListener('mouseenter', function() {
                this.style.background = 'linear-gradient(145deg, #faf5ff 0%, #f3e5f5 100%)';
                this.style.boxShadow = '0 15px 40px rgba(74, 20, 140, 0.2), 0 0 25px rgba(74, 20, 140, 0.1)';
            });

            member.addEventListener('mouseleave', function() {
                this.style.background = 'linear-gradient(145deg, #ffffff 0%, #f8fafe 100%)';
                this.style.boxShadow = '0 6px 20px rgba(30, 60, 114, 0.08)';
            });

            member.addEventListener('click', function() {
                const facultyName = this.querySelector('h3').textContent;
                const facultyTitle = this.querySelector('.faculty-title').textContent;
                const facultySpecialization = this.querySelector('.faculty-specialization').textContent;
                const facultyEmail = this.querySelector('.faculty-email').textContent;
                
                showNuclearPhysicsFacultyModal(facultyName, facultyTitle, facultySpecialization, facultyEmail);
            });
        });

        // Research topic interactions
        document.querySelectorAll('.research-topic').forEach(topic => {
            topic.addEventListener('mouseenter', function() {
                this.style.background = 'linear-gradient(145deg, #faf5ff 0%, #f3e5f5 100%)';
            });

            topic.addEventListener('mouseleave', function() {
                this.style.background = 'linear-gradient(145deg, #ffffff 0%, #faf5ff 100%)';
            });

            topic.addEventListener('click', function() {
                const topicTitle = this.querySelector('h3').textContent;
                const topicDescription = this.querySelector('p').textContent;
                showNuclearPhysicsTopicModal(topicTitle, topicDescription);
            });
        });

        // Collaboration item interactions
        document.querySelectorAll('.collaboration-item').forEach(collab => {
            collab.addEventListener('click', function() {
                const collabTitle = this.querySelector('h3').textContent;
                const collabDescription = this.querySelector('p').textContent;
                showCollaborationModal(collabTitle, collabDescription);
            });
        });

        // Create particle field animation
        createParticleField();
    }

    function createParticleBurst(element, particle) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        for (let i = 0; i < 8; i++) {
            const burstParticle = document.createElement('div');
            burstParticle.textContent = particle;
            burstParticle.style.cssText = `
                position: fixed;
                left: ${centerX}px;
                top: ${centerY}px;
                font-size: 20px;
                color: #8e24aa;
                pointer-events: none;
                z-index: 1000;
                opacity: 1;
                transition: all 0.8s ease-out;
            `;
            
            document.body.appendChild(burstParticle);
            
            // Animate burst
            const angle = (i / 8) * Math.PI * 2;
            const distance = 100;
            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;
            
            setTimeout(() => {
                burstParticle.style.transform = `translate(${x}px, ${y}px) rotate(720deg)`;
                burstParticle.style.opacity = '0';
                burstParticle.style.fontSize = '10px';
            }, 10);
            
            setTimeout(() => {
                burstParticle.remove();
            }, 800);
        }
    }

    function showExperimentalProgramModal(title, description, icon) {
        const modal = document.createElement('div');
        modal.className = 'experimental-program-modal';
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(74,20,140,0.85); display: flex; align-items: center;
            justify-content: center; z-index: 3000; opacity: 0;
            transition: opacity 0.3s ease; backdrop-filter: blur(8px);
        `;

        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: linear-gradient(145deg, #ffffff 0%, #faf5ff 100%);
            padding: 50px; border-radius: 25px; max-width: 650px; width: 90%;
            box-shadow: 0 30px 80px rgba(74, 20, 140, 0.4);
            transform: translateY(50px) scale(0.8); transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
            text-align: center; border: 3px solid #f3e5f5;
        `;

        modalContent.innerHTML = `
            <div style="margin-bottom: 25px;">
                <div style="width: 140px; height: 140px; background: linear-gradient(145deg, #4a148c, #8e24aa);
                           border-radius: 50%; margin: 0 auto 25px; display: flex; align-items: center;
                           justify-content: center; font-size: 4rem; animation: experimentalPulse 2s ease-in-out infinite;
                           box-shadow: 0 10px 30px rgba(74, 20, 140, 0.3);">
                    ${icon}
                </div>
                <h2 style="color: #4a148c; margin-bottom: 20px; font-size: 2.2rem; font-weight: 700;">${title}</h2>
                <p style="color: #666; line-height: 1.8; margin-bottom: 25px; font-size: 1.15rem;">${description}</p>
                <div style="background: linear-gradient(145deg, #f3e5f5, #faf5ff); padding: 25px; 
                           border-radius: 15px; margin: 25px 0; border-left: 4px solid #4a148c;">
                    <p style="color: #4a148c; margin: 0; font-weight: 600; font-style: italic; font-size: 1.1rem;">
                        "Advancing our understanding of the fundamental nature of matter and energy"
                    </p>
                </div>
            </div>
            <button id="closeExperimentalModal" style="background: linear-gradient(145deg, #4a148c, #8e24aa); 
                   color: white; border: none; padding: 16px 40px; border-radius: 30px; cursor: pointer; 
                   font-size: 1.1rem; transition: all 0.3s ease; box-shadow: 0 6px 20px rgba(74, 20, 140, 0.3);"
                   onmouseover="this.style.transform='translateY(-3px)'; this.style.boxShadow='0 10px 30px rgba(74, 20, 140, 0.4)';"
                   onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 6px 20px rgba(74, 20, 140, 0.3)';">
                Close
            </button>
        `;

        modal.appendChild(modalContent);
        document.body.appendChild(modal);

        // Add experimental pulse animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes experimentalPulse {
                0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(74, 20, 140, 0.4); }
                50% { transform: scale(1.05); box-shadow: 0 0 0 25px rgba(74, 20, 140, 0); }
            }
        `;
        document.head.appendChild(style);

        // Animate in
        requestAnimationFrame(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'translateY(0) scale(1)';
        });

        // Close functionality
        const closeBtn = modalContent.querySelector('#closeExperimentalModal');
        const closeModal = () => {
            modal.style.opacity = '0';
            modalContent.style.transform = 'translateY(50px) scale(0.8)';
            setTimeout(() => {
                modal.remove();
                style.remove();
            }, 400);
        };

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        document.addEventListener('keydown', function handleEscape(e) {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', handleEscape);
            }
        });
    }

    function showNuclearPhysicsFacultyModal(name, title, specialization, email) {
        const modal = document.createElement('div');
        modal.className = 'nuclear-physics-faculty-modal';
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(74,20,140,0.9); display: flex; align-items: center;
            justify-content: center; z-index: 3000; opacity: 0;
            transition: opacity 0.3s ease; backdrop-filter: blur(10px);
        `;

        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: linear-gradient(145deg, #ffffff 0%, #faf5ff 100%);
            padding: 45px; border-radius: 25px; max-width: 550px; width: 90%;
            box-shadow: 0 35px 90px rgba(74, 20, 140, 0.5);
            transform: translateY(60px) scale(0.7); transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
            text-align: center; border: 3px solid #f3e5f5;
        `;

        modalContent.innerHTML = `
            <div style="margin-bottom: 25px;">
                <div style="width: 120px; height: 120px; background: linear-gradient(145deg, #4a148c, #8e24aa);
                           border-radius: 50%; margin: 0 auto 25px; display: flex; align-items: center;
                           justify-content: center; color: white; font-size: 2.5rem; font-weight: bold;
                           box-shadow: 0 10px 30px rgba(74, 20, 140, 0.4); animation: nuclearGlow 3s ease-in-out infinite;">
                    ${name.split(' ').map(n => n[0]).join('')}
                </div>
                <h2 style="color: #4a148c; margin-bottom: 12px; font-size: 2rem; font-weight: 700;">${name}</h2>
                <p style="color: #8e24aa; font-size: 1.3rem; margin-bottom: 18px; font-weight: 600;">${title}</p>
                <p style="color: #666; line-height: 1.6; margin-bottom: 25px; font-style: italic; 
                          background: linear-gradient(145deg, #faf5ff, #f3e5f5); padding: 18px; 
                          border-radius: 15px; border-left: 4px solid #4a148c; font-size: 1.05rem;">${specialization}</p>
                <a href="mailto:${email}" style="color: #4a148c; text-decoration: none; 
                   font-weight: 600; padding: 14px 28px; border: 2px solid #4a148c; 
                   border-radius: 30px; display: inline-block; transition: all 0.3s ease;
                   background: linear-gradient(145deg, transparent, rgba(74, 20, 140, 0.05));"
                   onmouseover="this.style.background='linear-gradient(145deg, #4a148c, #8e24aa)'; this.style.color='white'; this.style.transform='translateY(-2px)';"
                   onmouseout="this.style.background='linear-gradient(145deg, transparent, rgba(74, 20, 140, 0.05))'; this.style.color='#4a148c'; this.style.transform='translateY(0)';">
                    📧 ${email}
                </a>
            </div>
            <button id="closeNuclearFacultyModal" style="background: linear-gradient(145deg, #4a148c, #8e24aa); 
                   color: white; border: none; padding: 15px 35px; border-radius: 30px; cursor: pointer; 
                   font-size: 1.1rem; transition: all 0.3s ease; margin-top: 25px;
                   box-shadow: 0 8px 25px rgba(74, 20, 140, 0.3);"
                   onmouseover="this.style.transform='translateY(-3px)'; this.style.boxShadow='0 12px 35px rgba(74, 20, 140, 0.4)';"
                   onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 8px 25px rgba(74, 20, 140, 0.3)';">
                Close
            </button>
        `;

        modal.appendChild(modalContent);
        document.body.appendChild(modal);

        // Add nuclear glow animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes nuclearGlow {
                0%, 100% { box-shadow: 0 10px 30px rgba(74, 20, 140, 0.4), 0 0 0 0 rgba(142, 36, 170, 0.3); }
                50% { box-shadow: 0 10px 30px rgba(74, 20, 140, 0.6), 0 0 0 15px rgba(142, 36, 170, 0); }
            }
        `;
        document.head.appendChild(style);

        // Animate in
        requestAnimationFrame(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'translateY(0) scale(1)';
        });

        // Close functionality
        const closeBtn = modalContent.querySelector('#closeNuclearFacultyModal');
        const closeModal = () => {
            modal.style.opacity = '0';
            modalContent.style.transform = 'translateY(60px) scale(0.7)';
            setTimeout(() => {
                modal.remove();
                style.remove();
            }, 500);
        };

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        document.addEventListener('keydown', function handleEscape(e) {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', handleEscape);
            }
        });
    }

    function showNuclearPhysicsTopicModal(title, description) {
        const modal = document.createElement('div');
        modal.className = 'nuclear-physics-topic-modal';
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(74,20,140,0.95); display: flex; align-items: center;
            justify-content: center; z-index: 3000; opacity: 0;
            transition: opacity 0.3s ease; backdrop-filter: blur(12px);
        `;

        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: linear-gradient(145deg, #4a148c 0%, #8e24aa 100%);
            color: white; padding: 50px; border-radius: 25px; max-width: 700px; width: 90%;
            box-shadow: 0 35px 90px rgba(74, 20, 140, 0.7);
            transform: translateY(60px) scale(0.7); transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
            text-align: center; border: 3px solid rgba(255,255,255,0.2);
        `;

        modalContent.innerHTML = `
            <div style="margin-bottom: 25px;">
                <div style="width: 110px; height: 110px; background: rgba(255,255,255,0.15);
                           border-radius: 50%; margin: 0 auto 25px; display: flex; align-items: center;
                           justify-content: center; font-size: 3.5rem; border: 3px solid rgba(255,255,255,0.3);
                           box-shadow: 0 10px 30px rgba(0,0,0,0.3); animation: nuclearSpin 4s linear infinite;">☢️</div>
                <h2 style="color: white; margin-bottom: 25px; font-size: 2.2rem; font-weight: 700; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);">${title}</h2>
                <p style="color: rgba(255,255,255,0.95); line-height: 1.9; font-size: 1.2rem; 
                          background: rgba(255,255,255,0.1); padding: 25px; border-radius: 15px; 
                          border: 1px solid rgba(255,255,255,0.2); backdrop-filter: blur(10px);">${description}</p>
            </div>
            <button id="closeNuclearTopicModal" style="background: rgba(255,255,255,0.2); 
                   color: white; border: 2px solid white; padding: 16px 35px; border-radius: 30px; 
                   cursor: pointer; font-size: 1.1rem; transition: all 0.3s ease; margin-top: 20px;
                   backdrop-filter: blur(10px);"
                   onmouseover="this.style.background='white'; this.style.color='#4a148c'; this.style.transform='translateY(-3px)';"
                   onmouseout="this.style.background='rgba(255,255,255,0.2)'; this.style.color='white'; this.style.transform='translateY(0)';">
                Close
            </button>
        `;

        modal.appendChild(modalContent);
        document.body.appendChild(modal);

        // Add nuclear spin animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes nuclearSpin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        `;
        document.head.appendChild(style);

        // Animate in
        requestAnimationFrame(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'translateY(0) scale(1)';
        });

        // Close functionality
        const closeBtn = modalContent.querySelector('#closeNuclearTopicModal');
        const closeModal = () => {
            modal.style.opacity = '0';
            modalContent.style.transform = 'translateY(60px) scale(0.7)';
            setTimeout(() => {
                modal.remove();
                style.remove();
            }, 500);
        };

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        document.addEventListener('keydown', function handleEscape(e) {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', handleEscape);
            }
        });
    }

    function showCollaborationModal(title, description) {
        const modal = document.createElement('div');
        modal.className = 'collaboration-modal';
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(74,20,140,0.9); display: flex; align-items: center;
            justify-content: center; z-index: 3000; opacity: 0;
            transition: opacity 0.3s ease; backdrop-filter: blur(8px);
        `;

        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: linear-gradient(145deg, #ffffff 0%, #faf5ff 100%);
            padding: 45px; border-radius: 25px; max-width: 600px; width: 90%;
            box-shadow: 0 30px 80px rgba(74, 20, 140, 0.4);
            transform: translateY(50px) scale(0.8); transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
            text-align: center; border: 3px solid #f3e5f5;
        `;

        modalContent.innerHTML = `
            <div style="margin-bottom: 25px;">
                <div style="width: 100px; height: 100px; background: linear-gradient(145deg, #4a148c, #8e24aa);
                           border-radius: 15px; margin: 0 auto 25px; display: flex; align-items: center;
                           justify-content: center; font-size: 3rem; color: white; transform: rotate(45deg);
                           box-shadow: 0 8px 25px rgba(74, 20, 140, 0.3);">🌍</div>
                <h2 style="color: #4a148c; margin-bottom: 20px; font-size: 1.9rem; font-weight: 700;">${title}</h2>
                <p style="color: #666; line-height: 1.7; font-size: 1.1rem;">${description}</p>
            </div>
            <button id="closeCollaborationModal" style="background: linear-gradient(145deg, #4a148c, #8e24aa); 
                   color: white; border: none; padding: 14px 32px; border-radius: 30px; cursor: pointer; 
                   font-size: 1.1rem; transition: all 0.3s ease; margin-top: 20px;
                   box-shadow: 0 6px 20px rgba(74, 20, 140, 0.3);"
                   onmouseover="this.style.transform='translateY(-3px)'; this.style.boxShadow='0 10px 30px rgba(74, 20, 140, 0.4)';"
                   onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 6px 20px rgba(74, 20, 140, 0.3)';">
                Close
            </button>
        `;

        modal.appendChild(modalContent);
        document.body.appendChild(modal);

        // Animate in
        requestAnimationFrame(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'translateY(0) scale(1)';
        });

        // Close functionality
        const closeBtn = modalContent.querySelector('#closeCollaborationModal');
        const closeModal = () => {
            modal.style.opacity = '0';
            modalContent.style.transform = 'translateY(50px) scale(0.8)';
            setTimeout(() => modal.remove(), 400);
        };

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        document.addEventListener('keydown', function handleEscape(e) {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', handleEscape);
            }
        });
    }

    function createParticleField() {
        const hero = document.querySelector('.nuclear-physics-hero');
        if (!hero) return;

        // Create floating nuclear particles
        const nuclearSymbols = ['⚛️', '☢️', '🔬', '⚡', '💥', '🌌'];
        
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                font-size: ${Math.random() * 25 + 10}px;
                opacity: ${Math.random() * 0.7 + 0.3};
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                z-index: 2;
                pointer-events: none;
                animation: nuclearFloat ${Math.random() * 25 + 20}s linear infinite;
            `;
            particle.textContent = nuclearSymbols[Math.floor(Math.random() * nuclearSymbols.length)];
            hero.appendChild(particle);
        }

        // Add nuclear floating animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes nuclearFloat {
                0% { transform: translateY(100vh) rotate(0deg) scale(0.5); opacity: 0; }
                10% { opacity: 1; }
                90% { opacity: 1; }
                100% { transform: translateY(-100px) rotate(720deg) scale(1.2); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }

    // Initialize nuclear physics functionality if on the page
    if (window.location.pathname.includes('nuclear-physics.html') || 
        document.querySelector('.nuclear-physics-hero')) {
        initNuclearPhysicsPage();
    }

    // Initialize condensed matter functionality if on the page
    if (window.location.pathname.includes('condensed-matter.html') || 
        document.querySelector('.condensed-matter-hero')) {
        initCondensedMatterPage();
    }

    // Initialize astrophysics functionality if on the page
    if (window.location.pathname.includes('astrophysics.html') || 
        document.querySelector('.astrophysics-hero')) {
        initAstrophysicsPage();
    }

    // Add CSS animations to the document
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        @keyframes modalFadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes modalFadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
        
        @keyframes modalSlideIn {
            from { transform: translateY(-50px) scale(0.9); opacity: 0; }
            to { transform: translateY(0) scale(1); opacity: 1; }
        }
    `;
    document.head.appendChild(style);

    // Initialize Optics page if we're on it
    if (window.location.pathname.includes('optics-photonics.html')) {
        initOpticsPhotonicsPage();
    }

    // Initialize Statistical Physics page if we're on it
    if (window.location.pathname.includes('statistical-physics.html')) {
        initStatisticalPhysicsPage();
    }

    // Optics, Photonics and Quantum Information Page Functions
    function initOpticsPhotonicsPage() {
        console.log('Initializing Optics and Photonics page...');
        
        // Add interactive laser effects
        createLaserEffects();
        
        // Add quantum field animations
        initQuantumAnimations();
        
        // Faculty member interactions
        const facultyMembers = document.querySelectorAll('.faculty-member');
        facultyMembers.forEach(member => {
            member.addEventListener('click', function() {
                const name = this.querySelector('h3').textContent;
                const title = this.querySelector('.faculty-title').textContent;
                const specialization = this.querySelector('.faculty-specialization').textContent;
                const email = this.querySelector('.faculty-email').textContent;
                showOpticalFacultyModal(name, title, specialization, email);
            });

            member.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px) scale(1.02)';
                this.style.boxShadow = '0 20px 40px rgba(0, 159, 253, 0.3)';
            });

            member.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
                this.style.boxShadow = '';
            });
        });

        // Technology item interactions
        const technologyItems = document.querySelectorAll('.technology-item');
        technologyItems.forEach(item => {
            item.addEventListener('click', function() {
                const title = this.querySelector('h3').textContent;
                const description = this.querySelector('p').textContent;
                showQuantumTechnologyModal(title, description);
            });
        });

        // Research topic animations
        const researchTopics = document.querySelectorAll('.research-topic');
        researchTopics.forEach((topic, index) => {
            setTimeout(() => {
                topic.style.opacity = '0';
                topic.style.transform = 'translateY(30px)';
                topic.style.transition = 'all 0.6s ease';
                
                setTimeout(() => {
                    topic.style.opacity = '1';
                    topic.style.transform = 'translateY(0)';
                }, 100);
            }, index * 200);

            topic.addEventListener('click', function() {
                const topicTitle = this.querySelector('h3').textContent;
                const topicDescription = this.querySelector('p').textContent;
                showOpticalResearchModal(topicTitle, topicDescription);
            });
        });

        // Photonic light effects
        createPhotonicLightField();
    }

    function createLaserEffects() {
        const heroSection = document.querySelector('.optics-photonics-hero');
        if (!heroSection) return;

        // Create laser beam effects
        for (let i = 0; i < 3; i++) {
            const laserBeam = document.createElement('div');
            laserBeam.style.cssText = `
                position: absolute;
                width: 2px;
                height: 100%;
                background: linear-gradient(to bottom, transparent, rgba(0, 255, 255, 0.8), transparent);
                left: ${20 + i * 30}%;
                top: 0;
                animation: laserPulse ${3 + i}s ease-in-out infinite;
                pointer-events: none;
                z-index: 1;
            `;
            heroSection.appendChild(laserBeam);
        }

        // Add laser scanning effect
        const scanner = document.createElement('div');
        scanner.style.cssText = `
            position: absolute;
            width: 100%;
            height: 2px;
            background: linear-gradient(90deg, transparent, rgba(255, 0, 255, 0.8), transparent);
            top: 50%;
            left: 0;
            animation: scannerMove 4s linear infinite;
            pointer-events: none;
            z-index: 1;
        `;
        heroSection.appendChild(scanner);

        // Add scanning animation
        const scannerStyle = document.createElement('style');
        scannerStyle.textContent = `
            @keyframes scannerMove {
                0% { transform: translateY(-100px); opacity: 0; }
                50% { opacity: 1; }
                100% { transform: translateY(100px); opacity: 0; }
            }
        `;
        document.head.appendChild(scannerStyle);
    }

    function initQuantumAnimations() {
        // Add quantum particle effects to quantum technologies section
        const quantumSection = document.querySelector('.quantum-technologies-section');
        if (!quantumSection) return;

        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: ${i % 2 === 0 ? 'rgba(0, 255, 255, 0.6)' : 'rgba(255, 0, 255, 0.6)'};
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: quantumFloat ${3 + Math.random() * 4}s ease-in-out infinite;
                pointer-events: none;
                z-index: 1;
            `;
            quantumSection.appendChild(particle);
        }

        // Add quantum floating animation
        const quantumStyle = document.createElement('style');
        quantumStyle.textContent = `
            @keyframes quantumFloat {
                0%, 100% { 
                    transform: translate(0, 0) scale(1);
                    opacity: 0.6;
                }
                50% { 
                    transform: translate(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 20}px) scale(1.2);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(quantumStyle);
    }

    function createPhotonicLightField() {
        const content = document.querySelector('.optics-photonics-content');
        if (!content) return;

        // Create photonic light particles
        for (let i = 0; i < 15; i++) {
            const lightParticle = document.createElement('div');
            lightParticle.style.cssText = `
                position: fixed;
                width: 6px;
                height: 6px;
                background: radial-gradient(circle, rgba(255, 255, 0, 0.8) 0%, transparent 70%);
                border-radius: 50%;
                left: ${Math.random() * 100}vw;
                top: ${Math.random() * 100}vh;
                animation: photonicDrift ${5 + Math.random() * 5}s linear infinite;
                pointer-events: none;
                z-index: 5;
            `;
            document.body.appendChild(lightParticle);
        }

        // Add photonic drifting animation
        const photonicStyle = document.createElement('style');
        photonicStyle.textContent = `
            @keyframes photonicDrift {
                0% { 
                    transform: translate(0, 0) rotate(0deg);
                    opacity: 0;
                }
                10% { opacity: 0.8; }
                90% { opacity: 0.8; }
                100% { 
                    transform: translate(100px, -100px) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(photonicStyle);
    }

    function showOpticalFacultyModal(name, title, specialization, email) {
        const modal = document.createElement('div');
        modal.className = 'optical-faculty-modal';
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0,30,60,0.8); display: flex; align-items: center;
            justify-content: center; z-index: 3000; opacity: 0;
            transition: opacity 0.3s ease; backdrop-filter: blur(5px);
        `;

        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: linear-gradient(145deg, #ffffff 0%, #f0f8ff 100%);
            padding: 40px; border-radius: 20px; max-width: 500px; width: 90%;
            box-shadow: 0 20px 60px rgba(0, 159, 253, 0.4);
            transform: translateY(30px); transition: transform 0.3s ease;
            text-align: center; border: 2px solid #009ffd;
            position: relative; overflow: hidden;
        `;

        // Add laser scanning effect to modal
        const scanLine = document.createElement('div');
        scanLine.style.cssText = `
            position: absolute; top: 0; left: 0; width: 100%; height: 2px;
            background: linear-gradient(90deg, transparent, #009ffd, transparent);
            animation: modalScan 3s linear infinite;
        `;
        modalContent.appendChild(scanLine);

        modalContent.innerHTML += `
            <div style="margin-bottom: 20px; position: relative; z-index: 2;">
                <div style="width: 100px; height: 100px; background: linear-gradient(145deg, #004e92, #009ffd);
                           border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center;
                           justify-content: center; color: white; font-size: 2rem; font-weight: bold;
                           box-shadow: 0 0 20px rgba(0, 159, 253, 0.5);">
                    ${name.split(' ').map(n => n[0]).join('')}
                </div>
                <h2 style="color: #004e92; margin-bottom: 10px; font-size: 1.8rem; text-shadow: 0 0 5px rgba(0, 78, 146, 0.3);">${name}</h2>
                <p style="color: #009ffd; font-size: 1.2rem; margin-bottom: 15px; font-weight: 500;">${title}</p>
                <p style="color: #666; line-height: 1.6; margin-bottom: 20px; font-style: italic;">${specialization}</p>
                <a href="mailto:${email}" style="color: #004e92; text-decoration: none; 
                   font-weight: 500; padding: 10px 20px; border: 2px solid #009ffd; 
                   border-radius: 25px; display: inline-block; transition: all 0.3s ease;
                   background: linear-gradient(45deg, transparent, rgba(0, 159, 253, 0.1));"
                   onmouseover="this.style.background='#009ffd'; this.style.color='white'; this.style.boxShadow='0 0 15px rgba(0, 159, 253, 0.5)';"
                   onmouseout="this.style.background='linear-gradient(45deg, transparent, rgba(0, 159, 253, 0.1))'; this.style.color='#004e92'; this.style.boxShadow='';">
                    📧 ${email}
                </a>
            </div>
            <button id="closeOpticalFacultyModal" style="background: #009ffd; color: white; border: none; 
                   padding: 10px 25px; border-radius: 25px; cursor: pointer; font-weight: 500;
                   transition: all 0.3s ease; box-shadow: 0 5px 15px rgba(0, 159, 253, 0.3);
                   position: relative; z-index: 2;"
                   onmouseover="this.style.background='#004e92'; this.style.transform='translateY(-2px)';"
                   onmouseout="this.style.background='#009ffd'; this.style.transform='translateY(0)';">
                ✕ Close
            </button>
        `;

        document.body.appendChild(modal);

        // Add modal scanning animation
        const modalScanStyle = document.createElement('style');
        modalScanStyle.textContent = `
            @keyframes modalScan {
                0% { transform: translateX(-100%); }
                100% { transform: translateX(300%); }
            }
        `;
        document.head.appendChild(modalScanStyle);

        // Animate modal appearance
        setTimeout(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'translateY(0)';
        }, 10);

        // Close modal functionality
        const closeBtn = modal.querySelector('#closeOpticalFacultyModal');
        const closeModal = () => {
            modal.style.opacity = '0';
            modalContent.style.transform = 'translateY(30px)';
            setTimeout(() => modal.remove(), 300);
        };

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

    function showQuantumTechnologyModal(title, description) {
        const modal = document.createElement('div');
        modal.className = 'quantum-technology-modal';
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: radial-gradient(circle, rgba(0,4,40,0.9) 0%, rgba(0,78,146,0.8) 100%);
            display: flex; align-items: center; justify-content: center; z-index: 3000;
            opacity: 0; transition: opacity 0.3s ease;
        `;

        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: linear-gradient(145deg, rgba(0,4,40,0.95) 0%, rgba(0,78,146,0.9) 100%);
            padding: 40px; border-radius: 20px; max-width: 600px; width: 90%;
            box-shadow: 0 20px 60px rgba(0, 212, 255, 0.3);
            transform: scale(0.8); transition: transform 0.3s ease;
            text-align: center; border: 2px solid rgba(0, 212, 255, 0.5);
            color: white; backdrop-filter: blur(10px);
        `;

        modalContent.innerHTML = `
            <h2 style="color: #00d4ff; margin-bottom: 20px; font-size: 2rem; 
                       text-shadow: 0 0 15px rgba(0, 212, 255, 0.7);">${title}</h2>
            <p style="color: rgba(255,255,255,0.9); line-height: 1.8; font-size: 1.1rem; margin-bottom: 30px;">${description}</p>
            <button id="closeQuantumModal" style="background: linear-gradient(45deg, #00d4ff, #009ffd); 
                   color: white; border: none; padding: 12px 30px; border-radius: 25px; 
                   cursor: pointer; font-weight: 500; transition: all 0.3s ease;
                   box-shadow: 0 5px 20px rgba(0, 212, 255, 0.4);"
                   onmouseover="this.style.transform='translateY(-3px)'; this.style.boxShadow='0 8px 25px rgba(0, 212, 255, 0.6)';"
                   onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 5px 20px rgba(0, 212, 255, 0.4)';">
                ✕ Close
            </button>
        `;

        document.body.appendChild(modal);

        // Animate modal appearance
        setTimeout(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'scale(1)';
        }, 10);

        // Close modal functionality
        const closeBtn = modal.querySelector('#closeQuantumModal');
        const closeModal = () => {
            modal.style.opacity = '0';
            modalContent.style.transform = 'scale(0.8)';
            setTimeout(() => modal.remove(), 300);
        };

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

    function showOpticalResearchModal(title, description) {
        const modal = document.createElement('div');
        modal.className = 'optical-research-modal';
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: linear-gradient(45deg, rgba(0,30,60,0.8), rgba(0,159,253,0.6));
            display: flex; align-items: center; justify-content: center; z-index: 3000;
            opacity: 0; transition: opacity 0.3s ease; backdrop-filter: blur(8px);
        `;

        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: linear-gradient(145deg, #ffffff 0%, #f0f8ff 100%);
            padding: 40px; border-radius: 20px; max-width: 550px; width: 90%;
            box-shadow: 0 25px 70px rgba(0, 159, 253, 0.4);
            transform: rotateY(90deg); transition: transform 0.4s ease;
            text-align: center; border: 3px solid #009ffd;
            position: relative; overflow: hidden;
        `;

        // Add laser light sweep effect
        const lightSweep = document.createElement('div');
        lightSweep.style.cssText = `
            position: absolute; top: 0; left: -100%; width: 100%; height: 100%;
            background: linear-gradient(45deg, transparent 30%, rgba(0, 159, 253, 0.3) 50%, transparent 70%);
            animation: lightSweepAnim 2s ease-in-out infinite; pointer-events: none;
        `;
        modalContent.appendChild(lightSweep);

        modalContent.innerHTML += `
            <div style="position: relative; z-index: 2;">
                <h2 style="color: #004e92; margin-bottom: 20px; font-size: 1.8rem; 
                           text-shadow: 0 0 10px rgba(0, 78, 146, 0.3);">${title}</h2>
                <p style="color: #555; line-height: 1.7; font-size: 1.1rem; margin-bottom: 30px;">${description}</p>
                <button id="closeOpticalResearchModal" style="background: linear-gradient(45deg, #009ffd, #00d4ff); 
                       color: white; border: none; padding: 12px 25px; border-radius: 25px; 
                       cursor: pointer; font-weight: 500; transition: all 0.3s ease;
                       box-shadow: 0 5px 15px rgba(0, 159, 253, 0.4);"
                       onmouseover="this.style.transform='scale(1.05)'; this.style.boxShadow='0 8px 20px rgba(0, 159, 253, 0.6)';"
                       onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='0 5px 15px rgba(0, 159, 253, 0.4)';">
                    ✕ Close
                </button>
            </div>
        `;

        document.body.appendChild(modal);

        // Add light sweep animation
        const lightSweepStyle = document.createElement('style');
        lightSweepStyle.textContent = `
            @keyframes lightSweepAnim {
                0% { left: -100%; }
                50% { left: 100%; }
                100% { left: -100%; }
            }
        `;
        document.head.appendChild(lightSweepStyle);

        // Animate modal appearance
        setTimeout(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'rotateY(0deg)';
        }, 10);

        // Close modal functionality
        const closeBtn = modal.querySelector('#closeOpticalResearchModal');
        const closeModal = () => {
            modal.style.opacity = '0';
            modalContent.style.transform = 'rotateY(90deg)';
            setTimeout(() => modal.remove(), 400);
        };

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

    // Statistical Physics and Condensed Matter Theory Page Functions
    function initStatisticalPhysicsPage() {
        console.log('Initializing Statistical Physics page...');
        
        // Add theoretical physics effects
        createTheoreticalEffects();
        
        // Add geometric animations
        initGeometricAnimations();
        
        // Faculty member interactions
        const facultyMembers = document.querySelectorAll('.faculty-member');
        facultyMembers.forEach(member => {
            member.addEventListener('click', function() {
                const name = this.querySelector('h3').textContent;
                const title = this.querySelector('.faculty-title').textContent;
                const specialization = this.querySelector('.faculty-specialization').textContent;
                const email = this.querySelector('.faculty-email').textContent;
                showTheoreticalFacultyModal(name, title, specialization, email);
            });

            member.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px) scale(1.02)';
                this.style.boxShadow = '0 20px 40px rgba(59, 76, 184, 0.3)';
            });

            member.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
                this.style.boxShadow = '';
            });
        });

        // Method item interactions
        const methodItems = document.querySelectorAll('.method-item');
        methodItems.forEach(item => {
            item.addEventListener('click', function() {
                const title = this.querySelector('h3').textContent;
                const description = this.querySelector('p').textContent;
                showTheoreticalMethodModal(title, description);
            });
        });

        // System item interactions
        const systemItems = document.querySelectorAll('.system-item');
        systemItems.forEach(item => {
            item.addEventListener('click', function() {
                const title = this.querySelector('h3').textContent;
                const description = this.querySelector('p').textContent;
                showSystemModal(title, description);
            });
        });

        // Research topic animations
        const researchTopics = document.querySelectorAll('.research-topic');
        researchTopics.forEach((topic, index) => {
            setTimeout(() => {
                topic.style.opacity = '0';
                topic.style.transform = 'translateY(30px)';
                topic.style.transition = 'all 0.6s ease';
                
                setTimeout(() => {
                    topic.style.opacity = '1';
                    topic.style.transform = 'translateY(0)';
                }, 100);
            }, index * 200);

            topic.addEventListener('click', function() {
                const topicTitle = this.querySelector('h3').textContent;
                const topicDescription = this.querySelector('p').textContent;
                showTheoreticalResearchModal(topicTitle, topicDescription);
            });
        });

        // Mathematical pattern effects
        createMathematicalPatterns();
    }

    function createTheoreticalEffects() {
        const heroSection = document.querySelector('.statistical-physics-hero');
        if (!heroSection) return;

        // Create geometric pattern effects
        for (let i = 0; i < 8; i++) {
            const geometricShape = document.createElement('div');
            geometricShape.style.cssText = `
                position: absolute;
                width: ${20 + i * 5}px;
                height: ${20 + i * 5}px;
                border: 2px solid rgba(59, 76, 184, ${0.3 - i * 0.03});
                left: ${10 + i * 12}%;
                top: ${20 + (i % 3) * 20}%;
                animation: geometricFloat ${5 + i}s ease-in-out infinite;
                pointer-events: none;
                z-index: 1;
                transform-origin: center;
            `;
            
            // Alternate between circles and squares
            if (i % 2 === 0) {
                geometricShape.style.borderRadius = '50%';
            } else {
                geometricShape.style.transform = 'rotate(45deg)';
            }
            
            heroSection.appendChild(geometricShape);
        }

        // Add theoretical scanning grid
        const scanGrid = document.createElement('div');
        scanGrid.style.cssText = `
            position: absolute;
            width: 100%;
            height: 100%;
            background: 
                linear-gradient(90deg, transparent 48%, rgba(59, 76, 184, 0.1) 50%, transparent 52%),
                linear-gradient(0deg, transparent 48%, rgba(93, 78, 117, 0.1) 50%, transparent 52%);
            background-size: 80px 80px;
            top: 0;
            left: 0;
            animation: gridScan 8s linear infinite;
            pointer-events: none;
            z-index: 1;
        `;
        heroSection.appendChild(scanGrid);

        // Add scanning animation
        const scanStyle = document.createElement('style');
        scanStyle.textContent = `
            @keyframes geometricFloat {
                0%, 100% { 
                    transform: translateY(0) rotate(0deg) scale(1);
                    opacity: 0.3;
                }
                50% { 
                    transform: translateY(-20px) rotate(180deg) scale(1.1);
                    opacity: 0.7;
                }
            }
            @keyframes gridScan {
                0% { transform: translateX(-80px); opacity: 0.5; }
                50% { opacity: 0.8; }
                100% { transform: translateX(80px); opacity: 0.5; }
            }
        `;
        document.head.appendChild(scanStyle);
    }

    function initGeometricAnimations() {
        // Add theoretical particle effects to methods section
        const methodsSection = document.querySelector('.theoretical-methods-section');
        if (!methodsSection) return;

        for (let i = 0; i < 25; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 3px;
                height: 3px;
                background: ${i % 3 === 0 ? 'rgba(59, 76, 184, 0.6)' : i % 3 === 1 ? 'rgba(93, 78, 117, 0.6)' : 'rgba(143, 164, 211, 0.6)'};
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: theoreticalParticle ${4 + Math.random() * 6}s ease-in-out infinite;
                pointer-events: none;
                z-index: 1;
            `;
            
            // Random shapes
            if (i % 4 === 0) {
                particle.style.borderRadius = '50%';
            } else if (i % 4 === 1) {
                particle.style.transform = 'rotate(45deg)';
            }
            
            methodsSection.appendChild(particle);
        }

        // Add theoretical particle animation
        const particleStyle = document.createElement('style');
        particleStyle.textContent = `
            @keyframes theoreticalParticle {
                0%, 100% { 
                    transform: translate(0, 0) rotate(0deg) scale(1);
                    opacity: 0.4;
                }
                25% { 
                    transform: translate(${Math.random() * 60 - 30}px, ${Math.random() * 60 - 30}px) rotate(90deg) scale(1.3);
                    opacity: 0.8;
                }
                50% { 
                    transform: translate(${Math.random() * 60 - 30}px, ${Math.random() * 60 - 30}px) rotate(180deg) scale(0.8);
                    opacity: 1;
                }
                75% { 
                    transform: translate(${Math.random() * 60 - 30}px, ${Math.random() * 60 - 30}px) rotate(270deg) scale(1.1);
                    opacity: 0.6;
                }
            }
        `;
        document.head.appendChild(particleStyle);
    }

    function createMathematicalPatterns() {
        const content = document.querySelector('.statistical-physics-content');
        if (!content) return;

        // Create mathematical symbols floating
        const mathSymbols = ['∫', '∑', '∂', '∇', 'Ψ', '⟨', '⟩', 'λ', 'σ', 'ρ'];
        
        for (let i = 0; i < 12; i++) {
            const mathSymbol = document.createElement('div');
            mathSymbol.textContent = mathSymbols[Math.floor(Math.random() * mathSymbols.length)];
            mathSymbol.style.cssText = `
                position: fixed;
                font-size: ${20 + Math.random() * 15}px;
                color: rgba(59, 76, 184, 0.1);
                left: ${Math.random() * 100}vw;
                top: ${Math.random() * 100}vh;
                animation: mathFloat ${8 + Math.random() * 8}s linear infinite;
                pointer-events: none;
                z-index: 1;
                font-family: 'Times New Roman', serif;
                font-weight: bold;
            `;
            document.body.appendChild(mathSymbol);
        }

        // Add mathematical floating animation
        const mathStyle = document.createElement('style');
        mathStyle.textContent = `
            @keyframes mathFloat {
                0% { 
                    transform: translate(0, 0) rotate(0deg);
                    opacity: 0;
                }
                10% { opacity: 0.15; }
                90% { opacity: 0.15; }
                100% { 
                    transform: translate(${Math.random() * 200 - 100}px, -150px) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(mathStyle);
    }

    function showTheoreticalFacultyModal(name, title, specialization, email) {
        const modal = document.createElement('div');
        modal.className = 'theoretical-faculty-modal';
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(10,10,46,0.8); display: flex; align-items: center;
            justify-content: center; z-index: 3000; opacity: 0;
            transition: opacity 0.3s ease; backdrop-filter: blur(5px);
        `;

        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: linear-gradient(145deg, #ffffff 0%, #f5f7ff 100%);
            padding: 40px; border-radius: 20px; max-width: 500px; width: 90%;
            box-shadow: 0 20px 60px rgba(59, 76, 184, 0.4);
            transform: scale(0.8); transition: transform 0.3s ease;
            text-align: center; border: 2px solid #3b4cb8;
            position: relative; overflow: hidden;
        `;

        // Add geometric pattern to modal
        const pattern = document.createElement('div');
        pattern.style.cssText = `
            position: absolute; top: 0; left: 0; width: 100%; height: 100%;
            background: conic-gradient(from 45deg, transparent 30%, rgba(59, 76, 184, 0.05) 40%, transparent 50%);
            animation: modalPattern 6s linear infinite; pointer-events: none;
        `;
        modalContent.appendChild(pattern);

        modalContent.innerHTML += `
            <div style="margin-bottom: 20px; position: relative; z-index: 2;">
                <div style="width: 100px; height: 100px; background: linear-gradient(145deg, #16213e, #3b4cb8);
                           border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center;
                           justify-content: center; color: white; font-size: 2rem; font-weight: bold;
                           box-shadow: 0 0 20px rgba(59, 76, 184, 0.5);">
                    ${name.split(' ').map(n => n[0]).join('')}
                </div>
                <h2 style="color: #16213e; margin-bottom: 10px; font-size: 1.8rem; text-shadow: 0 0 5px rgba(22, 33, 62, 0.3);">${name}</h2>
                <p style="color: #3b4cb8; font-size: 1.2rem; margin-bottom: 15px; font-weight: 500;">${title}</p>
                <p style="color: #666; line-height: 1.6; margin-bottom: 20px; font-style: italic;">${specialization}</p>
                <a href="mailto:${email}" style="color: #16213e; text-decoration: none; 
                   font-weight: 500; padding: 10px 20px; border: 2px solid #3b4cb8; 
                   border-radius: 25px; display: inline-block; transition: all 0.3s ease;
                   background: linear-gradient(45deg, transparent, rgba(59, 76, 184, 0.1));"
                   onmouseover="this.style.background='#3b4cb8'; this.style.color='white'; this.style.boxShadow='0 0 15px rgba(59, 76, 184, 0.5)';"
                   onmouseout="this.style.background='linear-gradient(45deg, transparent, rgba(59, 76, 184, 0.1))'; this.style.color='#16213e'; this.style.boxShadow='';">
                    📧 ${email}
                </a>
            </div>
            <button id="closeTheoreticalFacultyModal" style="background: #3b4cb8; color: white; border: none; 
                   padding: 10px 25px; border-radius: 25px; cursor: pointer; font-weight: 500;
                   transition: all 0.3s ease; box-shadow: 0 5px 15px rgba(59, 76, 184, 0.3);
                   position: relative; z-index: 2;"
                   onmouseover="this.style.background='#16213e'; this.style.transform='translateY(-2px)';"
                   onmouseout="this.style.background='#3b4cb8'; this.style.transform='translateY(0)';">
                ✕ Close
            </button>
        `;

        document.body.appendChild(modal);

        // Add modal pattern animation
        const modalPatternStyle = document.createElement('style');
        modalPatternStyle.textContent = `
            @keyframes modalPattern {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        `;
        document.head.appendChild(modalPatternStyle);

        // Animate modal appearance
        setTimeout(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'scale(1)';
        }, 10);

        // Close modal functionality
        const closeBtn = modal.querySelector('#closeTheoreticalFacultyModal');
        const closeModal = () => {
            modal.style.opacity = '0';
            modalContent.style.transform = 'scale(0.8)';
            setTimeout(() => modal.remove(), 300);
        };

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

    function showTheoreticalMethodModal(title, description) {
        const modal = document.createElement('div');
        modal.className = 'theoretical-method-modal';
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: radial-gradient(circle, rgba(10,10,46,0.9) 0%, rgba(22,33,62,0.8) 100%);
            display: flex; align-items: center; justify-content: center; z-index: 3000;
            opacity: 0; transition: opacity 0.3s ease;
        `;

        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: linear-gradient(145deg, rgba(10,10,46,0.95) 0%, rgba(22,33,62,0.9) 100%);
            padding: 40px; border-radius: 20px; max-width: 600px; width: 90%;
            box-shadow: 0 20px 60px rgba(143, 164, 211, 0.3);
            transform: rotateX(90deg); transition: transform 0.4s ease;
            text-align: center; border: 2px solid rgba(143, 164, 211, 0.5);
            color: white; backdrop-filter: blur(10px);
        `;

        modalContent.innerHTML = `
            <h2 style="color: #8fa4d3; margin-bottom: 20px; font-size: 2rem; 
                       text-shadow: 0 0 15px rgba(143, 164, 211, 0.7);">${title}</h2>
            <p style="color: rgba(255,255,255,0.9); line-height: 1.8; font-size: 1.1rem; margin-bottom: 30px;">${description}</p>
            <button id="closeMethodModal" style="background: linear-gradient(45deg, #8fa4d3, #3b4cb8); 
                   color: white; border: none; padding: 12px 30px; border-radius: 25px; 
                   cursor: pointer; font-weight: 500; transition: all 0.3s ease;
                   box-shadow: 0 5px 20px rgba(143, 164, 211, 0.4);"
                   onmouseover="this.style.transform='translateY(-3px)'; this.style.boxShadow='0 8px 25px rgba(143, 164, 211, 0.6)';"
                   onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 5px 20px rgba(143, 164, 211, 0.4)';">
                ✕ Close
            </button>
        `;

        document.body.appendChild(modal);

        // Animate modal appearance
        setTimeout(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'rotateX(0deg)';
        }, 10);

        // Close modal functionality
        const closeBtn = modal.querySelector('#closeMethodModal');
        const closeModal = () => {
            modal.style.opacity = '0';
            modalContent.style.transform = 'rotateX(90deg)';
            setTimeout(() => modal.remove(), 400);
        };

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

    function showSystemModal(title, description) {
        const modal = document.createElement('div');
        modal.className = 'system-modal';
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: linear-gradient(45deg, rgba(22,33,62,0.8), rgba(59,76,184,0.6));
            display: flex; align-items: center; justify-content: center; z-index: 3000;
            opacity: 0; transition: opacity 0.3s ease; backdrop-filter: blur(8px);
        `;

        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: linear-gradient(145deg, #ffffff 0%, #f5f7ff 100%);
            padding: 40px; border-radius: 20px; max-width: 550px; width: 90%;
            box-shadow: 0 25px 70px rgba(59, 76, 184, 0.4);
            transform: scale(0.5) rotate(180deg); transition: transform 0.5s ease;
            text-align: center; border: 3px solid #3b4cb8;
            position: relative; overflow: hidden;
        `;

        // Add geometric sweep effect
        const geometricSweep = document.createElement('div');
        geometricSweep.style.cssText = `
            position: absolute; top: 0; left: -100%; width: 100%; height: 100%;
            background: conic-gradient(from 45deg, transparent 30%, rgba(59, 76, 184, 0.1) 40%, transparent 50%);
            animation: geometricSweepAnim 3s ease-in-out infinite; pointer-events: none;
        `;
        modalContent.appendChild(geometricSweep);

        modalContent.innerHTML += `
            <div style="position: relative; z-index: 2;">
                <h2 style="color: #16213e; margin-bottom: 20px; font-size: 1.8rem; 
                           text-shadow: 0 0 10px rgba(22, 33, 62, 0.3);">${title}</h2>
                <p style="color: #555; line-height: 1.7; font-size: 1.1rem; margin-bottom: 30px;">${description}</p>
                <button id="closeSystemModal" style="background: linear-gradient(45deg, #3b4cb8, #8fa4d3); 
                       color: white; border: none; padding: 12px 25px; border-radius: 25px; 
                       cursor: pointer; font-weight: 500; transition: all 0.3s ease;
                       box-shadow: 0 5px 15px rgba(59, 76, 184, 0.4);"
                       onmouseover="this.style.transform='scale(1.05) rotate(5deg)'; this.style.boxShadow='0 8px 20px rgba(59, 76, 184, 0.6)';"
                       onmouseout="this.style.transform='scale(1) rotate(0deg)'; this.style.boxShadow='0 5px 15px rgba(59, 76, 184, 0.4)';">
                    ✕ Close
                </button>
            </div>
        `;

        document.body.appendChild(modal);

        // Add geometric sweep animation
        const geometricSweepStyle = document.createElement('style');
        geometricSweepStyle.textContent = `
            @keyframes geometricSweepAnim {
                0% { left: -100%; transform: rotate(0deg); }
                50% { left: 100%; transform: rotate(180deg); }
                100% { left: -100%; transform: rotate(360deg); }
            }
        `;
        document.head.appendChild(geometricSweepStyle);

        // Animate modal appearance
        setTimeout(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'scale(1) rotate(0deg)';
        }, 10);

        // Close modal functionality
        const closeBtn = modal.querySelector('#closeSystemModal');
        const closeModal = () => {
            modal.style.opacity = '0';
            modalContent.style.transform = 'scale(0.5) rotate(180deg)';
            setTimeout(() => modal.remove(), 500);
        };

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

    function showTheoreticalResearchModal(title, description) {
        const modal = document.createElement('div');
        modal.className = 'theoretical-research-modal';
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: linear-gradient(135deg, rgba(22,33,62,0.8), rgba(59,76,184,0.6));
            display: flex; align-items: center; justify-content: center; z-index: 3000;
            opacity: 0; transition: opacity 0.3s ease; backdrop-filter: blur(8px);
        `;

        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: linear-gradient(145deg, #ffffff 0%, #f5f7ff 100%);
            padding: 40px; border-radius: 20px; max-width: 550px; width: 90%;
            box-shadow: 0 25px 70px rgba(59, 76, 184, 0.4);
            transform: perspective(1000px) rotateY(180deg); transition: transform 0.6s ease;
            text-align: center; border: 3px solid #3b4cb8;
            position: relative; overflow: hidden;
        `;

        // Add mathematical pattern sweep
        const mathPattern = document.createElement('div');
        mathPattern.style.cssText = `
            position: absolute; top: 0; left: -100%; width: 100%; height: 100%;
            background: repeating-linear-gradient(45deg, transparent 0%, rgba(59, 76, 184, 0.05) 10%, transparent 20%);
            animation: mathPatternAnim 4s linear infinite; pointer-events: none;
        `;
        modalContent.appendChild(mathPattern);

        modalContent.innerHTML += `
            <div style="position: relative; z-index: 2;">
                <h2 style="color: #16213e; margin-bottom: 20px; font-size: 1.8rem; 
                           text-shadow: 0 0 10px rgba(22, 33, 62, 0.3);">${title}</h2>
                <p style="color: #555; line-height: 1.7; font-size: 1.1rem; margin-bottom: 30px;">${description}</p>
                <button id="closeTheoreticalResearchModal" style="background: linear-gradient(45deg, #3b4cb8, #8fa4d3); 
                       color: white; border: none; padding: 12px 25px; border-radius: 25px; 
                       cursor: pointer; font-weight: 500; transition: all 0.3s ease;
                       box-shadow: 0 5px 15px rgba(59, 76, 184, 0.4);"
                       onmouseover="this.style.transform='scale(1.05)'; this.style.boxShadow='0 8px 20px rgba(59, 76, 184, 0.6)';"
                       onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='0 5px 15px rgba(59, 76, 184, 0.4)';">
                    ✕ Close
                </button>
            </div>
        `;

        document.body.appendChild(modal);

        // Add mathematical pattern animation
        const mathPatternStyle = document.createElement('style');
        mathPatternStyle.textContent = `
            @keyframes mathPatternAnim {
                0% { left: -100%; }
                100% { left: 100%; }
            }
        `;
        document.head.appendChild(mathPatternStyle);

        // Animate modal appearance
        setTimeout(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'perspective(1000px) rotateY(0deg)';
        }, 10);

        // Close modal functionality
        const closeBtn = modal.querySelector('#closeTheoreticalResearchModal');
        const closeModal = () => {
            modal.style.opacity = '0';
            modalContent.style.transform = 'perspective(1000px) rotateY(180deg)';
            setTimeout(() => modal.remove(), 600);
        };

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

});
