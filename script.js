(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var codeEl = document.querySelector('.hero-terminal code');
    if (!codeEl || codeEl.dataset.typed === 'true') return;

    var originalHTML = codeEl.innerHTML;
    if (!originalHTML.trim().length) return;

    codeEl.dataset.typed = 'true';

    var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var cursor = document.createElement('span');
    cursor.className = 'cursor';
    cursor.setAttribute('aria-hidden', 'true');
    cursor.textContent = '|';

    if (prefersReducedMotion) {
      codeEl.innerHTML = originalHTML;
      codeEl.appendChild(cursor);
      cursor.classList.add('cursor--active');
      return;
    }

    var terminalBody = codeEl.closest('.terminal-body');
    var textNodes = [];
    var walker = document.createTreeWalker(codeEl, NodeFilter.SHOW_TEXT, null);
    var currentNode;
    while ((currentNode = walker.nextNode())) {
      if (!currentNode.textContent) continue;
      textNodes.push({
        node: currentNode,
        text: currentNode.textContent
      });
      currentNode.textContent = '';
    }

    if (!textNodes.length) {
      codeEl.innerHTML = originalHTML;
      codeEl.appendChild(cursor);
      cursor.classList.add('cursor--active');
      return;
    }

    codeEl.appendChild(cursor);

    var nodeIndex = 0;
    var charIndex = 0;
    var speeds = {
      base: 34,
      variance: 45,
      newline: 160,
      punctuation: 220
    };

    function getDelay(char) {
      if (char === '\n') {
        return speeds.newline;
      }
      if (/[.,;:]/.test(char)) {
        return speeds.punctuation + Math.random() * 120;
      }
      return speeds.base + Math.random() * speeds.variance;
    }

    function typeNext() {
      if (nodeIndex >= textNodes.length) {
        cursor.classList.add('cursor--active');
        return;
      }

      var current = textNodes[nodeIndex];
      var char = current.text.charAt(charIndex);

      current.node.textContent += char;
      charIndex += 1;

      if (terminalBody) {
        terminalBody.scrollTop = terminalBody.scrollHeight;
      }

      if (charIndex >= current.text.length) {
        nodeIndex += 1;
        charIndex = 0;
      }

      if (nodeIndex >= textNodes.length && charIndex === 0) {
        cursor.classList.add('cursor--active');
        return;
      }

      setTimeout(typeNext, getDelay(char));
    }

    setTimeout(typeNext, 550);
  });
})();
