# In 2025 Dollars

A professional Windows 11 desktop application for calculating inflation and converting historical dollar values to their 2025 equivalent.

![In 2025 Dollars](https://img.shields.io/badge/platform-Windows%2011-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## Features

- **Accurate CPI Data**: Uses official Consumer Price Index data from the U.S. Bureau of Labor Statistics
- **Historical Range**: Calculate inflation from 1913 to 2025
- **Modern UI**: Beautiful Windows 11-style interface with Fluent Design elements
- **Real-time Calculation**: Instant results as you type
- **Detailed Metrics**: View total inflation, average annual inflation, and time period
- **Production Ready**: Professional-grade Electron application ready for distribution

## What It Does

This application helps you understand the purchasing power of money over time by converting historical dollar amounts to their equivalent value in 2025 dollars.

**Example**: $100 in the year 2000 is equivalent to approximately $180 in 2025, representing an 80% increase due to inflation.

## Technology Stack

- **Electron 28**: Cross-platform desktop framework
- **React 18**: Modern UI library
- **TypeScript**: Type-safe development
- **Webpack 5**: Module bundling
- **Electron Builder**: Professional packaging and distribution

## Installation

### Prerequisites

- Node.js 18+ and npm
- Windows 11 (for running the packaged app)

### Development Setup

```bash
# Install dependencies
npm install

# Run in development mode
npm run dev

# Build the application
npm run build

# Package for Windows
npm run package
```

## Usage

1. Enter a dollar amount (e.g., 100)
2. Enter a historical year (1913-2025)
3. Click "Calculate Value in 2025" or press Enter
4. View the equivalent value and inflation metrics

## Building for Production

### Create Windows Installer

```bash
# Build and package the Windows installer
npm run package
```

This creates a production-ready installer in the `release/` directory:
- `In 2025 Dollars Setup.exe` - NSIS installer
- Unpacked application files

### Build Options

- **Full installer**: `npm run package` (creates NSIS installer)
- **Directory only**: `npm run package:dir` (unpacked app folder)

## Project Structure

```
in2025dollars/
├── electron/           # Electron main process
│   └── main.ts        # Application entry point
├── src/               # React application
│   ├── data/          # CPI data
│   ├── utils/         # Calculation logic
│   ├── styles/        # CSS styling
│   ├── App.tsx        # Main React component
│   └── index.tsx      # React entry point
├── assets/            # Application icons
├── dist/              # Build output
└── release/           # Packaged applications
```

## Data Source

Consumer Price Index (CPI-U) data from the U.S. Bureau of Labor Statistics
- Base period: 1982-1984 = 100
- Annual average values from 1913-2024
- 2025 projected based on historical trends

## Methodology

The inflation calculation uses the standard CPI formula:

```
Adjusted Amount = Original Amount × (CPI₂₀₂₅ / CPIₒᵣᵢ₉ᵢₙₐₗ_yₑₐᵣ)
```

This accurately represents how the purchasing power of money has changed over time.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues, questions, or suggestions, please open an issue on GitHub.

## Acknowledgments

- U.S. Bureau of Labor Statistics for CPI data
- Microsoft for Windows 11 design guidelines
- Electron community for the excellent framework

---

**Made with ❤️ for accurate inflation calculations**
