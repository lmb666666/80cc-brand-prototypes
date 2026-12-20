/* 将 1440px 卡片等比缩放到预览容器，并同步容器高度。 */
(function () {
  'use strict';

  function mountScaled(container, scheme, type, width) {
    if (!container) return null;
    if (container._wcRO) {
      container._wcRO.disconnect();
      container._wcRO = null;
    }
    const targetWidth = Math.max(1, Math.round(width));
    container.innerHTML = '';
    const frame = document.createElement('div');
    frame.className = 'wc-mount';
    frame.style.width = `${targetWidth}px`;
    const inner = document.createElement('div');
    inner.className = 'wc-inner';
    inner.innerHTML = window.WCCards.renderCard(scheme, type);
    frame.appendChild(inner);
    container.appendChild(frame);

    const scale = targetWidth / 1440;
    inner.style.width = '1440px';
    inner.style.transformOrigin = 'top left';
    inner.style.transform = `scale(${scale})`;

    const updateHeight = () => {
      frame.style.height = `${Math.ceil(inner.scrollHeight * scale)}px`;
    };
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateHeight);
      observer.observe(inner);
      container._wcRO = observer;
    }
    updateHeight();
    requestAnimationFrame(updateHeight);
    setTimeout(updateHeight, 80);
    return frame;
  }

  window.WCCardView = { mount: mountScaled };
})();
