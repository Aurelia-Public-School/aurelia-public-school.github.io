// Aurelia Public School - Main JavaScript

// GTM (GTM-MJ7M53PC) is loaded in index.html; set GA_MEASUREMENT_ID only if loading direct gtag.js without GTM.
const GA_MEASUREMENT_ID = '';

function getCapturedUtm(key, fallback) {
  try {
    return sessionStorage.getItem(key) || fallback;
  } catch (_) {
    return fallback;
  }
}

function initAnalyticsAndQrTracking() {
  const params = new URLSearchParams(window.location.search);
  const utmSource = params.get('utm_source');
  const utmMedium = params.get('utm_medium');
  const utmCampaign = params.get('utm_campaign');

  if (utmSource) {
    try {
      sessionStorage.setItem('aurelia_utm_source', utmSource);
      sessionStorage.setItem('aurelia_utm_medium', utmMedium || (utmSource === 'flex' ? 'qr' : 'direct'));
      sessionStorage.setItem('aurelia_utm_campaign', utmCampaign || 'admissions_2027');
    } catch (_) {
      // Ignore storage errors in restricted browsing modes
    }
  }

  // Optional direct GA4 fallback if GA_MEASUREMENT_ID is configured and gtag is not already loaded
  if (GA_MEASUREMENT_ID && typeof window.gtag !== 'function') {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID);

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
    document.head.appendChild(script);
  }

  // Emit a dedicated GA4 / GTM event when landing from a tracked QR or campaign link (e.g. ?utm_source=flex)
  if (utmSource && typeof window.gtag === 'function') {
    window.gtag('event', 'qr_scan_visit', {
      utm_source: utmSource,
      utm_medium: utmMedium || (utmSource === 'flex' ? 'qr' : 'direct'),
      utm_campaign: utmCampaign || 'admissions_2027'
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initAnalyticsAndQrTracking();

  // Mobile Nav Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const mainNav = document.getElementById('mainNav');

  if (mobileToggle && mainNav) {
    mobileToggle.addEventListener('click', () => {
      mainNav.classList.toggle('active');
    });
  }

  // Smooth Scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          if (mainNav && mainNav.classList.contains('active')) {
            mainNav.classList.remove('active');
          }
        }
      }
    });
  });

  // WhatsApp Admissions Inquiry Form Handler (attributed to QR utm_source when available)
  const inquiryForm = document.getElementById('inquiryForm');
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const parentName = document.getElementById('parentName')?.value.trim() || '';
      const childGrade = document.getElementById('childGrade')?.value.trim() || '';
      const parentMessage = document.getElementById('parentMessage')?.value.trim() || '';

      if (typeof window.gtag === 'function') {
        window.gtag('event', 'admissions_inquiry_submit', {
          utm_source: getCapturedUtm('aurelia_utm_source', 'direct'),
          utm_medium: getCapturedUtm('aurelia_utm_medium', 'none'),
          utm_campaign: getCapturedUtm('aurelia_utm_campaign', 'admissions_2027'),
          child_grade: childGrade || 'unspecified'
        });
      }

      let text = 'Hello Aurelia Public School,\nI would like to enquire about Admissions 2027–28.';

      if (parentName) {
        text += `\n\n• Parent / Guardian: ${parentName}`;
      }
      if (childGrade) {
        text += `\n• Child's Age / Proposed Grade: ${childGrade}`;
      }
      if (parentMessage) {
        text += `\n• Note: ${parentMessage}`;
      }

      const whatsappUrl = `https://wa.me/919745483774?text=${encodeURIComponent(text)}`;
      window.open(whatsappUrl, '_blank') || (window.location.href = whatsappUrl);
    });
  }
});
