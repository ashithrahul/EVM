# Image Assets Guide

## 📸 Current Dummy Assets

All images are currently using SVG placeholders located in the `public/` directory. These should be replaced with actual images.

## 📁 Asset Locations

### Main Assets (in `public/`)
```
public/
├── vvpat-machine.svg         # VVPAT machine background
├── success-icon.svg           # Success checkmark icon
├── check-icon.svg             # Voted badge icon
├── evm-icon.svg               # EVM icon for success page
├── decoration.svg             # Decorative flowers
├── decoration-blur.svg        # Blurred decoration
├── malayalam-heading.svg      # Success heading text
└── assets/
    ├── candidate-placeholder.svg  # Candidate photo placeholder
    └── symbol-placeholder.svg     # Party symbol placeholder
```

## 🔄 How to Replace Images

### 1. Candidate Photos & Party Symbols

**Location in code:** `src/App.tsx`

Replace these lines for each candidate:
```typescript
{
  id: 1,
  name: 'Rajesh Kumar',
  party: 'Democratic Party',
  image: '/assets/candidate-placeholder.svg',  // ← Replace this
  symbol: '/assets/symbol-placeholder.svg',     // ← Replace this
}
```

**With actual image paths:**
```typescript
{
  id: 1,
  name: 'Rajesh Kumar',
  party: 'Democratic Party',
  image: '/assets/candidates/rajesh-kumar.jpg',
  symbol: '/assets/symbols/democratic-party.png',
}
```

### 2. Organize Your Images

Create folders for better organization:
```bash
public/
├── assets/
│   ├── candidates/
│   │   ├── rajesh-kumar.jpg
│   │   ├── priya-sharma.jpg
│   │   └── ...
│   └── symbols/
│       ├── democratic-party.png
│       ├── national-party.png
│       └── ...
```

### 3. VVPAT Machine Image

**File:** `public/vvpat-machine.svg`

Replace with actual VVPAT machine photo:
- **Format:** PNG or JPG recommended
- **Dimensions:** 400x800px (or similar aspect ratio)
- **Name:** `vvpat-machine.png`

Update in code: `src/components/VVPAT.tsx`
```typescript
src="/vvpat-machine.png"  // Change from .svg to .png
```

### 4. Success Page Decorations

**Files:**
- `public/decoration.svg` - Main decoration
- `public/decoration-blur.svg` - Blurred overlay

Replace with:
- `decoration.png` (600x400px recommended)
- `decoration-blur.png` (600x400px recommended)

### 5. Success Icons

**Files:**
- `public/success-icon.svg` - Success checkmark
- `public/check-icon.svg` - Voted badge
- `public/evm-icon.svg` - EVM icon

Can keep as SVG or replace with PNG (recommended size: 100x100px)

### 6. Malayalam Heading

**File:** `public/malayalam-heading.svg`

Replace with actual Malayalam text image:
- **Format:** PNG with transparency
- **Dimensions:** 460x100px recommended
- **Background:** Transparent

## 📐 Recommended Image Specifications

| Asset Type | Format | Size | Notes |
|------------|--------|------|-------|
| Candidate Photo | JPG/PNG | 200x200px | Square, good lighting |
| Party Symbol | PNG | 200x200px | Transparent background |
| VVPAT Machine | PNG | 400x800px | Clear, centered |
| Decorations | PNG | 600x400px | Transparent background |
| Icons | SVG/PNG | 100x100px | Simple, clear |
| Malayalam Text | PNG | 460x100px | High contrast |

## 🎨 Image Optimization Tips

### For Best Performance:

1. **Compress Images**
   - Use tools like TinyPNG or ImageOptim
   - Target: < 100KB per image

2. **Use Appropriate Formats**
   - Photos: JPG (quality 85%)
   - Graphics/Logos: PNG or SVG
   - Icons: SVG preferred

3. **Resize Before Upload**
   - Don't use large images and scale down in CSS
   - Use exact dimensions needed

4. **WebP Format** (optional, modern browsers)
   ```typescript
   image: '/assets/candidates/rajesh-kumar.webp',
   ```

## 🚀 Quick Replace Example

### Before (Current):
```typescript
const wardCandidates: Candidate[] = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    party: 'Democratic Party',
    image: '/assets/candidate-placeholder.svg',
    symbol: '/assets/symbol-placeholder.svg',
  },
];
```

### After (With Real Images):
```typescript
const wardCandidates: Candidate[] = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    party: 'Democratic Party',
    image: '/assets/candidates/rajesh-kumar.jpg',
    symbol: '/assets/symbols/lotus.png',
  },
];
```

## 📝 Checklist for Image Replacement

- [ ] Collect all candidate photos (proper format & size)
- [ ] Collect all party symbols (transparent background)
- [ ] Get VVPAT machine photo
- [ ] Get decoration images
- [ ] Get success page icons
- [ ] Get Malayalam heading image
- [ ] Optimize all images (compress)
- [ ] Organize in proper folders
- [ ] Update paths in `App.tsx`
- [ ] Update paths in component files (if needed)
- [ ] Test in browser
- [ ] Verify on mobile devices

## 🔧 After Replacing Images

1. Refresh browser (Ctrl+F5 or Cmd+Shift+R)
2. Check all three tabs (Ward/Block/District)
3. Test complete voting flow
4. Verify VVPAT slip display
5. Check success page appearance

## ⚠️ Common Issues

### Images Not Showing?
- Check file path is correct (case-sensitive)
- Ensure images are in `public/` folder
- Hard refresh browser (Ctrl+F5)
- Check browser console for errors

### Images Too Large?
- Compress using online tools
- Resize to recommended dimensions
- Consider using WebP format

### Images Look Pixelated?
- Use higher resolution source images
- Ensure 2x size for retina displays
- Use vector (SVG) for logos when possible

## 💡 Pro Tips

1. **Keep originals:** Save uncompressed originals separately
2. **Naming convention:** Use lowercase, hyphens, no spaces
3. **Version control:** Keep image versions if updating
4. **Alt text:** Update alt attributes for accessibility
5. **Lazy loading:** Consider for many images (future enhancement)

---

**Current Status:** ✅ Dummy placeholders in place
**Ready for:** 🔄 Real image replacement
**Last Updated:** December 6, 2025
