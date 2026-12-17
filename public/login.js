const form = document.querySelector('#login');
form.addEventListener('submit', async event => {
  event.preventDefault();
  const error = form.querySelector('.error');
  const submit = form.querySelector('button');
  error.textContent = '';
  submit.disabled = true;
  try {
    const response = await fetch('/api/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: form.elements.password.value }) });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Sign-in failed.');
    location.replace('/');
  } catch (failure) {
    error.textContent = failure.message;
    form.elements.password.select();
  } finally {
    submit.disabled = false;
  }
});
