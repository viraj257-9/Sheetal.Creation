/* =========================================
   ENQUIRE PAGE — enquire.js
   Multi-step form, garment selector, FAQ
   ========================================= */

(function () {
  'use strict';

  const steps        = document.querySelectorAll('.form-step');
  const progressDots = document.querySelectorAll('.progress-step');
  const progressFill = document.getElementById('progressFill');
  const form         = document.getElementById('enquiryForm');
  let currentStep    = 0;

  // ---- Progress Fill Widths ----
  const fillWidths = ['8%', '38%', '70%', '100%'];

  function showStep(n) {
    steps.forEach((step, i) => {
      step.classList.toggle('active', i === n);
    });
    progressDots.forEach((dot, i) => {
      dot.classList.toggle('active', i === n);
      dot.classList.toggle('completed', i < n);
    });
    if (progressFill) {
      progressFill.style.width = fillWidths[n] || '100%';
    }
    // scroll form into view smoothly
    const formSection = document.getElementById('form-section');
    if (formSection) {
      const offset = formSection.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  }

  // ---- Validate current step before advancing ----
  function validateStep(n) {
    if (n === 0) {
      const name  = document.getElementById('fullName');
      const phone = document.getElementById('phone');
      if (!name || !name.value.trim()) {
        highlight(name, 'Please enter your full name.');
        return false;
      }
      if (!phone || !phone.value.trim()) {
        highlight(phone, 'Please enter your phone number.');
        return false;
      }
    }
    if (n === 1) {
      const garment  = document.getElementById('garmentType');
      const occasion = document.querySelector('input[name="occasion"]:checked');
      if (!garment || !garment.value) {
        showToast('Please select a garment type.');
        return false;
      }
      if (!occasion) {
        showToast('Please select an occasion.');
        return false;
      }
    }
    if (n === 2) {
      const timeline = document.getElementById('timeline');
      if (!timeline || !timeline.value) {
        highlight(timeline, 'Please select a preferred timeline.');
        return false;
      }
    }
    return true;
  }

  function highlight(el, msg) {
    if (!el) return;
    el.style.borderColor = '#e74c3c';
    el.focus();
    showToast(msg);
    el.addEventListener('input', function fix() {
      el.style.borderColor = '';
      el.removeEventListener('input', fix);
    }, { once: true });
  }

  function showToast(msg) {
    const existing = document.querySelector('.eq-toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'eq-toast';
    toast.textContent = msg;
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('eq-toast--visible'));
    setTimeout(() => {
      toast.classList.remove('eq-toast--visible');
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  }

  // ---- Next buttons ----
  document.querySelectorAll('.btn-next').forEach(btn => {
    btn.addEventListener('click', function () {
      const step = parseInt(this.dataset.current, 10);
      if (!validateStep(step)) return;
      currentStep = step + 1;
      showStep(currentStep);
    });
  });

  // ---- Back buttons ----
  document.querySelectorAll('.btn-back').forEach(btn => {
    btn.addEventListener('click', function () {
      const step = parseInt(this.dataset.current, 10);
      if (step > 0) {
        currentStep = step - 1;
        showStep(currentStep);
      }
    });
  });

  // ---- Garment Selector ----
  const garmentInput = document.getElementById('garmentType');
  document.querySelectorAll('.garment-option').forEach(option => {
    option.addEventListener('click', function () {
      document.querySelectorAll('.garment-option').forEach(o => o.classList.remove('selected'));
      this.classList.add('selected');
      if (garmentInput) garmentInput.value = this.dataset.value;
    });
  });

  // ---- Form Submit ----
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateStep(2)) return;
      currentStep = 3;
      showStep(3);
    });
  }

  // ---- FAQ Accordion ----
  document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', function () {
      const item   = this.parentElement;
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // ---- Init ----
  showStep(0);

  // ---- Toast CSS injection ----
  const style = document.createElement('style');
  style.textContent = `
    .eq-toast {
      position: fixed;
      bottom: 90px;
      left: 50%;
      transform: translateX(-50%) translateY(20px);
      background: #1E1E1E;
      color: #fff;
      padding: 12px 28px;
      border-radius: 50px;
      font-size: 0.85rem;
      font-family: 'Poppins', sans-serif;
      z-index: 9999;
      opacity: 0;
      transition: opacity 0.25s ease, transform 0.25s ease;
      white-space: nowrap;
      box-shadow: 0 6px 24px rgba(0,0,0,0.2);
    }
    .eq-toast--visible {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
  `;
  document.head.appendChild(style);

})();
