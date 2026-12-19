const AD_CAMPAIGNS = {
  "mid-article": {
    enabled: true,
    motion: "zoom",
    label: "Advertisement • SLOT 01",
    href: "https://example.com/?utm_source=margins&utm_medium=reveal_slot",
    alt: "Margins sponsored content",
    disclaimer: "Sample sponsored placement • verify logo and disclaimer safe areas on mobile.",
    ctaText: "Open story ↗",
    slideshowInterval: 5000,
    desktop: { type: "image", frames: ["./images/1.jpg", "./images/2.jpg", "./images/3.jpg", "./images/4.jpg", "./images/5.jpg", "./images/6.jpg", "./images/7.jpg", "./images/8.jpg"], height: "460px", focusY: "50%" },
    mobile: { type: "image", frames: ["./images/1.jpg", "./images/2.jpg", "./images/3.jpg", "./images/4.jpg", "./images/5.jpg", "./images/6.jpg", "./images/7.jpg", "./images/8.jpg"], height: "380px", focusY: "50%" },
    fallbackText: "Margins sponsored placement"
  }
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

function renderAdSlot(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const campaign = AD_CAMPAIGNS[container.dataset.slot];
  const renderFallback = text => {
    container.className = "ad-slot ad-slot--fallback";
    container.removeAttribute("style");
    container.innerHTML = `<div class="ad-slot__fallback-box"><span>${escapeHtml(text)}</span><span>MARGINS</span></div>`;
  };

  if (!campaign || !campaign.enabled) {
    renderFallback(campaign?.fallbackText || "Слот отключён");
    return;
  }

  const isMobile = window.matchMedia("(max-width: 767px)").matches;
  const creative = isMobile ? campaign.mobile : campaign.desktop;
  container.className = "ad-slot";
  container.style.setProperty("--ad-height", creative.height || "420px");
  container.style.setProperty("--ad-focus-y", creative.focusY || "50%");
  container.dataset.motion = campaign.motion || "zoom";

  const frames = creative.frames?.length ? creative.frames : [creative.src];
  const media = creative.type === "video"
    ? `<video class="ad-slot__media" src="${escapeHtml(frames[0])}" autoplay muted loop playsinline></video>`
    : frames.map((src, index) => `<img class="ad-slot__media${index === 0 ? " is-active" : ""}" src="${escapeHtml(src)}" alt="${index === 0 ? escapeHtml(campaign.alt) : ""}" />`).join("");

  container.innerHTML = `
    ${media}
    <div class="ad-slot__shade" aria-hidden="true"></div>
    <a class="ad-slot__link" href="${escapeHtml(campaign.href)}" target="_blank" rel="noopener noreferrer sponsored" aria-label="${escapeHtml(campaign.alt)}"></a>
    <span class="ad-slot__badge">${escapeHtml(campaign.label)}</span>
    ${campaign.ctaText ? `<a class="ad-slot__cta" href="${escapeHtml(campaign.href)}" target="_blank" rel="noopener noreferrer sponsored">${escapeHtml(campaign.ctaText)}</a>` : ""}
    ${campaign.disclaimer ? `<div class="ad-slot__disclaimer">${escapeHtml(campaign.disclaimer)}</div>` : ""}
  `;

  const mediaElements = [...container.querySelectorAll(".ad-slot__media")];
  mediaElements.forEach(mediaElement => mediaElement.addEventListener("error", () => renderFallback(campaign.fallbackText || "Креатив недоступен"), { once: true }));
  setupAdMotion(container, mediaElements);
  setupSlideshow(container, mediaElements, campaign.slideshowInterval || 5000);
}

function setupAdMotion(container, mediaElements) {
  if (container.dataset.motion !== "zoom" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    mediaElements.forEach(mediaElement => mediaElement.style.transform = "none");
    return;
  }

  let frameRequested = false;
  const update = () => {
    frameRequested = false;
    const rect = container.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const progress = Math.max(0, Math.min(1,
      (viewportHeight - rect.top) / (viewportHeight + rect.height)
    ));
    mediaElements.forEach((mediaElement, index) => {
      const verticalOffset = index === 0 ? (1 - progress) * 14 : (progress - 1) * 14;
      mediaElement.style.transform = `translate3d(0, ${verticalOffset}px, 0) scale(${1 + (0.06 * progress)})`;
    });
  };
  const requestUpdate = () => {
    if (!frameRequested) {
      frameRequested = true;
      window.requestAnimationFrame(update);
    }
  };

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  update();
}

function setupSlideshow(container, mediaElements, interval) {
  if (mediaElements.length < 2) return;
  let activeIndex = 0;
  let inView = false;
  window.setInterval(() => {
    if (!inView || document.hidden) return;
    const nextIndex = (activeIndex + 1) % mediaElements.length;
    mediaElements[activeIndex].classList.remove("is-active");
    mediaElements[nextIndex].classList.add("is-active");
    activeIndex = nextIndex;
  }, interval);

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      inView = entry.isIntersecting;
      container.classList.toggle("is-visible", entry.isIntersecting);
    });
  }, { threshold: 0.15 });
  observer.observe(container);
}

document.addEventListener("DOMContentLoaded", () => renderAdSlot("adSlotMid"));
