class ThemeDetector {

    constructor() {
        this._listeners = [];
        this._lastIsDark = null;
        this._colorSchemeMedia = window.matchMedia('(prefers-color-scheme: dark)');
        this._notifyBound = this._notify.bind(this);
        this._init();
    }

    static isDark() {
        if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return true;
        }
        let backgroundColor = ThemeDetector._getPageBackgroundColor();
        if (backgroundColor == null) {
            return false;
        }
        let luminance = 0.2126 * backgroundColor.r + 0.7152 * backgroundColor.g + 0.0722 * backgroundColor.b;
        return luminance < 128;
    }

    onChange(listener) {
        this._listeners.push(listener);
        listener(ThemeDetector.isDark());
    }

    _init() {
        this._colorSchemeMedia.addEventListener('change', this._notifyBound);
        window.addEventListener('load', this._notifyBound);
        let that = this;
        this._observer = new MutationObserver(function() {
            that._notify();
        });
        this._observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style'] });
        if (document.body != null) {
            this._observer.observe(document.body, { attributes: true, attributeFilter: ['class', 'style'] });
        } else {
            document.addEventListener('DOMContentLoaded', function() {
                that._observer.observe(document.body, { attributes: true, attributeFilter: ['class', 'style'] });
                that._notify();
            });
        }
    }

    _notify() {
        let isDark = ThemeDetector.isDark();
        if (isDark === this._lastIsDark) {
            return;
        }
        this._lastIsDark = isDark;
        for (let listener of this._listeners) {
            listener(isDark);
        }
    }

    static _getPageBackgroundColor() {
        let elements = [document.body, document.documentElement];
        for (let element of elements) {
            if (element == null) {
                continue;
            }
            let color = ThemeDetector._parseColor(getComputedStyle(element).backgroundColor);
            if (color != null) {
                return color;
            }
        }
        return null;
    }

    static _parseColor(colorString) {
        let match = colorString.match(/rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)(?:[,/\s]+([\d.]+%?))?\)/);
        if (match == null) {
            return null;
        }
        let alpha = 1;
        if (match[4] != null) {
            alpha = match[4].endsWith('%') ? parseFloat(match[4]) / 100 : parseFloat(match[4]);
        }
        if (alpha < 0.1) {
            return null;
        }
        return { r: parseInt(match[1]), g: parseInt(match[2]), b: parseInt(match[3]) };
    }
}
