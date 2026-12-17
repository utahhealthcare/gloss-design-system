/*! Gloss 2.8.37 | https://utahhealthcare.github.io/gloss-docs/ | (c) 2019 - 2026 University of Utah Health | BSD-3-Clause License */

(function (factory) {
    typeof define === 'function' && define.amd ? define('glosstest', factory) : factory();
})(function () {
    'use strict';

    const hyphenateRe = /\B([A-Z])/g;
    const hyphenate = memoize((str) => str.replace(hyphenateRe, '-$1').toLowerCase());
    const ucfirst = memoize((str) =>
        str.length ? toUpper(null, str.charAt(0)) + str.slice(1) : '',
    );
    function toUpper(_, c) {
        return c ? c.toUpperCase() : '';
    }
    function startsWith(str, search) {
        var _a;
        return (_a = str == null ? void 0 : str.startsWith) == null ? void 0 : _a.call(str, search);
    }
    const { isArray } = Array;
    function isFunction(obj) {
        return typeof obj === 'function';
    }
    function isObject(obj) {
        return obj !== null && typeof obj === 'object';
    }
    function isWindow(obj) {
        return isObject(obj) && obj === obj.window;
    }
    function isDocument(obj) {
        return nodeType(obj) === 9;
    }
    function isNode(obj) {
        return nodeType(obj) >= 1;
    }
    function isElement(obj) {
        return nodeType(obj) === 1;
    }
    function nodeType(obj) {
        return !isWindow(obj) && isObject(obj) && obj.nodeType;
    }
    function isString(value) {
        return typeof value === 'string';
    }
    function isNumber(value) {
        return typeof value === 'number';
    }
    function isNumeric(value) {
        return isNumber(value) || (isString(value) && !isNaN(value - parseFloat(value)));
    }
    function isUndefined(value) {
        return value === void 0;
    }
    function toFloat(value) {
        return parseFloat(value) || 0;
    }
    function toNode(element) {
        return toNodes(element)[0];
    }
    function toNodes(element) {
        return (
            (element && (isNode(element) ? [element] : Array.from(element).filter(isNode))) || []
        );
    }
    function each(obj, cb) {
        for (const key in obj) {
            if (false === cb(obj[key], key)) {
                return false;
            }
        }
        return true;
    }
    function memoize(fn) {
        const cache = /* @__PURE__ */ Object.create(null);
        return (key) => cache[key] || (cache[key] = fn(key));
    }

    function attr(element, name, value) {
        var _a;
        if (isObject(name)) {
            for (const key in name) {
                attr(element, key, name[key]);
            }
            return;
        }
        if (isUndefined(value)) {
            return (_a = toNode(element)) == null ? void 0 : _a.getAttribute(name);
        } else {
            for (const el of toNodes(element)) {
                if (isFunction(value)) {
                    value = value.call(el, attr(el, name));
                }
                if (value === null) {
                    removeAttr(el, name);
                } else {
                    el.setAttribute(name, value);
                }
            }
        }
    }
    function removeAttr(element, name) {
        const elements = toNodes(element);
        for (const attribute of name.split(' ')) {
            for (const element2 of elements) {
                element2.removeAttribute(attribute);
            }
        }
    }

    function parent(element) {
        var _a;
        return (_a = toNode(element)) == null ? void 0 : _a.parentElement;
    }
    function filter(element, selector) {
        return toNodes(element).filter((element2) => matches(element2, selector));
    }
    function matches(element, selector) {
        return toNodes(element).some((element2) => element2.matches(selector));
    }
    function closest(element, selector) {
        if (startsWith(selector, '>')) {
            selector = selector.slice(1);
        }
        return isElement(element)
            ? element.closest(selector)
            : toNodes(element)
                  .map((element2) => closest(element2, selector))
                  .filter(Boolean);
    }
    function within(element, selector) {
        return isString(selector)
            ? matches(element, selector) || !!closest(element, selector)
            : element === selector || toNode(selector).contains(toNode(element));
    }
    function children(element, selector) {
        element = toNode(element);
        const children2 = element ? toNodes(element.children) : [];
        return selector ? filter(children2, selector) : children2;
    }
    function index(element, ref) {
        return children(parent(element)).indexOf(element);
    }

    function find(selector, context) {
        return toNode(_query(selector, context, 'querySelector'));
    }
    function findAll(selector, context) {
        return toNodes(_query(selector, context, 'querySelectorAll'));
    }
    const contextSelectorRe = /(^|[^\\],)\s*[!>+~-]/;
    const isContextSelector = memoize((selector) => selector.match(contextSelectorRe));
    const contextSanitizeRe = /([!>+~-])(?=\s+[!>+~-]|\s*$)/g;
    const sanatize = memoize((selector) => selector.replace(contextSanitizeRe, '$1 *'));
    function _query(selector, context = document, queryFn) {
        if (!selector || !isString(selector)) {
            return selector;
        }
        selector = sanatize(selector);
        if (isContextSelector(selector)) {
            const split = splitSelector(selector);
            selector = '';
            for (let sel of split) {
                let ctx = context;
                if (sel[0] === '!') {
                    const selectors = sel.substr(1).trim().split(' ');
                    ctx = closest(parent(context), selectors[0]);
                    sel = selectors.slice(1).join(' ').trim();
                    if (!sel.length && split.length === 1) {
                        return ctx;
                    }
                }
                if (sel[0] === '-') {
                    const selectors = sel.substr(1).trim().split(' ');
                    const prev = (ctx || context).previousElementSibling;
                    ctx = matches(prev, sel.substr(1)) ? prev : null;
                    sel = selectors.slice(1).join(' ');
                }
                if (ctx) {
                    selector += `${selector ? ',' : ''}${domPath(ctx)} ${sel}`;
                }
            }
            context = document;
        }
        try {
            return context[queryFn](selector);
        } catch (e) {
            return null;
        }
    }
    const selectorRe = /.*?[^\\](?:,|$)/g;
    const splitSelector = memoize((selector) =>
        selector.match(selectorRe).map((selector2) => selector2.replace(/,$/, '').trim()),
    );
    function domPath(element) {
        const names = [];
        while (element.parentNode) {
            const id = attr(element, 'id');
            if (id) {
                names.unshift(`#${escape(id)}`);
                break;
            } else {
                let { tagName } = element;
                if (tagName !== 'HTML') {
                    tagName += `:nth-child(${index(element) + 1})`;
                }
                names.unshift(tagName);
                element = element.parentNode;
            }
        }
        return names.join(' > ');
    }
    function escape(css) {
        return isString(css) ? CSS.escape(css) : '';
    }

    function on(...args) {
        let [targets, types, selector, listener, useCapture = false] = getArgs(args);
        if (listener.length > 1) {
            listener = detail(listener);
        }
        if (useCapture == null ? void 0 : useCapture.self) {
            listener = selfFilter(listener);
        }
        if (selector) {
            listener = delegate(selector, listener);
        }
        for (const type of types) {
            for (const target of targets) {
                target.addEventListener(type, listener, useCapture);
            }
        }
        return () => off(targets, types, listener, useCapture);
    }
    function off(...args) {
        let [targets, types, , listener, useCapture = false] = getArgs(args);
        for (const type of types) {
            for (const target of targets) {
                target.removeEventListener(type, listener, useCapture);
            }
        }
    }
    function getArgs(args) {
        args[0] = toEventTargets(args[0]);
        if (isString(args[1])) {
            args[1] = args[1].split(' ');
        }
        if (isFunction(args[2])) {
            args.splice(2, 0, false);
        }
        return args;
    }
    function delegate(selector, listener) {
        return (e) => {
            const current =
                selector[0] === '>'
                    ? findAll(selector, e.currentTarget)
                          .reverse()
                          .filter((element) => within(e.target, element))[0]
                    : closest(e.target, selector);
            if (current) {
                e.current = current;
                listener.call(this, e);
            }
        };
    }
    function detail(listener) {
        return (e) => (isArray(e.detail) ? listener(e, ...e.detail) : listener(e));
    }
    function selfFilter(listener) {
        return function (e) {
            if (e.target === e.currentTarget || e.target === e.current) {
                return listener.call(null, e);
            }
        };
    }
    function isEventTarget(target) {
        return target && 'addEventListener' in target;
    }
    function toEventTarget(target) {
        return isEventTarget(target) ? target : toNode(target);
    }
    function toEventTargets(target) {
        return isArray(target)
            ? target.map(toEventTarget).filter(Boolean)
            : isString(target)
              ? findAll(target)
              : isEventTarget(target)
                ? [target]
                : toNodes(target);
    }

    const cssNumber = {
        'animation-iteration-count': true,
        'column-count': true,
        'fill-opacity': true,
        'flex-grow': true,
        'flex-shrink': true,
        'font-weight': true,
        'line-height': true,
        opacity: true,
        order: true,
        orphans: true,
        'stroke-dasharray': true,
        'stroke-dashoffset': true,
        widows: true,
        'z-index': true,
        zoom: true,
    };
    function css(element, property, value, priority = '') {
        const elements = toNodes(element);
        for (const element2 of elements) {
            if (isString(property)) {
                property = propName(property);
                if (isUndefined(value)) {
                    return getComputedStyle(element2).getPropertyValue(property);
                } else {
                    element2.style.setProperty(
                        property,
                        isNumeric(value) && !cssNumber[property]
                            ? `${value}px`
                            : value || isNumber(value)
                              ? value
                              : '',
                        priority,
                    );
                }
            } else if (isArray(property)) {
                const props = {};
                for (const prop of property) {
                    props[prop] = css(element2, prop);
                }
                return props;
            } else if (isObject(property)) {
                priority = value;
                each(property, (value2, property2) => css(element2, property2, value2, priority));
            }
        }
        return elements[0];
    }
    const propName = memoize((name) => vendorPropName(name));
    const cssPrefixes = ['webkit', 'moz'];
    function vendorPropName(name) {
        if (name[0] === '-') {
            return name;
        }
        name = hyphenate(name);
        const { style } = document.documentElement;
        if (name in style) {
            return name;
        }
        let i = cssPrefixes.length,
            prefixedName;
        while (i--) {
            prefixedName = `-${cssPrefixes[i]}-${name}`;
            if (prefixedName in style) {
                return prefixedName;
            }
        }
    }

    function addClass(element, ...args) {
        apply(element, args, 'add');
    }
    function removeClass(element, ...args) {
        apply(element, args, 'remove');
    }
    function apply(element, args, fn) {
        args = args.reduce((args2, arg) => args2.concat(getClasses(arg)), []);
        for (const node of toNodes(element)) {
            node.classList[fn](...args);
        }
    }
    function getClasses(str) {
        return String(str).split(/\s|,/).filter(Boolean);
    }

    const dirs = {
        width: ['left', 'right'],
        height: ['top', 'bottom'],
    };
    dimension('height');
    dimension('width');
    function dimension(prop) {
        const propName = ucfirst(prop);
        return (element, value) => {
            if (isUndefined(value)) {
                if (isWindow(element)) {
                    return element[`inner${propName}`];
                }
                if (isDocument(element)) {
                    const doc = element.documentElement;
                    return Math.max(doc[`offset${propName}`], doc[`scroll${propName}`]);
                }
                element = toNode(element);
                value = css(element, prop);
                value = value === 'auto' ? element[`offset${propName}`] : toFloat(value) || 0;
                return value - boxModelAdjust(element, prop);
            } else {
                return css(
                    element,
                    prop,
                    !value && value !== 0 ? '' : +value + boxModelAdjust(element, prop) + 'px',
                );
            }
        };
    }
    function boxModelAdjust(element, prop, sizing = 'border-box') {
        return css(element, 'boxSizing') === sizing
            ? dirs[prop]
                  .map(ucfirst)
                  .reduce(
                      (value, prop2) =>
                          value +
                          toFloat(css(element, `padding${prop2}`)) +
                          toFloat(css(element, `border${prop2}Width`)),
                      0,
                  )
            : 0;
    }

    const prepend = applyFn('prepend');
    function applyFn(fn) {
        return function (ref, element) {
            var _a;
            const nodes = toNodes(isString(element) ? fragment(element) : element);
            (_a = $(ref)) == null ? void 0 : _a[fn](...nodes);
            return unwrapSingle(nodes);
        };
    }
    const fragmentRe = /^\s*<(\w+|!)[^>]*>/;
    const singleTagRe = /^<(\w+)\s*\/?>(?:<\/\1>)?$/;
    function fragment(html2) {
        const matches = singleTagRe.exec(html2);
        if (matches) {
            return document.createElement(matches[1]);
        }
        const container = document.createElement('div');
        if (fragmentRe.test(html2)) {
            container.insertAdjacentHTML('beforeend', html2.trim());
        } else {
            container.textContent = html2;
        }
        return unwrapSingle(container.childNodes);
    }
    function unwrapSingle(nodes) {
        return nodes.length > 1 ? nodes : nodes[0];
    }
    function $(selector, context) {
        return isHtml(selector) ? toNode(fragment(selector)) : find(selector, context);
    }
    function isHtml(str) {
        return isString(str) && startsWith(str.trim(), '<');
    }

    const inBrowser = typeof window !== 'undefined';
    inBrowser && attr(document.documentElement, 'dir') === 'rtl';

    const tests = [
        'accordion',
        'alert',
        'align',
        'animation',
        'arrow',
        'article',
        'aspect-ratio',
        'autocomplete',
        'background',
        'badge',
        'base',
        'body',
        'border',
        'breadcrumb',
        'button',
        'card',
        'close',
        'column',
        'comment',
        'container',
        'countdown',
        'cover',
        'description-list',
        'divider',
        'dotnav',
        'emergency-notice',
        'drop',
        'dropbar',
        'dropdown',
        'filter',
        'flex',
        'footer-nav',
        'form',
        'grid-masonry',
        'grid-parallax',
        'grid',
        'heading',
        'height-expand',
        'height-viewport',
        'height',
        'hero-banner',
        'icon',
        'iconnav',
        'image',
        'image-advanced',
        'info-card',
        'label',
        'leader',
        'lightbox',
        'line',
        'link',
        'list',
        'margin',
        'marker',
        'modal',
        'nav',
        'navbar',
        'notification',
        'offcanvas',
        'overlay',
        'padding',
        'pagination',
        'parallax',
        'placeholder',
        'position',
        'progress',
        'quick-links-banner',
        'rating',
        'scroll',
        'scrollspy',
        'search',
        'section',
        'slidenav',
        'slider',
        'slideshow',
        'social',
        'sortable',
        'spinner',
        'stack',
        'stat-card',
        'story-card',
        'story-carousel',
        'stepper',
        'sticky-navbar',
        'sticky-parallax',
        'sticky',
        'subnav',
        'svg',
        'switcher',
        'tab',
        'table',
        'tag',
        'text',
        'thumbnav',
        'tile',
        'toggle',
        'tooltip',
        'totop',
        'transition',
        'upload',
        'utility',
        'video',
        'visibility',
        'width',
        'z-index',
    ];
    const storage = window.sessionStorage;
    const key = '_gloss_style';
    const keyinverse = '_gloss_inverse';
    const docEl = document.documentElement;
    const request = new XMLHttpRequest();
    request.open('GET', '../themes.json', false);
    request.send(null);
    const themes = request.status === 200 ? JSON.parse(request.responseText) : {};
    const styles = {
        '': 'Core',
    };
    const component = location.pathname
        .split('/')
        .pop()
        .replace(/.html$/, '');
    for (const theme in themes) {
        styles[theme] = themes[theme];
    }
    const variations = {
        '': 'Default',
        light: 'Dark',
        dark: 'Light',
    };
    if (getParam('style') && getParam('style').match(/\.(json|css)$/)) {
        styles.custom = getParam('style');
    }
    storage[key] = storage[key] || '';
    storage[keyinverse] = storage[keyinverse] || '';
    const dir = storage._gloss_dir || 'ltr';
    docEl.dir = dir;

    try {
        if (!document.querySelector('link[href*="brand-fonts"]')) {
            const brandFonts =
                '/assets-private/brand-fonts/stylesheets/sofia-pro/v1/stylesheet.css';
            const brandFontReq = new XMLHttpRequest();
            brandFontReq.open('GET', brandFonts, false);
            brandFontReq.send(null);
            if (brandFontReq.status === 200) {
                document.writeln(`<link rel="stylesheet" href="${brandFonts}">`);
            }
        }
    } catch (e) {}

    document.writeln(`<link rel="stylesheet" href="../dist/css/gloss.css">`);
    document.writeln('<script src="../dist/js/gloss.js"><\/script>');
    // document.writeln('<script src="../dist/js/gloss-icons.js"><\/script>');

    try {
        const brandIcons = '/assets-private/brand-icons/dist/gloss-icons.js';
        const brandIconReq = new XMLHttpRequest();
        brandIconReq.open('GET', brandIcons, false);
        brandIconReq.send(null);
        if (brandIconReq.status === 200) {
            document.writeln(`<script src="${brandIcons}"><\/script>`);
        }
    } catch (e) {}

    on(window, 'load', () =>
        setTimeout(
            () =>
                requestAnimationFrame(() => {
                    const $body = document.body;
                    const $container = prepend(
                        $body,
                        ` <div class="gls-container"> <select class="gls-select gls-form-width-small" style="margin: 20px 20px 20px 0"> <option value="index.html">Overview</option> ${tests
                            .map(
                                (name) =>
                                    `<option value="${name}.html">${name.split('-').map(ucfirst).join(' ')}</option>`,
                            )
                            .join(
                                '',
                            )} </select> <select class="gls-select gls-form-width-small" style="margin: 20px"> ${Object.keys(
                            styles,
                        )
                            .map((style2) => `<option value="${style2}">${styles[style2]}</option>`)
                            .join(
                                '',
                            )} </select> <select class="gls-select gls-form-width-small" style="margin: 20px"> ${Object.keys(
                            variations,
                        )
                            .map((name) => `<option value="${name}">${variations[name]}</option>`)
                            .join(
                                '',
                            )} </select> <!--<label style="margin: 20px"> <input type="checkbox" class="gls-checkbox"/> <span style="margin: 5px">RTL</span> </label>--> </div> `,
                    );
                    const [$tests, $styles, $inverse, $rtl] = $container.children;
                    on($tests, 'change', () => {
                        if ($tests.value) {
                            location.href = `${$tests.value}${styles.custom ? `?style=${getParam('style')}` : ''}`;
                        }
                    });
                    $tests.value = `${component || 'index'}.html`;
                    $styles.value = storage[key];
                    if ($styles.value) {
                        removeClass(docEl, [
                            'gls-theme-core',
                            'gls-theme-uhealth',
                            'gls-theme-huntsman',
                            'gls-theme-hmhi',
                            'gls-theme-safeut',
                            'gls-theme-moran',
                        ]);
                        addClass(docEl, `${$styles.value}`);
                        console.log(storage[key]);
                    }
                    on($styles, 'change', () => {
                        storage[key] = $styles.value;
                        location.reload();
                    });
                    $inverse.value = storage[keyinverse];
                    if ($inverse.value) {
                        removeClass(
                            document.querySelectorAll('*'),
                            'gls-navbar-container',
                            'gls-card-default',
                            'gls-card-outline',
                            'gls-card-primary',
                            'gls-card-secondary',
                            'gls-card-tertiary',
                            'gls-card-gradient',
                            'gls-tile-default',
                            'gls-tile-muted',
                            'gls-tile-primary',
                            'gls-tile-primary-light',
                            'gls-tile-secondary',
                            'gls-tile-secondary-light',
                            'gls-tile-tertiary',
                            'gls-tile-gradient',
                            'gls-section-default',
                            'gls-section-muted',
                            'gls-section-primary',
                            'gls-section-primary-light',
                            'gls-section-secondary',
                            'gls-section-secondary-light',
                            'gls-section-tertiary',
                            'gls-section-gradient',
                            'gls-overlay-default',
                            'gls-overlay-primary',
                        );
                        css(docEl, 'background', $inverse.value === 'dark' ? '#fff' : '#222');
                        addClass($body, `gls-${$inverse.value}`);
                    }
                    on($inverse, 'change', () => {
                        storage[keyinverse] = $inverse.value;
                        location.reload();
                    });
                    css(docEl, 'paddingTop', '');
                }),
            100,
        ),
    );
    css(docEl, 'paddingTop', '80px');
    function getParam(name) {
        const match = new RegExp(`[?&]${name}=([^&]*)`).exec(window.location.search);
        return match && decodeURIComponent(match[1].replace(/\+/g, ' '));
    }
});
