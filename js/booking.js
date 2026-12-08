(() => {
  'use strict';
  const form = document.querySelector('[data-booking-form]');
  if (!form) return;

  const dateInput = form.querySelector('[data-booking-date]');
  const status = form.querySelector('[data-form-status]');
  const today = new Date();
  const localDate = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0')].join('-');
  if (dateInput) dateInput.min = localDate;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    status.textContent = '';
    if (!form.reportValidity()) return;

    const values = new FormData(form);
    const requestedDate = String(values.get('date') || '');
    if (requestedDate < localDate) {
      status.textContent = 'Please choose today or a future date.';
      dateInput?.focus();
      return;
    }

    const [year, month, day] = requestedDate.split('-');
    const formattedDate = `${day}/${month}/${year}`;
    const name = String(values.get('name') || '').trim();
    const phone = String(values.get('phone') || '').trim();
    const guests = String(values.get('guests') || '').trim();
    const time = String(values.get('time') || '').trim();
    const notes = String(values.get('notes') || '').trim();

    const message = [
      'Hi Bun in a Million! I would like to request a table booking.',
      '',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Guests: ${guests}`,
      `Date: ${formattedDate}`,
      `Time: ${time}`,
      notes ? `Notes: ${notes}` : '',
      '',
      'Please confirm availability. Thank you!'
    ].filter(Boolean).join('\n');

    const whatsappUrl = `https://wa.me/919967412613?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    status.textContent = 'Your booking request is ready in WhatsApp. Press Send there so the restaurant can confirm your table.';
  });
})();
