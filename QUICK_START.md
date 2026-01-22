# 📋 Quick Start Guide

## 5-Minute Setup

### Part 1: One-Time Mapping (5 minutes)

1. **Start the app:**
   ```bash
   npm run dev
   ```
   Visit `http://localhost:3000`

2. **Upload background image:**
   - Click "Choose File" under "Upload Background Image"
   - Select your PNG/JPG file
   - Image appears on canvas

3. **Set box size:**
   - Box Width: `50` (adjust to match your design)
   - Box Height: `50` (adjust to match your design)

4. **Map boxes (54 total):**
   - Click on each number position
   - First 27 = Ticket 1 (GREEN boxes)
   - Next 27 = Ticket 2 (BLUE boxes)
   - Order: Left to right, top to bottom (Row 0 Col 0-8, Row 1 Col 0-8, Row 2 Col 0-8)

5. **Export mapping:**
   - Click "Export Mapping (54/54)"
   - Save `tambola-mapping.json` file
   - **Keep this file safe!** You'll reuse it

### Part 2: Generate Tickets (2 minutes)

1. **Switch to Generation Mode:**
   - Click "Switch to Generation Mode" button

2. **Load mapping:**
   - Upload your saved `tambola-mapping.json`
   - ✅ Mapping loaded appears

3. **Upload background:**
   - Upload the same background image
   - ✅ Image loaded appears

4. **Generate tickets:**
   - Click "🎲 Generate Tickets"
   - Numbers appear on the canvas!

5. **Download:**
   - Click "📥 Download PNG" for image
   - Click "📄 Download PDF" for print-ready file

## Keyboard Shortcuts

- **Ctrl + Z**: Undo last box (in mapping mode)
- **Refresh Page**: Reset everything

## Tips & Tricks

### Mapping Tips
- ✅ Map boxes in order (left to right, top to bottom)
- ✅ Use consistent box sizes
- ✅ Click center of each number position
- ✅ Watch the counter: X/54 boxes

### Generation Tips
- ✅ Always use the same background image
- ✅ Generate fresh tickets for each game
- ✅ Check ticket preview before downloading
- ✅ Use PDF for printing

## Common Workflows

### Workflow 1: First Time User
```
1. Design background → 2. Map boxes → 3. Export JSON → 
4. Switch mode → 5. Generate tickets → 6. Download
```

### Workflow 2: Regular User
```
1. Switch to Generation Mode → 2. Upload JSON → 
3. Upload image → 4. Generate → 5. Download
```

### Workflow 3: New Design
```
1. Switch to Mapping Mode → 2. Upload new background → 
3. Map boxes → 4. Export new JSON → 5. Use new design
```

## Troubleshooting

### "Please map all 54 boxes"
- You haven't clicked 54 times yet
- Check the counter: X/54
- Continue clicking until 54/54

### "Each ticket must have exactly 27 boxes"
- You changed ticket selection mid-mapping
- Click "Reset All" and start over
- Map Ticket 1 first (27 clicks), then Ticket 2 (27 clicks)

### "Invalid JSON file"
- You uploaded wrong file
- Make sure it's the exported `tambola-mapping.json`
- Re-export from Mapping Mode if needed

### Numbers not visible
- Background too dark in box areas
- Redesign background with lighter boxes
- See `BACKGROUND_GUIDE.md` for tips

### Boxes misaligned
- Wrong background image
- Use exact same image as mapping
- Re-map if image resolution changed

## File Organization

Recommended folder structure:
```
📁 My Tambola Project/
├── 📄 background-design-1.png
├── 📄 tambola-mapping-1.json
├── 📁 generated-tickets/
│   ├── 📄 ticket-2024-01-21-001.png
│   ├── 📄 ticket-2024-01-21-002.pdf
│   └── ...
└── 📁 archive/
    └── old designs...
```

## Need Help?

1. Check README.md for detailed documentation
2. Check BACKGROUND_GUIDE.md for design tips
3. Open browser console (F12) for error messages
4. Check the ticket preview table for validation

## Video Tutorial

(Add link to video tutorial here if created)

---

**Ready to start? Open the app and follow Part 1!** 🚀
