const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.getElementById('primary-navigation');

function closeNavigation() {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation menu');
  navigation.classList.remove('is-open');
}

menuToggle.addEventListener('click', function () {
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isExpanded));
  menuToggle.setAttribute('aria-label', isExpanded ? 'Open navigation menu' : 'Close navigation menu');
  navigation.classList.toggle('is-open', !isExpanded);
});

navigation.addEventListener('click', function (event) {
  if (event.target.closest('a')) closeNavigation();
});

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') closeNavigation();
});

document.getElementById('enq').addEventListener('submit', function (event) {
  event.preventDefault();
  const getValue = function (id) { return document.getElementById(id).value.trim(); };
  const message = 'Hello TAICO Events, I would like to plan an event.\nName: ' + getValue('n') +
    '\nPhone: ' + getValue('p') + (getValue('e') ? '\nEmail: ' + getValue('e') : '') +
    '\nDetails: ' + getValue('m');
  const whatsappUrl = 'https://wa.me/254726448284?text=' + encodeURIComponent(message);
  window.location.assign(whatsappUrl);
});
