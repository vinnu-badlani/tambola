# 🎟️ Tambola Ticket Generator - Professional Online Housie Maker

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Made with React](https://img.shields.io/badge/Made%20with-React-61dafb)](https://reactjs.org/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)

**Free, professional-grade Tambola (Housie/Bingo) ticket generator with custom background support, bulk generation, and PDF/PNG export.**

Perfect for kitty parties, festivals (Diwali, Holi), corporate events, fundraisers, and family gatherings!

🌐 **Live Demo:** [https://tambolagenerator.com](https://tambolagenerator.com)

---

## 🎯 Key Features

### 🎨 **Custom Background Support**
- Upload your own ticket designs (PNG/JPG/JPEG)
- Perfect for themed parties and special events
- Maintain brand consistency for corporate events
- Festival-specific designs (Diwali, Holi, Christmas, etc.)

### 📦 **Bulk Ticket Generation**
- Generate 1-100+ ticket sets at once (2 tickets per set)
- Create 200+ tickets in seconds
- No duplicate numbers across all tickets
- Memory-efficient algorithm for large batches

### 🗺️ **Intelligent Box Mapping**
- **Single Box Mode**: Click to map boxes one by one
- **Grid Mode**: Map entire ticket (3×9) with one click
- Adjustable box dimensions and spacing
- Real-time visual preview
- Export/Import mapping configurations

### 📄 **Export Options**
- **Individual PNG**: Download each ticket set separately
- **Bulk PNG**: Download all tickets as individual files
- **PDF (Single)**: Print-ready PDF for current ticket
- **PDF (Batch)**: All tickets in one multi-page PDF
- A4 print-ready format

### ✅ **100% Rule Compliant**
- Each ticket: 3 rows × 9 columns (27 boxes)
- Each row: exactly 5 numbers, 4 blanks
- Column ranges: 1-9, 10-19, 20-29, ..., 80-90
- Numbers sorted ascending within columns
- Zero duplicates within or across tickets
- Proper blank distribution

### 🚀 **Performance & UX**
- Lightning-fast generation (500ms for 10 tickets)
- Responsive design (mobile, tablet, desktop)
- No registration or login required
- No watermarks or limitations
- Works 100% offline after first load

---

## 📖 How to Use

### Mode 1: Box Mapping (Admin Mode)

1. **Upload Background**: Choose your custom ticket design image
2. **Set Box Dimensions**: Configure width and height (default: 50×50px)
3. **Choose Mapping Mode**:
   - **Single Mode**: Click each box position individually
   - **Grid Mode**: Set 3×9 grid and click top-left corner
4. **Map Both Tickets**: Complete all 54 boxes (27 per ticket)
5. **Export Mapping**: Download JSON configuration file

### Mode 2: Ticket Generation

1. **Upload Mapping JSON**: Load your saved box configuration
2. **Upload Background**: Same image used during mapping
3. **Set Quantity**: Choose number of ticket sets (1-100+)
4. **Generate**: Click to create all tickets instantly
5. **Navigate & Download**:
   - Browse tickets using Previous/Next
   - Download individually or in bulk
   - Export as PNG or PDF

---

## 🎲 Tambola/Housie Rules

### Official Game Rules
- **Ticket Structure**: 3 rows × 9 columns = 27 cells
- **Numbers per Row**: Exactly 5 numbers, 4 blanks
- **Column Ranges**:
  - Col 1: 1-9
  - Col 2: 10-19
  - Col 3: 20-29
  - Col 4: 30-39
  - Col 5: 40-49
  - Col 6: 50-59
  - Col 7: 60-69
  - Col 8: 70-79
  - Col 9: 80-90
- **Sorting**: Numbers in ascending order within each column
- **No Duplicates**: Each number appears only once per ticket

### Common Game Variations
- **Full House**: Mark all 15 numbers
- **Top Line**: First row complete
- **Middle Line**: Second row complete
- **Bottom Line**: Third row complete
- **Early Five**: First 5 numbers called
- **Four Corners**: All corner numbers
- **Breakfast/Lunch/Dinner**: Custom patterns

---

## 🛠️ Technical Stack

- **Frontend**: React 18 + Vite
- **Canvas API**: HTML5 Canvas for rendering
- **PDF Generation**: jsPDF + html2canvas
- **Algorithm**: Custom tambola generation logic
- **PWA Ready**: Service worker support
- **SEO Optimized**: Schema.org structured data

---

## 🚀 Quick Start (Development)

```bash
# Clone repository
git clone https://github.com/yourusername/tambola-generator.git
cd tambola-generator

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🎯 Use Cases

### 🎉 **Personal Events**
- Kitty parties
- Family gatherings
- Birthday parties
- Wedding receptions
- Festival celebrations

### 🏢 **Corporate Events**
- Team building activities
- Company parties
- Client entertainment
- Office celebrations
- Icebreaker activities

### 🏫 **Educational**
- School fundraisers
- Parent-teacher events
- Student activities
- Math games
- Probability lessons

### 💰 **Fundraising**
- Charity events
- Community gatherings
- Club activities
- Religious functions
- Social causes

---

## 📊 SEO Keywords

**Primary**: tambola ticket generator, housie ticket maker, tambola online, housie game online

**Secondary**: tambola cards, bingo generator india, kitty party games, tambola free, housie cards generator, tambola PDF, tambola maker online

**Long-tail**: how to generate tambola tickets, custom tambola ticket design, bulk tambola ticket generator, free housie ticket maker, tambola generator for kitty party

**Regional**: indian bingo, housie india, tambola bharat, tambola game online india

---

## 🌟 Why Choose This Generator?

| Feature | Our Tool | Others |
|---------|----------|--------|
| Custom Backgrounds | ✅ Yes | ❌ No |
| Bulk Generation | ✅ Unlimited | ⚠️ Limited |
| PDF Export | ✅ Multi-page | ⚠️ Single |
| Grid Mapping | ✅ Yes | ❌ No |
| No Watermark | ✅ Free | ❌ Paid |
| Offline Support | ✅ Yes | ❌ No |
| Mobile Friendly | ✅ Yes | ⚠️ Partial |
| Open Source | ✅ MIT | ❌ Proprietary |

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 💬 Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/tambola-generator/issues)
- **Email**: support@tambolagenerator.com
- **Documentation**: [Full Docs](./PROJECT_SUMMARY.md)

---

## 🔗 Related Keywords

tambola, housie, bingo, kitty party, indian bingo, tambola tickets, housie cards, tombola, bingo cards, party games, festival games, diwali games, holi games, kitty games, ladies games, indian games, traditional games, family games, ticket generator, card maker, game generator, bulk tickets, custom tickets, print tickets, PDF tickets, online generator, free tool, no registration

---

**Made with ❤️ for the Indian community | Share with friends and family! 🎉**

⭐ Star this repo if you find it useful!
