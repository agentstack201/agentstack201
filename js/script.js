/* ===========================
   كافيه اللمسة - JavaScript
   =========================== */

/* --- Supabase Config --- */
var SUPABASE_URL = 'https://dwsqnlzbtnstqybvwspw.supabase.co';
var SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR3c3FubHpidG5zdHF5YnZ3c3B3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUwOTQ4NDMsImV4cCI6MjExMDY3MDg0M30.tSla6lU4VLYo0mXWxtn23KfiEzcFUt5qTzF6AXHDGWk';

/* 1. Toggle Offers */
var toggleBtn = document.getElementById('toggleOffers');
if (toggleBtn) {
  var offersBox = document.getElementById('offersContent');
  var isVisible = true;
  toggleBtn.addEventListener('click', function () {
    isVisible = !isVisible;
    offersBox.style.display = isVisible ? 'block' : 'none';
    toggleBtn.textContent = isVisible ? 'إخفاء العروض' : 'عرض العروض';
  });
}

/* 2. Menu Filter */
function filterMenu(cat, evt) {
  var allSections = {
    hot:    document.getElementById('sec-hot'),
    cold:   document.getElementById('sec-cold'),
    food:   document.getElementById('sec-food'),
    sweets: document.getElementById('sec-sweets')
  };

  Object.keys(allSections).forEach(function (key) {
    if (allSections[key]) {
      allSections[key].style.display = (cat === 'all' || cat === key) ? 'block' : 'none';
    }
  });

  document.querySelectorAll('.menu-filter .filter-btn').forEach(function (b) {
    b.classList.remove('active');
  });
  if (evt && evt.target) evt.target.classList.add('active');
}

/* 3. Gallery Filter */
function filterGallery(cat, evt) {
  document.querySelectorAll('.gallery-item').forEach(function (item) {
    item.style.display = (cat === 'all' || item.getAttribute('data-cat') === cat) ? 'block' : 'none';
  });
  document.querySelectorAll('.gallery-filter .filter-btn').forEach(function (b) {
    b.classList.remove('active');
  });
  if (evt && evt.target) evt.target.classList.add('active');
}

/* 4. Lightbox */
function openLightbox(el) {
  var caption = el.querySelector('.gallery-overlay p');
  var lb      = document.getElementById('lightbox');
  if (!lb) return;
  document.getElementById('lightboxImg').src = '';
  document.getElementById('lightboxCaption').textContent = caption ? caption.textContent : '';
  lb.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  var lb = document.getElementById('lightbox');
  if (lb) lb.classList.remove('active');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeLightbox();
});

/* 5. Contact Form with Supabase */
var contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var valid = true;

    function setError(fieldId, errId, msg) {
      var field = document.getElementById(fieldId);
      var err   = document.getElementById(errId);
      if (!field || !err) return;
      if (!field.value.trim()) {
        err.textContent = msg;
        field.classList.add('error-field');
        valid = false;
      } else {
        err.textContent = '';
        field.classList.remove('error-field');
      }
    }

    setError('name',    'nameError',    'الرجاء إدخال اسمك الكامل');
    setError('email',   'emailError',   'الرجاء إدخال بريدك الإلكتروني');
    setError('subject', 'subjectError', 'الرجاء اختيار موضوع الرسالة');
    setError('message', 'messageError', 'الرجاء كتابة رسالتك');

    var emailField = document.getElementById('email');
    var emailErr   = document.getElementById('emailError');
    if (emailField && emailField.value.trim()) {
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailField.value.trim())) {
        emailErr.textContent = 'الرجاء إدخال بريد إلكتروني صحيح';
        emailField.classList.add('error-field');
        valid = false;
      }
    }

    if (!valid) return;

    var submitBtn = document.getElementById('submitBtn');
    if (submitBtn) {
      submitBtn.textContent = 'جارٍ الإرسال...';
      submitBtn.disabled = true;
    }

    var payload = {
      name:    document.getElementById('name').value.trim(),
      email:   document.getElementById('email').value.trim(),
      phone:   document.getElementById('phone') ? document.getElementById('phone').value.trim() : '',
      subject: document.getElementById('subject').value,
      message: document.getElementById('message').value.trim()
    };

    fetch(SUPABASE_URL + '/rest/v1/contact_messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': 'Bearer ' + SUPABASE_ANON_KEY,
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify(payload)
    })
    .then(function (res) {
      if (res.ok || res.status === 201) {
        document.getElementById('formSuccess').style.display = 'block';
        document.getElementById('formError').style.display   = 'none';
        contactForm.reset();
        document.getElementById('formSuccess').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        setTimeout(function () {
          document.getElementById('formSuccess').style.display = 'none';
        }, 7000);
      } else {
        return res.text().then(function (t) { throw new Error(t); });
      }
    })
    .catch(function () {
      document.getElementById('formError').style.display   = 'block';
      document.getElementById('formSuccess').style.display = 'none';
    })
    .finally(function () {
      if (submitBtn) {
        submitBtn.textContent = 'إرسال الرسالة';
        submitBtn.disabled = false;
      }
    });
  });
}

/* 6. Highlight active nav by URL */
(function () {
  var page  = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(function (a) {
    a.classList.remove('active');
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
})();
