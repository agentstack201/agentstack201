/* ===========================
   مطعم الليث - ملف JavaScript
   =========================== */

/* 1. Toggle Offers Section (index.html) */
var toggleBtn = document.getElementById('toggleOffers');
if (toggleBtn) {
  var offersBox = document.getElementById('offersContent');
  var isVisible = true;

  toggleBtn.addEventListener('click', function () {
    isVisible = !isVisible;
    offersBox.style.display = isVisible ? 'block' : 'none';
    toggleBtn.textContent = isVisible ? 'أخفِ العروض' : 'اعرض العروض';
  });
}

/* 2. Menu Filter */
function filterMenu(cat) {
  var rows = document.querySelectorAll('tr[data-cat]');
  rows.forEach(function (row) {
    if (cat === 'all' || row.getAttribute('data-cat') === cat) {
      row.style.display = '';
    } else {
      row.style.display = 'none';
    }
  });

  var sections = {
    appetizer: document.getElementById('sec-appetizer'),
    main:      document.getElementById('sec-main'),
    dessert:   document.getElementById('sec-dessert'),
    drinks:    document.getElementById('sec-drinks')
  };

  if (cat !== 'all' && sections[cat]) {
    Object.keys(sections).forEach(function (key) {
      if (sections[key]) {
        sections[key].style.display = key === cat ? 'block' : 'none';
      }
    });
  } else {
    Object.keys(sections).forEach(function (key) {
      if (sections[key]) sections[key].style.display = 'block';
    });
  }

  document.querySelectorAll('.filter-btn').forEach(function (btn) {
    btn.classList.remove('active');
  });
  event.target.classList.add('active');
}

/* 3. Gallery Filter */
function filterGallery(cat) {
  var items = document.querySelectorAll('.gallery-item');
  items.forEach(function (item) {
    if (cat === 'all' || item.getAttribute('data-cat') === cat) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });

  document.querySelectorAll('.gallery-filter .filter-btn').forEach(function (btn) {
    btn.classList.remove('active');
  });
  event.target.classList.add('active');
}

/* 4. Lightbox */
function openLightbox(el) {
  var img     = el.querySelector('img');
  var caption = el.querySelector('.gallery-overlay p');
  var lb      = document.getElementById('lightbox');
  if (!lb) return;
  document.getElementById('lightboxImg').src     = img.src;
  document.getElementById('lightboxImg').alt     = img.alt;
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

/* 5. Contact Form Validation */
var contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var valid = true;

    function setError(id, errId, msg) {
      var field = document.getElementById(id);
      var err   = document.getElementById(errId);
      if (field && err) {
        if (!field.value.trim()) {
          err.textContent = msg;
          field.classList.add('error-field');
          valid = false;
        } else {
          err.textContent = '';
          field.classList.remove('error-field');
        }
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

    if (valid) {
      var success = document.getElementById('formSuccess');
      if (success) {
        success.style.display = 'block';
        contactForm.reset();
        success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        setTimeout(function () { success.style.display = 'none'; }, 6000);
      }
    }
  });
}

/* 6. Highlight current nav link by URL */
(function () {
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  var links = document.querySelectorAll('nav a');
  links.forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });
})();
