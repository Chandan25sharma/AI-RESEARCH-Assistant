# AI Research Assistant

A comprehensive AI-driven system for autonomous research discovery through knowledge synthesis, hypothesis generation, and experiment design.

## 📋 Features

- **PDF Paper Processing**: Upload and analyze scientific papers
- **Knowledge Graph**: Interactive visualization of extracted entities and relationships  
- **AI Hypothesis Generation**: Automated hypothesis creation based on knowledge patterns
- **Experiment Design**: Comprehensive experimental protocol suggestions
- **Research Analytics**: Insights and trends from your research corpus

## 🛠️ Local Development Setup

### Prerequisites

Make sure you have the following installed:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **VS Code** - [Download here](https://code.visualstudio.com/)
- **Git** - [Download here](https://git-scm.com/)

### VS Code Extensions (Recommended)

Install these VS Code extensions for the best development experience:

- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- TypeScript Importer
- Auto Rename Tag
- Prettier - Code formatter
- ESLint

## 🔧 Installation Steps

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd ai-research-assistant
```

### 2. Open in VS Code

```bash
code .
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Set Up Environment Variables

Create a `.env.local` file in the root directory:

```env
# Optional: Add API keys for external services
OPENAI_API_KEY=your_openai_key_here
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### 5. Start Development Server

```bash
npm run dev
```

### 6. Open in Browser

Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
ai-research-assistant/
├── src/
│   ├── app/                  # Next.js app directory
│   │   ├── api/             # API routes
│   │   │   ├── papers/      # Paper processing endpoints
│   │   │   ├── knowledge-graph/ # Graph management
│   │   │   ├── hypothesis/  # Hypothesis generation
│   │   │   └── experiments/ # Experiment design
│   │   ├── globals.css      # Global styles
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Main dashboard
│   ├── components/          # React components
│   │   ├── ui/              # Shadcn UI components
│   │   ├── PaperUpload.tsx
│   │   ├── KnowledgeGraph.tsx
│   │   ├── HypothesisGenerator.tsx
│   │   ├── ExperimentDesigner.tsx
│   │   └── ResearchAnalytics.tsx
│   └── lib/                 # Utility functions
├── public/                  # Static assets
├── .env.local              # Environment variables
├── package.json            # Dependencies
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── README.md               # This file
```

## 🎯 VS Code Development Workflow

### Terminal Integration
- Use VS Code's integrated terminal (`Ctrl/Cmd + ``)
- Run `npm run dev` to start the development server
- The app will auto-reload when you make changes

### File Navigation
- Use `Ctrl/Cmd + P` to quickly open files
- Use `Ctrl/Cmd + Shift + P` for command palette

### Debugging
- Set breakpoints in your code
- Use the VS Code debugger for Node.js
- Check browser console for frontend issues

### Code Formatting
- Install Prettier extension
- Enable "Format on Save" in VS Code settings
- Code will auto-format when you save

## 📦 Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run format       # Format code with Biome

# Component Management
npx shadcn@latest add button    # Add new shadcn components
```

## 🔧 Development Tips

- **Hot Reload**: The development server supports hot reload - changes appear instantly
- **Component Library**: Use shadcn/ui components from `src/components/ui/`
- **Styling**: Use Tailwind CSS classes for styling
- **API Testing**: Test API endpoints at `http://localhost:3000/api/`

## 🐛 Common Issues & Solutions

### Issue: Port 3000 already in use

```bash
# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use a different port
npm run dev -- --port 3001
```

### Issue: Dependencies not installing

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: TypeScript errors

```bash
# Check types
npm run lint
```

## 🔮 Next Steps for Enhancement

- **Real PDF Processing**: Replace mock data with actual PDF parsing
- **Database Integration**: Add PostgreSQL + Neo4j for data persistence  
- **AI Integration**: Connect with OpenAI API for advanced hypothesis generation
- **External APIs**: Integrate with ArXiv, PubMed for paper discovery
📚 Technology Stack
Framework: Next.js 15 with App Router
Language: TypeScript
Styling: Tailwind CSS + shadcn/ui
Package Manager: Bun
Icons: Lucide React
PDF Processing: pdf-parse (placeholder for advanced solutions)
Visualization: Custom SVG + D3.js concepts
🤝 Contributing
Fork the repository
Create a feature branch: git checkout -b feature/new-feature
Commit changes: git commit -m 'Add new feature'
Push to branch: git push origin feature/new-feature
Open a Pull Request
📄 License
This project is licensed under the MIT License.

🆘 Support
If you encounter any issues:

Check the troubleshooting section above
Review the VS Code terminal output for errors
Check browser console for frontend issues
Ensure all dependencies are properly installed