class Constant {
    static get SPEED_VALUE() { return 1 };
    static get SPEED_SLOW_VALUE() { return 1 };
    static get SPEED_NORMAL_VALUE() { return 2 };
    static get SPEED_FAST_VALUE() { return 3 };
    static get APPEND_TO_ELEMENT_CSS_SELECTOR() { return 'body' };
    static get FIRESCROLL_SLOW_SPEED_VALUE_OPTION_NAME() { return 'firescrollSlowSpeedValue' };
    static get FIRESCROLL_NORMAL_SPEED_VALUE_OPTION_NAME() { return 'firescrollNormalSpeedValue' };
    static get FIRESCROLL_FAST_SPEED_VALUE_OPTION_NAME() { return 'firescrollFastSpeedValue' };
    static get FIRESCROLL_CONTAINER_POSITION() { return 'firescrollContainerPosition' };
    static get FIRESCROLL_EXCLUDED_DOMAINS_OPTION_NAME() { return 'firescrollExcludedDomains' };
    static get DRAGGING_STATE_TIMEOUT() { return 100 };
    static get LONG_PRESS_TIMEOUT() { return 3000 };
    static get THEME_LIGHT() {
        return {
            buttonBackground: '#eee',
            halfSkipButtonBackground: '#f5f5f5',
            containerBackground: '#F8F8F8FF',
            borderColor: '#ccc',
            arrowColor: '#aaa',
            textColor: '#333'
        };
    };
    static get THEME_DARK() {
        return {
            buttonBackground: '#3a3a3a',
            halfSkipButtonBackground: '#2b2b2b',
            containerBackground: '#2b2b2b',
            borderColor: '#555',
            arrowColor: '#bbb',
            textColor: '#ddd'
        };
    };
}