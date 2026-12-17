---
title: Info Card & Container
---

# Info Card & Container

<p class="gls-text-lead">Structured clinical care cards with governed informational tags, bottom-aligned actions, full-card clickability, and a responsive pair-wrapping container.</p>

## Usage

The Info Card component is designed for clinical service line overviews, immediate care directories, and emergency care comparisons.

### Classes

| Class | Description |
| :--- | :--- |
| `.gls-info-card` | Card container with 8px radius, Sand-200 border, and Figma elevation shadow. |
| `.gls-info-card-clickable` | Modifier enabling hover elevation and cursor pointer when an action is present. |
| `.gls-info-card-content` | Flex content column stretching to push the action button flush to the bottom. |
| `.gls-info-card-title` | Headline in Archivo Bold (24px, 1.3 line-height). |
| `.gls-info-card-text` | Optional body copy in Sofia Pro (16px, 1.6 line-height). |
| `.gls-info-card-tags` | Horizontal flex wrap container for tags (gap: 8px). |
| `.gls-tag` | Warm neutral metadata pill (Sand 100) with 6px border radius. |
| `.gls-tag-icon` | 16×16px container for leading icons. |
| `.gls-tag-label` | Inline text label for the tag. |
| `.gls-info-card-action` | Bottom-anchored action area with min-height 50px. |
| `.gls-link-stretched` | Accessible stretched link pseudo-element making the entire card clickable. |
| `.gls-info-card-container` | Responsive section wrapper with fluid title and safety footer. |
| `.gls-info-card-grid` | 4-column responsive grid with automatic 2-by-2 pair wrapping on tablet. |
| `.gls-info-card-container-footer` | Dual-action footer with What's Treated trigger and 911 alert. |

---

## Example: Info Card Specimen

<div class="gls-docs-example">
    <div class="gls-width-1-3@m">
        <div class="gls-info-card gls-info-card-clickable">
            <div class="gls-info-card-content">
                <h3 class="gls-info-card-title">Emergency Care</h3>
                <p class="gls-info-card-text">
                    24-hour care for serious or life-threatening issues.
                </p>
                <div class="gls-info-card-tags">
                    <span class="gls-tag">
                        <span class="gls-tag-icon" gls-icon="icon: clock; ratio: 0.8"></span>
                        <span class="gls-tag-label">Open 24/7</span>
                    </span>
                    <span class="gls-tag">
                        <span class="gls-tag-icon" gls-icon="icon: location; ratio: 0.8"></span>
                        <span class="gls-tag-label">2 locations</span>
                    </span>
                </div>
            </div>
            <div class="gls-info-card-action">
                <a href="#emergency" class="gls-button gls-button-text gls-button-arrow-trailing gls-link-stretched">
                    <span class="gls-button-label">Check Wait Times</span>
                    <span class="gls-trailing-arrow gls-margin-xsmall-left" gls-icon="icon: arrow-right; ratio: 0.9"></span>
                </a>
            </div>
        </div>
    </div>
</div>

```html
<div class="gls-info-card gls-info-card-clickable">
    <div class="gls-info-card-content">
        <h3 class="gls-info-card-title">Emergency Care</h3>
        <p class="gls-info-card-text">
            24-hour care for serious or life-threatening issues.
        </p>
        <div class="gls-info-card-tags">
            <span class="gls-tag">
                <span class="gls-tag-icon" gls-icon="icon: clock; ratio: 0.8"></span>
                <span class="gls-tag-label">Open 24/7</span>
            </span>
            <span class="gls-tag">
                <span class="gls-tag-icon" gls-icon="icon: location; ratio: 0.8"></span>
                <span class="gls-tag-label">2 locations</span>
            </span>
        </div>
    </div>
    <div class="gls-info-card-action">
        <a href="#emergency" class="gls-button gls-button-text gls-button-arrow-trailing gls-link-stretched">
            <span class="gls-button-label">Check Wait Times</span>
            <span class="gls-trailing-arrow gls-margin-xsmall-left" gls-icon="icon: arrow-right; ratio: 0.9"></span>
        </a>
    </div>
</div>
```
