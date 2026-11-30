/* ============================================================
   SMIU Events Portal — forms.js
   Client-side validation and form initialisation
   ============================================================ */

'use strict';

/* ============================================================
   1. FIELD VALIDATOR
   ============================================================ */

/**
 * Validates a single input field.
 * @param {HTMLElement} input    - The input/select/textarea element.
 * @param {string}      errorMsg - Message to display on failure.
 * @returns {boolean}
 */
function validateField(input, errorMsg) {
  /* Locate the sibling error span (or one with matching data-error-for) */
  var errorSpan = input.parentElement.querySelector('.field-error');
  if (!errorSpan) {
    /* Fallback: look by id convention: input.id + 'Error' */
    errorSpan = document.getElementById(input.id + 'Error');
  }

  var value = input.value ? input.value.trim() : '';
  var isValid = true;
  var message = '';

  /* Required check */
  if (input.required && value === '') {
    isValid  = false;
    message  = errorMsg || 'This field is required.';
  }

  /* Email format */
  if (isValid && input.type === 'email' && value !== '') {
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      isValid  = false;
      message  = errorMsg || 'Please enter a valid email address.';
    }
  }

  /* Pakistani phone: starts with 03, 11 digits */
  if (isValid && input.dataset.type === 'phone' && value !== '') {
    var phoneRegex = /^03[0-9]{9}$/;
    if (!phoneRegex.test(value)) {
      isValid  = false;
      message  = errorMsg || 'Phone must start with 03 and be 11 digits (e.g. 03001234567).';
    }
  }

  /* Roll number pattern: e.g. BSE-24S-012 */
  if (isValid && input.dataset.type === 'roll' && value !== '') {
    var rollRegex = /^[A-Z]{2,4}-\d{2}[A-Z]-\d{3}$/;
    if (!rollRegex.test(value)) {
      isValid  = false;
      message  = errorMsg || 'Roll number format: BSE-24S-012 (uppercase letters and digits).';
    }
  }

  /* Toggle error state */
  if (isValid) {
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
    if (errorSpan) {
      errorSpan.textContent = '';
      errorSpan.style.display = 'none';
    }
  } else {
    input.classList.add('is-invalid');
    input.classList.remove('is-valid');
    if (errorSpan) {
      errorSpan.textContent   = message;
      errorSpan.style.display = 'block';
    }
  }

  return isValid;
}

/* Helper: validate a checkbox group — at least one must be checked */
function validateCheckboxGroup(name, errorId) {
  var checkboxes = document.querySelectorAll('input[name="' + name + '"]');
  var errorSpan  = document.getElementById(errorId);
  var anyChecked = Array.from(checkboxes).some(function(cb) { return cb.checked; });

  if (!anyChecked) {
    if (errorSpan) {
      errorSpan.textContent   = 'Please select at least one option.';
      errorSpan.style.display = 'block';
    }
    checkboxes.forEach(function(cb) { cb.classList.add('is-invalid'); });
    return false;
  } else {
    if (errorSpan) {
      errorSpan.textContent   = '';
      errorSpan.style.display = 'none';
    }
    checkboxes.forEach(function(cb) { cb.classList.remove('is-invalid'); });
    return true;
  }
}

/* Helper: validate radio group — at least one selected */
function validateRadioGroup(name, errorId) {
  var radios    = document.querySelectorAll('input[name="' + name + '"]');
  var errorSpan = document.getElementById(errorId);
  var anySelected = Array.from(radios).some(function(r) { return r.checked; });

  if (!anySelected) {
    if (errorSpan) {
      errorSpan.textContent   = 'Please select an option.';
      errorSpan.style.display = 'block';
    }
    return false;
  } else {
    if (errorSpan) {
      errorSpan.textContent   = '';
      errorSpan.style.display = 'none';
    }
    return true;
  }
}

/* Helper: show success alert with a message */
function showSuccessAlert(alertId, message) {
  var alert = document.getElementById(alertId);
  if (!alert) return;

  var msgEl = alert.querySelector('.success-body');
  if (msgEl) msgEl.innerHTML = message;

  alert.style.display = 'block';
  alert.scrollIntoView({ behavior: 'smooth', block: 'center' });

  /* Auto-hide after 10 seconds */
  setTimeout(function() {
    alert.style.display = 'none';
  }, 10000);
}

/* ============================================================
   2. REGISTRATION FORM
   ============================================================ */

