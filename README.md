# DevToolsHub

A professional collection of developer tools built with Next.js 14, featuring advanced algorithms, beautiful interfaces, and modern development workflows. DevToolsHub provides essential utilities for developers including code diff checking, JSON formatting, and more.

![DevToolsHub](https://img.shields.io/badge/Next.js-14.0.0-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3.0-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

### 🔍 Advanced Code Diff Checker
- **Multiple Diff Algorithms**: Myers, Character-based, and Word-based diff algorithms
- **Syntax Highlighting**: Support for 20+ programming languages
- **Multiple View Modes**: Side-by-side, unified, and inline comparison views
- **Advanced Options**: Ignore whitespace, case sensitivity, and customizable settings
- **File Upload Support**: Drag & drop or browse to upload files
- **Export Options**: Export results as HTML, PDF, text, or Markdown
- **Real-time Comparison**: Instant diff calculation with debounced input
- **Mobile Responsive**: Optimized for all device sizes

### 📄 JSON Formatter & Validator
- **JSON Validation**: Real-time validation with detailed error reporting
- **Pretty Formatting**: Beautify JSON with customizable indentation
- **Minification**: Compress JSON to save space
- **Syntax Highlighting**: Beautiful syntax highlighting for JSON
- **File Support**: Upload and download JSON files
- **Statistics**: Character count, line count, and validation status
- **Keyboard Shortcuts**: Power user shortcuts for efficiency
- **Template Library**: Pre-built JSON templates for common use cases

### 🎨 Modern UI/UX
- **Dark Mode Support**: Automatic theme switching with system preference detection
- **Responsive Design**: Mobile-first design that works on all devices
- **Accessibility**: WCAG compliant with keyboard navigation support
- **Performance Optimized**: Fast loading with optimized algorithms
- **Professional Design**: Clean, modern interface with smooth animations

## 🚀 Getting Started

### Prerequisites

- Node.js 18.0 or later
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/DevToolsHub-NextJS.git
   cd DevToolsHub-NextJS
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

### Building for Production

```bash
npm run build
npm start
```

## 🛠️ Tech Stack

### Core Technologies
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **React 18**: Modern React with hooks

### UI Components
- **Radix UI**: Accessible component primitives
- **Lucide React**: Beautiful icon library
- **Custom Components**: Tailored UI components

### Development Tools
- **ESLint**: Code linting and formatting
- **PostCSS**: CSS processing
- **Autoprefixer**: CSS vendor prefixing

## 📁 Project Structure

```
DevToolsHub-NextJS/
├── app/                          # Next.js App Router
│   ├── diff-checker/            # Code diff checker tool
│   │   ├── components/          # Diff-specific components
│   │   ├── utils/               # Diff algorithms and utilities
│   │   └── page.tsx             # Main diff checker page
│   ├── json-formatter/          # JSON formatter tool
│   │   ├── components/          # JSON-specific components
│   │   └── page.tsx             # Main JSON formatter page
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Homepage
├── components/                   # Shared components
│   ├── ui/                      # Reusable UI components
│   ├── Header.tsx               # Navigation header
│   ├── FeaturesSection.tsx      # Features showcase
│   └── ThemeProvider.tsx        # Theme context provider
├── hooks/                       # Custom React hooks
│   ├── useDiff.ts               # Diff calculation logic
│   ├── useJsonFormatter.ts      # JSON formatting logic
│   ├── useTheme.ts              # Theme management
│   └── useLocalStorage.ts       # Local storage utilities
├── lib/                         # Utility libraries
│   ├── utils.ts                 # General utilities
│   ├── themes.ts                # Theme configurations
│   └── shortcuts.ts             # Keyboard shortcuts
├── types/                       # TypeScript type definitions
└── public/                      # Static assets
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## 🎯 Key Features Deep Dive

### Code Diff Checker

The diff checker supports multiple algorithms and view modes:

- **Myers Algorithm**: Fast, efficient diff algorithm
- **Character-based**: Character-level comparison
- **Word-based**: Word-level comparison for better readability

**Supported Languages:**
- JavaScript/TypeScript
- Python, Java, C++, C#
- PHP, Ruby, Go, Rust
- HTML, CSS, JSON, XML
- SQL, YAML, Markdown
- And many more...

### JSON Formatter

Advanced JSON processing capabilities:

- **Validation**: Real-time JSON validation with detailed error messages
- **Formatting**: Customizable indentation (2, 4 spaces, tabs)
- **Minification**: Remove all unnecessary whitespace
- **Statistics**: Character count, line count, validation status
- **Templates**: Pre-built templates for common JSON structures

## 🌙 Theme System

DevToolsHub features a comprehensive theme system:

- **Light Mode**: Clean, bright interface
- **Dark Mode**: Easy-on-the-eyes dark theme
- **System Mode**: Automatically follows system preference
- **Persistent**: Theme preference saved in localStorage

## ⌨️ Keyboard Shortcuts

### Global Shortcuts
- `Ctrl/Cmd + K` - Open command palette
- `Ctrl/Cmd + /` - Toggle keyboard shortcuts modal
- `Ctrl/Cmd + D` - Toggle dark mode

### Diff Checker Shortcuts
- `Ctrl/Cmd + Enter` - Calculate diff
- `Ctrl/Cmd + S` - Save/export results
- `Ctrl/Cmd + R` - Reset inputs

### JSON Formatter Shortcuts
- `Ctrl/Cmd + Enter` - Format JSON
- `Ctrl/Cmd + M` - Minify JSON
- `Ctrl/Cmd + S` - Save formatted JSON

## 🔒 Privacy & Security

- **Client-side Processing**: All operations happen in your browser
- **No Data Collection**: No user data is sent to external servers
- **Local Storage**: Preferences saved locally on your device
- **Open Source**: Full source code available for review

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### Development Setup

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Run tests: `npm run test`
5. Commit your changes: `git commit -m 'Add amazing feature'`
6. Push to the branch: `git push origin feature/amazing-feature`
7. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Radix UI](https://www.radix-ui.com/) - UI primitives
- [Lucide](https://lucide.dev/) - Icon library
- [Monaco Editor](https://microsoft.github.io/monaco-editor/) - Code editor

## 📞 Support

- 📧 Email: support@devtoolshub.com
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/DevToolsHub-NextJS/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/yourusername/DevToolsHub-NextJS/discussions)

## 🗺️ Roadmap

### Upcoming Features
- [ ] Base64 Encoder/Decoder
- [ ] URL Encoder/Decoder
- [ ] Hash Generator (MD5, SHA-1, SHA-256)
- [ ] Color Picker & Converter
- [ ] Regular Expression Tester
- [ ] API Testing Tool
- [ ] Code Snippet Manager
- [ ] Markdown Editor
- [ ] CSV/Excel Viewer
- [ ] Image Optimizer

### Performance Improvements
- [ ] Web Workers for heavy computations
- [ ] Virtual scrolling for large files
- [ ] Progressive Web App (PWA) support
- [ ] Offline functionality

---

**Made with ❤️ by developers, for developers**

[![GitHub stars](https://img.shields.io/github/stars/yourusername/DevToolsHub-NextJS?style=social)](https://github.com/yourusername/DevToolsHub-NextJS)
[![GitHub forks](https://img.shields.io/github/forks/yourusername/DevToolsHub-NextJS?style=social)](https://github.com/yourusername/DevToolsHub-NextJS)
[![GitHub issues](https://img.shields.io/github/issues/yourusername/DevToolsHub-NextJS)](https://github.com/yourusername/DevToolsHub-NextJS/issues)
