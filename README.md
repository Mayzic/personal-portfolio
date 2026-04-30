# 🚀 Personal Portfolio - Data Engineer & DevOps

> Modern portfolio website showcasing real projects in Data Engineering, DevOps, and Full-Stack development

## 📋 Overview

This is my personal portfolio website built with React, TypeScript, and modern web technologies. It demonstrates my skills in Data Engineering, DevOps automation, and Full-Stack development through real-world projects.

## ✨ Features

- 🎨 **Modern Design**: Beautiful UI with TailwindCSS and smooth animations
- 📱 **Responsive**: Works perfectly on all devices
- 🌙 **Dark Theme**: Eye-friendly dark mode by default
- ⚡ **Performance**: Optimized build with lazy loading
- 🔗 **Project Links**: Direct links to GitHub repositories and live demos
- 🎮 **Interactive Elements**: Dino game, contact modal, certificate viewer
- 📊 **Tech Stack**: Comprehensive technology showcase
- 🚧 **404 Page**: Custom DevOps-themed error page with animations

## 🏗️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **TailwindCSS** for styling
- **Framer Motion** for animations
- **Lucide React** for icons

### UI Components
- **Radix UI** for accessible components
- **shadcn/ui** for beautiful UI components

### Build Tools
- **Vite** for bundling
- **PostCSS** for CSS processing
- **TypeScript** for type safety

## 📁 Project Structure

```
personal-portfolio/
├── src/
│   ├── components/          # React components
│   │   ├── AboutMe.tsx     # Personal information
│   │   ├── Portfolio.tsx   # Projects showcase
│   │   ├── TechStack.tsx   # Technology stack
│   │   └── ...
│   ├── App.tsx              # Main application
│   └── main.tsx             # Entry point
├── public/
│   ├── 404.html             # Custom 404 page
│   ├── photos/              # Project screenshots
│   └── certificates/        # Certificates
├── dist/                    # Build output
├── DEPLOY_YANDEX_CLOUD.md  # Deployment guide
└── README.md               # This file
```

## 🎯 Projects Showcased

### 1. [Legal Monitor API](https://github.com/Mayzic/sber-legal-monitor)
- **Role**: Database creation & DevOps
- **Tech**: Python, GigaChat API, ChromaDB, Docker
- **Description**: Legal document analysis system with RAG database

### 2. [Хакатон «Новое IT»](https://github.com/Mayzic/newIT)
- **Role**: Full-stack development & DevOps
- **Demo**: https://www.molodezh-59.ru/
- **Tech**: React, TypeScript, Nginx, SSL, VPS
- **Description**: Hackathon platform with production infrastructure

### 3. [Full-Stack Ops Automation](https://github.com/Mayzic/full-stack-ops-automation)
- **Role**: Enterprise DevOps automation
- **Tech**: Terraform, Ansible, CI/CD, Prometheus, Grafana
- **Description**: Complete Infrastructure as Code pipeline

### 4. [SkyStream](https://github.com/Mayzic/skystream)
- **Role**: Data collection & API development
- **Tech**: Node.js, HTTP requests, JSON processing
- **Description**: Flight price aggregation system

### 5. [PlaceToMess](https://github.com/placetomess/placetomess)
- **Role**: Full-stack development
- **Status**: 🚧 In Development
- **Tech**: Node.js, React, MongoDB, Socket.IO
- **Description**: Modern enterprise messenger

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/Mayzic/personal-portfolio.git
cd personal-portfolio

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# Add any environment variables here
```

## 📦 Deployment

### Static Hosting

The project is optimized for static hosting:

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Deploy `dist/` folder** to any static hosting service:
   - Yandex Cloud Object Storage
   - GitHub Pages
   - Netlify
   - Vercel
   - Any static hosting

### Yandex Cloud Object Storage

See [DEPLOY_YANDEX_CLOUD.md](./DEPLOY_YANDEX_CLOUD.md) for detailed deployment instructions.

## 🎨 Customization

### Adding New Projects

1. Update `src/components/Portfolio.tsx`:
   ```typescript
   const projects = [
     // ... existing projects
     {
       id: 6,
       title: "Your New Project",
       description: "Project description",
       tags: ["Tech1", "Tech2"],
       category: "Data Pipelines",
       gradient: "from-primary to-secondary"
     }
   ];
   ```

2. Add GitHub/demo links in the same file

### Updating Tech Stack

Edit `src/components/TechStack.tsx`:
```typescript
const techStack = {
  "Data Engineering": ["Python", "SQL", "Your Tech"],
  // ... other categories
};
```

### Personal Information

Update `src/components/AboutMe.tsx` with your:
- Name and location
- Education
- Contact information
- Personal description

## 🌟 Features

### Interactive Elements
- **Dino Game**: Classic Chrome dino game
- **Contact Modal**: Contact form with validation
- **Certificate Modal**: View certificates and achievements
- **Photo Carousel**: Image gallery with navigation

### Animations
- **Smooth Scrolling**: Animated navigation between sections
- **Hover Effects**: Interactive cards and buttons
- **Loading Animations**: Smooth transitions
- **404 Page**: DevOps-themed animated error page

### Performance
- **Code Splitting**: Automatic bundle splitting
- **Image Optimization**: WebP format with fallbacks
- **Lazy Loading**: Components load on demand
- **Caching**: Optimized build for production

## 🔧 Configuration

### Vite Configuration

The `vite.config.ts` file is configured for:
- Static deployment with `base: './'`
- Path aliases (`@/` for `src/`)
- Asset optimization
- Development server settings

### TailwindCSS Configuration

Custom theme with:
- Dark mode by default
- Custom color palette
- Responsive breakpoints
- Animation utilities

## 📱 Responsive Design

The portfolio is fully responsive:
- **Mobile**: 320px and up
- **Tablet**: 768px and up
- **Desktop**: 1024px and up
- **Large Desktop**: 1440px and up

## 🛠️ Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint (if configured)
```

### Code Style

- **TypeScript** for type safety
- **ESLint** for code quality (configured)
- **Prettier** for code formatting (configured)
- **Conventional Commits** for commit messages

## 🤝 Contributing

This is a personal portfolio, but contributions are welcome for:
- Bug fixes
- Performance improvements
- New features
- Documentation improvements

Feel free to fork and customize for your own portfolio!

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🌐 Live Demo

The portfolio is deployed at: [Your Domain Here]

## 📞 Contact

- **GitHub**: [@Mayzic](https://github.com/Mayzic)
- **Email**: [Your Email Here]
- **Telegram**: [Your Telegram Here]

## 🙏 Acknowledgments

- **React Team** for the amazing framework
- **Vite** for the blazing fast build tool
- **TailwindCSS** for the utility-first CSS framework
- **Framer Motion** for smooth animations
- **shadcn/ui** for beautiful UI components

---

⭐ If you like this portfolio, consider giving it a star on GitHub!

Made with ❤️ and lots of ☕ by [Pavel Shumkov](https://github.com/Mayzic)
