document.addEventListener('DOMContentLoaded', () => {
  // Reusable horizontal touch-swipe helper
  const attachSwipe = (el, onNext, onPrev) => {
    if (!el) return;
    let startX = 0;
    let startY = 0;

    el.addEventListener('touchstart', (e) => {
      startX = e.changedTouches[0].clientX;
      startY = e.changedTouches[0].clientY;
    }, { passive: true });

    el.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (dx < 0) onNext();
        else onPrev();
      }
    }, { passive: true });
  };

  // 1. Mobile Navigation Drawer
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileBackdrop = document.getElementById('mobile-backdrop');
  const mobilePanel = document.getElementById('mobile-panel');
  const openMenuBtn = document.getElementById('mobile-menu-open');
  const closeMenuBtn = document.getElementById('mobile-menu-close');

  const openDrawer = () => {
    mobileDrawer.classList.remove('hidden');
    requestAnimationFrame(() => {
      mobileBackdrop.classList.remove('opacity-0');
      mobilePanel.classList.remove('-translate-x-full');
    });
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    mobileBackdrop.classList.add('opacity-0');
    mobilePanel.classList.add('-translate-x-full');
    setTimeout(() => {
      mobileDrawer.classList.add('hidden');
      document.body.style.overflow = '';
    }, 200);
  };

  openMenuBtn?.addEventListener('click', openDrawer);
  closeMenuBtn?.addEventListener('click', closeDrawer);
  mobileBackdrop?.addEventListener('click', closeDrawer);
  document.querySelectorAll('.mobile-link').forEach((el) => {
    el.addEventListener('click', closeDrawer);
  });

  // 2. Membership Billing Toggle (Optimistic Instant Price Switch)
  const billingBtns = document.querySelectorAll('.billing-toggle');
  const priceEls = document.querySelectorAll('.plan-price');
  const oldPriceEls = document.querySelectorAll('.plan-old');

  billingBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const period = btn.dataset.period;

      billingBtns.forEach((b) => {
        const active = b.dataset.period === period;
        b.classList.toggle('bg-obsidian', active);
        b.classList.toggle('text-snow', active);
        b.classList.toggle('shadow-sm', active);
        b.classList.toggle('text-black/70', !active);
      });

      priceEls.forEach((el) => {
        el.textContent = el.dataset[period];
      });
      oldPriceEls.forEach((el) => {
        el.textContent = el.dataset[period];
      });
    });
  });

  // 3. Membership Active Card Focus + Arrows + Touch Swipe
  const plansGrid = document.getElementById('plans-grid');
  const planCards = Array.from(document.querySelectorAll('.plan-card'));
  let activePlanIndex = 1; // Default highlight PRO UNLIMITED

  const setActivePlan = (index) => {
    activePlanIndex = (index + planCards.length) % planCards.length;
    planCards.forEach((card, idx) => {
      const isSelected = idx === activePlanIndex;
      card.classList.toggle('is-active', isSelected);
      card.classList.toggle('bg-obsidian', isSelected);
      card.classList.toggle('text-snow', isSelected);
      card.classList.toggle('border-festive', isSelected);
      card.classList.toggle('shadow-2xl', isSelected);
      card.classList.toggle('lg:-translate-y-2', isSelected);

      card.classList.toggle('bg-white', !isSelected);
      card.classList.toggle('border-black/10', !isSelected);

      const title = card.querySelector('h3');
      title?.classList.toggle('text-gold', isSelected);

      const hours = card.querySelector('span.font-mono');
      if (hours) {
        hours.classList.toggle('text-snow/70', isSelected);
        hours.classList.toggle('text-black/55', !isSelected);
      }

      const price = card.querySelector('.plan-price');
      price?.classList.toggle('text-white', isSelected);

      const oldPrice = card.querySelector('.plan-old');
      if (oldPrice) {
        oldPrice.classList.toggle('text-snow/45', isSelected);
        oldPrice.classList.toggle('text-black/40', !isSelected);
      }

      const perMonth = oldPrice?.nextElementSibling;
      if (perMonth) {
        perMonth.classList.toggle('text-snow/70', isSelected);
        perMonth.classList.toggle('text-black/60', !isSelected);
      }

      const cta = card.querySelector('button');
      if (cta) {
        cta.classList.toggle('bg-festive', isSelected);
        cta.classList.toggle('text-white', isSelected);
        cta.classList.toggle('hover:bg-festiveHover', isSelected);
        cta.classList.toggle('shadow-lg', isSelected);
        cta.classList.toggle('border', !isSelected);
        cta.classList.toggle('border-obsidian', !isSelected);
        cta.classList.toggle('hover:bg-obsidian', !isSelected);
        cta.classList.toggle('hover:text-snow', !isSelected);
      }

      const ul = card.querySelector('ul');
      if (ul) {
        ul.classList.toggle('text-snow/85', isSelected);
        ul.classList.toggle('border-white/15', isSelected);
        ul.classList.toggle('text-black/75', !isSelected);
        ul.classList.toggle('border-black/10', !isSelected);
      }
    });
  };

  planCards.forEach((card, idx) => {
    card.addEventListener('click', (e) => {
      if (!e.target.closest('button')) {
        setActivePlan(idx);
      }
    });
  });

  document.getElementById('plan-prev')?.addEventListener('click', () => setActivePlan(activePlanIndex - 1));
  document.getElementById('plan-next')?.addEventListener('click', () => setActivePlan(activePlanIndex + 1));
  attachSwipe(plansGrid, () => setActivePlan(activePlanIndex + 1), () => setActivePlan(activePlanIndex - 1));

  // 4. Split Programs Pagination (Desktop Arrows + Touch Swipe)
  const programsTrack = document.getElementById('programs-track');
  const programSlides = Array.from(document.querySelectorAll('.program-slide'));
  const totalProgramPages = Math.ceil(programSlides.length / 2);
  let currentProgramPage = 0;

  const showProgramPage = (page) => {
    currentProgramPage = (page + totalProgramPages) % totalProgramPages;
    programSlides.forEach((slide, idx) => {
      const visible = Math.floor(idx / 2) === currentProgramPage;
      slide.classList.toggle('hidden', !visible);
      if (visible) {
        slide.classList.remove('animate-slide-in');
        void slide.offsetWidth;
        slide.classList.add('animate-slide-in');
      }
    });
  };

  document.getElementById('program-prev')?.addEventListener('click', () => showProgramPage(currentProgramPage - 1));
  document.getElementById('program-next')?.addEventListener('click', () => showProgramPage(currentProgramPage + 1));
  attachSwipe(programsTrack, () => showProgramPage(currentProgramPage + 1), () => showProgramPage(currentProgramPage - 1));

  // 4.5 Member Reviews Pagination (Arrows + Touch Swipe)
  const reviewsTrack = document.getElementById('reviews-track');
  const reviewSlides = Array.from(document.querySelectorAll('.review-slide'));
  const totalReviewPages = Math.ceil(reviewSlides.length / 2);
  let currentReviewPage = 0;

  const showReviewPage = (page) => {
    currentReviewPage = (page + totalReviewPages) % totalReviewPages;
    reviewSlides.forEach((slide, idx) => {
      const visible = Math.floor(idx / 2) === currentReviewPage;
      slide.classList.toggle('hidden', !visible);
      if (visible) {
        slide.classList.remove('animate-slide-in');
        void slide.offsetWidth;
        slide.classList.add('animate-slide-in');
      }
    });
  };

  document.getElementById('review-prev')?.addEventListener('click', () => showReviewPage(currentReviewPage - 1));
  document.getElementById('review-next')?.addEventListener('click', () => showReviewPage(currentReviewPage + 1));
  attachSwipe(reviewsTrack, () => showReviewPage(currentReviewPage + 1), () => showReviewPage(currentReviewPage - 1));

  // 5. Steps / Zone Accordion & Зал / SPA Switcher
  const bindAccordion = (container) => {
    if (!container) return;
    const btns = container.querySelectorAll('.faq-btn');
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const body = btn.nextElementSibling;
        const icon = btn.querySelector('svg');
        const expanded = btn.getAttribute('aria-expanded') === 'true';

        btns.forEach((other) => {
          other.setAttribute('aria-expanded', 'false');
          other.nextElementSibling.classList.add('hidden');
          other.querySelector('svg')?.classList.remove('rotate-45', 'text-gold');
        });

        if (!expanded) {
          btn.setAttribute('aria-expanded', 'true');
          body.classList.remove('hidden');
          icon?.classList.add('rotate-45', 'text-gold');
        }
      });
    });
  };

  const gymContent = document.getElementById('zone-content-gym');
  const spaContent = document.getElementById('zone-content-spa');
  bindAccordion(gymContent);
  bindAccordion(spaContent);

  const stepPreviewImg = document.getElementById('step-preview-img');
  const stepPreviewTitle = document.getElementById('step-preview-title');
  const stepPreviewDesc = document.getElementById('step-preview-desc');
  const stepsHeading = document.getElementById('steps-heading');
  const stepsSubheading = document.getElementById('steps-subheading');
  const stepViewBtns = document.querySelectorAll('.step-view-btn');

  const zoneMeta = {
    gym: {
      previewTitle: 'Силові та кардіо-зони',
      previewDesc: '2 400 м² простору з обладнанням Eleiko й Technogym без черг навіть у вечірні години.',
      heading: 'Як проходить ваш перший візит у KINETIC',
      subheading: 'Жодного нав\'язування — спершу спробуйте атмосферу, обладнання та зону відновлення.',
    },
    spa: {
      previewTitle: 'SPA-зона та відновлення',
      previewDesc: 'Фінська сауна 90°C, римський хамам, крижана купіль та релакс-бар уже у вартості абонемента.',
      heading: 'Зона відновлення та SPA після тренувань',
      subheading: 'Швидке зняття втоми, турбота про м\'язи та комфортний релакс без доплат у PRO-тарифах.',
    },
  };

  const selectZone = (zone) => {
    const activeBtn = Array.from(stepViewBtns).find((b) => (b.dataset.zone || 'gym') === zone);
    stepViewBtns.forEach((b) => {
      const isActive = b === activeBtn;
      b.classList.toggle('bg-festive', isActive);
      b.classList.toggle('text-white', isActive);
      b.classList.toggle('text-snow/80', !isActive);
    });

    if (stepPreviewImg && activeBtn?.dataset.img) {
      stepPreviewImg.src = activeBtn.dataset.img;
    }

    const meta = zoneMeta[zone];
    if (meta) {
      if (stepPreviewTitle) stepPreviewTitle.textContent = meta.previewTitle;
      if (stepPreviewDesc) stepPreviewDesc.textContent = meta.previewDesc;
      if (stepsHeading) stepsHeading.textContent = meta.heading;
      if (stepsSubheading) stepsSubheading.textContent = meta.subheading;
    }

    gymContent?.classList.toggle('hidden', zone !== 'gym');
    spaContent?.classList.toggle('hidden', zone !== 'spa');

    // Keep first item open in the active zone for consistent height
    const activeContainer = zone === 'spa' ? spaContent : gymContent;
    if (activeContainer) {
      activeContainer.classList.remove('animate-slide-in');
      void activeContainer.offsetWidth;
      activeContainer.classList.add('animate-slide-in');
    }
    activeContainer?.querySelectorAll('.faq-btn').forEach((b, idx) => {
      const open = idx === 0;
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      b.nextElementSibling?.classList.toggle('hidden', !open);
      b.querySelector('svg')?.classList.toggle('rotate-45', open);
      b.querySelector('svg')?.classList.toggle('text-gold', open);
    });
  };

  stepViewBtns.forEach((btn) => {
    btn.addEventListener('click', () => selectZone(btn.dataset.zone || 'gym'));
  });

  // Auto-select zone when clicking Hero zone cards (e.g. "Сауна та відпочинок" -> SPA)
  document.querySelectorAll('[data-select-zone]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      selectZone(trigger.dataset.selectZone);
    });
  });

  // 6. Smart Contextual Booking Modal with Optimistic Confirmation
  const modal = document.getElementById('booking-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalCard = document.getElementById('modal-card');
  const modalEyebrow = document.getElementById('modal-eyebrow');
  const modalTitle = document.getElementById('modal-title');
  const modalDynamicArea = document.getElementById('modal-dynamic-area');
  const modalSubmitBtn = document.getElementById('modal-submit-btn');
  const bookingSubject = document.getElementById('booking-subject');
  const bookingExtra = document.getElementById('booking-extra');
  const bookingForm = document.getElementById('booking-form');
  const bookingSuccess = document.getElementById('booking-success');
  const bookingSummary = document.getElementById('booking-summary');
  const closeModalBtn = document.getElementById('modal-close');

  const modalConfigs = {
    group: {
      eyebrow: 'Групове тренування · Перший візит 1 ₴',
      label: 'Оберіть напрямок і час (перше заняття — 1 ₴)',
      submit: 'Записатися за 1 ₴',
      options: [
        'Пн / Ср / Пт · 18:30 — Пробне 1 ₴',
        'Вт / Чт · 08:00 — Пробне 1 ₴',
        'Сб · 11:00 — Пробне 1 ₴',
      ],
    },
    coach: {
      eyebrow: 'Персональний коучинг · Консультація 0 ₴',
      label: 'Оберіть тренера (знайомство та план — 0 ₴)',
      submit: 'Обрати тренера (0 ₴)',
      options: [
        'Артем Бондар · Сила і форма (ввідне 0 ₴)',
        'Катерина Савчук · Функціонал і кор (ввідне 0 ₴)',
        'Іван Кравчук · Бокс і витривалість (ввідне 0 ₴)',
      ],
    },
    plan: {
      eyebrow: 'Оформлення абонемента · Знижка -25%',
      label: 'Оберіть формат старту (бронь без передоплати)',
      submit: 'Забронювати тариф (0 ₴ зараз)',
      options: [
        'Старт сьогодні · Активація 0 ₴',
        'З 2 січня · Фіксація ціни -25% безкоштовно',
        'Подарунковий сертифікат · Оформлення 0 ₴',
      ],
    },
    trial: {
      eyebrow: 'Пробний візит у KINETIC',
      label: 'Оберіть формат пробного заняття та вартість',
      submit: 'Забронювати пробне',
      options: [
        'Тренажерний зал (з тренером) · 0 ₴',
        'Групове заняття або бокс · 1 ₴',
        'Повний день: Зал + Сауна та хамам · 199 ₴',
      ],
    },
  };

  const renderModalOptions = (type) => {
    const cfg = modalConfigs[type] || modalConfigs.trial;
    if (modalEyebrow) modalEyebrow.textContent = cfg.eyebrow;
    if (modalSubmitBtn) modalSubmitBtn.textContent = cfg.submit;
    if (!modalDynamicArea) return;

    bookingExtra.value = cfg.options[0];
    modalDynamicArea.innerHTML = `
      <p class="text-xs font-semibold uppercase tracking-wider text-black/70">${cfg.label}</p>
      <div class="grid grid-cols-1 gap-2">
        ${cfg.options
          .map(
            (opt, idx) => `
          <button type="button" data-modal-opt="${opt}" class="modal-opt-btn text-left px-3.5 py-2.5 min-h-[42px] rounded-xl border text-xs sm:text-sm font-medium transition-colors duration-150 ease-out ${
            idx === 0
              ? 'bg-obsidian text-snow border-obsidian'
              : 'bg-white text-obsidian border-black/15 hover:border-obsidian'
          }">
            ${opt}
          </button>`
          )
          .join('')}
      </div>
    `;

    modalDynamicArea.querySelectorAll('.modal-opt-btn').forEach((optBtn) => {
      optBtn.addEventListener('click', () => {
        bookingExtra.value = optBtn.dataset.modalOpt;
        modalDynamicArea.querySelectorAll('.modal-opt-btn').forEach((b) => {
          const active = b === optBtn;
          b.classList.toggle('bg-obsidian', active);
          b.classList.toggle('text-snow', active);
          b.classList.toggle('border-obsidian', active);
          b.classList.toggle('bg-white', !active);
          b.classList.toggle('text-obsidian', !active);
          b.classList.toggle('border-black/15', !active);
        });
      });
    });
  };

  const openModal = (subject, type = 'trial') => {
    bookingSubject.value = subject || 'Пробний візит';
    modalTitle.textContent = subject || 'Запис у KINETIC';
    renderModalOptions(type);
    bookingForm.classList.remove('hidden');
    bookingSuccess.classList.add('hidden');

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    requestAnimationFrame(() => {
      modalBackdrop.classList.remove('opacity-0');
      modalCard.classList.remove('scale-95', 'opacity-0');
    });
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modalBackdrop.classList.add('opacity-0');
    modalCard.classList.add('scale-95', 'opacity-0');
    setTimeout(() => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.style.overflow = '';
    }, 200);
  };

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const subject = btn.dataset.openModal;
      const type = btn.dataset.modalType || (subject.includes('картки') ? 'plan' : 'trial');
      openModal(subject, type);
    });
  });

  closeModalBtn?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
  });

  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('user-name').value.trim();
    const phone = document.getElementById('user-phone').value.trim();
    const subject = bookingSubject.value;
    const extra = bookingExtra.value;
    const passCode = `KNT-${Math.floor(1000 + Math.random() * 9000)}`;

    bookingForm.classList.add('hidden');
    bookingSuccess.classList.remove('hidden');
    bookingSuccess.classList.add('animate-slide-in');
    bookingSuccess.querySelector('h4').textContent = `Заявку прийнято · ${passCode}`;
    bookingSummary.textContent = `${name}, ваш запис на «${subject}» (${extra}) для ${phone} підтверджено.`;
    bookingForm.reset();
  });

  // 7. Scroll-Reveal Animations (IntersectionObserver)
  const revealTargets = document.querySelectorAll(
    'section, #hero-zones > a, .plan-card, #programs-track > article, #reviews-track > article, footer > div'
  );
  revealTargets.forEach((el, idx) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(idx % 4) * 55}ms`;
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  // 8. Lightweight New Year Snowfall Overlay (respects reduced motion & mobile FPS)
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion) {
    const snowCanvas = document.createElement('canvas');
    snowCanvas.setAttribute('aria-hidden', 'true');
    snowCanvas.style.cssText =
      'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:40;';
    document.body.appendChild(snowCanvas);

    const ctx = snowCanvas.getContext('2d');
    const isMobile = window.innerWidth < 640;
    const flakeCount = isMobile ? 22 : 45;
    let width = (snowCanvas.width = window.innerWidth);
    let height = (snowCanvas.height = window.innerHeight);

    const flakes = Array.from({ length: flakeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.2 + Math.random() * 2.2,
      vy: 0.45 + Math.random() * 0.85,
      vx: (Math.random() - 0.5) * 0.35,
      alpha: 0.22 + Math.random() * 0.35,
    }));

    window.addEventListener('resize', () => {
      width = snowCanvas.width = window.innerWidth;
      height = snowCanvas.height = window.innerHeight;
    });

    const tickSnow = () => {
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        f.y += f.vy;
        f.x += f.vx;
        if (f.y > height + 4) {
          f.y = -4;
          f.x = Math.random() * width;
        }
        if (f.x > width + 4) f.x = -4;
        if (f.x < -4) f.x = width + 4;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
        ctx.fill();
      }
      requestAnimationFrame(tickSnow);
    };
    requestAnimationFrame(tickSnow);
  }

  // 9. 3D Tilt + Cursor Spotlight for the 3 Hero Zone Cards
  if (!reducedMotion && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.zone-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rx = ((y / rect.height) - 0.5) * -8;
        const ry = ((x / rect.width) - 0.5) * 8;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);
        card.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(1.03)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }
});
