class HalfSkipButton {

    constructor(halfSkipButtonArrowIcon, halfSkipButtonSubArrowIcon) {
        if (!(halfSkipButtonArrowIcon instanceof HalfSkipButtonArrowIcon)) {
            throw new TypeError("halfSkipButtonArrowIcon must be instance of HalfSkipButtonArrowIcon");
        }
        if (!(halfSkipButtonSubArrowIcon instanceof HalfSkipButtonSubArrowIcon)) {
            throw new TypeError("halfSkipButtonSubArrowIcon must be instance of HalfSkipButtonSubArrowIcon");
        }
        this._halfSkipButtonArrowIcon = halfSkipButtonArrowIcon;
        this._halfSkipButtonSubArrowIcon = halfSkipButtonSubArrowIcon;
        this._theme = Constant.THEME_LIGHT;
        this._element = this._buildElement();
    }

    getElement() {
        return this._element;
    }

    getHalfSkipButtonArrowIconElement() {
        return this._halfSkipButtonArrowIcon;
    }

    getHalfSkipButtonSubArrowIconElement() {
        return this._halfSkipButtonSubArrowIcon;
    }

    initListeners() {
        this._element.addEventListener('click', this._halfSkipPage);
    }

    applyTheme(theme) {
        this._theme = theme;
        this._element.style.background = theme.halfSkipButtonBackground;
        this._element.style.borderColor = theme.borderColor;
        this._halfSkipButtonArrowIcon.setColor(theme.arrowColor);
        this._halfSkipButtonSubArrowIcon.setColor(theme.arrowColor);
    }

    _halfSkipPage() {
        window.scrollTo(0, window.scrollY + window.innerHeight / 2);
    }

    _buildElement() {
        let element = document.createElement('div');
        element.style.width = '30px';
        element.style.height = '30px';
        element.style.border = '1px solid ' + this._theme.borderColor;
        element.style.borderRadius = '10px';
        element.style.cursor = 'pointer';
        element.style.background = this._theme.halfSkipButtonBackground;
        element.style.display = 'flex';
        element.style.flexDirection = 'column';
        element.style.alignItems = 'center';
        element.style.justifyContent = 'center';
        let subArrow = this._halfSkipButtonSubArrowIcon.getElement();
        subArrow.style.marginBottom = '-6px';
        element.insertAdjacentElement('beforeend', subArrow);
        element.insertAdjacentElement('beforeend', this._halfSkipButtonArrowIcon.getElement());
        return element;
    }
}
