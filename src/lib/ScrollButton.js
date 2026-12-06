class ScrollButton {

    static get DISPLAY_STATE_DISABLE() { return 0 };
    static get DISPLAY_STATE_ACTIVE() { return 1 };

    constructor(scrollButtonArrowIcon) {
        if (!(scrollButtonArrowIcon instanceof ScrollButtonArrowIcon)) {
            throw new TypeError("scrollButtonArrowIcon must be instance of ScrollButtonArrowIcon");
        }
        this._scrollButtonArrowIcon = scrollButtonArrowIcon;
        this._theme = Constant.THEME_LIGHT;
        this._displayState = ScrollButton.DISPLAY_STATE_DISABLE;
        this._element = this._buildElement();
    }

    setDisplayState(displayState) {
        this._displayState = displayState;
        this._applyBackground();
    }

    applyTheme(theme) {
        this._theme = theme;
        this._element.style.borderColor = theme.borderColor;
        this._applyBackground();
    }

    _applyBackground() {
        if (this._displayState === ScrollButton.DISPLAY_STATE_ACTIVE) {
            this._element.style.background = "#41dc00";
        } else {
            this._element.style.background = this._theme.buttonBackground;
        }
    }

    getElement() {
        return this._element;
    }

    getScrollButtonArrowIconElement() {
        return this._scrollButtonArrowIcon;
    }

    initListeners(callback) {
        if (!(callback instanceof Function)) {
            throw new TypeError("callback must be instance of Function");
        }
        this._element.addEventListener('click', callback);
    }

    _buildElement() {
        let element = document.createElement('div');
        element.style.width = '48px';
        element.style.height = '48px';
        element.style.border = '1px solid ' + this._theme.borderColor;
        element.style.borderRadius = '10px';
        element.style.cursor = 'pointer';
        element.style.background = this._theme.buttonBackground;
        element.style.display = 'flex';
        element.style.alignItems = 'center';
        element.style.justifyContent = 'center';
        element.insertAdjacentElement('beforeend', this._scrollButtonArrowIcon.getElement());
        return element;
    }
}
