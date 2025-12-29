# Data Analyst Portfolio

A modern, interactive portfolio website with game-like elements designed for data analysts. Built with vanilla HTML, CSS, and JavaScript - no frameworks required!

## Features

- 🎮 **Game-like UI** - Interactive elements with animations and visual effects
- 📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile devices
- ♿ **Accessible** - Keyboard navigation and screen reader support
- 🎨 **Professional Design** - Modern, clean aesthetic suitable for job applications
- ⚡ **Fast & Lightweight** - No dependencies, pure vanilla code
- 📝 **Well Commented** - Easy to understand and modify

## Quick Start

1. **Open the portfolio:**
   - Simply open `index.html` in your web browser
   - Or use a local server (recommended):
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Node.js (with http-server)
     npx http-server
     ```

2. **Customize your information:**
   - Edit `index.html` to update your personal information
   - Modify `styles.css` to change colors and styling
   - Update `script.js` to add custom functionality

## Customization Guide

### 1. Personal Information

**In `index.html`, update:**

- **Name/Title** (Line ~45): Change "PHYSICS ENGINEER" to your title
- **Subtitle** (Line ~46): Update "Data Analyst | Problem Solver | Data Enthusiast"
- **About Section** (Lines ~95-130): Update your background and experience
- **Skills** (Lines ~140-200): Modify skill levels and add/remove skills
- **Projects** (Lines ~210-280): Add your actual projects with links
- **Experience** (Lines ~290-330): Update your work history and education
- **Contact** (Lines ~340-370): Add your email, LinkedIn, and GitHub links

### 2. Color Scheme

**In `styles.css`, modify CSS variables (Lines ~10-25):**

```css
:root {
    --primary-color: #00d4ff;      /* Main accent color */
    --secondary-color: #7b2cbf;    /* Secondary accent */
    --accent-color: #ff006e;       /* Highlight color */
    --bg-dark: #0a0e27;            /* Background */
    --text-primary: #ffffff;       /* Main text */
    /* ... more variables */
}
```

### 3. Skills & Projects

**To add/remove skills:**
- Find the `.skill-category` sections in `index.html`
- Add new skill items following the existing pattern:
```html
<div class="skill-item">
    <div class="skill-name">Your Skill</div>
    <div class="skill-bar">
        <div class="skill-progress" data-level="85"></div>
    </div>
</div>
```

**To add projects:**
- Copy a `.project-card` block
- Update the project title, description, and tech tags
- Add links to your actual project pages

### 4. Statistics

**Update the stats in the About section (Lines ~120-130):**
```html
<div class="stat-number" data-target="100">0</div>
```
Change `data-target` to your actual numbers.

### 5. Contact Form

**To connect the contact form to a backend:**
- In `script.js`, find the `initContactForm()` function
- Replace the simulated submission with actual API call:
```javascript
fetch('your-api-endpoint', {
    method: 'POST',
    body: formData
})
.then(response => response.json())
.then(data => {
    showNotification('Message sent!', 'success');
});
```

## File Structure

```
portfolio/
├── index.html      # Main HTML structure
├── styles.css      # All styling and animations
├── script.js       # Interactive features and functionality
└── README.md       # This file
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Tips

1. **Optimize Images:** If you add project images, compress them first
2. **Minify Code:** For production, minify CSS and JS files
3. **Use CDN:** Consider hosting on GitHub Pages, Netlify, or Vercel

## Deployment

### GitHub Pages
1. Create a GitHub repository
2. Push your files
3. Go to Settings > Pages
4. Select your branch and save

### Netlify
1. Drag and drop the `portfolio` folder to Netlify
2. Your site will be live instantly!

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the portfolio directory
3. Follow the prompts

## Customization Examples

### Change Fonts
In `index.html`, update the Google Fonts link:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont&display=swap" rel="stylesheet">
```
Then update `--font-display` and `--font-body` in `styles.css`.

### Add More Sections
1. Create a new section in `index.html`:
```html
<section id="new-section" class="section">
    <div class="section-container">
        <!-- Your content -->
    </div>
</section>
```
2. Add navigation link
3. Update `script.js` if needed

### Modify Animations
All animations are in `styles.css`. Look for `@keyframes` rules and adjust timing/distance.

## Troubleshooting

**Portfolio not loading?**
- Check browser console for errors
- Ensure all files are in the same directory
- Try using a local server instead of opening directly

**Animations not working?**
- Check browser compatibility
- Ensure JavaScript is enabled
- Look for console errors

**Mobile menu not working?**
- Check that `script.js` is loaded
- Verify the menu toggle button exists

## License

Feel free to use this portfolio template for your own projects!

## Credits

- Fonts: Google Fonts (Orbitron, Inter)
- Design: Custom game-inspired portfolio
- Icons: Unicode characters

---

**Need help?** Check the code comments - everything is well-documented for easy modification!

