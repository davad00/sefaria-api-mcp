# Publishing Guide

This guide covers how to publish the Sefaria API MCP to GitHub and ClawHub.

## Publishing to GitHub

### 1. Create a GitHub Repository

1. Go to https://github.com/new
2. Name: `sefaria-api-mcp`
3. Description: "MCP server for Sefaria API - Access Jewish texts for AI agents"
4. Choose Public
5. Don't initialize with README (we already have one)

### 2. Push Your Code

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Sefaria API MCP server"

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/sefaria-api-mcp.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### 3. Configure Repository Settings

1. Go to Settings > General
2. Add topics: `mcp`, `sefaria`, `jewish-texts`, `ai`, `model-context-protocol`
3. Enable Issues and Discussions
4. Add a description and website URL

### 4. Create a Release

1. Go to Releases > Create a new release
2. Tag: `v1.0.0`
3. Title: `v1.0.0 - Initial Release`
4. Description: Highlight key features
5. Publish release

## Publishing to ClawHub

### 1. Prepare Your Skill

The skill is already in the `skills/` directory with:
- `skill.json` - Metadata
- `skill.js` - Implementation
- `README.md` - Documentation

### 2. Submit to ClawHub

1. Go to https://clawhub.ai/
2. Sign in or create an account
3. Click "Submit Skill" or "Add MCP"
4. Fill in the form:
   - **Name**: Sefaria API MCP
   - **Description**: MCP server for accessing the Sefaria API - the largest open-source database of Jewish texts
   - **Repository URL**: Your GitHub repo URL
   - **Category**: APIs / Religious / Education
   - **Tags**: sefaria, jewish, torah, talmud, bible, texts, mcp
   - **Skill Path**: `skills/skill.js`

### 3. Provide Documentation

Include in your submission:
- Link to GitHub README
- Installation instructions
- Example usage
- API documentation link

### 4. Test Before Submitting

```bash
# Build the project
npm run build

# Test the skill
npm start

# Verify all tools work
```

## Publishing to npm (Optional)

### 1. Prepare package.json

Ensure these fields are set:
- `name`: Must be unique on npm
- `version`: Follow semver
- `description`: Clear and concise
- `keywords`: Relevant search terms
- `repository`: GitHub URL
- `bugs`: GitHub issues URL
- `homepage`: GitHub repo URL

### 2. Create npm Account

```bash
npm login
```

### 3. Publish

```bash
# Dry run first
npm publish --dry-run

# Publish for real
npm publish
```

## Maintenance

### Updating Versions

1. Update version in `package.json`
2. Update version in `skills/skill.json`
3. Update version in `src/index.ts`
4. Commit changes
5. Create new GitHub release
6. Update on ClawHub if needed
7. Publish to npm if applicable

### Changelog

Keep a CHANGELOG.md file with:
- Version numbers
- Release dates
- Added features
- Bug fixes
- Breaking changes

## Marketing

### GitHub

- Add badges to README (build status, version, license)
- Create comprehensive documentation
- Add examples and tutorials
- Respond to issues promptly
- Accept pull requests

### ClawHub

- Keep description updated
- Add screenshots/demos if possible
- Respond to user feedback
- Update when new features are added

### Social Media

- Announce on Twitter/X with #MCP #Sefaria
- Post in relevant Discord/Slack communities
- Share in AI/LLM forums
- Write a blog post about the project

## Support

- Monitor GitHub issues
- Check ClawHub comments
- Update documentation based on questions
- Create FAQ if needed
