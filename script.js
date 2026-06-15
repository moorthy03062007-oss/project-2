/**
 * MD5 Hash Checker — script.js
 * All processing is done client-side using CryptoJS.
 */

// ─── Char-count live updates ─────────────────────────────────────────────────

document.getElementById('ver-hash').addEventListener('input', function () {
  document.getElementById('ver-hash-count').textContent = `${this.value.length} / 32`;
});

document.getElementById('cmp-a').addEventListener('input', function () {
  document.getElementById('cmp-a-count').textContent = `${this.value.length} / 32`;
});

document.getElementById('cmp-b').addEventListener('input', function () {
  document.getElementById('cmp-b-count').textContent = `${this.value.length} / 32`;
});

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Show a message element with the given text and type.
 * @param {string} id    - Element id
 * @param {string} text  - Message content
 * @param {'success'|'error'|'info'} type
 */
function showMsg(id, text, type) {
  const el = document.getElementById(id);
  el.textContent = text;
  el.className = `message ${type}`;
}

/** Hide a message element. */
function hideMsg(id) {
  const el = document.getElementById(id);
  el.className = 'message hidden';
  el.textContent = '';
}

/** Temporarily add the shake animation to an element. */
function shakeEl(id) {
  const el = document.getElementById(id);
  el.classList.add('shake');
  el.addEventListener('animationend', () => el.classList.remove('shake'), { once: true });
}

/**
 * Validate that a string looks like a valid MD5 hash:
 * exactly 32 hex characters.
 */
function isValidMD5(value) {
  return /^[0-9a-fA-F]{32}$/.test(value);
}

// ─── FR-1: Generate Hash ──────────────────────────────────────────────────────

function generateHash() {
  const input = document.getElementById('gen-input').value.trim();
  const resultBox = document.getElementById('gen-result-box');

  hideMsg('gen-error');
  hideMsg('gen-success');
  hideMsg('copy-msg');

  if (!input) {
    showMsg('gen-error', '⚠️ Please enter text to generate a hash.', 'error');
    shakeEl('gen-input');
    resultBox.classList.add('hidden');
    return;
  }

  const hash = CryptoJS.MD5(input).toString();

  document.getElementById('gen-output').value = hash;
  resultBox.classList.remove('hidden');
  showMsg('gen-success', '✅ Hash generated successfully!', 'success');
}

// ─── FR-4: Copy Hash ──────────────────────────────────────────────────────────

function copyHash() {
  const hash = document.getElementById('gen-output').value;
  if (!hash) return;

  navigator.clipboard.writeText(hash)
    .then(() => {
      document.getElementById('copy-icon').textContent = '✅';
      showMsg('copy-msg', '✅ Copied to clipboard!', 'success');
      setTimeout(() => {
        document.getElementById('copy-icon').textContent = '📋';
        hideMsg('copy-msg');
      }, 2000);
    })
    .catch(() => {
      // Fallback for environments where clipboard API is restricted
      const el = document.getElementById('gen-output');
      el.select();
      document.execCommand('copy');
      document.getElementById('copy-icon').textContent = '✅';
      showMsg('copy-msg', '✅ Copied to clipboard!', 'success');
      setTimeout(() => {
        document.getElementById('copy-icon').textContent = '📋';
        hideMsg('copy-msg');
      }, 2000);
    });
}

// ─── FR-2: Verify Hash ────────────────────────────────────────────────────────

function verifyHash() {
  const text     = document.getElementById('ver-text').value.trim();
  const hashInput = document.getElementById('ver-hash').value.trim();

  hideMsg('ver-result');

  // Validation: empty text
  if (!text) {
    showMsg('ver-result', '⚠️ Please enter the original text.', 'error');
    shakeEl('ver-text');
    return;
  }

  // Validation: empty hash
  if (!hashInput) {
    showMsg('ver-result', '⚠️ Please enter the MD5 hash.', 'error');
    shakeEl('ver-hash');
    return;
  }

  // Validation: hash format
  if (!isValidMD5(hashInput)) {
    showMsg('ver-result', '⚠️ Invalid MD5 hash format. A valid MD5 hash must be exactly 32 hexadecimal characters.', 'error');
    shakeEl('ver-hash');
    return;
  }

  const computed = CryptoJS.MD5(text).toString();

  // Case-insensitive comparison (FR-2 requirement)
  if (computed.toLowerCase() === hashInput.toLowerCase()) {
    showMsg('ver-result', '✅ Match found! The text matches the provided MD5 hash.', 'success');
  } else {
    showMsg('ver-result', '❌ No match. The text does not match the provided MD5 hash.', 'error');
  }
}

// ─── FR-3: Compare Hashes ────────────────────────────────────────────────────

function compareHashes() {
  const hashA = document.getElementById('cmp-a').value.trim();
  const hashB = document.getElementById('cmp-b').value.trim();

  hideMsg('cmp-result');

  // Validation: Hash A empty
  if (!hashA) {
    showMsg('cmp-result', '⚠️ Please enter Hash A.', 'error');
    shakeEl('cmp-a');
    return;
  }

  // Validation: Hash B empty
  if (!hashB) {
    showMsg('cmp-result', '⚠️ Please enter Hash B.', 'error');
    shakeEl('cmp-b');
    return;
  }

  // Validation: Hash A format
  if (!isValidMD5(hashA)) {
    showMsg('cmp-result', '⚠️ Hash A is not a valid MD5 format. Must be exactly 32 hexadecimal characters.', 'error');
    shakeEl('cmp-a');
    return;
  }

  // Validation: Hash B format
  if (!isValidMD5(hashB)) {
    showMsg('cmp-result', '⚠️ Hash B is not a valid MD5 format. Must be exactly 32 hexadecimal characters.', 'error');
    shakeEl('cmp-b');
    return;
  }

  if (hashA.toLowerCase() === hashB.toLowerCase()) {
    showMsg('cmp-result', '✅ Hashes match! Both hash values are identical.', 'success');
  } else {
    showMsg('cmp-result', '❌ Hashes do not match. The two hash values are different.', 'error');
  }
}

// ─── FR-5: Clear All ─────────────────────────────────────────────────────────

function clearAll() {
  // Generator
  document.getElementById('gen-input').value = '';
  document.getElementById('gen-output').value = '';
  document.getElementById('gen-result-box').classList.add('hidden');
  hideMsg('gen-error');
  hideMsg('gen-success');
  hideMsg('copy-msg');

  // Verifier
  document.getElementById('ver-text').value = '';
  document.getElementById('ver-hash').value = '';
  document.getElementById('ver-hash-count').textContent = '0 / 32';
  hideMsg('ver-result');

  // Comparer
  document.getElementById('cmp-a').value = '';
  document.getElementById('cmp-b').value = '';
  document.getElementById('cmp-a-count').textContent = '0 / 32';
  document.getElementById('cmp-b-count').textContent = '0 / 32';
  hideMsg('cmp-result');
}

// ─── Enter-key support ────────────────────────────────────────────────────────

document.getElementById('gen-input').addEventListener('keydown', function (e) {
  if (e.ctrlKey && e.key === 'Enter') generateHash();
});

document.getElementById('ver-hash').addEventListener('keydown', function (e) {
  if (e.key === 'Enter') verifyHash();
});

document.getElementById('ver-text').addEventListener('keydown', function (e) {
  if (e.key === 'Enter') verifyHash();
});

document.getElementById('cmp-b').addEventListener('keydown', function (e) {
  if (e.key === 'Enter') compareHashes();
});
