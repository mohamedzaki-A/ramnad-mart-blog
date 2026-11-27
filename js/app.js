// RAMNAD MART BLOG APPLICATION
// This file controls demo registration, login, blog publishing and search.

// 1. These names identify the data stored in this browser.
const USERS_KEY = "ramnad_mart_users";
const CURRENT_USER_KEY = "ramnad_mart_current_user";
const POSTS_KEY = "ramnad_mart_posts";

// 2. Read JSON data safely from localStorage.
function readData(key, fallback) {
  try {
    const savedValue = localStorage.getItem(key);
    return savedValue ? JSON.parse(savedValue) : fallback;
  } catch (error) {
    console.error("Could not read saved browser data:", error);
    return fallback;
  }
}

// 3. Convert JavaScript data to JSON and save it in localStorage.
function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// 4. Small helper functions used by different pages.
function getCurrentUser() {
  return readData(CURRENT_USER_KEY, null);
}
function getPosts() {
  return readData(POSTS_KEY, []);
}
function showMessage(elementId, message, success = false) {
  const element = document.getElementById(elementId);
  if (!element) return;
  element.textContent = message;
  element.classList.toggle("success", success);
}

// 5. Escape user-written text before inserting it into HTML.
// This reduces the risk of a user entering HTML as a blog title or description.
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

// 6. Mobile navigation menu.
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

// 7. Change navigation links based on login status.
const currentUser = getCurrentUser();
document.querySelectorAll("[data-auth-link]").forEach(link => {
  if (currentUser) {
    link.textContent = "Dashboard";
    link.href = "dashboard.html";
  }
});
document.querySelectorAll("[data-register-link]").forEach(link => {
  if (currentUser) link.classList.add("hidden");
});

// 8. Logout removes the current login session, not the saved account or posts.
document.querySelectorAll("[data-logout]").forEach(button => {
  if (currentUser) button.classList.remove("hidden");
  button.addEventListener("click", () => {
    localStorage.removeItem(CURRENT_USER_KEY);
    window.location.href = "index.html";
  });
});

// 9. REGISTER PAGE: create a demo account.
const registerForm = document.getElementById("register-form");
if (registerForm) {
  registerForm.addEventListener("submit", event => {
    event.preventDefault(); // Stop the browser from refreshing the page.

    const name = document.getElementById("register-name").value.trim();
    const email = document.getElementById("register-email").value.trim().toLowerCase();
    const password = document.getElementById("register-password").value;

    const users = readData(USERS_KEY, []);
    const alreadyExists = users.some(user => user.email === email);

    if (alreadyExists) {
      showMessage("register-message", "This email is already registered. Please login.");
      return;
    }

    users.push({ name, email, password });
    saveData(USERS_KEY, users);
    saveData(CURRENT_USER_KEY, { name, email });
    window.location.href = "dashboard.html";
  });
}

// 10. LOGIN PAGE: check the entered email and password.
const loginForm = document.getElementById("login-form");
if (loginForm) {
  loginForm.addEventListener("submit", event => {
    event.preventDefault();

    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;
    const users = readData(USERS_KEY, []);

    const matchedUser = users.find(user =>
      user.email === email && user.password === password
    );

    if (!matchedUser) {
      showMessage("login-message", "Email or password is incorrect. Register first if you are new.");
      return;
    }

    saveData(CURRENT_USER_KEY, {
      name: matchedUser.name,
      email: matchedUser.email
    });
    window.location.href = "dashboard.html";
  });
}

// 11. CREATE BLOG PAGE: save a new article for the logged-in demo user.
const createForm = document.getElementById("create-form");
if (createForm) {
  createForm.addEventListener("submit", event => {
    event.preventDefault();

    const user = getCurrentUser();
    if (!user) {
      showMessage("create-message", "Please register or login before publishing.");
      return;
    }

    const newPost = {
      id: Date.now(),
      title: document.getElementById("blog-title").value.trim(),
      category: document.getElementById("blog-category").value,
      excerpt: document.getElementById("blog-excerpt").value.trim(),
      content: document.getElementById("blog-content").value.trim(),
      author: user.name,
      email: user.email,
      date: new Date().toLocaleDateString()
    };

    const posts = getPosts();
    posts.unshift(newPost); // Add the newest post at the beginning.
    saveData(POSTS_KEY, posts);
    window.location.href = "dashboard.html";
  });
}

// 12. Reusable function: turn one blog object into a visible blog card.
function createPostCard(post) {
  return `<article class="blog-card">
    <span class="blog-category">${escapeHTML(post.category)}</span>
    <h3>${escapeHTML(post.title)}</h3>
    <p>${escapeHTML(post.excerpt)}</p>
    <p class="blog-meta">By ${escapeHTML(post.author)} · ${escapeHTML(post.date)}</p>
  </article>`;
}

// 13. HOME PAGE: display all published blogs and search them.
const blogList = document.getElementById("blog-list");
if (blogList) {
  const searchInput = document.getElementById("search-input");
  const emptyMessage = document.getElementById("empty-message");

  function renderHomePosts() {
    const searchText = searchInput.value.trim().toLowerCase();

    const filteredPosts = getPosts().filter(post =>
      post.title.toLowerCase().includes(searchText) ||
      post.category.toLowerCase().includes(searchText) ||
      post.excerpt.toLowerCase().includes(searchText)
    );

    blogList.innerHTML = filteredPosts.map(createPostCard).join("");
    emptyMessage.classList.toggle("hidden", filteredPosts.length > 0);
  }

  searchInput.addEventListener("input", renderHomePosts);
  renderHomePosts();
}

// 14. DASHBOARD PAGE: show only the logged-in user's articles.
const dashboardList = document.getElementById("dashboard-list");
if (dashboardList) {
  const user = getCurrentUser();
  const emptyMessage = document.getElementById("dashboard-empty");

  if (!user) {
    document.getElementById("welcome-message").textContent =
      "Please login or register to manage your stories.";
    emptyMessage.textContent =
      "You need an account to view your dashboard. Go to Register or Login.";
    emptyMessage.classList.remove("hidden");
  } else {
    document.getElementById("welcome-message").textContent =
      `Welcome, ${user.name}. Here are your published stories.`;

    const myPosts = getPosts().filter(post => post.email === user.email);
    dashboardList.innerHTML = myPosts.map(createPostCard).join("");
    emptyMessage.classList.toggle("hidden", myPosts.length > 0);
  }
}
