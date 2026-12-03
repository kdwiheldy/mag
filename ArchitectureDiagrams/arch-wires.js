/**
 * Dynamic DOM-Measured SVG Wire Helper for Architecture Diagrams
 * Waits for document.fonts.ready, measures node bounding boxes via
 * getBoundingClientRect(), and draws orthogonal dashed SVG paths with
 * filled triangle arrowheads and centered protocol chip pills.
 */
(function () {
  function anchorPoint(rect, containerRect, side, offset = 0) {
    const x0 = rect.left - containerRect.left;
    const y0 = rect.top - containerRect.top;
    const w = rect.width;
    const h = rect.height;
    switch (side) {
      case 'left':   return { x: x0, y: y0 + h / 2 + offset };
      case 'right':  return { x: x0 + w, y: y0 + h / 2 + offset };
      case 'top':    return { x: x0 + w / 2 + offset, y: y0 };
      case 'bottom': return { x: x0 + w / 2 + offset, y: y0 + h };
      default:       return { x: x0 + w / 2, y: y0 + h / 2 };
    }
  }

  function arrowPolygon(tipX, tipY, dir, color) {
    const size = 6;
    const len = 9;
    let pts = '';
    if (dir === 'right') pts = `${tipX - len},${tipY - size} ${tipX},${tipY} ${tipX - len},${tipY + size}`;
    else if (dir === 'left') pts = `${tipX + len},${tipY - size} ${tipX},${tipY} ${tipX + len},${tipY + size}`;
    else if (dir === 'down') pts = `${tipX - size},${tipY - len} ${tipX},${tipY} ${tipX + size},${tipY - len}`;
    else if (dir === 'up') pts = `${tipX - size},${tipY + len} ${tipX},${tipY} ${tipX + size},${tipY + len}`;
    const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    poly.setAttribute('points', pts);
    poly.setAttribute('fill', color);
    return poly;
  }

  function oppositeDir(side) {
    return { left: 'right', right: 'left', top: 'bottom', bottom: 'top' }[side] || 'right';
  }

  function trimTip(pt, side, px = 7) {
    if (side === 'left') return { x: pt.x - px, y: pt.y };
    if (side === 'right') return { x: pt.x + px, y: pt.y };
    if (side === 'top') return { x: pt.x, y: pt.y - px };
    if (side === 'bottom') return { x: pt.x, y: pt.y + px };
    return pt;
  }

  async function drawArchitectureWires({ container, svg, wires, strokeColor, arrowColor }) {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const cEl = typeof container === 'string' ? document.querySelector(container) : container;
    const sEl = typeof svg === 'string' ? document.querySelector(svg) : svg;
    if (!cEl || !sEl) return;

    const cRect = cEl.getBoundingClientRect();
    sEl.setAttribute('viewBox', `0 0 ${cRect.width} ${cRect.height}`);
    sEl.innerHTML = '';
    cEl.querySelectorAll('.arch-wire-chip').forEach((el) => el.remove());

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const lineCol = strokeColor || (isDark ? '#4A4C52' : '#B0B3B8');
    const headCol = arrowColor || (isDark ? '#888C94' : '#888C94');

    for (const w of wires) {
      const fromEl = typeof w.from === 'string' ? cEl.querySelector(w.from) : w.from;
      const toEl = typeof w.to === 'string' ? cEl.querySelector(w.to) : w.to;
      if (!fromEl || !toEl) continue;

      const fSide = w.fromSide || 'right';
      const tSide = w.toSide || 'left';
      const p1 = anchorPoint(fromEl.getBoundingClientRect(), cRect, fSide, w.fromOffset || 0);
      const p2 = anchorPoint(toEl.getBoundingClientRect(), cRect, tSide, w.toOffset || 0);

      const start = w.bidirectional ? trimTip(p1, fSide, 7) : p1;
      const end = trimTip(p2, tSide, 7);

      let d = '';
      let mid = { x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 };
      const horiz = fSide === 'left' || fSide === 'right';
      const sameAxis = (horiz && (tSide === 'left' || tSide === 'right')) || (!horiz && (tSide === 'top' || tSide === 'bottom'));

      if (sameAxis && horiz) {
        const mx = (start.x + end.x) / 2 + (w.elbowOffset || 0);
        d = `M${start.x},${start.y} L${mx},${start.y} L${mx},${end.y} L${end.x},${end.y}`;
        mid = { x: mx, y: (start.y + end.y) / 2 };
      } else if (sameAxis && !horiz) {
        const my = (start.y + end.y) / 2 + (w.elbowOffset || 0);
        d = `M${start.x},${start.y} L${start.x},${my} L${end.x},${my} L${end.x},${end.y}`;
        mid = { x: (start.x + end.x) / 2, y: my };
      } else if (horiz) {
        d = `M${start.x},${start.y} L${end.x},${start.y} L${end.x},${end.y}`;
        mid = { x: end.x, y: start.y };
      } else {
        d = `M${start.x},${start.y} L${start.x},${end.y} L${end.x},${end.y}`;
        mid = { x: start.x, y: end.y };
      }

      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', d);
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', lineCol);
      path.setAttribute('stroke-width', '2');
      path.setAttribute('stroke-dasharray', '5 5');
      sEl.appendChild(path);

      sEl.appendChild(arrowPolygon(p2.x, p2.y, oppositeDir(tSide), headCol));
      if (w.bidirectional) {
        sEl.appendChild(arrowPolygon(p1.x, p1.y, oppositeDir(fSide), headCol));
      }

      if (w.label) {
        const chip = document.createElement('span');
        chip.className = 'arch-proto-chip arch-wire-chip';
        chip.textContent = w.label;
        chip.style.position = 'absolute';
        chip.style.left = `${mid.x}px`;
        chip.style.top = `${mid.y}px`;
        chip.style.transform = 'translate(-50%, -50%)';
        chip.style.pointerEvents = 'none';
        cEl.appendChild(chip);
      }
    }
  }

  window.drawArchitectureWires = drawArchitectureWires;
})();
