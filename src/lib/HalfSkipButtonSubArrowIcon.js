class HalfSkipButtonSubArrowIcon {

    constructor() {
        this._element = this._buildElement();
    }

    setColor(color) {
        this._element.setAttribute('stroke', color);
    }

    getElement() {
        return this._element;
    }

    _buildElement() {
        let element = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        element.setAttribute('width', '10');
        element.setAttribute('height', '10');
        element.setAttribute('viewBox', '0 0 24 24');
        element.setAttribute('fill', 'none');
        element.setAttribute('stroke', '#aaa');
        element.setAttribute('stroke-width', '4');
        element.style.display = 'block';
        let path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', 'M5 9l7 7 7-7');
        element.insertAdjacentElement('beforeend', path);
        return element;
    }
}
