// HotTubStore Audit Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // Navigation handling
    initNavigation();
    
    // Initialize charts
    initCharts();
    
    // Add smooth scrolling
    initSmoothScrolling();
    
    // Add loading animations
    initAnimations();
    
});

function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.content-section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links and sections
            navLinks.forEach(nav => nav.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Show corresponding section
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
                
                // Scroll to top of main content
                document.querySelector('.main-content').scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function initCharts() {
    // Traffic Chart
    const trafficCtx = document.getElementById('trafficChart');
    if (trafficCtx) {
        new Chart(trafficCtx, {
            type: 'line',
            data: {
                labels: ['May 2025', 'Jun 2025', 'Jul 2025', 'Aug 2025', 'Sep 2025', 'Oct 2025'],
                datasets: [{
                    label: 'Website Visits',
                    data: [24000, 23500, 22800, 21500, 20200, 10900],
                    borderColor: '#ef4444',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    title: {
                        display: true,
                        text: 'Traffic Decline Over Time'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        ticks: {
                            callback: function(value) {
                                return (value / 1000) + 'K';
                            }
                        }
                    }
                },
                elements: {
                    point: {
                        radius: 6,
                        hoverRadius: 8
                    }
                }
            }
        });
    }

    // Google Ads Chart
    const adsCtx = document.getElementById('adsChart');
    if (adsCtx) {
        new Chart(adsCtx, {
            type: 'bar',
            data: {
                labels: ['Conversions', 'Conversion Rate', 'Cost Efficiency'],
                datasets: [{
                    label: 'Performance vs Previous Period',
                    data: [67.5, 47.1, -40.9],
                    backgroundColor: [
                        '#10b981',
                        '#10b981', 
                        '#10b981'
                    ],
                    borderColor: [
                        '#059669',
                        '#059669',
                        '#059669'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    title: {
                        display: true,
                        text: 'Google Ads Performance Improvement (%)'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                }
            }
        });
    }
}

function initSmoothScrolling() {
    // Add smooth scrolling for any internal links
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
}

function initAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all cards for animation
    document.querySelectorAll('.card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Add counter animation for metrics
    animateCounters();
}

function animateCounters() {
    const counterElements = document.querySelectorAll('.metric-value, .issue-count, .stat-value, .impact-number');
    
    const animateCounter = (element) => {
        const target = element.textContent;
        const numericValue = parseFloat(target.replace(/[^0-9.-]/g, ''));
        
        if (!isNaN(numericValue)) {
            let current = 0;
            const increment = numericValue / 50;
            const suffix = target.replace(/[0-9.-]/g, '');
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= numericValue) {
                    element.textContent = target;
                    clearInterval(timer);
                } else {
                    element.textContent = Math.floor(current) + suffix;
                }
            }, 30);
        }
    };

    // Intersection observer for counters
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counterElements.forEach(element => {
        counterObserver.observe(element);
    });
}

// Add click tracking for file links
document.addEventListener('click', function(e) {
    if (e.target.closest('.file-link')) {
        const link = e.target.closest('.file-link');
        const fileName = link.getAttribute('href');
        
        // Add a subtle click effect
        link.style.transform = 'scale(0.98)';
        setTimeout(() => {
            link.style.transform = 'translateY(-2px)';
        }, 100);
    }
});

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', function(e) {
    document.body.classList.remove('keyboard-navigation');
});

// Progress indicator for sections
function updateProgress() {
    const sections = document.querySelectorAll('.content-section');
    const activeSection = document.querySelector('.content-section.active');
    
    if (activeSection) {
        const sectionIndex = Array.from(sections).indexOf(activeSection);
        const progress = ((sectionIndex + 1) / sections.length) * 100;
        
        // Update any progress indicators
        const progressBars = document.querySelectorAll('.progress-bar');
        progressBars.forEach(bar => {
            bar.style.width = progress + '%';
        });
    }
}

// Call updateProgress when navigation changes
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', updateProgress);
});

// Add print functionality
function printSection() {
    window.print();
}

// Export data functionality (if needed)
function exportData(format) {
    if (format === 'pdf') {
        window.print();
    } else if (format === 'json') {
        // Could implement data export functionality
        console.log('JSON export would be implemented here');
    }
}

// Add loading state management
function showLoading() {
    document.body.classList.add('loading');
}

function hideLoading() {
    document.body.classList.remove('loading');
}

// Initialize everything when page loads
window.addEventListener('load', function() {
    hideLoading();
    
    // Add a subtle fade-in effect to the whole page
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});