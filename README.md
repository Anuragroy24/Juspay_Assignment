# Dashboard Clone with Dark/Light Theme

A React-based dashboard application that replicates the design from the provided image with both dark and light theme support. The dashboard features a three-column layout with navigation sidebar, main content area with various widgets, and a right sidebar for notifications and contacts.

## Features

- **Dark/Light Theme Toggle**: Click the sun/moon icon in the top navigation to switch between themes
- **Responsive Layout**: Three-column layout with fixed sidebar and flexible main content
- **Interactive Charts**: Bar charts, line charts, donut charts, and world map visualization
- **Data Tables**: Sortable tables with product information
- **Real-time Notifications**: Notification and activity feeds
- **Contact Management**: User contact list with avatars

## Project Structure

```
src/
├── components/
│   ├── Dashboard.js          # Main dashboard layout
│   ├── Sidebar.js           # Left navigation sidebar
│   ├── TopNav.js            # Top navigation bar with theme toggle
│   ├── MainContent.js       # Main content area with widgets
│   ├── RightSidebar.js      # Right sidebar for notifications
│   ├── StatCard.js          # Statistics cards (Customers, Orders, etc.)
│   ├── ChartCard.js         # Chart components (Bar, Line, Donut, Map)
│   └── TableCard.js         # Data table component
├── context/
│   └── ThemeContext.js      # Theme management context
├── App.js                   # Main application component
├── index.js                 # Application entry point
└── index.css               # Global styles
```

## Prerequisites

Before you begin, ensure you have the following installed:

### Installing Node.js and npm

1. **Download Node.js**
   - Visit [nodejs.org](https://nodejs.org/)
   - Download the LTS version (recommended)
   - Run the installer and follow the setup wizard
   - This will automatically install npm as well

2. **Verify Installation**
   ```bash
   node --version
   npm --version
   ```

3. **Alternative Installation Methods**
   - **Using Chocolatey (Windows)**: `choco install nodejs`
   - **Using Homebrew (Mac)**: `brew install node`
   - **Using apt (Ubuntu)**: `sudo apt install nodejs npm`

## Installation

### Quick Setup (Recommended)

1. **Windows Users**
   - Double-click `setup.bat` to automatically install dependencies
   - The script will check for Node.js and install all required packages

2. **Mac/Linux Users**
   - Run `./setup.sh` in the terminal to automatically install dependencies
   - Make sure the script is executable: `chmod +x setup.sh`

### Manual Setup

1. **Navigate to the project directory**
   ```bash
   cd JuspayAssignment
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application.

### Verify Installation

After running `npm install`, you should see:
- ✅ Dependencies installed successfully
- ✅ Some deprecation warnings (these are normal and safe to ignore)
- ✅ The development server starts without errors

If you see any errors, check the troubleshooting section below.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Theme Toggle

The application includes a theme toggle button in the top navigation bar (next to the search box). Click the sun icon (☀️) to switch to light mode or the moon icon (🌙) to switch to dark mode.

## Components Overview

### Dashboard Layout
- **Left Sidebar**: Navigation menu with sections for Favorites, Dashboards, Pages, and Account
- **Top Navigation**: Breadcrumbs, search box, theme toggle, and user actions
- **Main Content**: Grid-based layout with various dashboard widgets
- **Right Sidebar**: Notifications, activities, and contacts

### Widget Types
- **Stat Cards**: Display key metrics with trend indicators
- **Charts**: Interactive data visualizations using Recharts library
- **Tables**: Data tables with product information
- **Maps**: Location-based revenue visualization

## Dependencies

- **React**: Frontend framework
- **Recharts**: Chart library for data visualization
- **CSS3**: Styling and animations

## Browser Support

This application supports all modern browsers including:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Customization

### Adding New Widgets
1. Create a new component in the `components` folder
2. Import and use it in `MainContent.js`
3. Add appropriate CSS styling

### Modifying Themes
1. Update the theme colors in the respective CSS files
2. Modify the `ThemeContext.js` for additional theme logic

### Adding New Charts
1. Use the Recharts library components
2. Follow the pattern in `ChartCard.js`
3. Add new chart types to the `renderChart` function

## Troubleshooting

### Common Issues

1. **"node is not recognized" or "npm is not recognized" Error**
   ```powershell
   # Check if Node.js is installed
   Get-Command node -ErrorAction SilentlyContinue
   Get-Command npm -ErrorAction SilentlyContinue
   
   # If not found, install Node.js from https://nodejs.org/
   # Make sure to check "Add to PATH" during installation
   # Restart your terminal after installation
   ```

2. **PowerShell Execution Policy Issues**
   ```powershell
   # Check current execution policy
   Get-ExecutionPolicy
   
   # If needed, set execution policy (run as Administrator)
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

3. **Port already in use**
   ```bash
   # Kill the process using the port
   npx kill-port 3000
   # Or use a different port
   PORT=3001 npm start
   ```

4. **Dependencies not installing**
   ```bash
   # Clear npm cache
   npm cache clean --force
   # Delete node_modules and package-lock.json
   rm -rf node_modules package-lock.json
   # Reinstall
   npm install
   ```

5. **Charts not rendering**
   - Ensure Recharts is properly installed
   - Check browser console for JavaScript errors
   - Verify data format matches chart requirements

6. **npm warnings during installation**
   - The warnings about deprecated packages are normal
   - They don't affect the application functionality
   - You can safely ignore them

## Production Build

To create a production build:

```bash
npm run build
```

This creates an optimized build in the `build` folder that can be deployed to any static hosting service.

## Deployment

The application can be deployed to various platforms:

- **Netlify**: Drag and drop the `build` folder
- **Vercel**: Connect your GitHub repository
- **GitHub Pages**: Use the `gh-pages` package
- **AWS S3**: Upload the `build` folder contents

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For support or questions, please open an issue in the project repository or contact the development team.
