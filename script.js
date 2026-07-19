const form = document.getElementById('reservation-form');
const feedback = document.getElementById('form-feedback');
const toast = document.getElementById('toast');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(showToast.timer);

  showToast.timer = window.setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 3200);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const name = String(data.get('name') || '').trim();
  const date = String(data.get('date') || '').trim();
  const time = String(data.get('time') || '').trim();

  if (!name || !date || !time) {
    feedback.textContent = 'Preencha nome, data e hora para concluir a reserva.';
    return;
  }

  const guests = data.get('guests');
  feedback.textContent = '';
  form.reset();
  showToast(`Reserva enviada com sucesso para ${name}. Confirmamos em breve.`);

  console.log('Reserva recebida:', {
    name,
    email: String(data.get('email') || '').trim(),
    phone: String(data.get('phone') || '').trim(),
    guests,
    date,
    time,
    notes: String(data.get('notes') || '').trim(),
  });
});