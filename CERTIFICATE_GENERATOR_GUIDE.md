# Certificate Generator - Complete Guide

## Overview

Your new **Professional Certificate Generator** is a fully-functional tool designed for Pass The Excellence to create, customize, and download certificates for students completing German language courses.

## Features

### ✨ Key Improvements

1. **Professional UI/UX**
   - Modern, clean interface with intuitive layout
   - Dark mode support
   - Responsive design (works on desktop and tablets)
   - Clear visual feedback with status messages
   - Easy-to-understand workflow

2. **Complete Functionality**
   - Generate certificates for male and female students
   - Support for all language levels (A1, A2, B1, B2, C1, C2)
   - Real-time preview generation
   - Download in **PNG** (image) and **PDF** formats
   - Download individual or batch certificates

3. **Form Fields**
   - **Student Name** - Full name of the student
   - **Gender** - Selects the appropriate certificate template (Male/Female)
   - **Language Level** - A1 through C2 proficiency levels
   - **Course Duration** - e.g., "3 Months", "6 Weeks", "12 Weeks"
   - **Completion Date** - Date picker for certificate date
   - **Instructor Name** - Optional instructor name

4. **Certificate Templates**
   - Two separate templates: Male and Female versions
   - Located in `/public/male-certificate.pdf` and `/public/female-certificate.pdf`
   - High-resolution rendering at 2.5x scale for quality output

5. **Smart Rendering**
   - Auto-scaling text to fit template areas
   - Proper font sizing based on certificate dimensions
   - Automatic date formatting (e.g., "15 March 2025")
   - Text color: Professional dark gray (#2f2f2f)

## How to Use

### Step 1: Fill Student Information

1. Enter the student's **full name**
2. Select the appropriate **gender** (determines template)
3. Choose the **language level** (A1-C2)
4. Enter the **course duration**
5. Select the **completion date**
6. (Optional) Add instructor name

### Step 2: Generate Preview

1. Click the **"Generate Preview"** button
2. The certificate will be rendered and displayed on the right side
3. Wait for the loading indicator to finish

### Step 3: Download Certificate

Choose your download format:

#### Individual Template Download

- **Download as PNG** - High-quality image file
- **Download as PDF** - Professional PDF document

#### Batch Download

- **Male Template (PNG)** - Download just the male version as image
- **Male Template (PDF)** - Download just the male version as PDF
- **Female Template (PNG)** - Download just the female version as image
- **Female Template (PDF)** - Download just the female version as PDF

### Step 4: Share or Print

- **PNG files** - Perfect for digital sharing, social media, or printing
- **PDF files** - Professional format for archiving and formal documentation

## Technical Details

### File Locations

- Component: [components/ui/tools/CertificateGenerator.tsx](components/ui/tools/CertificateGenerator.tsx)
- Page: [app/tools/page.tsx](app/tools/page.tsx)
- Templates:
  - [public/male-certificate.pdf](public/male-certificate.pdf)
  - [public/female-certificate.pdf](public/female-certificate.pdf)

### Dependencies

- **jsPDF** - PDF generation
- **pdfjs-dist** - PDF rendering to canvas
- **Next.js Image** - Optimized image display
- **Lucide React** - Icons

### Rendering Process

1. User fills form and clicks "Generate Preview"
2. Template PDF is loaded and rendered to canvas at 2.5x scale
3. Student information is drawn on the canvas using canvas API
4. Preview is displayed as PNG image
5. User downloads in preferred format

### Text Positioning

The component uses normalized coordinates (0-1) for text placement:

- **Name**: Centered, positioned at 44% down the certificate
- **Course Level**: Centered, positioned at 57% down (in sentence)
- **Duration**: Left-aligned, positioned at 70% down
- **Completion Date**: Left-aligned, positioned at 73% down

### Font Styles

- **Student Name**: Georgia serif, 600 weight, large size
- **Course Details**: Arial/sans-serif, regular weight, smaller size
- **Text Color**: #2f2f2f (professional dark gray)

## Troubleshooting

### Certificate Not Showing in Preview

- Ensure all required fields are filled
- Check that the completion date is valid
- Verify that the certificate template PDFs exist in `/public/`

### Text Appears Cut Off

- Text automatically scales to fit the designated areas
- If text is too long, it will reduce font size
- Keep names reasonable length for best appearance

### Download Not Working

- Check browser console for errors
- Ensure pop-ups are not blocked
- Try a different browser
- Verify disk space is available

### Template File Not Found

- Check that `/public/male-certificate.pdf` exists
- Check that `/public/female-certificate.pdf` exists
- File names are case-sensitive

## Customization Guide

### Adding New Language Levels

Edit [components/ui/tools/CertificateGenerator.tsx](components/ui/tools/CertificateGenerator.tsx) and add to the courseLevel select:

```jsx
<option value="D1">D1 - Expert</option>
<option value="D2">D2 - Mastery Plus</option>
```

### Changing Text Color

Open the component and modify the `certificateStyle` object:

```jsx
const certificateStyle = {
  color: "#000000", // Change to desired color
  nameFontFamily: "Georgia, 'Times New Roman', serif",
  detailsFontFamily: "Arial, sans-serif",
};
```

### Adjusting Text Positioning

Modify the `TEMPLATE_PLACEMENTS` object for each template:

```jsx
name: { x: 0.5, y: 0.446, maxWidth: 0.62, align: "center" },
//     ↑ horizontal (0=left, 0.5=center, 1=right)
//         ↑ vertical (0=top, 1=bottom)
//               ↑ how much width it can use
```

### Changing Fonts

Edit the `drawText` function to use different fonts:

```jsx
// Change "Georgia, 'Times New Roman', serif" to any available font
ctx.font = `600 ${fontSize}px "Your Font Name", fallback`;
```

## Performance Notes

- Certificate rendering typically takes 1-2 seconds
- File size: PNG ~500KB, PDF ~1-2MB
- Works best on modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled

## Browser Compatibility

✅ Chrome/Chromium (Latest)
✅ Firefox (Latest)
✅ Safari (Latest)
✅ Edge (Latest)
⚠️ Older versions may have compatibility issues with PDF.js

## Future Enhancement Ideas

1. **Batch Upload** - Upload CSV of student names and generate certificates for all
2. **Custom Templates** - Allow institutes to upload their own certificate designs
3. **Email Integration** - Send certificates directly to students
4. **Digital Signatures** - Add institute signature to certificates
5. **QR Code** - Generate QR codes linking to certificate verification
6. **Multi-language** - Support for multiple languages on certificates
7. **Certificate Database** - Store generated certificates with student records
8. **Duplicate Check** - Prevent duplicate certificates for same student

## Support & Issues

For issues or feature requests:

1. Check the troubleshooting section above
2. Verify template PDF files are in place
3. Check browser console for JavaScript errors
4. Test with a different browser
5. Clear browser cache and try again

## Credits

- UI Framework: Tailwind CSS
- PDF Library: pdf.js + jsPDF
- Icons: Lucide React
- Built for: Pass The Excellence

---

**Last Updated:** March 2025  
**Version:** 2.0 (Professional Edition)
