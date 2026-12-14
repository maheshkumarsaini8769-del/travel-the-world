/**
 * Travel The World - Advanced Next-Gen Experience Suite
 * Features:
 * 1. Ketut AI Concierge - Balinese Smart Travel Assistant with domain knowledge in ₹ INR
 * 2. Theme-Adaptive Festive Particle Engine (Diwali embers, Holi gulal, Xmas snow, Monsoon mist)
 * 3. 3D Card Perspective Tilt & Dynamic Specular Light Glare
 * 4. Interactive 360° Landmark Panoramic Tour Experience
 * 5. Interactive Bali Island Region Route & Travel Time Explorer
 * 6. Live Currency & Trip Budget Calculator (₹ INR <-> IDR)
 */

(function () {
  'use strict';

  /* ==========================================================================
     2. THEME-ADAPTIVE FESTIVE PARTICLE CANVAS ENGINE
     ========================================================================== */

  function initFestiveParticles() {
    const settings = window.TravelStore ? window.TravelStore.getSettings() : {};
    if (settings.festiveParticlesEnabled === false) return;

    let canvas = document.getElementById('festiveParticleCanvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'festiveParticleCanvas';
      canvas.className = 'festive-particle-canvas';
      document.body.appendChild(canvas);
    }

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let particles = [];
    const MAX_PARTICLES = window.innerWidth < 768 ? 28 : 55;

    function getParticleThemeConfig() {
      const activeTheme = document.body.getAttribute('data-active-theme') || (settings.activeTheme || 'normal');

      if (activeTheme === 'diwali') {
        return {
          type: 'ember',
          colors: ['rgba(251, 191, 36, ', 'rgba(245, 158, 11, ', 'rgba(254, 240, 138, '],
          speedY: -0.6,
          sway: 0.5,
          glow: true,
          radiusMin: 1.5,
          radiusMax: 3.5
        };
      } else if (activeTheme === 'holi') {
        return {
          type: 'powder',
          colors: ['rgba(236, 72, 153, ', 'rgba(6, 182, 212, ', 'rgba(251, 191, 36, ', 'rgba(168, 85, 247, '],
          speedY: 0.4,
          sway: 0.8,
          glow: false,
          radiusMin: 2,
          radiusMax: 4.5
        };
      } else if (activeTheme === 'newyear') {
        return {
          type: 'snow',
          colors: ['rgba(255, 255, 255, ', 'rgba(224, 242, 254, ', 'rgba(254, 240, 138, '],
          speedY: 0.8,
          sway: 0.4,
          glow: true,
          radiusMin: 1.5,
          radiusMax: 3.2
        };
      } else if (activeTheme === 'monsoon') {
        return {
          type: 'rain',
          colors: ['rgba(56, 189, 248, ', 'rgba(45, 212, 191, '],
          speedY: 2.2,
          sway: 0.2,
          glow: false,
          radiusMin: 1,
          radiusMax: 2.2
        };
      } else {
        // Classic Bali
        return {
          type: 'ocean',
          colors: ['rgba(56, 189, 248, ', 'rgba(255, 255, 255, '],
          speedY: -0.3,
          sway: 0.3,
          glow: false,
          radiusMin: 1,
          radiusMax: 2.5
        };
      }
    }

    let config = getParticleThemeConfig();

    function createParticle() {
      const colorBase = config.colors[Math.floor(Math.random() * config.colors.length)];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: config.radiusMin + Math.random() * (config.radiusMax - config.radiusMin),
        color: colorBase,
        alpha: 0.2 + Math.random() * 0.6,
        alphaSpeed: (Math.random() - 0.5) * 0.015,
        vx: (Math.random() - 0.5) * config.sway,
        vy: config.speedY * (0.6 + Math.random() * 0.8),
        angle: Math.random() * Math.PI * 2
      };
    }

    function initParticles() {
      particles = [];
      config = getParticleThemeConfig();
      for (let i = 0; i < MAX_PARTICLES; i++) {
        particles.push(createParticle());
      }
    }

    initParticles();

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    });

    window.addEventListener('ttw:store-updated', () => {
      config = getParticleThemeConfig();
    });

    let animFrame = null;
    function renderParticles() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.x += p.vx + Math.sin(p.angle) * 0.3;
        p.y += p.vy;
        p.angle += 0.02;
        p.alpha += p.alphaSpeed;

        if (p.alpha <= 0.1 || p.alpha >= 0.85) {
          p.alphaSpeed = -p.alphaSpeed;
        }

        // Screen boundary wraparound
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        if (config.type === 'rain') {
          ctx.strokeStyle = p.color + p.alpha + ')';
          ctx.lineWidth = p.r * 0.8;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - 2, p.y + 10);
          ctx.stroke();
        } else {
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.color + p.alpha + ')';
          if (config.glow) {
            ctx.shadowBlur = 8;
            ctx.shadowColor = p.color + '0.6)';
          } else {
            ctx.shadowBlur = 0;
          }
          ctx.fill();
        }
      }

      animFrame = requestAnimationFrame(renderParticles);
    }

    renderParticles();
  }

  /* ==========================================================================
     3. 3D CARD PERSPECTIVE TILT & DYNAMIC SPECULAR LIGHT SHEEN
     ========================================================================== */

  function init3DCardTilt() {
    const settings = window.TravelStore ? window.TravelStore.getSettings() : {};
    if (settings.cardTiltPhysicsEnabled === false) return;

    // Apply to location cards and package cards
    const cards = document.querySelectorAll('.location-card, .package-card, .hero-quick-finder-card');

    cards.forEach(card => {
      if (card.getAttribute('data-tilt-ready')) return;
      card.setAttribute('data-tilt-ready', 'true');

      let bounds = null;

      card.addEventListener('mouseenter', () => {
        bounds = card.getBoundingClientRect();
      });

      card.addEventListener('mousemove', (e) => {
        if (!bounds) bounds = card.getBoundingClientRect();
        const mouseX = e.clientX - bounds.left;
        const mouseY = e.clientY - bounds.top;

        const centerX = bounds.width / 2;
        const centerY = bounds.height / 2;

        const rotateX = ((mouseY - centerY) / centerY) * -7;
        const rotateY = ((mouseX - centerX) / centerX) * 7;

        card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        bounds = null;
      });
    });
  }

  /* ==========================================================================
     4. INTERACTIVE 360° LANDMARK PANORAMIC PREVIEWER MODAL
     ========================================================================== */

  const PANORAMA_DATA = {
    uluwatu: {
      title: 'Uluwatu Cliff & Temple Ocean Panorama',
      img: 'assets/images/featured-uluwatu.jpg',
      tag: 'Cliff Sanctuary • 70m Altitude',
      price: '₹850',
      desc: 'Pan 360° across the dramatic cliff edge where the Indian Ocean crashes on ancient limestone sanctuaries.'
    },
    tanahLot: {
      title: 'Tanah Lot Offshore Sacred Sea Shrine',
      img: 'assets/images/featured-tanah-lot.jpg',
      tag: 'Offshore Coral Islet • Sunset Vista',
      price: '₹1,200',
      desc: 'Witness the iconic sea temple surrounded by crashing ocean tide and sacred snake blessings.'
    },
    mountBatur: {
      title: 'Mount Batur Sunrise Caldera Panorama',
      img: 'assets/images/mount-batur.jpg',
      tag: 'Volcanic Peak • 1,717m Altitude',
      price: '₹3,400',
      desc: 'Stand above sea-of-clouds as dawn breaks over Mount Agung and Lake Batur.'
    },
    tegallalang: {
      title: 'Tegallalang Terraces & Jungle Canopy',
      img: 'assets/images/tegallalang.jpg',
      tag: 'UNESCO Subak • Emerald Ridges',
      price: '₹950',
      desc: 'Step into ancient stepped emerald paddies and giant jungle swing panorama.'
    }
  };

  function initVirtual360Modal() {
    if (document.getElementById('virtual360Modal')) return;

    const modal = document.createElement('div');
    modal.id = 'virtual360Modal';
    modal.className = 'virtual-360-modal-backdrop';
    modal.innerHTML = `
      <div class="virtual-360-box">
        <div class="virtual-360-header">
          <div>
            <span class="v360-badge"> 360° VIRTUAL PANORAMA</span>
            <h3 id="v360Title" style="color: #ffffff; font-size: 1.35rem; margin-top: 0.2rem;">Uluwatu Cliff & Ocean Panorama</h3>
          </div>
          <button class="v360-close-btn" id="v360CloseBtn" aria-label="Close virtual tour">&times;</button>
        </div>

        <!-- Panorama Stage (Drag to Pan 360) -->
        <div class="virtual-360-viewport" id="v360Viewport">
          <img id="v360Image" src="assets/images/featured-uluwatu.jpg" alt="360 Landmark Panorama" class="v360-img">
          
          <div class="v360-hud-overlay">
            <div class="v360-compass">
              <span class="compass-pointer"></span>
              <span id="v360CompassHeading">240° SW</span>
            </div>
            <div class="v360-drag-hint">
              <span><svg class="ui-icon" viewBox="0 0 24 24"><path d="m18 8 4 4-4 4M6 8l-4 4 4 4M2 12h20"/></svg> Drag mouse or swipe to pan 360° panorama</span>
            </div>
          </div>
        </div>

        <!-- Tabs & Controls Bar -->
        <div class="virtual-360-footer">
          <div class="v360-tabs">
            <button class="v360-tab-btn active" data-landmark="uluwatu"> Uluwatu Cliff</button>
            <button class="v360-tab-btn" data-landmark="tanahLot"> Tanah Lot</button>
            <button class="v360-tab-btn" data-landmark="mountBatur"> Mount Batur</button>
            <button class="v360-tab-btn" data-landmark="tegallalang"> Tegallalang</button>
          </div>

          <div class="v360-footer-cta">
            <span id="v360PriceTag" class="v360-price">₹850 / person</span>
            <button class="btn btn-dark-pill" id="v360BookBtn" style="background: #ffffff; color: #0f172a; padding: 0.6rem 1.4rem;">
              <span>Book This Tour in ₹ &rarr;</span>
            </button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    // Panorama Dragging Physics
    const viewport = document.getElementById('v360Viewport');
    const img = document.getElementById('v360Image');
    const compassHeading = document.getElementById('v360CompassHeading');
    const closeBtn = document.getElementById('v360CloseBtn');
    const titleEl = document.getElementById('v360Title');
    const priceEl = document.getElementById('v360PriceTag');
    const bookBtn = document.getElementById('v360BookBtn');
    const tabBtns = modal.querySelectorAll('.v360-tab-btn');

    let isPanning = false;
    let startX = 0;
    let currentOffset = -15; // percentage pan

    viewport.addEventListener('mousedown', (e) => {
      isPanning = true;
      startX = e.clientX;
      viewport.classList.add('grabbing');
    });

    window.addEventListener('mouseup', () => {
      if (isPanning) {
        isPanning = false;
        viewport.classList.remove('grabbing');
      }
    });

    viewport.addEventListener('mousemove', (e) => {
      if (!isPanning) return;
      const deltaX = (e.clientX - startX) * 0.08;
      startX = e.clientX;
      currentOffset = Math.max(-50, Math.min(20, currentOffset + deltaX));
      img.style.transform = `scale(1.25) translateX(${currentOffset}%)`;

      const degrees = Math.round(180 + (currentOffset * 3));
      if (compassHeading) compassHeading.textContent = `${degrees}° Bearing`;
    });

    // Touch support
    viewport.addEventListener('touchstart', (e) => {
      isPanning = true;
      startX = e.touches[0].clientX;
    }, { passive: true });

    viewport.addEventListener('touchmove', (e) => {
      if (!isPanning) return;
      const deltaX = (e.touches[0].clientX - startX) * 0.12;
      startX = e.touches[0].clientX;
      currentOffset = Math.max(-50, Math.min(20, currentOffset + deltaX));
      img.style.transform = `scale(1.25) translateX(${currentOffset}%)`;
    }, { passive: true });

    viewport.addEventListener('touchend', () => {
      isPanning = false;
    });

    // Switch Landmark
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const key = btn.getAttribute('data-landmark');
        const data = PANORAMA_DATA[key];
        if (data) {
          img.style.opacity = '0.3';
          setTimeout(() => {
            img.src = data.img;
            titleEl.textContent = data.title;
            priceEl.textContent = `${data.price} / person`;
            img.style.opacity = '1';
          }, 180);
        }
      });
    });

    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('active');
    });

    if (bookBtn) {
      bookBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        const activeTab = modal.querySelector('.v360-tab-btn.active');
        const key = activeTab ? activeTab.getAttribute('data-landmark') : 'uluwatu';
        const tourIdMap = {
          uluwatu: 'uluwatu',
          tanahLot: 'tanah-lot',
          mountBatur: 'mount-batur',
          tegallalang: 'tegallalang'
        };
        const targetId = tourIdMap[key] || 'uluwatu';

        // Trigger existing booking modal
        const bookingModal = document.getElementById('bookingModalBackdrop');
        if (bookingModal) {
          bookingModal.classList.add('active');
          const title = document.getElementById('modalTitle');
          if (title) title.textContent = `Reserve ${PANORAMA_DATA[key].title}`;
        }
      });
    }

    // Expose open helper
    window.openVirtual360Modal = function (landmarkKey = 'uluwatu') {
      modal.classList.add('active');
      const targetBtn = modal.querySelector(`.v360-tab-btn[data-landmark="${landmarkKey}"]`);
      if (targetBtn) targetBtn.click();
    };

    // Attach to Explore Section trigger button if present
    const exploreBtn = document.getElementById('btnOpenVirtualTour');
    if (exploreBtn) {
      exploreBtn.addEventListener('click', () => window.openVirtual360Modal('uluwatu'));
    }
  }

  /* ==========================================================================
     5. INTERACTIVE LIVE CURRENCY & BUDGET ESTIMATOR
     ========================================================================== */

  function initLiveBudgetEstimator() {
    const calcWrapper = document.getElementById('liveTripBudgetEstimator');
    if (!calcWrapper) return;

    const inrInput = document.getElementById('calcBudgetInr');
    const idrOutput = document.getElementById('calcBudgetIdr');
    const daysSlider = document.getElementById('calcTripDays');
    const daysLabel = document.getElementById('calcDaysLabel');
    const planBreakdown = document.getElementById('calcPlanBreakdown');

    function updateCalculations() {
      if (!inrInput) return;
      const budgetInr = Number(inrInput.value) || 25000;
      const days = daysSlider ? Number(daysSlider.value) : 4;

      if (daysLabel) daysLabel.textContent = `${days} Days`;

      // Forex Benchmark: 1 INR ≈ 190.5 IDR
      const idrTotal = Math.round(budgetInr * 190.5);
      if (idrOutput) {
        idrOutput.textContent = `≈ Rp ${idrTotal.toLocaleString('id-ID')} IDR`;
      }

      if (planBreakdown) {
        let tier = 'Comfort Backpacker & Boutique Villas';
        let packageRec = 'Uluwatu Temple (₹850) + Tanah Lot (₹1,200)';
        if (budgetInr >= 50000) {
          tier = 'Royal VIP & 5-Star Oceanfront Private Villa';
          packageRec = 'Mount Batur Sunrise VIP + Nusa Penida Yacht + Waterbom VIP';
        } else if (budgetInr >= 30000) {
          tier = 'Luxury Honeymoon & Deluxe Plunge Pool Resort';
          packageRec = 'Uluwatu Kecak + Mount Batur Sunrise + Tegallalang Swings';
        }

        const s = window.TravelStore ? window.TravelStore.getSettings() : null;
        const customHighlight = s && s.budgetCalcPlanHighlight;
        const customDesc = s && s.budgetCalcPlanDesc;

        planBreakdown.innerHTML = `
          <div id="budgetCalcPlanHighlight" style="font-size: 0.85rem; color: #38bdf8; font-weight: 700;">● ${customHighlight || tier}</div>
          <div style="font-size: 0.88rem; font-weight: 700; color: #f8fafc; margin-top: 0.25rem;">Recommended Tour Combo: ${packageRec}</div>
          <div id="budgetCalcPlanDesc" style="font-size: 0.8rem; color: #94a3b8; margin-top: 0.25rem;">${customDesc || 'Includes private AC transport, English driver, all entry passes & taxes.'}</div>
        `;
      }
    }

    if (inrInput) inrInput.addEventListener('input', updateCalculations);
    if (daysSlider) daysSlider.addEventListener('input', updateCalculations);
    updateCalculations();
  }

  // Helpers
  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function getCurrentTimeStr() {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  // Initialize clean interactive features once DOM is ready
  function bootAdvancedFeatures() {
    const oldKetut = document.getElementById('ketutAiWidget');
    if (oldKetut) oldKetut.remove();
    const oldDrawer = document.getElementById('ketutAiDrawer');
    if (oldDrawer) oldDrawer.remove();
    const oldCanvas = document.getElementById('festiveParticleCanvas');
    if (oldCanvas) oldCanvas.remove();

    init3DCardTilt();
    initVirtual360Modal();
    initLiveBudgetEstimator();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootAdvancedFeatures);
  } else {
    bootAdvancedFeatures();
  }

  // Re-check card tilt on dynamic updates
  window.addEventListener('ttw:store-updated', () => {
    setTimeout(init3DCardTilt, 200);
  });

})();
