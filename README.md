# Portfolio

Run: `npm install`, then `npm run dev` and open the address shown.
Edit your details in `src/data.js`. Put photos in `public/images/` and your resume at `public/resume.pdf`.

## Common errors
- "npm is not recognized": install Node.js LTS, then restart VS Code.
- "Cannot find package.json": open the `my-portfolio` folder itself in VS Code.
- "running scripts is disabled" (Windows PowerShell): use a Command Prompt terminal.
- Failed to resolve import: run `npm install`; check file name capital letters.
- Image not showing: the path starts with /images/, without "public".

## Deploy on Vercel
1. Create an empty GitHub repository.
2. `git init`, `git add .`, `git commit -m "Portfolio"`, `git branch -M main`,
   `git remote add origin YOUR_REPO_URL`, `git push -u origin main`
3. On vercel.com choose Add New, Project, import the repo (preset: Vite) and Deploy.
