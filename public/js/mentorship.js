// Mentorship page: pick the right prices, and carry the chosen level into the form.
(() => {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  if (zone === 'Africa/Lagos') document.querySelector('input[name="cur"][value="ngn"]').checked = true;
  document.addEventListener('click', (e) => {
    const link = e.target.closest('[data-level]');
    if (!link) return;
    for (const r of document.querySelectorAll('input[name="level"]')) r.checked = r.value === link.dataset.level;
  });
})();
