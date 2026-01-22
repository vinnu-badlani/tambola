# 🎨 Background Image Guidelines

## Recommended Specifications

### Image Dimensions
- **Minimum:** 1200 × 800 pixels
- **Recommended:** 1920 × 1280 pixels (for better quality)
- **Aspect Ratio:** 3:2 or 4:3 works best

### Format
- **Supported:** PNG, JPG, JPEG
- **Preferred:** PNG for better quality
- **File Size:** Under 5MB for smooth performance

## Design Tips

### Layout Structure
```
┌─────────────────────────────────────────────┐
│                  HEADER                     │
│                                             │
│  ┌──────────────┐    ┌──────────────┐     │
│  │   TICKET 1   │    │   TICKET 2   │     │
│  │              │    │              │     │
│  │  3 rows      │    │  3 rows      │     │
│  │  9 columns   │    │  9 columns   │     │
│  │              │    │              │     │
│  └──────────────┘    └──────────────┘     │
│                                             │
│                  FOOTER                     │
└─────────────────────────────────────────────┘
```

### Box Spacing
- **Box Size:** 40-60 pixels is optimal
- **Padding:** Leave 5-10px between boxes
- **Margin:** 20-30px from ticket border

### Color Contrast
- Use **light backgrounds** for number boxes
- Ensure **high contrast** between background and text
- Avoid busy patterns in number box areas

## Example Layout Measurements

For a 1920 × 1280 image with 50×50 boxes:

### Ticket 1 (Left)
- Start X: 200px
- Start Y: 300px
- Box spacing: 55px (50 + 5 gap)

### Ticket 2 (Right)  
- Start X: 1100px
- Start Y: 300px
- Box spacing: 55px (50 + 5 gap)

## Creating Your Background

### Option 1: Design Software
- **Adobe Photoshop/Illustrator**
- **Figma/Canva**
- **GIMP (Free)**

### Option 2: Template
Create a simple grid in any drawing tool:
1. Create blank canvas (1920 × 1280)
2. Draw two ticket outlines
3. Add decorative elements (borders, logos, text)
4. Leave box areas clear/light colored
5. Export as PNG

### Option 3: HTML/CSS
Create an HTML template and screenshot it:
```html
<!DOCTYPE html>
<html>
<head>
<style>
  .container { 
    width: 1920px; 
    height: 1280px; 
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    display: flex;
    justify-content: space-around;
    align-items: center;
  }
  .ticket { 
    width: 500px; 
    height: 300px; 
    background: white;
    border-radius: 20px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.2);
  }
</style>
</head>
<body>
  <div class="container">
    <div class="ticket"></div>
    <div class="ticket"></div>
  </div>
</body>
</html>
```

## Testing Your Background

1. Load it in Mapping Mode
2. Try mapping a few boxes
3. Check if:
   - Boxes align well
   - Numbers will be readable
   - Design looks professional
4. Adjust and re-upload if needed

## Common Mistakes to Avoid

❌ **Don't:**
- Use dark backgrounds in box areas (numbers won't be visible)
- Make boxes too small (< 30px)
- Overlap tickets
- Use very busy background patterns

✅ **Do:**
- Keep box areas simple and clean
- Use consistent spacing
- Test with actual numbers first
- Save your original design file for future edits

## Sample Backgrounds

You can find sample backgrounds in the `/examples` folder (if provided), or create your own following these guidelines.

Happy designing! 🎨
