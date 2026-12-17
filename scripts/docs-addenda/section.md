## Gloss background styles

Gloss adds these background modifiers to the Section component:

| Class                                   | Description                                                                                            |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `.gls-section-granite`                  | Adds a granite slate background with inverse (light) text.                                             |
| `.gls-section-gradient-cool`            | Adds a cool blue gradient fading to white.                                                             |
| `.gls-section-gradient-grey`            | Adds a subtle grey gradient fading to white.                                                           |
| `.gls-section-gradient-sand`            | Adds a sand gradient fading to white.                                                                  |
| `.gls-section-gradient-lake-sand-white` | Adds a responsive lake-sand-white gradient (lake-100 to sand-50 to white) capped to breakpoint height. |

Apply one modifier alongside `.gls-section`:

```example
<div class="gls-section gls-section-granite">
    <div class="gls-container">
        <h3>Granite section</h3>
        <p>Content on a high-contrast slate background.</p>
    </div>
</div>

<div class="gls-section gls-section-gradient-cool">
    <div class="gls-container">
        <h3>Cool gradient section</h3>
        <p>Content on a cool blue gradient.</p>
    </div>
</div>

<div class="gls-section gls-section-gradient-grey">
    <div class="gls-container">
        <h3>Grey gradient section</h3>
        <p>Content on a subtle grey gradient.</p>
    </div>
</div>

<div class="gls-section gls-section-gradient-sand">
    <div class="gls-container">
        <h3>Sand gradient section</h3>
        <p>Content on a sand gradient.</p>
    </div>
</div>

<div class="gls-section gls-section-gradient-lake-sand-white">
    <div class="gls-container">
        <h3>Lake-Sand-White gradient section</h3>
        <p>Content on a height-capped lake-sand-white gradient fading to solid white.</p>
    </div>
</div>
```

## Flush Content Modifier

To collapse all vertical margins, paddings, and sibling gaps between child components so they sit flush directly against each other, add the `.gls-section-flush-content` class to `.gls-section`.

| Class                        | Description                                                                                    |
| ---------------------------- | ---------------------------------------------------------------------------------------------- |
| `.gls-section-flush-content` | Zeroes out vertical margins, paddings, and grid gaps between direct children in the container. |

```example
<div class="gls-section gls-section-muted gls-section-flush-content">
    <div class="gls-container">
        <div class="gls-card gls-card-body gls-card-default">
            <h3>Card 1 (Flush on top)</h3>
            <p>Directly stacked component with zero bottom margin or gap.</p>
        </div>
        <div class="gls-card gls-card-body gls-card-default">
            <h3>Card 2 (Flush beneath Card 1)</h3>
            <p>Sits seamlessly directly against Card 1 with zero spacing.</p>
        </div>
    </div>
</div>
```

## Boxed Section Shell

By default or on ultra-wide viewports (1760px and wider), add `.gls-section-boxed` to constrain the outer background shell to a maximum width of 1600px with centered alignment and 16px rounded corners, matching the Banner Section / Hero Banner. On viewports below 1760px, it naturally spans the full viewport width. To allow a section to stretch edge-to-edge indefinitely on ultra-wide screens, omit this modifier.

| Class                | Description                                                                                             |
| -------------------- | ------------------------------------------------------------------------------------------------------- |
| `.gls-section-boxed` | Caps the outer section shell at 1600px on ultra-wide displays (≥ 1760px) with 16px radius and overflow. |

```example
<div class="gls-section gls-section-muted gls-section-boxed">
    <div class="gls-container">
        <h3>Boxed section shell</h3>
        <p>On ultra-wide screens (≥ 1760px), this section caps at 1600px and centers with 16px rounded corners.</p>
    </div>
</div>
```
