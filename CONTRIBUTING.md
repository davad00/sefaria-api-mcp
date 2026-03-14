# Contributing to Sefaria API MCP

Thank you for your interest in contributing! This project provides MCP access to the Sefaria API for AI agents.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/sefaria-api-mcp.git`
3. Install dependencies: `npm install`
4. Build the project: `npm run build`
5. Test your changes: `npm test`

## Development

- `npm run dev` - Run in development mode with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Run the built MCP server

## Adding New Tools

To add a new Sefaria API endpoint:

1. Add the tool definition in `src/tools.ts`
2. Implement the API call handler
3. Update the README with the new tool documentation
4. Test the tool thoroughly

## Code Style

- Use TypeScript for all source files
- Follow existing code formatting
- Add JSDoc comments for public APIs
- Keep functions focused and testable

## Pull Request Process

1. Update the README if you're adding features
2. Ensure all tests pass
3. Update the version in package.json following semver
4. Create a PR with a clear description of changes

## Questions?

Open an issue for discussion before starting major changes.
