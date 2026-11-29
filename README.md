# Ramnad Mart – Supermarket Blog Application

**Tagline:** Fresh Choices, Better Living.

A beginner-friendly responsive frontend project for Codomax Digital Module 01. It is built with HTML, CSS and vanilla JavaScript.

## 1. Project features

- Home page with supermarket theme and latest blog stories
- Five blog topic categories with related images
- 15 ready-made blog posts across all five topics
- Three demo community accounts (password: zaki123)
- Registration form
- Login form
- Dashboard showing the current user's blog posts
- Create Blog form with categories
- Search posts by title, category or description
- Mobile responsive navigation and layouts
- Browser localStorage for demo data

## 2. Folder structure

```text
ramnad-mart-blog/
├── index.html
├── login.html
├── register.html
├── dashboard.html
├── create.html
├── css/
│   └── style.css
├── images/
│   ├── fruits-vegetables.jpg
│   ├── grocery-tips.jpg
│   ├── recipes-food.jpg
│   ├── ramnad-updates.jpg
│   └── offers-updates.jpg
├── js/
│   └── app.js
└── README.md
```

## 3. Requirements

- Visual Studio Code
- Google Chrome, Microsoft Edge or Firefox
- VS Code Live Server extension (recommended)
- Git (for GitHub upload)

No Node.js, npm, database or build command is needed for this beginner frontend version.

## 4. Run in VS Code

1. Download `ramnad-mart-blog.zip`.
2. Extract the ZIP file.
3. Open VS Code.
4. Select **File → Open Folder**.
5. Choose the extracted `ramnad-mart-blog` folder.
6. Open Extensions (Ctrl+Shift+X).
7. Search for **Live Server** and install it.
8. Open `index.html`.
9. Right-click inside the file and select **Open with Live Server**.
10. The website opens in your browser.

You can also open `index.html` directly in a browser, but Live Server is recommended.

## 5. Test the application

1. Open Register.
2. Create a demo account with a name, email and a test password.
3. The app sends you to Dashboard.
4. Select **Create New Blog**.
5. Enter a title, category, short description and story.
6. Click **Publish Blog**.
7. The new story appears on your Dashboard.
8. Open Home to see the published story.
9. Use the search box to filter stories.
10. Logout and login again to test the demo login.

Data is stored in the same browser using localStorage. It does not automatically sync to another browser or computer.

## 6. Understand the code

### HTML files
HTML defines the structure and content:
- `index.html`: Home page, hero section, benefits, search and blog list
- `login.html`: Login form
- `register.html`: Registration form
- `dashboard.html`: User dashboard and user's published articles
- `create.html`: Blog editor form

Each HTML page links to the same CSS file and JavaScript file:
```html
<link rel="stylesheet" href="css/style.css">
<script src="js/app.js" defer></script>
```
The `defer` attribute tells the browser to run the JavaScript after the HTML has been parsed.

### CSS file
`css/style.css` controls:
- Colors and fonts
- Header and navigation
- Hero section and supermarket theme
- Blog cards
- Forms and buttons
- Responsive layouts using `@media`

Example:
```css
.blog-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 21px;
}
```
This displays three columns on a wide screen. Media queries reduce the number of columns on smaller screens.

### JavaScript file
`js/app.js` controls application behaviour:
- `readData()` reads JSON from localStorage.
- `saveData()` stores JSON in localStorage.
- `getCurrentUser()` gets the logged-in demo user.
- `getPosts()` gets saved blog posts.
- `addEventListener()` listens for form submissions and button clicks.
- `preventDefault()` stops the form from refreshing the page.
- `push()` adds a new user or post to an array.
- `find()` checks for a matching user.
- `filter()` selects posts matching a search or account.
- `map()` turns post objects into HTML cards.
- `innerHTML` displays those cards.
- `escapeHTML()` escapes special HTML characters in user-entered text.

## 7. Important security note

This is a frontend learning/demo project, not production authentication. The demo password is stored in browser localStorage and is not secure. Do not use a real or reused password. A real supermarket application needs a backend, secure password hashing, server-side authentication, database, authorization and input validation.

## 8. Upload to GitHub – step by step

### Step A: Create a GitHub repository
1. Sign in at https://github.com/
2. Click the **+** icon → **New repository**.
3. Repository name: `ramnad-mart-blog`
4. Choose Public (if your assignment requires public access).
5. For the easiest first push, do not select Add a README, .gitignore or license.
6. Click **Create repository**.

### Step B: Open VS Code terminal
1. Open the extracted `ramnad-mart-blog` folder in VS Code.
2. Select **Terminal → New Terminal**.
3. Make sure the terminal is inside the project folder.

### Step C: Configure Git identity (first time only)
Replace the values with your own GitHub name and email:
```bash
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```

### Step D: Initialize Git
```bash
git init
```
Creates a local Git repository in this project folder.

### Step E: Check files
```bash
git status
```
Shows files Git can track and their current state.

### Step F: Stage all project files
```bash
git add .
```
Adds all files in the project folder to the staging area.

### Step G: Commit
```bash
git commit -m "Add Ramnad Mart supermarket blog application"
```
Creates a saved version (commit) of the staged files.

### Step H: Set main branch
```bash
git branch -M main
```
Names the current branch `main`.

### Step I: Connect the GitHub repository
Replace `YOUR-USERNAME` with your GitHub username:
```bash
git remote add origin https://github.com/YOUR-USERNAME/ramnad-mart-blog.git
```
This connects your local repository to GitHub.

### Step J: Push the project
```bash
git push -u origin main
```
If prompted, complete GitHub's browser sign-in/authentication flow.

### Step K: Verify
Refresh your GitHub repository page. You should see:
- `index.html`
- `login.html`
- `register.html`
- `dashboard.html`
- `create.html`
- `css/style.css`
- `js/app.js`
- `README.md`

## 9. How to upload later changes

After editing and saving files:
```bash
git status
git add .
git commit -m "Update Ramnad Mart blog project"
git push
```

## 10. Git commands to remember

| Command | Meaning |
|---|---|
| `git init` | Start a local repository |
| `git status` | See changed and staged files |
| `git add .` | Stage all changes |
| `git commit -m "message"` | Save a version |
| `git branch -M main` | Rename branch to main |
| `git remote -v` | View remote repository URL |
| `git push` | Upload commits |
| `git pull` | Download and integrate remote changes |
| `git clone URL` | Copy a remote repository |

## 11. Assignment checklist

- [ ] Open project in VS Code
- [ ] Run using Live Server
- [ ] Test registration and login
- [ ] Publish a sample blog
- [ ] Check dashboard and home page
- [ ] Test search and mobile layout
- [ ] Push all files to GitHub
- [ ] Copy GitHub repository URL
- [ ] Publish a LinkedIn post with project summary and GitHub URL