function initRegisterForm() {
  var form = document.getElementById('registerForm');
  if (!form) return;

  /* Live validation on blur */
  var fields = form.querySelectorAll('input, select, textarea');
  fields.forEach(function(field) {
    field.addEventListener('blur', function() {
      if (field.type === 'checkbox' || field.type === 'radio') return;
      validateField(field);
    });
  });

  form.addEventListener('submit', function(evt) {
    evt.preventDefault();

    var isValid = true;

    /* Name */
    var nameField = document.getElementById('regName');
    if (nameField && !validateField(nameField, 'Full name is required.')) isValid = false;

    /* Roll Number */
    var rollField = document.getElementById('regRoll');
    if (rollField && !validateField(rollField, 'Roll number is required (e.g. BSE-24S-012).')) isValid = false;

    /* Email */
    var emailField = document.getElementById('regEmail');
    if (emailField && !validateField(emailField, 'A valid email address is required.')) isValid = false;

    /* Phone */
    var phoneField = document.getElementById('regPhone');
    if (phoneField && !validateField(phoneField, 'Phone must start with 03 and be 11 digits.')) isValid = false;

    /* Department */
    var deptField = document.getElementById('regDept');
    if (deptField && !validateField(deptField, 'Please select your department.')) isValid = false;

    /* Event */
    var eventField = document.getElementById('regEvent');
    if (eventField && !validateField(eventField, 'Please select an event.')) isValid = false;

    /* Year (radio group) */
    if (!validateRadioGroup('regYear', 'regYearError')) isValid = false;

    /* Interests (checkbox group) */
    if (!validateCheckboxGroup('regInterests', 'regInterestsError')) isValid = false;

    /* Message (optional but check if element exists) */
    var msgField = document.getElementById('regMessage');
    if (msgField && msgField.required && !validateField(msgField, 'Please enter a message.')) isValid = false;

    /* Terms checkbox */
    var termsField = document.getElementById('regTerms');
    if (termsField) {
      var termsError = document.getElementById('regTermsError');
      if (!termsField.checked) {
        isValid = false;
        if (termsError) {
          termsError.textContent   = 'You must agree to the terms and conditions.';
          termsError.style.display = 'block';
        }
        termsField.classList.add('is-invalid');
      } else {
        if (termsError) {
          termsError.textContent   = '';
          termsError.style.display = 'none';
        }
        termsField.classList.remove('is-invalid');
      }
    }

    if (!isValid) {
      /* Scroll to first invalid field */
      var firstInvalid = form.querySelector('.is-invalid');
      if (firstInvalid) firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    /* ── Success ── */
    var nameVal  = document.getElementById('regName')  ? document.getElementById('regName').value  : '';
    var emailVal = document.getElementById('regEmail') ? document.getElementById('regEmail').value : '';
    var eventVal = document.getElementById('regEvent') ? document.getElementById('regEvent').options[document.getElementById('regEvent').selectedIndex].text : '';

    var summary = '<strong>Thank you, ' + nameVal + '!</strong> Your registration has been received.<br>' +
      '<span class="fs-sm">Event: <strong>' + eventVal + '</strong> &nbsp;|&nbsp; Confirmation sent to: <strong>' + emailVal + '</strong></span>';

    showSuccessAlert('successAlert', summary);
    form.reset();

    /* Remove validation classes after reset */
    form.querySelectorAll('.is-valid, .is-invalid').forEach(function(el) {
      el.classList.remove('is-valid', 'is-invalid');
    });
  });
}

/* ============================================================
   3. CONTACT FORM
   ============================================================ */

function initContactForm() {
  var form = document.getElementById('contactForm');
  if (!form) return;

  /* Live validation */
  form.querySelectorAll('input, textarea').forEach(function(field) {
    field.addEventListener('blur', function() {
      validateField(field);
    });
  });

  form.addEventListener('submit', function(evt) {
    evt.preventDefault();

    var isValid = true;

    var cName    = document.getElementById('contactName');
    var cEmail   = document.getElementById('contactEmail');
    var cSubject = document.getElementById('contactSubject');
    var cMessage = document.getElementById('contactMessage');

    if (cName    && !validateField(cName,    'Your name is required.'))                      isValid = false;
    if (cEmail   && !validateField(cEmail,   'A valid email address is required.'))          isValid = false;
    if (cSubject && !validateField(cSubject, 'Please enter a subject.'))                     isValid = false;
    if (cMessage && !validateField(cMessage, 'Please write your message before submitting.')) isValid = false;

    if (!isValid) {
      var firstInvalid = form.querySelector('.is-invalid');
      if (firstInvalid) firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    var nameVal = cName ? cName.value : 'there';
    var summary = '<strong>Message sent, ' + nameVal + '!</strong> Our team will get back to you within 1–2 business days.';
    showSuccessAlert('contactSuccessAlert', summary);

    form.reset();
    form.querySelectorAll('.is-valid, .is-invalid').forEach(function(el) {
      el.classList.remove('is-valid', 'is-invalid');
    });
  });
}

/* ============================================================
   4. EVENT DETAILS MODAL FORM
   ============================================================ */

function initEventDetailsModal() {
  var form = document.getElementById('eventRegisterForm');
  if (!form) return;

  form.addEventListener('submit', function(evt) {
    evt.preventDefault();

    var isValid = true;

    var mName  = document.getElementById('modalName');
    var mRoll  = document.getElementById('modalRoll');
    var mEmail = document.getElementById('modalEmail');
    var mDept  = document.getElementById('modalDept');

    if (mName  && !validateField(mName,  'Full name is required.'))             isValid = false;
    if (mRoll  && !validateField(mRoll,  'Roll number is required.'))           isValid = false;
    if (mEmail && !validateField(mEmail, 'A valid email address is required.')) isValid = false;
    if (mDept  && !validateField(mDept,  'Please enter your department.'))      isValid = false;

    if (!isValid) return;

    /* Hide modal */
    var modalEl  = document.getElementById('registerModal');
    if (modalEl && window.bootstrap) {
      var bsModal = bootstrap.Modal.getInstance(modalEl);
      if (bsModal) bsModal.hide();
    }

    /* Show page-level alert */
    var eventName = document.getElementById('modalEventName')
      ? document.getElementById('modalEventName').value
      : 'this event';
    var nameVal = mName ? mName.value : 'there';
    var emailVal = mEmail ? mEmail.value : '';

    var summary = '<strong>Registered successfully, ' + nameVal + '!</strong><br>' +
      'You are now registered for <strong>' + eventName + '</strong>. ' +
      'A confirmation will be sent to <strong>' + emailVal + '</strong>.';

    showSuccessAlert('detailSuccessAlert', summary);

    form.reset();
    form.querySelectorAll('.is-valid, .is-invalid').forEach(function(el) {
      el.classList.remove('is-valid', 'is-invalid');
    });
  });
}

/* ============================================================
   5. SOCIETY MODAL FORM
   ============================================================ */

function initSocietyModal() {
  var form = document.getElementById('joinSocietyForm');
  if (!form) return;

  form.addEventListener('submit', function(evt) {
    evt.preventDefault();

    var isValid = true;

    var sName  = document.getElementById('societyName');
    var sEmail = document.getElementById('societyEmail');
    var sRoll  = document.getElementById('societyRoll');

    if (sName  && !validateField(sName,  'Your full name is required.'))        isValid = false;
    if (sEmail && !validateField(sEmail, 'A valid email address is required.')) isValid = false;
    if (sRoll  && !validateField(sRoll,  'Roll number is required.'))           isValid = false;

    if (!isValid) return;

    /* Hide modal */
    var modalEl = document.getElementById('societyModal');
    if (modalEl && window.bootstrap) {
      var bsModal = bootstrap.Modal.getInstance(modalEl);
      if (bsModal) bsModal.hide();
    }

    /* Feedback */
    var nameVal     = sName ? sName.value : 'there';
    var societyNameInput = document.getElementById('societyModalTitle');
    var societyNameVal   = societyNameInput ? societyNameInput.textContent : 'the society';

    var summary = '<strong>Application submitted, ' + nameVal + '!</strong> You have applied to join <strong>' + societyNameVal + '</strong>. The society coordinator will reach out soon.';
    showSuccessAlert('societySuccessAlert', summary);

    form.reset();
    form.querySelectorAll('.is-valid, .is-invalid').forEach(function(el) {
      el.classList.remove('is-valid', 'is-invalid');
    });
  });
}

/* ============================================================
   6. DOMContentLoaded — page detection
   ============================================================ */

document.addEventListener('DOMContentLoaded', function() {
  var bodyId = document.body.id;

  /* Registration page */
  if (bodyId === 'page-register' || document.getElementById('registerForm')) {
    initRegisterForm();
  }

  /* Contact page */
  if (bodyId === 'page-contact' || document.getElementById('contactForm')) {
    initContactForm();
  }

  /* Event details page — modal */
  if (bodyId === 'page-event-details' || document.getElementById('eventRegisterForm')) {
    initEventDetailsModal();
  }

  /* Societies page — society modal */
  if (bodyId === 'page-societies' || document.getElementById('joinSocietyForm')) {
    initSocietyModal();
  }

  /* Fallback: init all if forms exist on any page */
  if (document.getElementById('contactForm'))      initContactForm();
  if (document.getElementById('eventRegisterForm')) initEventDetailsModal();
  if (document.getElementById('joinSocietyForm'))  initSocietyModal();
});
