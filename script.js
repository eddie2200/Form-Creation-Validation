document.addEventListener('DOMContentLoaded', function () {
  console.log('The DOM is fully loaded');

  const form = document.getElementById('registration-form');
  const feedbackDiv = document.getElementById('form-feedback');

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    // 🧪 Initialize validation status
    let isValid = true;
    let messages = [];

    // 🔍 Get and trim values
    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    // 📌 Get error elements
    const usernameError = document.getElementById('usernameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');

    // 🧼 Clear previous messages
    usernameError.textContent = '';
    emailError.textContent = '';
    passwordError.textContent = '';
    feedbackDiv.textContent = '';

    // ✅ Username validation
    if (username.length < 3) {
      isValid = false;
      messages.push('❌ Username must be at least 3 characters long.');
      usernameError.textContent = '❌ Too short.';
    }

    // Example check: username is "taken"
    if (username.toLowerCase() === 'taken') {
      isValid = false;
      messages.push('❌ Username is already taken.');
      usernameError.textContent = '❌ Username taken.';
    }

    // ✅ Email validation
    if (!email.includes('@') || !email.includes('.')) {
      isValid = false;
      messages.push('❌ Please enter a valid email address.');
      emailError.textContent = '❌ Invalid email.';
    }

    // ✅ Password validation
    if (password.length < 8) {
      isValid = false;
      messages.push('❌ Password must be at least 8 characters long.');
      passwordError.textContent = '❌ Too short.';
    }

    // ✅ Final feedback
    if (isValid) {
      feedbackDiv.style.color = 'green';
      feedbackDiv.textContent = '✅ Form submitted successfully!';
      console.log('Submitted Successfully');

      // Optionally: clear form inputs
      form.reset();
    } else {
      feedbackDiv.style.color = 'red';
      feedbackDiv.innerHTML = messages.join('<br>');
    }
    const feedbackDiv = document.getElementById('form-feedback');
    feedbackDiv.style.display = 'block';
    if (isValid) {
      feedbackDiv.textContent = '✅ Registration successful!';
      feedbackDiv.style.color = '#28a745';
      form.reset(); // optional: clears the form
    } else {
      feedbackDiv.innerHTML = messages.join('<br>');
      feedbackDiv.style.color = '#dc3545';
    }
  });
});
