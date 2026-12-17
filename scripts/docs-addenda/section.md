## Gloss background styles

Gloss adds these background modifiers to the Section component:

| Class                        | Description                                                |
| ---------------------------- | ---------------------------------------------------------- |
| `.gls-section-granite`       | Adds a granite slate background with inverse (light) text. |
| `.gls-section-gradient-cool` | Adds a cool blue gradient fading to white.                 |
| `.gls-section-gradient-grey` | Adds a subtle grey gradient fading to white.               |
| `.gls-section-gradient-sand` | Adds a sand gradient fading to white.                      |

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
