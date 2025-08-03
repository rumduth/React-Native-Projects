# GitHub Setup Guide

This guide will help you push your React Native projects to GitHub while keeping sensitive information secure.

## 🔒 Security Checklist

Before pushing to GitHub, ensure the following files are properly excluded:

### ✅ Files Already Protected by .gitignore:

- `node_modules/` - Dependencies (will be reinstalled via npm/yarn)
- `.env` files - Environment variables with API keys
- `.expo/` - Expo build cache
- `*.key`, `*.p8`, `*.p12`, `*.jks` - Certificate and key files
- `*.mobileprovision` - iOS provisioning profiles
- `.DS_Store` - macOS system files
- Build artifacts and cache files

### ⚠️ Manual Check Required:

1. **API Keys in Code**: Search for hardcoded API keys in your source files
2. **Personal Information**: Remove any personal data from comments or code
3. **Test Data**: Remove any test accounts or sensitive test data

## 🚀 Step-by-Step GitHub Setup

### 1. Initialize Git Repository

```bash
# Navigate to your React Native projects directory
cd "/Users/thongnguyen/Desktop/Projects/React Projects/React Native"

# Initialize git repository
git init

# Add all files (sensitive files will be ignored by .gitignore)
git add .

# Create initial commit
git commit -m "Initial commit: React Native projects collection"
```

### 2. Create GitHub Repository

1. Go to [GitHub.com](https://github.com)
2. Click "New repository" or the "+" icon
3. Name your repository (e.g., `react-native-projects`)
4. Choose visibility (Public or Private)
5. **DO NOT** initialize with README (you already have one)
6. Click "Create repository"

### 3. Connect Local Repository to GitHub

```bash
# Add GitHub repository as remote origin
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git

# Push to GitHub
git push -u origin main
```

### 4. Verify Upload

1. Check your GitHub repository
2. Ensure `.env` files are NOT visible
3. Confirm `node_modules/` folders are NOT uploaded
4. Verify README.md displays correctly

## 🔧 Environment Variables Setup for Collaborators

### For Authentication Project:

1. Copy `authentication/.env.example` to `authentication/.env`
2. Replace `your_api_key_here` with actual API key
3. Never commit the actual `.env` file

### For Favourite Places Project:

1. Copy `favourite-places/.env.example` to `favourite-places/.env`
2. Add your Google Maps API key
3. Never commit the actual `.env` file

## 📝 Common Git Commands

### Adding Changes:

```bash
# Add specific files
git add filename.js

# Add all changes
git add .

# Commit changes
git commit -m "Description of changes"

# Push to GitHub
git push
```

### Checking Status:

```bash
# See what files are staged/unstaged
git status

# See what's ignored
git status --ignored
```

### Branch Management:

```bash
# Create new branch
git checkout -b feature-branch-name

# Switch branches
git checkout main

# Push new branch
git push -u origin feature-branch-name
```

## 🛡️ Security Best Practices

1. **Never commit sensitive data**:

   - API keys
   - Passwords
   - Personal information
   - Private keys/certificates

2. **Use environment variables**:

   - Store sensitive data in `.env` files
   - Use `.env.example` for documentation
   - Always add `.env` to `.gitignore`

3. **Regular security checks**:

   - Review commits before pushing
   - Use `git status` to see what will be committed
   - Check GitHub repository after pushing

4. **Repository settings**:
   - Consider making repository private if it contains business logic
   - Enable branch protection rules for main branch
   - Set up proper access controls

## 🔍 Troubleshooting

### If you accidentally committed sensitive files:

```bash
# Remove file from git but keep locally
git rm --cached filename

# Remove from git and delete locally
git rm filename

# Commit the removal
git commit -m "Remove sensitive file"

# Push changes
git push
```

### If .env file appears in repository:

1. Add `.env` to `.gitignore` (already done)
2. Remove from git: `git rm --cached .env`
3. Commit: `git commit -m "Remove .env file"`
4. Push: `git push`
5. Regenerate any exposed API keys

## 📞 Need Help?

- [GitHub Documentation](https://docs.github.com)
- [Git Documentation](https://git-scm.com/doc)
- [Expo Documentation](https://docs.expo.dev)

---

**Remember**: Once something is pushed to GitHub, consider it public forever. Always double-check before pushing!
