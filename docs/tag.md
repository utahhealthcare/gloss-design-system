---
title: Tag
---

# Tag

<p class="gls-text-lead">Compact informational metadata pill with optional leading icon and subtle warm neutral surface (Sand 100).</p>

## Usage

The Tag component provides clean, calm visual cues for operational status, hours, location counts, or clinical notes (such as "Open 24/7", "2 locations", or "In crisis? Call or text 988"). Unlike alert labels, tags use natural sentence-case typography and a warm neutral background that blends seamlessly into card and section containers.

### Classes

| Class | Description |
| :--- | :--- |
| `.gls-tag` | Pill container with Sand-100 background (`#f3efe8`), 6px border radius, and Sofia Pro 16px text. |
| `.gls-tag-icon` | 16×16px container for optional leading icons with 6px right spacing. |
| `.gls-tag-label` | Inline text wrapper for tag copy. |

---

## Example: Tags with Icons

<div class="gls-docs-example">
    <span class="gls-tag">
        <span class="gls-tag-icon" gls-icon="icon: clock; ratio: 0.8"></span>
        <span class="gls-tag-label">Open 24/7</span>
    </span>
    <span class="gls-tag">
        <span class="gls-tag-icon" gls-icon="icon: location; ratio: 0.8"></span>
        <span class="gls-tag-label">2 locations</span>
    </span>
    <span class="gls-tag">
        <span class="gls-tag-icon" gls-icon="icon: receiver; ratio: 0.8"></span>
        <span class="gls-tag-label">Call 801-581-2121</span>
    </span>
</div>

```html
<span class="gls-tag">
    <span class="gls-tag-icon" gls-icon="icon: clock; ratio: 0.8"></span>
    <span class="gls-tag-label">Open 24/7</span>
</span>

<span class="gls-tag">
    <span class="gls-tag-icon" gls-icon="icon: location; ratio: 0.8"></span>
    <span class="gls-tag-label">2 locations</span>
</span>

<span class="gls-tag">
    <span class="gls-tag-icon" gls-icon="icon: receiver; ratio: 0.8"></span>
    <span class="gls-tag-label">Call 801-581-2121</span>
</span>
```

---

## Example: Text-Only Tag

<div class="gls-docs-example">
    <span class="gls-tag">
        <span class="gls-tag-label">In crisis? Call or text 988</span>
    </span>
    <span class="gls-tag">
        <span class="gls-tag-label">Same-day appointments</span>
    </span>
</div>

```html
<span class="gls-tag">
    <span class="gls-tag-label">In crisis? Call or text 988</span>
</span>

<span class="gls-tag">
    <span class="gls-tag-label">Same-day appointments</span>
</span>
```
