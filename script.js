document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('.form');
  const inputs = form.querySelectorAll('.form__input');
  const successMsg = document.getElementById('form-success');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener('submit', handleSubmit);
  inputs.forEach(input => {
    input.addEventListener('input', () => clearError(input));
  });

  function handleSubmit(e) {
    e.preventDefault();
    let isValid = true;
    inputs.forEach(input => {
      if (!validateField(input)) isValid = false;
    });
    if (isValid) {
      form.reset();
      inputs.forEach(input => clearError(input));
      showSuccess();
    } else {
      hideSuccess();
    }
  }

  function validateField(input) {
    const field = input.closest('.form__field');
    const value = input.value.trim();
    const errorMsg = field.querySelector('.form__error');
    const errorIcon = field.querySelector('.form__error-icon');

    clearError(input);

    if (!value) {
      field.classList.add('form__field--error');
      errorIcon.style.display = 'block';
      input.placeholder = '';
      if (input.type === 'email') {
        errorMsg.textContent = 'Mail address cannot be empty';
      } else if (input.id === 'firstName') {
        errorMsg.textContent = 'First Name cannot be empty';
      } else if (input.id === 'lastName') {
        errorMsg.textContent = 'Last Name cannot be empty';
      } else if (input.id === 'password') {
        errorMsg.textContent = 'Password cannot be empty';
      }
      errorMsg.style.display = 'block';
      return false;
    }

    if (input.type === 'email') {
      if (!emailRegex.test(value) || !isValidEmailWithTLD(value)) {
        field.classList.add('form__field--error');
        errorIcon.style.display = 'block';
        input.placeholder = '';
        errorMsg.textContent = 'Looks like this is not an email';
        errorMsg.style.display = 'block';
        return false;
      }
    }

    return true;
  }

  function clearError(input) {
    const field = input.closest('.form__field');
    const errorMsg = field.querySelector('.form__error');
    const errorIcon = field.querySelector('.form__error-icon');
    field.classList.remove('form__field--error');
    if (errorMsg) errorMsg.style.display = 'none';
    if (errorIcon) errorIcon.style.display = 'none';
    if (input.id === 'firstName') input.placeholder = 'First Name';
    if (input.id === 'lastName') input.placeholder = 'Last Name';
    if (input.id === 'email') input.placeholder = 'Email Address';
    if (input.id === 'password') input.placeholder = 'Password';
  }

  function showSuccess() {
    if (successMsg) {
      successMsg.style.display = 'block';
      setTimeout(() => {
        successMsg.style.display = 'none';
      }, 3000);
    }
  }
  function hideSuccess() {
    if (successMsg) successMsg.style.display = 'none';
  }

  function isValidEmailWithTLD(email) {
    const validTLDs = [
      'com', 'net', 'org', 'edu', 'gov', 'mil', 'int', 'fr', 'io', 'co', 'uk', 'de', 'jp', 'ru', 'cn', 'ca', 'us', 'info', 'biz', 'me', 'tv', 'xyz', 'online', 'site', 'tech', 'app'
    ];
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return false;
    const tldMatch = email.match(/\.([a-zA-Z0-9]+)$/);
    if (!tldMatch) return false;
    const tld = tldMatch[1].toLowerCase();
    return validTLDs.includes(tld);
  }

  // Example usage:
  console.log(isValidEmailWithTLD('user@example.com')); // true
  console.log(isValidEmailWithTLD('user@example.xyz')); // true
  console.log(isValidEmailWithTLD('user@example.invalidtld')); // false
  console.log(isValidEmailWithTLD('user@example.c0m')); // false
  console.log(isValidEmailWithTLD('user@example.fr')); // true
  console.log(isValidEmailWithTLD('user@domain.io')); // true
  console.log(isValidEmailWithTLD('user@domain.abc')); // false
});