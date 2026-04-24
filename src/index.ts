document.addEventListener('DOMContentLoaded', () => {
  const images = document.querySelectorAll('[fixed-image="true"]');

  const containers = document.querySelectorAll('[fixed-image-container="true"]');

  if (!images.length || !containers.length) return;

  images.forEach((img, index) => {
    const target = containers[index];

    if (!target) return;

    const imageEl = img.tagName === 'IMG' ? img : img.querySelector('img');

    if (!imageEl) return;

    const applyBackground = () => {
      const src = imageEl.currentSrc || imageEl.src;

      target.style.backgroundImage = `url("${src}")`;

      img.style.opacity = '0';

      img.style.pointerEvents = 'none';
    };

    if (imageEl.complete) {
      applyBackground();
    } else {
      imageEl.onload = applyBackground;
    }
  });
});
