---
title: Emergency Notice
---

# Emergency Notice

<p class="gls-text-lead">Clinical safety warnings, advisories, and emergency guidance callouts with leading icons and high-contrast alert styling.</p>

## Usage

The Emergency Notice component communicates critical medical safety warnings (such as 911 emergency guidance), clinical advisories, and informational notices. It can be placed inside container footers, article callouts, form headers, or as a standalone alert on patient-facing pages.

| Class                          | Description                                                                                             |
| ------------------------------ | ------------------------------------------------------------------------------------------------------- |
| `.gls-emergency-notice`         | Base callout container with 12px flex gap, top icon alignment, and responsive text wrapping.          |
| `.gls-emergency-notice-warning` | Warning / Emergency variant (Orange 700 `#b12d04`). Default clinical styling for life-safety notices. |
| `.gls-emergency-notice-info`    | Information variant (Lake Blue 700 `#00768c`). Used for informational guidance and general advisories.  |
| `.gls-emergency-notice-neutral` | Neutral variant (Charcoal Sand 950 `#22201d`). Subtle advisory text matching body copy contrast.       |
| `.gls-emergency-notice-icon`    | 20&times;20px leading icon wrapper aligned to the first line of text.                                   |
| `.gls-emergency-notice-text`    | Body guidance paragraph styled at 1rem (16px) with fluid mobile scaling and 1.6 line-height.            |

```html
<div class="gls-emergency-notice gls-emergency-notice-warning" role="note">
    <span
        class="gls-emergency-notice-icon"
        gls-icon="icon: warning; ratio: 1"
        aria-hidden="true"
    ></span>
    <p class="gls-emergency-notice-text">
        If you are experiencing a medical emergency, call 911 or visit the nearest emergency room.
    </p>
</div>
```

<div class="gls-docs-example">
    <div class="gls-emergency-notice gls-emergency-notice-warning" role="note">
        <span
            class="gls-emergency-notice-icon"
            gls-icon="icon: warning; ratio: 1"
            aria-hidden="true"
        ></span>
        <p class="gls-emergency-notice-text">
            If you are experiencing a medical emergency, call 911 or visit the nearest emergency room.
        </p>
    </div>
</div>

---

## Variants

Add one of the variant modifier classes to adjust the semantic severity and color scheme.

```html
<!-- Warning (Default) -->
<div class="gls-emergency-notice gls-emergency-notice-warning" role="note">
    <span class="gls-emergency-notice-icon" gls-icon="icon: warning; ratio: 1" aria-hidden="true"></span>
    <p class="gls-emergency-notice-text">Emergency Care is for life-threatening conditions.</p>
</div>

<!-- Info -->
<div class="gls-emergency-notice gls-emergency-notice-info" role="note">
    <span class="gls-emergency-notice-icon" gls-icon="icon: info; ratio: 1" aria-hidden="true"></span>
    <p class="gls-emergency-notice-text">Clinic hours and provider availability may vary on holidays.</p>
</div>

<!-- Neutral -->
<div class="gls-emergency-notice gls-emergency-notice-neutral" role="note">
    <span class="gls-emergency-notice-icon" gls-icon="icon: info; ratio: 1" aria-hidden="true"></span>
    <p class="gls-emergency-notice-text">Appointments recommended for non-emergency visits.</p>
</div>
```

<div class="gls-docs-example">
    <div class="gls-margin-small-bottom">
        <div class="gls-emergency-notice gls-emergency-notice-warning" role="note">
            <span class="gls-emergency-notice-icon" gls-icon="icon: warning; ratio: 1" aria-hidden="true"></span>
            <p class="gls-emergency-notice-text">Emergency Care is for life-threatening conditions.</p>
        </div>
    </div>
    <div class="gls-margin-small-bottom">
        <div class="gls-emergency-notice gls-emergency-notice-info" role="note">
            <span class="gls-emergency-notice-icon" gls-icon="icon: info; ratio: 1" aria-hidden="true"></span>
            <p class="gls-emergency-notice-text">Clinic hours and provider availability may vary on holidays.</p>
        </div>
    </div>
    <div>
        <div class="gls-emergency-notice gls-emergency-notice-neutral" role="note">
            <span class="gls-emergency-notice-icon" gls-icon="icon: info; ratio: 1" aria-hidden="true"></span>
            <p class="gls-emergency-notice-text">Appointments recommended for non-emergency visits.</p>
        </div>
    </div>
</div>

---

## Dark & Inverted Surfaces

Emergency Notices automatically invert their color palette inside dark sections (`.gls-section-granite`, `.gls-section-primary`, `:--inverse`) to satisfy WCAG 2.2 AA contrast standards:
- **Warning:** Inverts to high-contrast peach tint (`#ffb39b`).
- **Info:** Inverts to high-contrast ice blue tint (`#bcebf3`).
- **Neutral:** Inverts to pure white (`#ffffff`).

```html
<div class="gls-section gls-section-granite gls-padding">
    <div class="gls-emergency-notice gls-emergency-notice-warning" role="note">
        <span class="gls-emergency-notice-icon" gls-icon="icon: warning; ratio: 1" aria-hidden="true"></span>
        <p class="gls-emergency-notice-text">
            If you are experiencing a medical emergency, call 911 or visit the nearest emergency room.
        </p>
    </div>
</div>
```

<div class="gls-docs-example">
    <div class="gls-section gls-section-granite gls-padding">
        <div class="gls-emergency-notice gls-emergency-notice-warning" role="note">
            <span class="gls-emergency-notice-icon" gls-icon="icon: warning; ratio: 1" aria-hidden="true"></span>
            <p class="gls-emergency-notice-text">
                If you are experiencing a medical emergency, call 911 or visit the nearest emergency room.
            </p>
        </div>
    </div>
</div>
