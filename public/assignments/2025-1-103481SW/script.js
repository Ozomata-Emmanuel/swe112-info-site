'use strict';

/* ── MODAL HELPERS ── */

/**
 * Opens a modal by type ('bio' or 'achievement').
 * Pre-fills bio fields with current displayed values.
 * @param {string} type
 */
function openModal(type) {
  if (type === 'bio') {
    document.getElementById('edit-name').value   = document.getElementById('bio-name').textContent.replace('🧑‍💻', '').trim();
    document.getElementById('edit-dob').value    = document.getElementById('bio-dob').textContent.trim();
    document.getElementById('edit-matric').value = document.getElementById('bio-matric').textContent.trim();
    document.getElementById('edit-email').value  = document.getElementById('bio-email').textContent.trim();
    document.getElementById('edit-phone').value  = document.getElementById('bio-phone').textContent.trim();
  }

  if (type === 'achievement') {
    document.getElementById('edit-achievement').value = '';
  }

  document.getElementById('modal-' + type).classList.add('open');
}

/**
 * Closes a modal by type.
 * @param {string} type
 */
function closeModal(type) {
  document.getElementById('modal-' + type).classList.remove('open');
}

/* ── EVENT LISTENERS ── */

document.addEventListener('DOMContentLoaded', () => {

  // Close any modal when clicking outside of it (on the overlay)
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('open');
      }
    });
  });

  // Close modals with the Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.open').forEach(overlay => {
        overlay.classList.remove('open');
      });
    }
  });

  // Allow pressing Enter in the achievement input to save
  const achievementInput = document.getElementById('edit-achievement');
  if (achievementInput) {
    achievementInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') saveAchievement();
    });
  }

});
