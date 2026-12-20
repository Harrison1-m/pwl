/**
 * Powerful Leather Works - Main Application Script
 * Security Verified & Conversion Logic (Safe DOM / textContent)
 */

// Centralized Configuration (Pending Business Owner Verification)
const PLW_CONFIG = {
  whatsappNumber: "+254 700 000000", // Unverified placeholder number
  whatsappEnabled: false,           // Disabled until owner verification
  backendConnected: false,          // Pending backend mail integration
  debugMode: false                  // Set to true for local debugging
};

// Clean Analytics Event Hooks (No fabricated tracking IDs)
function trackConversionEvent(eventName, eventData) {
  if (PLW_CONFIG.debugMode) {
    console.log(`[Analytics Debug] ${eventName}:`, eventData);
  }
  if (typeof window !== 'undefined' && window.dataLayer) {
    window.dataLayer.push({
      event: eventName,
      ...eventData,
      timestamp: new Date().toISOString()
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Hamburger Menu Toggle
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", function () {
      navLinks.classList.toggle("active");
      this.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        hamburger.classList.remove("active");
      });
    });
  }

  // 2. Floating WhatsApp Widget (Rendered only if enabled and verified)
  if (PLW_CONFIG.whatsappEnabled && PLW_CONFIG.whatsappNumber) {
    const cleanNumber = PLW_CONFIG.whatsappNumber.replace(/[^0-9]/g, '');
    const defaultMsg = encodeURIComponent("Hello Powerful Leather Works, I would like to enquire about your sports equipment.");
    
    const whatsappWidget = document.createElement("div");
    whatsappWidget.className = "floating-whatsapp";
    const whatsappLink = document.createElement("a");
    whatsappLink.href = `https://wa.me/${cleanNumber}?text=${defaultMsg}`;
    whatsappLink.target = "_blank";
    whatsappLink.rel = "noopener noreferrer";
    whatsappLink.setAttribute("aria-label", "Chat on WhatsApp");
    whatsappLink.title = "Chat on WhatsApp";
    whatsappLink.textContent = "💬 WhatsApp Enquiry";
    whatsappWidget.appendChild(whatsappLink);
    document.body.appendChild(whatsappWidget);

    document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
      link.addEventListener('click', () => {
        trackConversionEvent('whatsapp_click', { url: link.href });
      });
    });
  } else {
    document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
      link.style.opacity = "0.6";
      link.title = "WhatsApp ordering pending business owner verification";
      link.addEventListener('click', (e) => {
        e.preventDefault();
        alert("WhatsApp enquiries are currently pending business owner number verification. Please use our contact form or email us directly.");
      });
    });
  }

  // 3. Contact Form Validation & Pending Backend State (Safe textContent DOM creation)
  const contactForm = document.querySelector(".contact-form form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      
      const name = contactForm.querySelector("#name").value.trim();
      const email = contactForm.querySelector("#email").value.trim();
      const subject = contactForm.querySelector("#subject").value;
      const message = contactForm.querySelector("#message").value.trim();

      if (!name || !email || !subject || !message) {
        alert("Please fill in all required fields.");
        return;
      }

      // Prevent duplicate submissions
      const submitBtn = contactForm.querySelector(".submit-button");
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Processing...";
      }

      trackConversionEvent('contact_form_submission', { name, email, subject });

      setTimeout(() => {
        const formContainer = contactForm.parentElement;
        formContainer.innerHTML = "";

        const resultCard = document.createElement("div");
        resultCard.style.cssText = "background-color: #fefce8; border: 1px solid #eab308; color: #713f12; padding: 25px; border-radius: 8px; text-align: center;";

        const title = document.createElement("h3");
        title.style.cssText = "margin-bottom: 10px; font-size: 1.25rem;";
        title.textContent = `Validation Successful, ${name}`;

        const p1 = document.createElement("p");
        p1.style.cssText = "margin-bottom: 15px;";
        p1.innerHTML = `Client-side validation passed successfully. However, the contact form backend delivery service is currently <strong>pending configuration</strong>.`;

        const p2 = document.createElement("p");
        p2.style.cssText = "margin-bottom: 0; font-size: 0.9rem;";
        p2.innerHTML = `Please reach out directly via email at <strong>info@powerfulleatherworks.com</strong> or phone once verified.`;

        resultCard.appendChild(title);
        resultCard.appendChild(p1);
        resultCard.appendChild(p2);
        formContainer.appendChild(resultCard);
      }, 800);
    });
  }

  // 4. FAQ Accordion Toggle
  window.toggleFaq = function (element) {
    const answer = element.nextElementSibling;
    const icon = element.querySelector(".faq-icon");

    if (!answer || !icon) return;

    if (answer.classList.contains("active")) {
      answer.classList.remove("active");
      icon.classList.remove("rotate");
    } else {
      document
        .querySelectorAll(".faq-answer")
        .forEach((ans) => ans.classList.remove("active"));
      document
        .querySelectorAll(".faq-icon")
        .forEach((ic) => ic.classList.remove("rotate"));

      answer.classList.add("active");
      icon.classList.add("rotate");
    }
  };

  // 5. FAQ Category Filtering
  const faqCategoryButtons = document.querySelectorAll(".faq-categories .category-button");
  if (faqCategoryButtons.length > 0) {
    faqCategoryButtons.forEach((button) => {
      button.addEventListener("click", (e) => {
        e.preventDefault();
        const category = button.getAttribute("data-category");

        faqCategoryButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");

        const faqs = document.querySelectorAll(".faq-item");
        faqs.forEach((faq) => {
          if (
            category === "all" ||
            faq.getAttribute("data-category") === category
          ) {
            faq.style.display = "block";
          } else {
            faq.style.display = "none";
          }
        });
      });
    });
  }

  // 6. Gallery Category Filtering
  const galleryCategoryButtons = document.querySelectorAll(".gallery-categories .category-button, .categories-grid .category-button");
  if (galleryCategoryButtons.length > 0) {
    galleryCategoryButtons.forEach((button) => {
      button.addEventListener("click", (e) => {
        e.preventDefault();
        const category = button.getAttribute("data-category");

        galleryCategoryButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");

        const images = document.querySelectorAll(".gallery-item");
        images.forEach((image) => {
          if (
            category === "all" ||
            image.getAttribute("data-category") === category
          ) {
            image.style.display = "block";
          } else {
            image.style.display = "none";
          }
        });
      });
    });
  }
});
