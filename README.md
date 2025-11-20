# Website - GitHub Ready

This repository contains the website files prepared for easy upload to GitHub.

## What I added
- `README.md` (this file)
- `.gitignore` (common web assets/temp files ignored)
- `LICENSE` (MIT - optional)
- `deploy-instructions.txt` (steps to push to GitHub)

## How to use
1. Inspect files locally.
2. Create a GitHub repository (empty).
3. Run the following commands in the project root:

```bash
git init
git add .
git commit -m "Initial website upload"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/<REPO_NAME>.git
git push -u origin main
```

If your project is a static site you can also deploy to Vercel/Netlify by connecting the GitHub repo.

If you want me to create the GitHub repo for you (and push the code), provide your GitHub username and whether you want the repo public or private.
