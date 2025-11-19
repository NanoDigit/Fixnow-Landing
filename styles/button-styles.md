# Button Styles Reference

## Gradient Blue

A radial gradient button style with inner and drop shadows, featuring a glow effect on hover.

### CSS Class
`.gradient-blue-button`

### Specifications

**Dimensions:**
- Width: hug (auto)
- Height: fill (100%)

**Spacing:**
- Gap: 6px
- Padding: 20px left/right, 10px top/bottom

**Border:**
- Border radius: 32px

**Background:**
- Radial gradient:
  - Center: #0EA0E7 (50% radius)
  - Outside: #6EC7F1

**Shadows:**
- Drop shadow: x 0, y 40, blur 16, spread 0, color #0C39ED 3%
- Inner shadow 1: x -3, y -3, blur 4, spread 0, color #BFE5FB 40%
- Inner shadow 2: x 4, y 4, blur 4, spread 0, color #131AE4 10%

**Hover Effect:**
- Glow effect with enhanced shadows
- Slight upward translation (-1px)

### Usage

```tsx
<button className="gradient-blue-button">
  {/* Button content */}
</button>
```

### Implementation

The style is defined in `app/globals.css` and includes:
- Base button styling
- Glow effect using ::before pseudo-element
- Hover state with enhanced shadows
- Active state for press feedback

