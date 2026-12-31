## Responsive Typography Scale & Semantic Headings

Gloss defines a responsive typography scale across mobile, tablet, and desktop viewports following University of Utah Health design foundations. Headings render in Archivo Bold (font-weight: 700) with tight tracking and calibrated line-height ratios.

### Responsive Scale Matrix

| Heading | Mobile (&lt;640px) | Tablet (640px–959px) | Desktop (&ge;960px) | Line Height | Tracking          | Weight |
| ------- | ------------------ | -------------------- | ------------------- | ----------- | ----------------- | ------ |
| **H1**  | 36px (2xl)         | 44px (4xl)           | 52px (5xl)          | 1.2         | -0.01em / -0.02em | 700    |
| **H2**  | 30px (xl)          | 36px (2xl)           | 44px (4xl)          | 1.2         | -0.01em           | 700    |
| **H3**  | 24px (lg)          | 30px (xl)            | 30px (xl)           | 1.3         | 0 / -0.01em       | 700    |
| **H4**  | 20px (md)          | 24px (lg)            | 24px (lg)           | 1.3         | 0                 | 700    |
| **H5**  | 18px (sm)          | 20px (md)            | 20px (md)           | 1.4         | 0                 | 700    |
| **H6**  | 16px (base)        | 18px (sm)            | 18px (sm)           | 1.4         | 0                 | 700    |

### Semantic Elements vs Classes

Both native HTML heading elements (`<h1>`–`<h6>`) and modifier classes (`.gls-h1`–`.gls-h6`) share the exact same responsive scaling, line heights, font weights, and letter spacing:

```example
<h1>Heading 1 (Semantic h1)</h1>
<h2>Heading 2 (Semantic h2)</h2>
<h3>Heading 3 (Semantic h3)</h3>
<h4>Heading 4 (Semantic h4)</h4>
<h5>Heading 5 (Semantic h5)</h5>
<h6>Heading 6 (Semantic h6)</h6>

<div class="gls-h1">Heading 1 (.gls-h1 class)</div>
<div class="gls-h2">Heading 2 (.gls-h2 class)</div>
<div class="gls-h3">Heading 3 (.gls-h3 class)</div>
<div class="gls-h4">Heading 4 (.gls-h4 class)</div>
<div class="gls-h5">Heading 5 (.gls-h5 class)</div>
<div class="gls-h6">Heading 6 (.gls-h6 class)</div>
```
