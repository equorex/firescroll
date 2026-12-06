class ScrollButtonArrowIcon {

    static get DISPLAY_STATE_DISABLE() { return 0 };
    static get DISPLAY_STATE_ACTIVE() { return 1 };
    static get DISPLAY_STATE_ACTIVE_AGGRESSIVE() { return 2 };

    constructor() {
        this._displayState = ScrollButtonArrowIcon.DISPLAY_STATE_DISABLE;
        this._disabledColor = '#aaa';
        this._element = this._buildElement();
    }

    setDisplayState(displayState) {
        this._displayState = displayState;
        if (displayState === ScrollButtonArrowIcon.DISPLAY_STATE_DISABLE) {
            this.setColor(this._disabledColor);
        } else if (displayState === ScrollButtonArrowIcon.DISPLAY_STATE_ACTIVE) {
            this.setColor("#ff9b0e");
        } else if (displayState === ScrollButtonArrowIcon.DISPLAY_STATE_ACTIVE_AGGRESSIVE) {
            this.setColor("#c90000");
        }
    }

    setDisabledColor(color) {
        this._disabledColor = color;
        if (this._displayState === ScrollButtonArrowIcon.DISPLAY_STATE_DISABLE) {
            this.setColor(color);
        }
    }

    setColor(color) {
        this._element.setAttribute('stroke', color);
    }

    getElement() {
        return this._element;
    }

    _buildElement() {
        let element = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        element.setAttribute('width', '24');
        element.setAttribute('height', '24');
        element.setAttribute('viewBox', '0 0 24 24');
        element.setAttribute('fill', 'none');
        element.setAttribute('stroke', '#aaa');
        element.setAttribute('stroke-width', '3');
        element.style.display = 'block';
        let path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', 'M5 9l7 7 7-7');
        element.insertAdjacentElement('beforeend', path);
        return element;
    }
}
