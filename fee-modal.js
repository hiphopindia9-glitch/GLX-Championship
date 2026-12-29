(function () {
  const FEE_MODAL_ID = "feeModal";
  const TRIGGER_SELECTOR =
    "#feeDetailsBtn, #mobileFeeDetailsBtn, #expFeeBtn, #regFeeBtn, #rmFeeDetailsBtn, [data-open-fee-modal]";

  const CALENDAR_ICON = `
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="16" y1="2" x2="16" y2="6"></line>
      <line x1="8" y1="2" x2="8" y2="6"></line>
      <line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>`;

  const FEE_MODAL_HTML = `
  <!-- Fee Details Modal (Shared across the project) -->
  <div id="feeModal" class="modal fee-modal" role="dialog" aria-modal="true" aria-labelledby="feeModalTitle">
    <div class="modal-content fee-modal-content">

      <!-- STICKY MODAL HEADER -->
      <div class="fee-modal-header">
        <button type="button" class="modal-close" aria-label="Close modal">&times;</button>
        <div class="fee-header-copy">
          <span class="fee-badge-top">GLX 2027 OFFICIAL PRICING</span>
          <h2 class="fee-title" id="feeModalTitle">REGISTRATION FEES</h2>
          <p class="fee-subtitle">Official registration particulars, competitive category entries, and all-inclusive championship packages.</p>
        </div>
      </div>

      <!-- SCROLLABLE BODY -->
      <div class="fee-modal-body">

        <!-- PACKAGES SHOWCASE (3-COLUMN BENTO) -->
        <section class="fee-section fee-section-packages">
          <div class="fee-section-head fee-section-head--packages">
            <div>
              <h3>FULL TOUR PACKAGE OPTIONS – PER PERSON</h3>
              <p class="fee-section-tagline">REGISTER, STAY AND CELEBRATE</p>
            </div>
            <span class="col-count-badge">3 PASSES</span>
          </div>

          <div class="fee-packages-row">
            <!-- GLX MAX-PASS -->
            <article class="package-item featured">
              <div class="package-head">
                <div class="package-top">
                  <span class="package-pill ultra">ULTRA ACCESS</span>
                </div>
                <h4>GLX MAX-PASS</h4>
                <div class="item-price">
                  <span class="curr">USD</span>
                  <span class="val">$600</span>
                </div>
              </div>

              <div class="package-groups">
                <div class="package-group">
                  <span class="package-group-label">REGISTRATION</span>
                  <ul class="package-list">
                    <li>Championship Crew</li>
                  </ul>
                </div>

                <div class="package-group">
                  <span class="package-group-label">INCLUDES</span>
                  <ul class="package-list">
                    <li>GLX T-shirt</li>
                    <li>All credentials</li>
                    <li>Certificate</li>
                    <li>Cruise Night</li>
                    <li>Souvenir</li>
                    <li>After Party</li>
                  </ul>
                </div>

                <div class="package-group package-group--stay">
                  <span class="package-group-label">STAY: 6–12 JUL</span>
                  <ul class="package-list">
                    <li>5-Star Hotel</li>
                    <li>Breakfast</li>
                    <li>Airport Pick-up &amp; Drop</li>
                    <li>Hotel-to-Venue Drop</li>
                  </ul>
                </div>
              </div>
            </article>

            <!-- GLX ULT-PASS -->
            <article class="package-item popular">
              <div class="package-head">
                <div class="package-top">
                  <span class="package-pill limited">POPULAR</span>
                </div>
                <h4>GLX ULT-PASS</h4>
                <div class="item-price">
                  <span class="curr">USD</span>
                  <span class="val">$520</span>
                </div>
              </div>

              <div class="package-groups">
                <div class="package-group">
                  <span class="package-group-label">REGISTRATION</span>
                  <ul class="package-list">
                    <li>Championship Crew</li>
                  </ul>
                </div>

                <div class="package-group">
                  <span class="package-group-label">INCLUDES</span>
                  <ul class="package-list">
                    <li>GLX T-shirt</li>
                    <li>All credentials</li>
                    <li>Certificate</li>
                    <li>Cruise Night</li>
                    <li>After Party</li>
                  </ul>
                </div>

                <div class="package-group package-group--stay">
                  <span class="package-group-label">STAY: 6–12 JUL</span>
                  <ul class="package-list">
                    <li>4-Star Rooms</li>
                    <li>Breakfast Pass</li>
                    <li>Airport Pick-up &amp; Drop</li>
                  </ul>
                </div>
              </div>
            </article>

            <!-- GLX BAS-PASS -->
            <article class="package-item standard">
              <div class="package-head">
                <div class="package-top">
                  <span class="package-pill basic">STANDARD</span>
                </div>
                <h4>GLX BAS-PASS</h4>
                <div class="item-price">
                  <span class="curr">USD</span>
                  <span class="val">$420</span>
                </div>
              </div>

              <div class="package-groups">
                <div class="package-group">
                  <span class="package-group-label">REGISTRATION</span>
                  <ul class="package-list">
                    <li>Championship Crew</li>
                  </ul>
                </div>

                <div class="package-group">
                  <span class="package-group-label">INCLUDES</span>
                  <ul class="package-list">
                    <li>GLX T-shirt</li>
                    <li>All Credentials</li>
                    <li>Certificate</li>
                  </ul>
                </div>

                <div class="package-group package-group--stay">
                  <span class="package-group-label">STAY: 6–12 JUL</span>
                  <ul class="package-list">
                    <li>3-Star Rooms</li>
                    <li>Group-Stay Properties</li>
                    <li>Bunk Beds</li>
                  </ul>
                </div>
              </div>
            </article>
          </div>
        </section>

        <!-- REGISTRATION FEES TIMELINE -->
        <section class="fee-section fee-section-tiers">
          <div class="fee-section-head fee-section-head--fees">
            <h3>REGISTRATION FEES</h3>
            <span class="fee-promo-pill">LIMITED-TIME EARLY BIRD DEALS!</span>
          </div>

          <div class="fee-tier-panel">
            <div class="fee-tier-table-head" aria-hidden="true">
              <span>Registration Period &amp; Dates</span>
              <span class="tier-head-rate">Single Division</span>
              <span class="tier-head-rate">Additional Division</span>
            </div>

            <div class="fee-tier-list">
              <!-- SUPER EARLY BIRD -->
              <div class="fee-tier-card is-featured">
                <span class="tier-dot" aria-hidden="true"></span>
                <div class="tier-info">
                  <div class="tier-title-row">
                    <h4>Super Early Bird</h4>
                    <span class="tier-badge tier-badge--best">Best Deal • Save 40%</span>
                  </div>
                  <div class="tier-dates">
                    ${CALENDAR_ICON}
                    <span>15 Dec 2026 – 31 Jan 2027</span>
                  </div>
                </div>
                <div class="tier-rates">
                  <div class="tier-rate-box primary">
                    <span class="tier-rate-label">One Crew/Team</span>
                    <span class="tier-rate-price">$60</span>
                  </div>
                  <div class="tier-rate-box additional">
                    <span class="tier-rate-label">Add'l Section</span>
                    <span class="tier-rate-price">$30</span>
                  </div>
                </div>
              </div>

              <!-- EARLY BIRD PHASE 1 -->
              <div class="fee-tier-card is-phase1">
                <span class="tier-dot" aria-hidden="true"></span>
                <div class="tier-info">
                  <div class="tier-title-row">
                    <h4>Early Bird – Phase 1</h4>
                    <span class="tier-badge tier-badge--p1">Save 30%</span>
                  </div>
                  <div class="tier-dates">
                    ${CALENDAR_ICON}
                    <span>1 Feb – 15 Mar 2027</span>
                  </div>
                </div>
                <div class="tier-rates">
                  <div class="tier-rate-box primary">
                    <span class="tier-rate-label">One Crew/Team</span>
                    <span class="tier-rate-price">$70</span>
                  </div>
                  <div class="tier-rate-box additional">
                    <span class="tier-rate-label">Add'l Section</span>
                    <span class="tier-rate-price">$35</span>
                  </div>
                </div>
              </div>

              <!-- EARLY BIRD PHASE 2 -->
              <div class="fee-tier-card is-phase2">
                <span class="tier-dot" aria-hidden="true"></span>
                <div class="tier-info">
                  <div class="tier-title-row">
                    <h4>Early Bird – Phase 2</h4>
                    <span class="tier-badge tier-badge--p2">Save 20%</span>
                  </div>
                  <div class="tier-dates">
                    ${CALENDAR_ICON}
                    <span>16 Mar – 30 Apr 2027</span>
                  </div>
                </div>
                <div class="tier-rates">
                  <div class="tier-rate-box primary">
                    <span class="tier-rate-label">One Crew/Team</span>
                    <span class="tier-rate-price">$80</span>
                  </div>
                  <div class="tier-rate-box additional">
                    <span class="tier-rate-label">Add'l Section</span>
                    <span class="tier-rate-price">$40</span>
                  </div>
                </div>
              </div>

              <!-- REGULAR REGISTRATION -->
              <div class="fee-tier-card is-regular">
                <span class="tier-dot" aria-hidden="true"></span>
                <div class="tier-info">
                  <div class="tier-title-row">
                    <h4>Regular Registration</h4>
                    <span class="tier-badge tier-badge--reg">Standard</span>
                  </div>
                  <div class="tier-dates">
                    ${CALENDAR_ICON}
                    <span>1 May – 15 Jun 2027</span>
                  </div>
                </div>
                <div class="tier-rates">
                  <div class="tier-rate-box primary">
                    <span class="tier-rate-label">One Crew/Team</span>
                    <span class="tier-rate-price">$100</span>
                  </div>
                  <div class="tier-rate-box additional">
                    <span class="tier-rate-label">Add'l Section</span>
                    <span class="tier-rate-price">$50</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="fee-tier-callout">
            <span class="callout-icon" aria-hidden="true">⚡</span>
            <p>Lock in <strong>Super Early Bird</strong> rates by <strong>31 Jan 2027</strong> to save <strong>$40</strong> on your primary section and <strong>$20</strong> on each additional section.</p>
          </div>
        </section>

        <!-- PLEASE NOTE FOOTER -->
        <section class="fee-notes">
          <div class="fee-notes-header">
            <h3>PLEASE NOTE</h3>
            <span class="fee-notes-badge">Important Details</span>
          </div>
          <div class="fee-notes-grid">
            <div class="note-bullet">
              <span class="note-num">1</span>
              <p><strong>Important:</strong> All offers and packages are subject to Terms and Conditions applied.</p>
            </div>
            <div class="note-bullet">
              <span class="note-num">2</span>
              <p><strong>Per Person Charges:</strong> All listed fees, categories and pass rates are per person charges.</p>
            </div>
            <div class="note-bullet">
              <span class="note-num">3</span>
              <p><strong>Invoice on Application:</strong> Submit your registration application; an invoice will be generated and sent for payment.</p>
            </div>
            <div class="note-bullet">
              <span class="note-num">4</span>
              <p><strong>Email Queries:</strong> For inquiries and details, email us at <a href="mailto:team@glxchampionship.com" class="fee-link">team@glxchampionship.com</a></p>
            </div>
            <div class="note-bullet note-bullet--wide">
              <span class="note-num">5</span>
              <p><strong>WhatsApp Support:</strong> Chat with coordinators on WhatsApp at <a href="https://wa.me/916363534161" target="_blank" rel="noopener noreferrer" class="fee-link">+91 636-353-4161</a></p>
            </div>
          </div>
        </section>

      </div>
    </div>
  </div>`;

  let lastTrigger = null;

  function getOrMountFeeModal() {
    let modal = document.getElementById(FEE_MODAL_ID);
    if (!modal && document.body) {
      document.body.insertAdjacentHTML("beforeend", FEE_MODAL_HTML);
      modal = document.getElementById(FEE_MODAL_ID);
    }
    return modal;
  }

  function closeMobileMenuIfOpen() {
    const mobileMenu = document.getElementById("mobileMenu");
    const mobileMenuToggle = document.getElementById("mobileMenuToggle");
    if (mobileMenu) mobileMenu.classList.remove("active");
    if (mobileMenuToggle) mobileMenuToggle.classList.remove("active");
    document.body.classList.remove("menu-open");
  }

  function openFeeModal(triggerEl) {
    const modal = getOrMountFeeModal();
    if (!modal) return;
    lastTrigger = triggerEl || document.activeElement;
    modal.classList.add("active");
    document.body.classList.add("fee-modal-open");

    const closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) {
      setTimeout(() => closeBtn.focus({ preventScroll: true }), 50);
    }
  }

  function closeFeeModal() {
    const modal = document.getElementById(FEE_MODAL_ID);
    if (!modal) return;
    modal.classList.remove("active");
    document.body.classList.remove("fee-modal-open");

    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus({ preventScroll: true });
      lastTrigger = null;
    }
  }

  function init() {
    const modal = getOrMountFeeModal();
    if (!modal) return;

    const closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", closeFeeModal);
    }

    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeFeeModal();
    });
  }

  document.addEventListener("click", function (e) {
    const trigger = e.target.closest(TRIGGER_SELECTOR);
    if (!trigger) return;

    if (trigger.tagName === "A") {
      e.preventDefault();
    }
    if (trigger.id === "mobileFeeDetailsBtn") {
      closeMobileMenuIfOpen();
    }
    openFeeModal(trigger);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      const modal = document.getElementById(FEE_MODAL_ID);
      if (modal && modal.classList.contains("active")) {
        closeFeeModal();
      }
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.openFeeModal = openFeeModal;
  window.closeFeeModal = closeFeeModal;
})();
