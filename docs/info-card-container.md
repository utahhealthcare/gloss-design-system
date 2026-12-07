---
title: Info Card Container
---

# Info Card Container

<p class="gls-text-lead">Section layout container for Info Cards featuring a responsive pair-wrapping grid, fluid display typography, and a governed clinical safety footer.</p>

## Usage

The Info Card Container coordinates multiple Info Cards into an organized clinical overview section. It enforces fluid header typography, equal card height matching across rows, balanced column wrapping, and high-priority emergency disclaimers.

### Responsive Grid Behavior

- **4 Cards Across (Desktop &ge; 1080px):** Arranges 4 cards in a balanced horizontal row.
- **2-by-2 Pair Wrapping (Tablet 640px – 1080px):** Automatically splits 4 cards into two balanced rows of 2 cards each. This strictly prevents awkward "3-and-1" orphan layouts on smaller laptops and tablet screens.
- **3 Cards (Desktop):** Expands 3 cards evenly across 3 equal columns (33.3% each) to fill available space without gaps.
- **Scale Guard:** Cards scale up to a maximum width of 2× natural width (~580px) to preserve reading comfort.
- **Mobile (< 640px):** Cards collapse to a 100% width single-column stack.
- **Equal Height:** All cards in a row stretch to match the tallest sibling card, anchoring their action links along the bottom baseline.

### Governed Safety Footer & Priority Stacking

The footer pairs an exploratory diagnostic trigger ("What's Treated") with a high-contrast clinical 911 emergency notice:
- **Desktop (&ge; 960px):** "What's Treated" is left-aligned and the 911 notice is right-aligned in a single horizontal row.
- **Priority Stacking (< 960px):** The footer transitions to a stacked column layout *before* the 911 text wraps into an awkward narrow block. In stacked mode, the 911 disclaimer drops below the "What's Treated" button with full container width for optimal readability.

---

### Classes Reference

| Class | Description |
| :--- | :--- |
| `.gls-info-card-container` | Outer section wrapper. |
| `.gls-info-card-container-header` | Header lockup container with 32px bottom margin. |
| `.gls-info-card-container-title` | Fluid display heading in Archivo Bold (30px mobile &rarr; 44px desktop). |
| `.gls-info-card-container-intro` | Lead paragraph in Sofia Pro 20px (max-width: 850px). |
| `.gls-info-card-grid` | Flex grid container with automatic pair-wrapping and max 4 columns. |
| `.gls-info-card-container-footer` | Dual-action footer with priority stacking. |
| `.gls-info-card-footer-action` | Text button with 20px info icon for diagnostic modal/drawer trigger. |
| `.gls-info-card-footer-note` | Clinical emergency callout with 20px warning icon in Orange-700. |
| `.gls-info-card-footer-note-text` | Emergency notice text (16px desktop &rarr; 14px mobile). |

---

## Example: Info Card Container

<div class="gls-docs-example">
    <section class="gls-info-card-container" aria-labelledby="example-care-title">
        <div class="gls-info-card-container-header">
            <h2 id="example-care-title" class="gls-info-card-container-title">
                World-class meets Mountain West
            </h2>
            <p class="gls-info-card-container-intro">
                Find better answers, faster.
            </p>
        </div>

        <div class="gls-info-card-grid">
            <div>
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
            <div>
                <div class="gls-info-card gls-info-card-clickable">
                    <div class="gls-info-card-content">
                        <h3 class="gls-info-card-title">Urgent Care</h3>
                        <p class="gls-info-card-text">
                            Same-day care for minor illnesses and injuries.
                        </p>
                        <div class="gls-info-card-tags">
                            <span class="gls-tag">
                                <span class="gls-tag-icon" gls-icon="icon: clock; ratio: 0.8"></span>
                                <span class="gls-tag-label">Open 7 days a week</span>
                            </span>
                        </div>
                    </div>
                    <div class="gls-info-card-action">
                        <a href="#urgent" class="gls-button gls-button-text gls-button-arrow-trailing gls-link-stretched">
                            <span class="gls-button-label">Check Wait Times</span>
                            <span class="gls-trailing-arrow gls-margin-xsmall-left" gls-icon="icon: arrow-right; ratio: 0.9"></span>
                        </a>
                    </div>
                </div>
            </div>
        </div>

        <div class="gls-info-card-container-footer">
            <button
                type="button"
                class="gls-info-card-footer-action"
                onclick="alert('What\'s Treated details coming soon.');"
                aria-haspopup="dialog"
            >
                <span class="gls-info-card-footer-action-icon" gls-icon="icon: info; ratio: 1" aria-hidden="true"></span>
                <span>What's Treated</span>
            </button>
            <div class="gls-info-card-footer-note" role="note">
                <span class="gls-info-card-footer-note-icon" gls-icon="icon: warning; ratio: 1" aria-hidden="true"></span>
                <p class="gls-info-card-footer-note-text">
                    If you are experiencing a medical emergency, call 911 or visit the nearest emergency room.
                </p>
            </div>
        </div>
    </section>
</div>

```html
<section class="gls-info-card-container" aria-labelledby="care-section-title">
    <div class="gls-info-card-container-header">
        <h2 id="care-section-title" class="gls-info-card-container-title">
            World-class meets Mountain West
        </h2>
        <p class="gls-info-card-container-intro">
            Find better answers, faster.
        </p>
    </div>

    <div class="gls-info-card-grid">
        <div>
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
        <!-- Additional cards -->
    </div>

    <div class="gls-info-card-container-footer">
        <button
            type="button"
            class="gls-info-card-footer-action"
            onclick="alert('What\'s Treated details coming soon.');"
            aria-haspopup="dialog"
        >
            <span class="gls-info-card-footer-action-icon" gls-icon="icon: info; ratio: 1" aria-hidden="true"></span>
            <span>What's Treated</span>
        </button>
        <div class="gls-info-card-footer-note" role="note">
            <span class="gls-info-card-footer-note-icon" gls-icon="icon: warning; ratio: 1" aria-hidden="true"></span>
            <p class="gls-info-card-footer-note-text">
                If you are experiencing a medical emergency, call 911 or visit the nearest emergency room.
            </p>
        </div>
    </div>
</section>
```
