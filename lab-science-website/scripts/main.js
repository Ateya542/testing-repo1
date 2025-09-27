// scripts/main.js - ENHANCED INTERACTIVE FEATURES

// ===== ENHANCED ABOUT PAGE INTERACTIVITY =====

// 1. Animated Leadership Counter
function animateLeadershipCounter() {
    const counterElement = document.querySelector('.counter-number');
    if (counterElement) {
        let count = 0;
        const target = 7; // Total leadership roles + memberships
        const duration = 2000;
        const increment = target / (duration / 16);
        
        const timer = setInterval(() => {
            count += increment;
            if (count >= target) {
                counterElement.textContent = target + '+';
                clearInterval(timer);
                
                // Add celebration effect
                counterElement.style.color = '#1abc9c';
                counterElement.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    counterElement.style.transform = 'scale(1)';
                }, 300);
            } else {
                counterElement.textContent = Math.floor(count);
            }
        }, 16);
    }
}

// 2. Interactive Story Sections
function makeStorySectionsInteractive() {
    const storySections = document.querySelectorAll('.story-section');
    
    storySections.forEach((section, index) => {
        // Add animation delay for staggered appearance
        section.style.animationDelay = (index * 0.3) + 's';
        
        // Add hover effects
        section.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px)';
            this.style.boxShadow = '0 10px 30px rgba(52, 152, 219, 0.15)';
        });
        
        section.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
            this.style.boxShadow = 'none';
        });
        
        // Click to highlight
        section.addEventListener('click', function() {
            this.classList.toggle('highlighted');
            if (this.classList.contains('highlighted')) {
                this.style.background = 'linear-gradient(135deg, #ffffff, #e8f4f8)';
                this.style.borderLeftColor = '#1abc9c';
            } else {
                this.style.background = 'linear-gradient(135deg, #ffffff, #f8f9fa)';
                this.style.borderLeftColor = '#3498db';
            }
        });
    });
}

// 3. Skills Progress Animation
function animateSkillsProgress() {
    const skillCategories = document.querySelectorAll('.skill-category');
    
    skillCategories.forEach((category, index) => {
        // Staggered appearance
        category.style.animationDelay = (index * 0.4) + 's';
        
        // Interactive hover effects
        category.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
            
            // Pulse animation for skills list
            const skillItems = this.querySelectorAll('.skill-list li');
            skillItems.forEach((item, i) => {
                item.style.animationDelay = (i * 0.1) + 's';
                item.classList.add('pulse');
            });
        });
        
        category.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
            
            // Remove pulse animation
            const skillItems = this.querySelectorAll('.skill-list li');
            skillItems.forEach(item => {
                item.classList.remove('pulse');
            });
        });
    });
}

// 4. Interactive Leadership Grid
function setupLeadershipGrid() {
    const leadershipItems = document.querySelectorAll('.leadership-item');
    
    leadershipItems.forEach((item, index) => {
        item.style.animationDelay = (index * 0.2) + 's';
        
        item.addEventListener('click', function() {
            // Toggle detailed view
            const isActive = this.classList.contains('active');
            
            // Remove active class from all items
            leadershipItems.forEach(i => {
                i.classList.remove('active');
                i.style.background = '#ecf0f1';
            });
            
            if (!isActive) {
                this.classList.add('active');
                this.style.background = 'linear-gradient(135deg, #d6eaf8, #ebf5fb)';
                
                // Add focus effect
                this.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    });
}

// 5. Typewriter Effect with Multiple Quotes
function advancedTypewriterEffect() {
    const quoteElement = document.querySelector('.typewriter-quote');
    if (quoteElement) {
        const quotes = [
            "Building bridges between technology and laboratory science to create a better learning environment for all.",
            "Combining scientific curiosity with technological innovation for meaningful impact.",
            "From humble beginnings to global entrepreneurial visions.",
            "Leadership through service, innovation through collaboration."
        ];
        
        let quoteIndex = 0;
        
        function typeWriter(text, element, speed = 50) {
            let i = 0;
            element.innerHTML = '';
            
            function type() {
                if (i < text.length) {
                    element.innerHTML += text.charAt(i);
                    i++;
                    setTimeout(type, speed);
                } else {
                    // Wait and then show next quote
                    setTimeout(() => {
                        quoteIndex = (quoteIndex + 1) % quotes.length;
                        deleteWriter(text, element, () => {
                            setTimeout(() => {
                                typeWriter(quotes[quoteIndex], element, speed);
                            }, 1000);
                        });
                    }, 3000);
                }
            }
            type();
        }
        
        function deleteWriter(text, element, callback) {
            let i = text.length;
            
            function deleteChar() {
                if (i >= 0) {
                    element.innerHTML = text.substring(0, i);
                    i--;
                    setTimeout(deleteChar, 30);
                } else {
                    callback();
                }
            }
            deleteChar();
        }
        
        // Start with first quote
        typeWriter(quotes[0], quoteElement, 30);
    }
}

// 6. Vision Card Interactions
function setupVisionInteractions() {
    const visionItems = document.querySelectorAll('.vision-item');
    
    visionItems.forEach((item, index) => {
        item.style.animationDelay = (index * 0.3) + 's';
        
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.background = 'linear-gradient(135deg, #ffffff, #f0f8ff)';
            this.style.border = '2px solid #3498db';
            this.style.borderRadius = '10px';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.background = 'transparent';
            this.style.border = '2px solid transparent';
        });
        
        // Click to expand vision details
        item.addEventListener('click', function() {
            const visionText = this.querySelector('p');
            visionText.classList.toggle('expanded');
            
            if (visionText.classList.contains('expanded')) {
                visionText.style.maxHeight = '500px';
                visionText.style.overflow = 'visible';
            } else {
                visionText.style.maxHeight = 'none';
            }
        });
    });
}

// 7. Scroll Animations
function setupScrollAnimations() {
    const animatedElements = document.querySelectorAll('.profile-card, .skills-matrix, .vision-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    animatedElements.forEach(element => {
        element.style.animationPlayState = 'paused';
        observer.observe(element);
    });
}

