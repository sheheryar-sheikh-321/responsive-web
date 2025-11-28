// Contact Form Functionality
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

// Storage key for messages
const MESSAGES_STORAGE_KEY = 'techshop_contact_messages';

// Load messages from localStorage
function loadMessages() {
    try {
        return JSON.parse(localStorage.getItem(MESSAGES_STORAGE_KEY)) || [];
    } catch(e) {
        return [];
    }
}

// Save messages to localStorage
function saveMessages(messages) {
    localStorage.setItem(MESSAGES_STORAGE_KEY, JSON.stringify(messages));
}

// Contact form submission
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const phone = document.getElementById('contactPhone').value.trim();
    const message = document.getElementById('contactMessage').value.trim();
    
    // Basic validation
    if (!name || !email || !message) {
        showFormMessage('Please fill in all required fields.', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showFormMessage('Please enter a valid email address.', 'error');
        return;
    }
    
    // Create message object
    const messageData = {
        id: 'msg_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
        name,
        email,
        phone,
        message,
        timestamp: new Date().toISOString(),
        status: 'unread'
    };
    
    // Save to localStorage
    const messages = loadMessages();
    messages.unshift(messageData);
    saveMessages(messages);
    
    // Show success message
    showFormMessage('Thank you for your message! We will get back to you soon.', 'success');
    
    // Reset form
    contactForm.reset();
});

// Show form message
function showFormMessage(text, type) {
    formMessage.textContent = text;
    formMessage.style.display = 'block';
    formMessage.style.color = type === 'success' ? '#27ae60' : '#e74c3c';
    formMessage.style.padding = '0.75rem';
    formMessage.style.borderRadius = '5px';
    formMessage.style.backgroundColor = type === 'success' ? 'rgba(39, 174, 96, 0.1)' : 'rgba(231, 76, 60, 0.1)';
    
    setTimeout(() => {
        formMessage.style.display = 'none';
    }, 5000);
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}