export function installRefraction(surface) {
    if (!surface || !CSS.supports('backdrop-filter', 'url("#nav-refraction")')) return;

    // The center of the map is neutral. The curved rim moves the backdrop inward.
    const map = document.createElement('canvas');
    const width = map.width = 720;
    const height = map.height = 64;
    const ctx = map.getContext('2d');
    if (!ctx) return;
    const pixels = ctx.createImageData(width, height);
    const radius = 22;
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const dx = x - Math.max(radius, Math.min(width - radius, x));
            const dy = y - Math.max(radius, Math.min(height - radius, y));
            const distance = Math.hypot(dx, dy);
            const bend = Math.max(0, Math.min(1, (distance - radius + 12) / 12)) ** 1.75;
            const offset = (y * width + x) * 4;
            pixels.data[offset] = 128 - 118 * bend * dx / (distance || 1);
            pixels.data[offset + 1] = 128 - 118 * bend * dy / (distance || 1);
            pixels.data[offset + 3] = 255;
        }
    }
    ctx.putImageData(pixels, 0, 0);

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.classList.add('glass-filter');
    svg.setAttribute('aria-hidden', 'true');
    const filter = document.createElementNS(svg.namespaceURI, 'filter');
    filter.setAttribute('id', 'nav-refraction');
    filter.setAttribute('color-interpolation-filters', 'sRGB');
    const image = document.createElementNS(svg.namespaceURI, 'feImage');
    image.setAttribute('href', map.toDataURL());
    image.setAttribute('preserveAspectRatio', 'none');
    image.setAttribute('result', 'rim');
    const displacement = document.createElementNS(svg.namespaceURI, 'feDisplacementMap');
    displacement.setAttribute('in', 'SourceGraphic');
    displacement.setAttribute('in2', 'rim');
    displacement.setAttribute('scale', '10');
    displacement.setAttribute('xChannelSelector', 'R');
    displacement.setAttribute('yChannelSelector', 'G');
    filter.append(image, displacement);
    svg.append(filter);
    document.body.prepend(svg);
    surface.classList.add('refractive');
}
