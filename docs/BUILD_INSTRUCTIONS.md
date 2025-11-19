# Build Instructions for In 2025 Dollars

This document provides detailed instructions for building and packaging the In 2025 Dollars Windows application.

## Prerequisites

Before building, ensure you have:

- **Node.js** 18.x or higher
- **npm** 9.x or higher
- **Windows 11** (for testing the packaged app)
- **Git** (for version control)

## Installation

1. Clone the repository:
```bash
git clone https://github.com/coco11211/in2025dollars.git
cd in2025dollars
```

2. Install dependencies:
```bash
npm install
```

## Development

### Running in Development Mode

Start the development server with hot reload:

```bash
npm run dev
```

This will:
1. Start the Webpack dev server on port 3000
2. Launch Electron with the app
3. Open DevTools for debugging

### Development Scripts

- `npm run dev` - Start development mode with hot reload
- `npm run dev:react` - Start only the React dev server
- `npm run dev:electron` - Start only Electron (requires React server running)

## Building for Production

### Step 1: Build the Application

Build both the React app and Electron main process:

```bash
npm run build
```

This creates optimized production files in the `dist/` directory.

### Step 2: Test the Build

Before packaging, test the built application:

```bash
npm start
```

Verify that:
- The application launches correctly
- All features work as expected
- No console errors appear
- Calculations are accurate

### Step 3: Package for Windows

Create the Windows installer:

```bash
npm run package
```

This will:
1. Build the application
2. Package it with Electron Builder
3. Create an NSIS installer in `release/`

Output files in `release/` directory:
- `In 2025 Dollars Setup X.X.X.exe` - Windows installer
- `win-unpacked/` - Unpacked application (optional)

### Alternative: Directory Package

To create just the unpacked application directory:

```bash
npm run package:dir
```

This is faster and useful for testing the packaged app without creating an installer.

## Build Configuration

### Electron Builder Configuration

The build configuration is in `package.json` under the `build` key:

```json
{
  "build": {
    "appId": "com.in2025dollars.app",
    "productName": "In 2025 Dollars",
    "win": {
      "target": "nsis",
      "icon": "assets/icon.ico"
    }
  }
}
```

### Webpack Configuration

Webpack is configured in `webpack.config.js`:

- **Entry**: `src/index.tsx`
- **Output**: `dist/renderer.js`
- **Target**: `electron-renderer`
- **Dev Server**: Port 3000 with hot reload

## Troubleshooting

### Build Fails

1. Delete `node_modules/` and `dist/`:
```bash
rm -rf node_modules dist
npm install
npm run build
```

2. Check Node.js version:
```bash
node --version  # Should be 18+
npm --version   # Should be 9+
```

### Packaging Fails

1. Ensure the build completed successfully first
2. Check that `dist/` directory exists and contains files
3. Verify icon file exists at `assets/icon.ico`

### Application Won't Launch

1. Check for errors in the console
2. Try running in development mode: `npm run dev`
3. Check that all dependencies are installed
4. Verify TypeScript compilation succeeded

## File Structure After Build

```
in2025dollars/
├── dist/                    # Build output
│   ├── index.html          # HTML entry
│   ├── renderer.js         # React bundle
│   └── main.js             # Electron main process
├── release/                # Packaged applications
│   ├── In 2025 Dollars Setup.exe
│   └── win-unpacked/       # Unpacked app directory
└── node_modules/           # Dependencies
```

## Publishing

### Creating a Release

1. Update version in `package.json`
2. Update `CHANGELOG.md` with changes
3. Build and test thoroughly
4. Create the package: `npm run package`
5. Test the installer on a clean Windows 11 system
6. Create a GitHub release with the installer

### Version Numbering

Follow Semantic Versioning (semver):
- MAJOR.MINOR.PATCH (e.g., 1.0.0)
- MAJOR: Breaking changes
- MINOR: New features (backwards compatible)
- PATCH: Bug fixes

## Performance Optimization

### Production Optimizations Applied

- Webpack production mode (minification, tree-shaking)
- React production build
- No source maps in production
- Optimized Electron bundle
- ASAR packaging for faster startup

### Bundle Size

The typical bundle sizes:
- `renderer.js`: ~500KB (minified)
- `main.js`: ~50KB
- Total app size: ~150MB (includes Electron runtime)

## Security

### Content Security Policy

CSP is configured in `src/index.html`:
```html
<meta http-equiv="Content-Security-Policy"
      content="default-src 'self'; script-src 'self' 'unsafe-inline';
               style-src 'self' 'unsafe-inline';">
```

### Code Signing (Optional)

For production releases, consider code signing:
1. Obtain a code signing certificate
2. Configure in `package.json` under `build.win`
3. Add certificate details to environment variables

## Support

For build issues:
- Check the troubleshooting section above
- Review error messages carefully
- Open an issue on GitHub with:
  - Node.js version
  - npm version
  - Operating system
  - Full error message
  - Steps to reproduce

## Additional Resources

- [Electron Documentation](https://www.electronjs.org/docs)
- [Electron Builder](https://www.electron.build/)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Webpack Documentation](https://webpack.js.org/concepts/)
