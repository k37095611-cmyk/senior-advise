// <CHANGE> Fixed popup functionality - ANY click redirects to signin when popup is active

// Show signup popup after 5 seconds
window.addEventListener('load', function() {
    setTimeout(function() {
        const popup = document.getElementById('signupPopup');
        if (popup) {
            popup.classList.add('active');
        }
    }, 5000);
});

// When popup is active, ANY click on the page redirects to signin page
document.addEventListener('click', function(e) {
    const popup = document.getElementById('signupPopup');
    
    // Check if popup is active/visible
    if (popup && popup.classList.contains('active')) {
        // Redirect to signin page on ANY click
        window.location.href = 'signin.html';
        e.preventDefault();
        e.stopPropagation();
        return false;
    }
});

// Open modal function for topic cards
function openModal(modalId) {
    const popup = document.getElementById('signupPopup');
    
    // If signup popup is active, redirect to signin instead of opening modal
    if (popup && popup.classList.contains('active')) {
        window.location.href = 'signin.html';
        return;
    }
    
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
    }
}

// Close modal function
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// Close modal when clicking outside the modal content
window.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
    }
});

// Prevent closing modal or triggering redirects when clicking inside modal content
document.addEventListener('click', function(e) {
    const modalContent = e.target.closest('.modal-content');
    if (modalContent) {
        e.stopPropagation();
    }
}, true);
       