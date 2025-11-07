document.getElementById('waitlistForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Stop the form from submitting normally

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const messageElement = document.getElementById('form-message');

    // Simple email validation check
    if (!email.includes('@') || !email.includes('.')) {
        messageElement.textContent = 'Please enter a valid college email address to proceed.';
        messageElement.style.color = '#cc0000'; // Red for error
        return;
    }
    
    // Simulate success feedback
    messageElement.textContent = `Success! Thank you, ${name}. Your personalized assessment link has been sent to ${email}. Check your inbox!`;
    messageElement.style.color = '#4c6ef5'; // New Vibrant Tech Blue for success

    // Clear the form fields after successful submission
    document.getElementById('waitlistForm').reset();
    
    // Scroll to the message for visibility
    messageElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// Ensures smooth scrolling for internal links (e.g., in the navbar)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});