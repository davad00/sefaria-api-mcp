# Publishing Checklist

Use this checklist when publishing to GitHub and ClawHub.

## Pre-Publishing

- [ ] All code is tested and working
- [ ] `npm run build` completes successfully
- [ ] `npm test` passes (if tests exist)
- [ ] README is complete and accurate
- [ ] LICENSE file is present
- [ ] CONTRIBUTING.md is present
- [ ] .gitignore is configured
- [ ] package.json has correct metadata
- [ ] Version numbers are consistent across files

## GitHub Publishing

- [ ] Create GitHub repository
- [ ] Update YOUR_USERNAME in package.json with actual username
- [ ] Update YOUR_USERNAME in README.md with actual username
- [ ] Initialize git: `git init`
- [ ] Add files: `git add .`
- [ ] Commit: `git commit -m "Initial commit"`
- [ ] Add remote: `git remote add origin https://github.com/YOUR_USERNAME/sefaria-api-mcp.git`
- [ ] Push: `git push -u origin main`
- [ ] Add repository topics: mcp, sefaria, jewish-texts, ai, model-context-protocol
- [ ] Enable Issues
- [ ] Enable Discussions (optional)
- [ ] Create v1.0.0 release
- [ ] Add shields/badges to README

## ClawHub Publishing

- [ ] Sign up/login to https://clawhub.ai/
- [ ] Navigate to submit/add section
- [ ] Fill in project details:
  - Name: Sefaria API MCP
  - Description: MCP server for Sefaria API
  - Repository URL: Your GitHub URL
  - Category: APIs / Religious / Education
  - Tags: sefaria, jewish, torah, talmud, bible, texts, mcp
  - Skill path: skills/skill.js
- [ ] Upload screenshots/demo (if available)
- [ ] Submit for review
- [ ] Respond to any feedback

## npm Publishing (Optional)

- [ ] Create npm account
- [ ] Login: `npm login`
- [ ] Test: `npm publish --dry-run`
- [ ] Publish: `npm publish`
- [ ] Verify on npmjs.com

## Post-Publishing

- [ ] Test installation from GitHub
- [ ] Test installation from ClawHub
- [ ] Share on social media
- [ ] Post in relevant communities
- [ ] Monitor for issues/feedback
- [ ] Update documentation based on user questions

## Notes

- Replace YOUR_USERNAME with your actual GitHub username
- Replace author email in package.json
- Consider adding screenshots to README
- Set up GitHub Actions for CI/CD
- Monitor GitHub issues and ClawHub comments
