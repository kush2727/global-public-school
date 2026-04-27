# Quick Start Guide - Global Public School Website

## 🚀 Get Started in 5 Minutes

### Step 1: Download Files
- Download all files from the repository
- Keep the folder structure intact

### Step 2: Add School Logo
1. Save your school logo as `logo.png`
2. Place it in the `assets/` folder
3. Logo will appear in navbar, hero, and footer

### Step 3: Add Gallery Images
1. Prepare 6 school photos (classroom, sports, lab, events, culture, campus)
2. Save as: `gallery-1.jpg` through `gallery-6.jpg`
3. Place in `assets/` folder
4. Recommended size: 400x300px each

### Step 4: Update Contact Information
Open `index.html` and find these sections:

**Phone Number:**
```html
<a href="tel:+919876543210">+91 98765 43210</a>
```
Replace `+919876543210` with your actual number

**Email:**
```html
<a href="mailto:info@globalpublicschool.edu">info@globalpublicschool.edu</a>
```
Replace with your email

**Address:**
```html
<p>Kochi, Kerala 682308<br>India</p>
```
Replace with your school address

**WhatsApp:**
```html
<a href="https://wa.me/919876543210" class="whatsapp-btn">
```
Replace number with your WhatsApp number

### Step 5: Open in Browser
- Double-click `index.html`
- Or use VS Code Live Server
- Website opens in your default browser

## ✅ Verification Checklist

- [ ] Logo appears in navbar
- [ ] Logo appears in footer
- [ ] Gallery images load
- [ ] Phone number is correct
- [ ] Email is correct
- [ ] Address is correct
- [ ] WhatsApp button works
- [ ] All links work
- [ ] Mobile menu works
- [ ] Forms submit

## 🎨 Customization (Optional)

### Change Colors
Edit `styles.css` line 7-20:
```css
:root {
    --primary-green: #1a7d4a;      /* School color */
    --accent-orange: #ff8c00;      /* Button color */
    /* ... */
}
```

### Update School Name
Search for "Global Public School" in `index.html` and replace with your school name

### Add/Remove Sections
Copy any section and modify the content. Update navigation menu accordingly.

### Update Google Map
1. Go to Google Maps
2. Search for your school
3. Click "Share" → "Embed a map"
4. Copy the iframe code
5. Replace the map in Contact section

## 📱 Test on Mobile

### Using Browser DevTools
1. Open website in Chrome/Firefox
2. Press F12 to open DevTools
3. Click mobile icon (top-left)
4. Test on different screen sizes

### Using Real Device
1. Find your computer's IP address
2. On mobile, visit: `http://YOUR_IP:5500`
3. Test all features

## 🌐 Deploy to Internet

### Option 1: Netlify (Easiest)
1. Go to netlify.com
2. Drag and drop your project folder
3. Website goes live instantly
4. Get free domain

### Option 2: GitHub Pages
1. Create GitHub account
2. Create new repository
3. Upload files
4. Enable GitHub Pages in settings
5. Website available at `username.github.io/repo-name`

### Option 3: Traditional Hosting
1. Buy domain and hosting
2. Upload files via FTP
3. Website goes live

## 🔧 Common Customizations

### Change Hero Heading
Find in `index.html`:
```html
<h1 class="hero-title">Shaping Bright Futures at Global Public School</h1>
```

### Update Mission/Vision
Find in `index.html`:
```html
<div class="mission">
    <h3><i class="fas fa-bullseye"></i> Our Mission</h3>
    <p>Your mission text here...</p>
</div>
```

### Modify Testimonials
Find in `index.html`:
```html
<p class="testimonial-text">"Your testimonial here..."</p>
<p class="testimonial-author">- Parent Name</p>
```

### Update Stats
Find in `index.html`:
```html
<div class="stat-number" data-target="500">0</div>
<p class="stat-label">Students</p>
```

## 📧 Email Integration

To make contact form send emails, you need a backend service:

### Using Formspree (Free)
1. Go to formspree.io
2. Create account
3. Get your form endpoint
4. Update form action in HTML

### Using EmailJS (Free)
1. Go to emailjs.com
2. Create account
3. Add JavaScript code to script.js
4. Forms send emails directly

## 🐛 Troubleshooting

**Images not showing?**
- Check file names match exactly
- Ensure images are in `assets/` folder
- Clear browser cache (Ctrl+Shift+Delete)

**Styles look wrong?**
- Refresh page (Ctrl+F5)
- Check CSS file path
- Verify no CSS conflicts

**Mobile menu not working?**
- Check JavaScript is enabled
- Test on actual mobile device
- Check browser console for errors

**Forms not submitting?**
- Check form validation
- Verify email format
- Check phone number format

## 📞 Support Resources

- **HTML Help**: https://developer.mozilla.org/en-US/docs/Web/HTML
- **CSS Help**: https://developer.mozilla.org/en-US/docs/Web/CSS
- **JavaScript Help**: https://developer.mozilla.org/en-US/docs/Web/JavaScript
- **Font Awesome Icons**: https://fontawesome.com/icons

## 🎓 Learning Path

1. **Understand Structure** - Read index.html
2. **Learn Styling** - Study styles.css
3. **Understand Interactivity** - Review script.js
4. **Customize Content** - Update text and images
5. **Deploy** - Put online using Netlify or GitHub Pages

## 📊 Performance Tips

1. **Compress Images** - Use TinyPNG.com
2. **Minimize CSS/JS** - Use online minifiers
3. **Use CDN** - For fonts and icons
4. **Enable Caching** - On your hosting
5. **Monitor Speed** - Use PageSpeed Insights

## 🔐 Security Checklist

- [ ] Update all contact information
- [ ] Remove placeholder content
- [ ] Add SSL certificate (HTTPS)
- [ ] Enable form validation
- [ ] Add CAPTCHA to forms
- [ ] Regular backups
- [ ] Monitor for vulnerabilities

## 🎯 Next Steps

1. ✅ Add your logo and images
2. ✅ Update contact information
3. ✅ Customize colors and content
4. ✅ Test on mobile devices
5. ✅ Deploy to internet
6. ✅ Share with parents and students
7. ✅ Monitor analytics
8. ✅ Gather feedback
9. ✅ Make improvements
10. ✅ Keep content updated

## 📝 Maintenance

- Update gallery images regularly
- Keep testimonials fresh
- Update news/events
- Monitor contact form submissions
- Check for broken links
- Update social media links
- Refresh content seasonally

---

**You're all set! Your premium school website is ready to go live! 🎉**

For detailed information, see README.md
