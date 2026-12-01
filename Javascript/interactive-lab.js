// Shared interactive dialogs for portfolio pages.
const interactiveLabMarkup = `
  <dialog class="js-control-panel interactive-dialog" id="interactive-features" aria-labelledby="interactive-dialog-title">
    <div class="interactive-dialog-header">
      <div class="feature-summary-copy"><span class="feature-eyebrow">INTERACTIVE LAB <span aria-hidden="true">/</span> 01</span><h2 class="feature-summary-title" id="interactive-dialog-title">Explore interactive features</h2><span class="feature-summary-subtitle">Make this experience your own.</span></div>
      <button class="interactive-dialog-close" type="button" aria-label="Close interactive features" autofocus>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
      </button>
    </div>
    <div class="interactive-dialog-scroll">
      <div class="feature-panel-intro"><p class="controls-intro">Choose a category to customize the page or try an interactive message.</p><span class="feature-panel-badge"><span aria-hidden="true"></span> Ready to explore</span></div>
      <div class="feature-groups">
        <details class="feature-group">
          <summary><span>Page content</span><span class="feature-group-arrow" aria-hidden="true">+</span></summary>
          <div class="feature-list">
            <div class="feature-item"><div><strong>Change title</strong><p id="explain-title">Replace the current page heading with a welcome message.</p></div><button id="btnText" class="js-btn" type="button" aria-describedby="explain-title" aria-controls="main-title">Change title</button></div>
            <div class="feature-item"><div><strong>Typing effect</strong><p id="explain-type">Replay the typing animation on this page.</p></div><button id="btnType" class="js-btn" type="button" aria-describedby="explain-type">Play effect</button></div>
            <div class="feature-item"><div><strong>Services</strong><p id="explain-services">Hide or show the What I Do section above.</p></div><button id="btnHide" class="js-btn" type="button" aria-describedby="explain-services" aria-controls="servicesSection" aria-expanded="true">Hide services</button></div>
          </div>
        </details>
        <details class="feature-group">
          <summary><span>Appearance</span><span class="feature-group-arrow" aria-hidden="true">+</span></summary>
          <div class="feature-list">
            <div class="feature-item"><div><strong>Background</strong><p id="explain-bg">Switch to a solid background. Use Reset to restore it.</p></div><button id="btnBg" class="js-btn" type="button" aria-describedby="explain-bg">Change background</button></div>
            <div class="feature-item"><div><strong>Text color</strong><p id="explain-color">Change the main text colors to green. Use Reset to restore them.</p></div><button id="btnFontColor" class="js-btn" type="button" aria-describedby="explain-color">Change text color</button></div>
            <div class="feature-item"><div><strong>Light or dark mode</strong><p id="explain-theme">Switch the portfolio between light and dark themes.</p></div><button id="btnTheme" class="js-btn" type="button" aria-describedby="explain-theme">Switch theme</button></div>
            <div class="feature-item"><div><strong>Text size</strong><p id="explain-size">Increase or decrease the page text size.</p></div><div class="feature-size-buttons"><button id="btnSizeDown" class="js-btn" type="button" aria-label="Decrease text size" aria-describedby="explain-size">A−</button><button id="btnSizeUp" class="js-btn" type="button" aria-label="Increase text size" aria-describedby="explain-size">A+</button></div></div>
          </div>
        </details>
        <details class="feature-group">
          <summary><span>Interactive messages</span><span class="feature-group-arrow" aria-hidden="true">+</span></summary>
          <div class="feature-list">
            <div class="feature-item"><div><strong>Welcome message</strong><p id="explain-modal">Open a short message in a pop-up window.</p></div><button id="btnClick" class="js-btn" type="button" aria-describedby="explain-modal">Open message</button></div>
            <div class="feature-item"><div><strong>Personal greeting</strong><p id="explain-prompt">Enter your name to receive a greeting.</p></div><button id="btnPrompt" class="js-btn" type="button" aria-describedby="explain-prompt">Enter your name</button></div>
          </div>
        </details>
        <div class="feature-reset"><p id="explain-reset">Restore the original title, colors, theme, text size, and services section.</p><button id="btnReset" class="js-btn reset-btn" type="button" aria-describedby="explain-reset">Reset all changes</button></div>
      </div>

      <p id="clickMessage" class="feature-feedback" role="status" hidden></p>
    </div>
  </dialog>
  <dialog class="modal-overlay" id="customModalOverlay" aria-labelledby="modalTitle">
      <div class="custom-modal">
          <button class="custom-modal-close" type="button" aria-label="Close dialog">&times;</button>
          <div class="custom-modal-icon">✨</div>
          <h3 id="modalTitle">Modal Title</h3>
          <p id="modalText">Modal text goes here.</p>
          <input type="text" id="modalInput" aria-label="Your name" placeholder="Type your name..." autocomplete="off">
          <button class="custom-modal-btn" id="modalBtn">Action</button>
      </div>
  </dialog>
`;
document.body.insertAdjacentHTML('beforeend', interactiveLabMarkup);
