document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registration-form');
  const whatsappBtn = document.getElementById('whatsapp-btn');
  
  // Fake tracking function for demonstration
  const trackEvent = (eventName, params = {}) => {
    console.log(`[Tracking] Event: ${eventName}`, params);
    // If gtag was installed:
    // if (typeof gtag === 'function') gtag('event', eventName, params);
  };
  
  // Track page view based on path
  const path = window.location.pathname;
  if (path.includes('/merci')) {
    trackEvent('thank_you_page_view');
  } else {
    trackEvent('page_view_challenge');
  }

  // Handle URL parameters for UTMs
  const getUTMs = () => {
    const urlParams = new URLSearchParams(window.location.search);
    return {
      utm_source: urlParams.get('utm_source'),
      utm_medium: urlParams.get('utm_medium'),
      utm_campaign: urlParams.get('utm_campaign'),
      utm_content: urlParams.get('utm_content'),
      utm_term: urlParams.get('utm_term'),
    };
  };

  // Track Hero CTA clicks
  const heroCta = document.querySelector('.hero .btn-primary');
  if (heroCta) {
    heroCta.addEventListener('click', () => {
      trackEvent('cta_hero_click');
    });
  }

  // Track form start
  if (form) {
    let formStarted = false;
    form.addEventListener('input', () => {
      if (!formStarted) {
        formStarted = true;
        trackEvent('form_start');
      }
    });

    // Form Submission
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());
      const utms = getUTMs();
      
      // Basic validation
      if (!data.full_name || !data.phone || !data.email || !data.consent) {
        trackEvent('form_submit_error', { error: 'missing_fields' });
        alert('Veuillez remplir tous les champs obligatoires et accepter les conditions.');
        return;
      }

      const payload = {
        ...data,
        ...utms,
        created_at: new Date().toISOString()
      };

      console.log('Saving lead data:', payload);
      
      // Success tracking & redirect
      trackEvent('form_submit_success');
      
      // Redirect to thank you page
      window.location.href = '../merci-challenge-antigravity/index.html';
    });
  }

  // WhatsApp Button Click on Thank You Page
  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', () => {
      trackEvent('whatsapp_click');
    });
  }
});
