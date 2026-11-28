const WHATSAPP_NUMBER = '916377094165';
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
const form = document.getElementById('enquiryForm');
form?.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const required = ['name', 'phone', 'service'];
  if (required.some(key => !String(data.get(key) || '').trim())) {
    document.getElementById('formStatus').textContent = 'Please complete your name, WhatsApp number and service.';
    return;
  }
  const message = [
    'Hello Lit Your Brand! I would like to discuss a video editing project.', '',
    `Name: ${data.get('name')}`,
    `WhatsApp: ${data.get('phone')}`,
    `Service: ${data.get('service')}`,
    `Platform: ${data.get('platform') || 'Not specified'}`,
    `Niche: ${data.get('niche') || 'Not specified'}`,
    `Monthly volume: ${data.get('volume') || 'Not specified'}`,
    `Budget: ${data.get('budget') || 'Prefer to discuss'}`,
    `Project details: ${data.get('notes') || 'Not provided'}`,
    '', 'Please share your process, pricing and next steps.'
  ].join('\n');
  document.getElementById('formStatus').textContent = 'WhatsApp is opening. Review your enquiry there and press Send.';
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});

