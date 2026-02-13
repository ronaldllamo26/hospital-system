/**
 * Hospital Admin Dashboard - Main JavaScript
 * All Functions Working
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    console.log('Hospital Admin Dashboard initialized!');

    // ===================================
    // Sidebar Toggle Functionality
    // ===================================
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebarClose = document.getElementById('sidebarClose');
    const sidebar = document.getElementById('sidebar');

    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            sidebar.classList.toggle('show');
            console.log('Sidebar toggled');
        });
    }

    if (sidebarClose && sidebar) {
        sidebarClose.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            sidebar.classList.remove('show');
            console.log('Sidebar closed');
        });
    }

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(event) {
        if (window.innerWidth < 992 && sidebar) {
            const isClickInsideSidebar = sidebar.contains(event.target);
            const isClickOnToggle = sidebarToggle && sidebarToggle.contains(event.target);
            
            if (!isClickInsideSidebar && !isClickOnToggle && sidebar.classList.contains('show')) {
                sidebar.classList.remove('show');
                console.log('Sidebar closed (outside click)');
            }
        }
    });

    // ===================================
    // Active Navigation Link
    // ===================================
    const currentPage = window.location.pathname.split('/').pop() || 'dashboard.html';
    const navLinks = document.querySelectorAll('.sidebar-nav .nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        // Remove active class from all
        link.classList.remove('active');
        // Add active class to current page
        if (href === currentPage) {
            link.classList.add('active');
            console.log('Active page:', currentPage);
        }
    });

    // ===================================
    // Task Checkboxes with Visual Feedback
    // ===================================
    const taskCheckboxes = document.querySelectorAll('.form-check-input[type="checkbox"]');
    
    taskCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const label = this.closest('.list-group-item')?.querySelector('label') || 
                         this.nextElementSibling;
            
            if (label) {
                if (this.checked) {
                    label.classList.add('text-decoration-line-through', 'text-muted');
                    console.log('Task completed');
                } else {
                    label.classList.remove('text-decoration-line-through', 'text-muted');
                    console.log('Task uncompleted');
                }
            }
        });
    });

    // ===================================
    // Search Functionality
    // ===================================
    const searchForms = document.querySelectorAll('form');
    searchForms.forEach(form => {
        const searchInput = form.querySelector('input[type="text"]');
        if (searchInput && searchInput.placeholder.toLowerCase().includes('search')) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                const query = searchInput.value.trim();
                if (query !== '') {
                    console.log('Search query:', query);
                    alert('Search functionality: "' + query + '"\n(This would search the system)');
                }
            });
        }
    });

    // ===================================
    // Modal Handling
    // ===================================
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        // Use Bootstrap's built-in events (no manual initialization needed)
        modal.addEventListener('show.bs.modal', function() {
            console.log('Modal opening:', this.id);
        });
        
        modal.addEventListener('shown.bs.modal', function() {
            console.log('Modal opened:', this.id);
        });
        
        modal.addEventListener('hidden.bs.modal', function() {
            console.log('Modal closed:', this.id);
            // Reset form if exists
            const form = this.querySelector('form');
            if (form) {
                form.reset();
            }
        });
    });

    // ===================================
    // Quick Action Buttons
    // ===================================
    const quickActionButtons = document.querySelectorAll('.btn[data-bs-toggle="modal"]');
    quickActionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modalId = this.getAttribute('data-bs-target');
            console.log('Opening modal:', modalId);
        });
    });

    // ===================================
    // Form Submissions with Validation
    // ===================================
    const submitButtons = document.querySelectorAll('.modal-footer .btn-primary');
    submitButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const modal = this.closest('.modal');
            const form = modal?.querySelector('form');
            
            if (form) {
                e.preventDefault();
                
                // Simple validation
                const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
                let isValid = true;
                
                inputs.forEach(input => {
                    if (!input.value.trim()) {
                        isValid = false;
                        input.classList.add('is-invalid');
                    } else {
                        input.classList.remove('is-invalid');
                    }
                });
                
                if (isValid) {
                    console.log('Form submitted successfully');
                    alert('Success! Form submitted.\n(In production, this would save to database)');
                    
                    // Close modal
                    const bsModal = bootstrap.Modal.getInstance(modal);
                    if (bsModal) {
                        bsModal.hide();
                    }
                    form.reset();
                } else {
                    alert('Please fill in all required fields');
                }
            }
        });
    });

    // ===================================
    // Notification Badge Click
    // ===================================
    const notificationButton = document.querySelector('.dropdown .btn-link[data-bs-toggle="dropdown"]');
    const notificationBadge = document.querySelector('.badge.rounded-pill.bg-danger');
    
    if (notificationButton && notificationBadge) {
        notificationButton.addEventListener('click', function() {
            setTimeout(() => {
                const count = parseInt(notificationBadge.textContent);
                if (count > 0) {
                    notificationBadge.textContent = '0';
                    notificationBadge.style.opacity = '0';
                    setTimeout(() => {
                        notificationBadge.style.display = 'none';
                    }, 300);
                    console.log('Notifications marked as read');
                }
            }, 1000);
        });
    }

    // ===================================
    // Dropdown Link Actions
    // ===================================
    const dropdownItems = document.querySelectorAll('.dropdown-item');
    dropdownItems.forEach(item => {
        item.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || !href) {
                e.preventDefault();
                const text = this.textContent.trim();
                console.log('Dropdown action:', text);
                
                if (text.includes('Logout')) {
                    if (confirm('Are you sure you want to logout?')) {
                        alert('Logging out...\n(In production, this would redirect to login page)');
                    }
                } else if (text.includes('Profile')) {
                    alert('Profile page would open here');
                } else if (text.includes('Settings')) {
                    alert('Settings page would open here');
                }
            }
        });
    });

    // ===================================
    // Table Row Click (View Details)
    // ===================================
    const tableRows = document.querySelectorAll('tbody tr');
    tableRows.forEach(row => {
        // Add hover effect
        row.style.cursor = 'pointer';
        
        row.addEventListener('click', function(e) {
            // Don't trigger if clicking on buttons or checkboxes
            if (!e.target.closest('button') && 
                !e.target.closest('.btn') && 
                !e.target.closest('.form-check-input') &&
                !e.target.closest('a')) {
                
                console.log('Row clicked - would show details');
                // You can add modal or detail view here
            }
        });
    });

    // ===================================
    // Action Buttons (Edit, Delete, View)
    // ===================================
    const actionButtons = document.querySelectorAll('.btn-sm');
    actionButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent row click
            
            const icon = this.querySelector('i');
            if (icon) {
                if (icon.classList.contains('fa-eye')) {
                    console.log('View action');
                    alert('View details\n(Would show detail page/modal)');
                } else if (icon.classList.contains('fa-edit')) {
                    console.log('Edit action');
                    alert('Edit item\n(Would open edit form)');
                } else if (icon.classList.contains('fa-trash')) {
                    console.log('Delete action');
                    if (confirm('Are you sure you want to delete this item?')) {
                        alert('Item deleted\n(Would remove from database)');
                        // Remove row animation
                        const row = this.closest('tr');
                        if (row) {
                            row.style.opacity = '0';
                            row.style.transition = 'opacity 0.3s';
                            setTimeout(() => row.remove(), 300);
                        }
                    }
                } else if (icon.classList.contains('fa-calendar-plus')) {
                    console.log('Book action');
                }
            }
        });
    });

    // ===================================
    // Stats Animation on Scroll
    // ===================================
    const stats = document.querySelectorAll('.stat-card h3');
    
    const animateValue = (element, start, end, duration) => {
        const textContent = element.textContent;
        const numericValue = parseInt(textContent.replace(/,/g, ''));
        
        if (isNaN(numericValue)) return;
        
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const current = Math.floor(progress * (numericValue - start) + start);
            element.textContent = current.toLocaleString();
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                element.textContent = textContent; // Restore original
            }
        };
        window.requestAnimationFrame(step);
    };

    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                entry.target.dataset.animated = 'true';
                animateValue(entry.target, 0, 100, 1000);
                console.log('Stat animated');
            }
        });
    }, observerOptions);

    stats.forEach(stat => {
        observer.observe(stat);
    });

    // ===================================
    // Progress Bar Animation
    // ===================================
    const progressBars = document.querySelectorAll('.progress-bar');
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                entry.target.dataset.animated = 'true';
                const width = entry.target.style.width;
                entry.target.style.width = '0';
                entry.target.style.transition = 'width 1.5s ease-in-out';
                setTimeout(() => {
                    entry.target.style.width = width;
                }, 100);
                console.log('Progress bar animated');
            }
        });
    });

    progressBars.forEach(bar => {
        progressObserver.observe(bar);
    });

    // ===================================
    // Input Validation on Blur
    // ===================================
    const formInputs = document.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.hasAttribute('required')) {
                if (!this.value.trim()) {
                    this.classList.add('is-invalid');
                } else {
                    this.classList.remove('is-invalid');
                    this.classList.add('is-valid');
                }
            }
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('is-invalid') && this.value.trim()) {
                this.classList.remove('is-invalid');
                this.classList.add('is-valid');
            }
        });
    });

    // ===================================
    // Toast Notifications (Optional)
    // ===================================
    window.showToast = function(message, type = 'info') {
        console.log('Toast:', type, message);
        alert(message); // Temporary - can be replaced with actual toast
    };

    // ===================================
    // Initialize Bootstrap Tooltips
    // ===================================
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // ===================================
    // Window Resize Handler
    // ===================================
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            // Close sidebar on desktop view
            if (window.innerWidth >= 992 && sidebar) {
                sidebar.classList.remove('show');
            }
            console.log('Window resized');
        }, 250);
    });

    // ===================================
    // Print Functionality
    // ===================================
    window.printPage = function() {
        window.print();
    };

    console.log('✅ All functions initialized successfully!');
});
