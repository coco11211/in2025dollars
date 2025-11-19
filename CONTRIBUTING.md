# Contributing to In 2025 Dollars

Thank you for your interest in contributing to In 2025 Dollars! This document provides guidelines for contributing to the project.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/in2025dollars.git`
3. Create a new branch: `git checkout -b feature/your-feature-name`
4. Install dependencies: `npm install`
5. Start development: `npm run dev`

## Development Workflow

### Running the Application

```bash
# Development mode with hot reload
npm run dev

# Build for production
npm run build

# Package for Windows
npm run package
```

### Code Style

- Use TypeScript for all new code
- Follow existing code formatting conventions
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

### Testing Your Changes

Before submitting a pull request:

1. Test the application thoroughly in development mode
2. Build the application and verify it works: `npm run build`
3. Test the packaged application: `npm run package:dir`
4. Verify all features work as expected

## Updating CPI Data

The CPI data is located in `src/data/cpiData.ts`. To update:

1. Obtain the latest CPI-U data from the U.S. Bureau of Labor Statistics
2. Update the `cpiData` array with new annual values
3. Update `MAX_YEAR` constant if adding a new year
4. Test calculations with the new data

## Submitting Changes

1. Commit your changes with clear, descriptive messages
2. Push to your fork
3. Create a pull request with:
   - Clear title describing the change
   - Description of what was changed and why
   - Any relevant issue numbers

## Reporting Issues

When reporting issues, please include:

- Description of the problem
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots if applicable
- System information (Windows version, etc.)

## Feature Requests

Feature requests are welcome! Please:

- Check existing issues first to avoid duplicates
- Clearly describe the feature and its benefits
- Explain the use case

## Code of Conduct

- Be respectful and constructive
- Welcome newcomers and help them learn
- Focus on what's best for the project
- Show empathy towards other contributors

## Questions?

Feel free to open an issue for any questions about contributing.

Thank you for contributing to In 2025 Dollars!
