const b = document.getElementById('b'), l = document.getElementById('letter');
b.onclick = () => {
    l.hidden = !l.hidden; b.setAttribute('aria-expanded', !l.hidden); b.textContent = l.hidden ? 'Open my letter' : 'Close my letter';
    if (!l.hidden && !matchMedia('(prefers-reduced-motion:reduce)').matches) for (let i = 0; i < 36; i++) { const p = document.createElement('i'); p.className = 'p'; p.style.left = Math.random() * 100 + 'vw'; p.style.animationDuration = 3 + Math.random() * 3 + 's'; p.style.animationDelay = Math.random() * 1.5 + 's'; if (i % 3 == 0) p.style.background = '#f6c9d0'; document.body.append(p); p.onanimationend = () => p.remove() }
}
