# Bhupathi's Portfolio Website

A modern, responsive portfolio website built with React, Vite, and TailwindCSS. This portfolio showcases professional experience in AML/KYC Compliance, Transaction Monitoring, and Quality Assurance.

## 🚀 Features

- **Responsive Design**: Fully responsive layout that works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Clean and professional design with smooth animations and transitions
- **Fast Performance**: Built with Vite for lightning-fast development and optimized production builds
- **Contact Form**: Integrated contact form with EmailJS support and mailto fallback
- **Easy Customization**: All content managed through a single data file (`src/data/profile.ts`)
- **SEO Friendly**: Semantic HTML and proper meta tags for better search engine visibility

## 📋 Sections

1. **Hero Section**: Introduction with name, role, and call-to-action buttons
2. **About Me**: Professional summary and career highlights
3. **Technologies & Tools**: Categorized display of technical skills and tools
4. **Services**: Key services and areas of expertise
5. **Projects/Case Studies**: Showcase of professional projects (placeholder for updates)
6. **Contact**: Contact form with direct email option and social links

## 🛠️ Tech Stack

- **React 18.3.1**: Modern React with hooks
- **TypeScript**: Type-safe development
- **Vite 6.0.5**: Next-generation frontend tooling
- **TailwindCSS 3.4.17**: Utility-first CSS framework
- **EmailJS**: Contact form email integration
- **PostCSS & Autoprefixer**: CSS processing

## 📦 Installation

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Steps

1. Clone the repository:
```bash
git clone <repository-url>
cd Bhupathi-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. (Optional) Set up EmailJS for contact form:
   - Create a free account at [EmailJS](https://www.emailjs.com/)
   - Create an email service and template
   - Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   - Fill in your EmailJS credentials in `.env`:
   ```
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:3000`

## 🎨 Customization

### Updating Content

All content is centralized in `src/data/profile.ts`. Update this file to change:

- Personal information (name, email, phone, location)
- Hero section content
- About me description
- Technologies and tools
- Services offered
- Projects/case studies
- Social media links

Example:
```typescript
export const name = "Your Name";
export const role = "Your Role";
export const email = "your.email@example.com";
// ... and more
```

### Updating Resume

Replace the file `public/resume.pdf` with your own resume PDF.

### Styling

- **Colors**: Modify `tailwind.config.js` to change the primary color scheme
- **Fonts**: Update font imports in `src/index.css`
- **Animations**: Customize animations in `src/index.css`

### Adding New Sections

1. Create a new component in `src/sections/`
2. Import and add it to `src/App.tsx`
3. Update the navigation links in `src/components/Navbar.tsx`

## 📧 EmailJS Setup (Optional)

If you want the contact form to send emails directly:

1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Create an email service (Gmail, Outlook, etc.)
3. Create an email template with these variables:
   - `{{from_name}}`: Sender's name
   - `{{from_email}}`: Sender's email
   - `{{message}}`: Message content
4. Get your Service ID, Template ID, and Public Key
5. Add them to your `.env` file

**Note**: If EmailJS is not configured, the contact form will automatically fall back to opening the user's default email client (mailto).

## 🏗️ Build for Production

Build the project for production:
```bash
npm run build
```

The optimized files will be in the `dist` folder, ready for deployment.

Preview the production build locally:
```bash
npm run preview
```

## 🚀 Deployment

### Netlify (Recommended)

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Add environment variables in Netlify dashboard (if using EmailJS)
5. Deploy!

### Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Vercel will auto-detect Vite configuration
4. Add environment variables (if using EmailJS)
5. Deploy!

### Other Platforms

The `dist` folder can be deployed to any static hosting service:
- GitHub Pages
- AWS S3 + CloudFront
- Firebase Hosting
- Cloudflare Pages

## 📁 Project Structure

```
Bhupathi-portfolio/
├── public/
│   └── resume.pdf          # Your resume PDF
├── src/
│   ├── components/
│   │   ├── Navbar.tsx      # Navigation bar
│   │   └── Footer.tsx      # Footer component
│   ├── sections/
│   │   ├── Hero.tsx        # Hero section
│   │   ├── About.tsx       # About section
│   │   ├── Technologies.tsx # Tech stack section
│   │   ├── Services.tsx    # Services section
│   │   ├── Projects.tsx    # Projects section
│   │   └── Contact.tsx     # Contact form section
│   ├── data/
│   │   └── profile.ts      # All content data (EDIT THIS!)
│   ├── App.tsx             # Main app component
│   ├── main.tsx            # Entry point
│   ├── index.css           # Global styles
│   └── vite-env.d.ts       # TypeScript definitions
├── index.html              # HTML template
├── package.json            # Dependencies
├── vite.config.ts          # Vite configuration
├── tailwind.config.js      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── README.md               # This file
```

## 🎯 TODO / Improvements

- [ ] Update `src/data/profile.ts` with actual CV content
- [ ] Replace placeholder projects with real case studies
- [ ] Add actual metrics and measurable outcomes to services
- [ ] Add professional headshot/photo to Hero section
- [ ] Set up EmailJS for contact form (optional)
- [ ] Add Google Analytics or similar tracking (optional)
- [ ] Add blog section (optional)
- [ ] Add testimonials section (optional)
- [ ] Implement dark mode toggle functionality
- [ ] Add loading animations for better UX

## 📝 Notes

### Content Placeholders

The following sections contain placeholder content that should be updated:

1. **Technologies & Tools**: Update with actual tools and technologies you use
2. **Projects**: Replace placeholder projects with real case studies from your experience
3. **Social Links**: Add your actual LinkedIn, GitHub, and Twitter profiles
4. **About Me**: Expand with more specific details about your career journey

### Design Matching

This portfolio is inspired by modern developer portfolios but adapted for AML/KYC/Compliance professionals. Key adaptations:

- Renamed "Projects" to "Case Studies" to better fit the domain
- Focused on compliance, risk management, and quality assurance services
- Emphasized regulatory knowledge and operational excellence
- Professional color scheme suitable for corporate environments

### Performance Tips

- Images are lazy-loaded for better performance
- Minimal dependencies to keep bundle size small
- TailwindCSS purges unused styles in production
- Vite optimizes assets automatically

## 🤝 Contributing

This is a personal portfolio project, but suggestions and improvements are welcome!

## 📄 License

This project is open source and available under the MIT License.

## 📞 Contact

For questions or feedback, please use the contact form on the website or reach out via email.

---

**Made with ❤️ by Bhupathi**