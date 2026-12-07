# Ramnad Mart – Supermarket Blog Application

**Tagline:** Fresh Choices, Better Living.

A beginner-friendly full-stack blog application for Codomax Digital. The frontend is HTML, CSS and vanilla JavaScript; the backend is Node.js + Express with MongoDB (Mongoose) and JWT authentication.

## 1. Project features

- Home page with supermarket theme and latest blog stories loaded from MongoDB
- Five blog topic categories with related images
- 15 ready-made blog posts across all five topics (seeded into the database)
- Three demo community accounts (password: zaki123)
- Registration and login with **JWT authentication** (7-day tokens)
- Passwords hashed with **bcrypt** - never stored as plain text
- **Blog detail page** (`blog.html?id=...`) to read one full story
- Dashboard showing only the logged-in user's blog posts
- **Full CRUD**: Create, Read, Update (`edit.html`) and Delete blogs
- Search posts by title, category or description
- Mobile responsive navigation and layouts

## 2. Folder structure

```text
ramnad-mart-blog/
├── index.html          # Home: topics + all blogs from the API
├── blog.html           # Blog detail page (one full story)
├── login.html          # Login (JWT session)
├── register.html       # Registration
├── dashboard.html      # Only the logged-in user's blogs (edit/delete)
├── create.html         # Create Blog form
├── edit.html           # Edit Blog form
├── css/
│   └── style.css
├── images/             # Category images
├── js/
│   └── app.js          # Frontend logic (fetches the REST API)
├── backend/
│   ├── server.js       # Express API: auth, blog CRUD, static serving
│   ├── seed.js         # Seeds demo users + posts (npm run seed)
│   ├── demo-posts.js   # The 15 demo blog posts
│   ├── models/
│   │   ├── User.js     # Mongoose user schema (bcrypt hash)
│   │   └── Post.js     # Mongoose blog post schema
│   ├── .env            # MONGODB_URI, JWT_SECRET, PORT (git-ignored)
│   └── package.json
└── README.md
```

## 3. Requirements

- Node.js 18+ (npm comes with it)
- A MongoDB database (free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) M0 cluster works)
- Git (for GitHub upload)

## 4. Run the application

1. Open the project folder in VS Code.
2. Open a terminal and install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Create `backend/.env` with your own values:
   ```env
   MONGODB_URI=mongodb+srv://USER:PASSWORD@YOUR-CLUSTER.mongodb.net/
   JWT_SECRET=any-long-random-string
   PORT=5000
   ```
4. Seed the demo accounts and 15 demo posts (first time only):
   ```bash
   npm run seed
   ```
5. Start the server:
   ```bash
   npm start
   ```
6. Open **http://localhost:5000** in your browser.

The Express server also serves the frontend, so no Live Server is needed. During development you can still use Live Server on `index.html`, but the frontend must then be opened through the backend URL so the API calls to `http://localhost:5000/api` work.

## 5. Test the application

1. Open http://localhost:5000 - the home page lists all 15 blogs from MongoDB.
2. Click any blog card - the detail page opens the full story.
3. Login with a demo account (password `zaki123`): currentgenz@ramnadmart.com / ramnadshopper@ramnadmart.com / marketwatcher@ramnadmart.com.
4. The dashboard shows only that user's blogs, each with **Edit** and **Delete** buttons.
5. Create a new blog - it appears on the dashboard and the home page.
6. Edit it (title, category, description or story) and save.
7. Delete it (confirm the dialog).
8. Use the search box on Home to filter stories.
9. Logout and login again to test the JWT session.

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

### The backend API (`backend/server.js`)
The backend is a REST API built with Express and Mongoose:

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | public | Create an account (bcrypt-hashed password) |
| POST | `/api/auth/login` | public | Login, returns a JWT token |
| GET | `/api/auth/me` | private | Get the logged-in user's profile |
| GET | `/api/blogs` | public | All blogs (supports `?search=` and `?category=`) |
| GET | `/api/blogs/:id` | public | One blog by id (detail page) |
| GET | `/api/my-blogs` | private | Only the logged-in user's blogs |
| POST | `/api/blogs` | private | Create a blog |
| PUT | `/api/blogs/:id` | private (owner) | Update a blog |
| DELETE | `/api/blogs/:id` | private (owner) | Delete a blog |

"Private" routes require the header `Authorization: Bearer <token>`; the server verifies the JWT before responding. Owner checks stop users from editing or deleting other people's blogs.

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
- `apiFetch()` calls the backend REST API and attaches the JWT `Authorization` header.
- `saveSession()` / `clearSession()` / `getCurrentUser()` manage the login session in localStorage.
- `addEventListener()` listens for form submissions and button clicks.
- `preventDefault()` stops the form from refreshing the page.
- `filter()` selects posts matching a search.
- `map()` turns post objects into HTML cards.
- `innerHTML` displays those cards.
- `escapeHTML()` escapes special HTML characters in user-entered text.

### The database (MongoDB)
Mongoose stores data in two collections:
- `users` - name, email, bcrypt password hash, timestamps.
- `posts` - title, category, excerpt, content, author, authorId (reference to the user), timestamps.

Run `npm run seed` in `backend/` to reset the database to the 3 demo accounts and 15 demo posts.

## 7. Important security note

This is a learning project. It does use real security basics - bcrypt password hashing and JWT-protected routes - but the demo password `zaki123` is public and the JWT secret lives in a local `.env` file. Do not use a real or reused password here, and never commit `.env` to GitHub.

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
git commit -m "Module 04: MongoDB integration and blog CRUD"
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
- `index.html`, `blog.html`, `login.html`, `register.html`, `dashboard.html`, `create.html`, `edit.html`
- `css/style.css`
- `js/app.js`
- `backend/` (server.js, seed.js, demo-posts.js, models/, package.json)
- `README.md`

Check that `backend/.env` is **not** on GitHub - it is listed in `.gitignore`.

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

## 11. Assignment checklist (Module 04 - CRUD Operations)

- [x] Connect the application with MongoDB (Atlas M0 cluster)
- [x] Store user credentials and blog posts securely (bcrypt + MongoDB)
- [x] Retrieve and display all blogs from the database
- [x] Blog detail page to view an individual blog (`blog.html?id=...`)
- [x] Implement full CRUD: Create, Read, Update and Delete blogs
- [x] Optional: Search Blogs filter (title / category / excerpt)
- [ ] Push all files to GitHub
- [ ] Copy GitHub repository URL
- [ ] Publish a LinkedIn post with project summary and GitHub URL
