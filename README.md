# 🐙 GitHub Profile Finder

A modern, responsive web application to search and explore GitHub user profiles, repositories, and language statistics.

![GitHub Profile Finder](https://img.shields.io/badge/React-18.3.1-blue)
![Vite](https://img.shields.io/badge/Vite-6.0.11-purple)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

- 🔍 **Search GitHub Users** - Find any GitHub user by username or profile URL
- 📊 **Language Statistics** - Visual breakdown of programming languages used
- 📁 **Repository List** - Browse user's public repositories with details
- 🕐 **Recent Searches** - Quick access to previously searched profiles
- 🎨 **Modern UI** - Clean, responsive design with smooth animations
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development

## 🚀 Live Demo

[View Live Demo](https://your-app.vercel.app)

## 📸 Screenshots

![App Screenshot](./screenshot.png)

## 🛠️ Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **GitHub API** - Data source
- **CSS3** - Styling with modern features
- **LocalStorage** - Recent searches persistence

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Bushrazafer/Github_profile_finder.git
   cd Github_profile_finder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables** (Optional but recommended)
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your GitHub Personal Access Token:
   ```
   VITE_GITHUB_TOKEN=your_github_token_here
   ```
   
   Get your token at: https://github.com/settings/tokens

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   ```
   http://localhost:5173
   ```

## 🏗️ Build for Production

```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## 🌐 Deploy to Vercel

### Option 1: Using Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Deploy to production**
   ```bash
   vercel --prod
   ```

### Option 2: Using Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Click "Import Project"
3. Import your GitHub repository
4. Add environment variable: `VITE_GITHUB_TOKEN`
5. Click "Deploy"

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_GITHUB_TOKEN` | GitHub Personal Access Token | Optional (recommended) |

**Note:** Without a token, you're limited to 60 API requests per hour. With a token, you get 5,000 requests per hour.

## 🎯 Usage

1. Enter a GitHub username or paste a GitHub profile URL
2. Click "Search" or press Enter
3. View user profile, repositories, and language statistics
4. Switch between "Repositories" and "Language Stats" tabs
5. Access recent searches from the dropdown

## 📂 Project Structure

```
github-profile-finder/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── SearchBar.jsx
│   │   ├── UserCard.jsx
│   │   ├── RepoList.jsx
│   │   ├── StatsChart.jsx
│   │   └── Loader.jsx
│   ├── hooks/          # Custom React hooks
│   │   └── useGitHub.js
│   ├── utils/          # Utility functions
│   │   └── languageColors.js
│   ├── App.jsx         # Main app component
│   ├── App.css         # Styles
│   └── main.jsx        # Entry point
├── .env.example        # Environment variables template
├── .gitignore          # Git ignore rules
├── index.html          # HTML template
├── package.json        # Dependencies
├── vite.config.js      # Vite configuration
└── README.md           # This file
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

**Bushra Zafer**

- GitHub: [@Bushrazafer](https://github.com/Bushrazafer)

## 🙏 Acknowledgments

- GitHub API for providing the data
- React team for the amazing library
- Vite team for the blazing fast build tool

## 📞 Support

If you have any questions or need help, please open an issue on GitHub.

---

Made with ❤️ by Bushra Zafer
