(function () {
  const FEE_MODAL_ID = "feeModal";
  const TRIGGER_SELECTOR =
    "#feeDetailsBtn, #mobileFeeDetailsBtn, #expFeeBtn, #regFeeBtn, #rmFeeDetailsBtn, [data-open-fee-modal]";

  const FEE_MODAL_HTML = `
  <!-- Fee Details Modal (Shared across the project) -->
  <div id="feeModal" class="modal">
    <div class="modal-content fee-modal-content">
      <button class="modal-close" aria-label="Close modal">&times;</button>

      <!-- MODAL HEADER -->
      <div class="fee-modal-header">
        <span class="fee-badge-top">GLX 2027 OFFICIAL PRICING</span>
        <h2 class="fee-title">REGISTRATION FEES</h2>
        <p class="fee-subtitle">Official registration particulars, competitive category entries, and all-inclusive championship packages.</p>
      </div>

      <!-- BOARD FEES HERO CARD -->
      <!-- <div class="fee-board-card">
        <div class="fee-board-badge">PARTICULARS</div>
        <div class="fee-board-content">
          <div class="fee-board-info">
            <h3>Board Fees</h3>
            <p>Official registration & board sanction fee per participant</p>
          </div>
          <div class="fee-board-price">
            <span class="price-currency">USD</span>
            <span class="price-value">$65</span>
          </div>
        </div>
      </div> -->

      <!-- TWO COLUMN LAYOUT: PACKAGES & CATEGORIES -->
      <div class="fee-columns">
        <!-- LEFT COLUMN: PACKAGES -->
        <div class="fee-column fee-column-packages">
          <div class="column-header">
            <h3>PACKAGES</h3>
            <span class="col-count-badge">3 PASSES</span>
          </div>

          <!-- ULTRA PASS -->
          <div class="fee-item package-item featured">
            <div class="package-top">
              <span class="package-pill ultra">ULTRA ACCESS</span>
              <div class="item-price">
                <span class="curr">USD</span>
                <span class="val">$550</span>
              </div>
            </div>
            <h4>GLX Ultra Pass</h4>
            <p class="package-desc">Ultimate championship experience with all-access pass privileges.</p>
          </div>

          <!-- LIMITED PASS -->
          <div class="fee-item package-item popular">
            <div class="package-top">
              <span class="package-pill limited">POPULAR</span>
              <div class="item-price">
                <span class="curr">USD</span>
                <span class="val">$450</span>
              </div>
            </div>
            <h4>GLX Limited Pass</h4>
            <p class="package-desc">Premier championship pass covering events and workshop access.</p>
          </div>

          <!-- BASIC PASS -->
          <div class="fee-item package-item">
            <div class="package-top">
              <span class="package-pill basic">STANDARD</span>
              <div class="item-price">
                <span class="curr">USD</span>
                <span class="val">$350</span>
              </div>
            </div>
            <h4>GLX Basic Pass</h4>
            <p class="package-desc">Essential championship entry pass for participants and dancers.</p>
          </div>
        </div>

        <!-- RIGHT COLUMN: EARLY BIRD & SECTION FEES -->
        <div class="fee-column fee-column-categories">
          <div class="column-header column-header--fees">
            <h3>REGISTRATION FEES</h3>
            <span class="fee-promo-pill">LIMITED-TIME EARLY BIRD DEALS!</span>
          </div>

          <div class="fee-tier-table-head" aria-hidden="true">
            <span>Registration Period &amp; Dates</span>
            <span class="tier-head-rate">Single Division</span>
            <span class="tier-head-rate">Additional Division</span>
          </div>

          <div class="fee-tier-list">
            <!-- SUPER EARLY BIRD -->
            <div class="fee-tier-card is-featured">
              <div class="tier-info">
                <div class="tier-title-row">
                  <h4>Super Early Bird</h4>
                  <span class="tier-badge tier-badge--best">Best Deal • Save 40%</span>
                </div>
                <div class="tier-dates">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                  </svg>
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
              <div class="tier-info">
                <div class="tier-title-row">
                  <h4>Early Bird – Phase 1</h4>
                  <span class="tier-badge tier-badge--p1">Save 30%</span>
                </div>
                <div class="tier-dates">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                  </svg>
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
              <div class="tier-info">
                <div class="tier-title-row">
                  <h4>Early Bird – Phase 2</h4>
                  <span class="tier-badge tier-badge--p2">Save 20%</span>
                </div>
                <div class="tier-dates">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                  </svg>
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
              <div class="tier-info">
                <div class="tier-title-row">
                  <h4>Regular Registration</h4>
                  <span class="tier-badge tier-badge--reg">Standard</span>
                </div>
                <div class="tier-dates">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                  </svg>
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

          <div class="fee-tier-callout">
            <span class="callout-icon" aria-hidden="true">⚡</span>
            <p>Lock in <strong>Super Early Bird</strong> rates by <strong>31 Jan 2027</strong> to save <strong>$40</strong> on your primary section and <strong>$20</strong> on each additional section.</p>
          </div>
        </div>
      </div>

      <!-- NOTES & CONTACT SECTION -->
      <div class="fee-notes">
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
          <div class="note-bullet">
            <span class="note-num">5</span>
            <p><strong>WhatsApp Support:</strong> Chat with coordinators on WhatsApp at <a href="https://wa.me/916363534161" target="_blank" rel="noopener noreferrer" class="fee-link">+91 636-353-4161</a></p>
          </div>
        </div>
      </div>
    </div>
  </div>`;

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

  function openFeeModal() {
    const modal = getOrMountFeeModal();
    if (modal) modal.classList.add("active");
  }

  function closeFeeModal() {
    const modal = document.getElementById(FEE_MODAL_ID);
    if (modal) modal.classList.remove("active");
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
    openFeeModal();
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
