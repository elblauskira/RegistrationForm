document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const firstName = document.getElementById('firstName').value.trim();
    const password = document.getElementById('userPassword').value;
    const country = document.getElementById('country').value;
    const errorContainer = document.getElementById('errorMessages');

    let errors = [];

    const passwordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{6,}$/;

    if (firstName === '') {
        errors.push("First name is required.");
    }
    if (!passwordRegex.test(password)) {
        errors.push("Password must be at least 6 characters, contain one number, and one special character.");
    }
    if (country === '') {
        errors.push("Please select a country.");
    }

    if (errors.length > 0) {
        errorContainer.innerHTML = errors.join('<br>');
        document.getElementById('resultContainer').style.display = 'none';
        return;
    } else {
        errorContainer.innerHTML = '';
    }

    const contactMethod = document.querySelector('input[name="contactMethod"]:checked').value;
    const isSubscribed = document.getElementById('newsletter').checked ? "You are subscribed to the newsletter." : "You have unsubscribed from the newsletter.";

    const resultContainer = document.getElementById('resultContainer');
    resultContainer.style.display = 'block';
    resultContainer.innerHTML = `
        <h2>Welcome, ${firstName}!</h2>
        <p>Thank you for registering from <strong>${country.toUpperCase()}</strong>.</p>
        <p>We will contact you regarding your account via <strong>${contactMethod}</strong>.</p>
        <p><em>${isSubscribed}</em></p>
    `;

    document.getElementById('registrationForm').reset();
});