// 8. Interactive Navigation Cards
function setupInteractiveCards() {
    const missionCard = document.querySelector('.mission-card');
    
    if (missionCard) {
        missionCard.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(52, 152, 219, 0.2)';
            
            // Animate resource links
            const links = this.querySelectorAll('.resource-links a');
            links.forEach((link, index) => {
                link.style.animationDelay = (index * 0.1) + 's';
                link.classList.add('bounce-in');
            });
        });
        
        missionCard.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
            
            // Remove animation
            const links = this.querySelectorAll('.resource-links a');
            links.forEach(link => {
                link.classList.remove('bounce-in');
            });
        });
    }
}

// 9. Page Load Animations
function setupPageLoadAnimations() {
    // Add loading animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
        
        // Start all animations
        animateLeadershipCounter();
        setTimeout(advancedTypewriterEffect, 1000);
    }, 100);
}

// 10. Initialize All Interactive Features
function initEnhancedInteractivity() {
    if (document.querySelector('.about-header')) {
        setupPageLoadAnimations();
        makeStorySectionsInteractive();
        animateSkillsProgress();
        setupLeadershipGrid();
        setupVisionInteractions();
        setupScrollAnimations();
        setupInteractiveCards();
        
        // Add keyboard navigation
        document.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                const sections = document.querySelectorAll('.story-section, .skill-category, .vision-item');
                const current = document.querySelector('.keyboard-active');
                
                let index = 0;
                if (current) {
                    index = Array.from(sections).indexOf(current);
                    current.classList.remove('keyboard-active');
                }
                
                if (e.key === 'ArrowDown') index = (index + 1) % sections.length;
                if (e.key === 'ArrowUp') index = (index - 1 + sections.length) % sections.length;
                
                sections[index].classList.add('keyboard-active');
                sections[index].scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', initEnhancedInteractivity);

// ===== SEARCH FUNCTIONALITY (Keep existing) =====
function searchResources() {
    let searchText = document.getElementById('resourceSearch').value.toLowerCase();
    let courseCards = document.getElementsByClassName('course-card');
    
    for (let i = 0; i < courseCards.length; i++) {
        let card = courseCards[i];
        let courseName = card.getAttribute('data-course-name').toLowerCase();
        let cardText = card.textContent.toLowerCase();
        
        if (courseName.includes(searchText) || cardText.includes(searchText)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    }
}

document.getElementById('resourceSearch')?.addEventListener('input', searchResources);



// ===== HOMEPAGE SPECIFIC FUNCTIONALITY =====

// Urgent Alert System
function showUrgentAlert(message) {
    const alertDiv = document.getElementById('urgentAlert');
    const messageSpan = document.getElementById('alertMessage');
    
    messageSpan.textContent = message;
    alertDiv.style.display = 'block';
    
    // Auto-hide after 10 seconds
    setTimeout(() => {
        closeAlert();
    }, 10000);
}

function closeAlert() {
    document.getElementById('urgentAlert').style.display = 'none';
}

// Contact Modal Functions
function showContactInfo() {
    document.getElementById('contactModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('contactModal').style.display = 'none';
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('contactModal');
    if (event.target === modal) {
        closeModal();
    }
});

// Example: Show a welcome alert (you can remove this later)
document.addEventListener('DOMContentLoaded', function() {
    // Example urgent alert - remove this in production
    // showUrgentAlert("Welcome to the new Laboratory Science Portal! Please update your contact information.");
    
    // Add animation to stats numbers
    animateStats();
});

// Animate stats numbers
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.textContent);
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.textContent = target + '+';
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current) + '+';
            }
        }, 50);
    });
}

// Initialize homepage features
function initHomepage() {
    if (document.querySelector('.dashboard-grid')) {
        // Homepage specific initialization
        console.log("Homepage initialized");
    }
}

// Add to your existing DOMContentLoaded event
document.addEventListener('DOMContentLoaded', function() {
    initHomepage();
    // Your other initialization code...
});