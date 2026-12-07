// RAMNAD MART BLOG APPLICATION - Module 04 (Database + CRUD)
// This file talks to the Express + MongoDB backend for registration, login,
// publishing, editing, deleting and searching blogs.

// 1. Backend address and helpers ------------------------------------------------
const API = "http://localhost:5000/api";

const TOKEN_KEY = "ramnad_mart_token";
const CURRENT_USER_KEY = "ramnad_mart_current_user";

// 1a. Blog topic categories shown on the site, with a related image for each.
const BLOG_TOPICS = [
  { name: "Fresh Fruits & Vegetables", icon: "🥭", image: "images/fruits-vegetables.jpg", desc: "Seasonal fruits, green vegetables and picking the freshest produce." },
  { name: "Grocery & Shopping Tips", icon: "🛒", image: "images/grocery-tips.jpg", desc: "Checklists, money-saving ideas and pantry essentials." },
  { name: "Recipes & Food", icon: "🍛", image: "images/recipes-food.jpg", desc: "Traditional Ramnad recipes, healthy breakfasts and family lunches." },
  { name: "Ramnad Local Updates", icon: "📍", image: "images/ramnad-updates.jpg", desc: "Market news, farmers, local products and community events." },
  { name: "Offers & Product Updates", icon: "🏷️", image: "images/offers-updates.jpg", desc: "Weekly offers, new arrivals and festival shopping specials." }
];

// Map a post's category to its related image (used on blog cards).
function categoryImage(category) {
  const topic = BLOG_TOPICS.find(topic => topic.name === category);
  return topic ? topic.image : "images/grocery-tips.jpg";
}

// 2. Session helpers -----------------------------------------------------------
function getCurrentUser() {
  try {
    const saved = localStorage.getItem(CURRENT_USER_KEY);
    const token = localStorage.getItem(TOKEN_KEY);
    return saved && token ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

function saveSession(token, user) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(CURRENT_USER_KEY);
}

// 3. Fetch helper: adds the JWT header and parses JSON errors -------------------
async function apiFetch(path, options = {}) {
  const headers = { "Content-Type": "application/json" };
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(API + path, { ...options, headers });
  let data = {};
  try { data = await response.json(); } catch { /* empty body */ }

  if (!response.ok) throw new Error(data.message || `Request failed (${response.status})`);
  return data;
}

// 4. Small helpers --------------------------------------------------------------
function showMessage(elementId, message, success = false) {
  const element = document.getElementById(elementId);
  if (!element) return;
  element.textContent = message;
  element.classList.toggle("success", success);
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString();
}

// 5. Mobile navigation menu -----------------------------------------------------
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

// 6. Change navigation links based on login status ------------------------------
const currentUser = getCurrentUser();
document.querySelectorAll("[data-auth-link]").forEach(link => {
  if (currentUser) {
    // If the nav already has a Dashboard link, hide this Login link instead of duplicating it.
    const nav = link.closest("nav");
    const alreadyHasDashboard = nav && [...nav.querySelectorAll("a")].some(
      other => other !== link && other.getAttribute("href") === "dashboard.html"
    );
    if (alreadyHasDashboard) {
      link.classList.add("hidden");
    } else {
      link.textContent = "Dashboard";
      link.href = "dashboard.html";
    }
  }
});
document.querySelectorAll("[data-register-link]").forEach(link => {
  if (currentUser) link.classList.add("hidden");
});

// 7. Logout clears the JWT session ---------------------------------------------
document.querySelectorAll("[data-logout]").forEach(button => {
  if (currentUser) button.classList.remove("hidden");
  button.addEventListener("click", () => {
    clearSession();
    window.location.href = "index.html";
  });
});

// 8. Reusable: turn one blog object into a visible, clickable card ---------------
function createPostCard(post) {
  const detailUrl = `blog.html?id=${post._id}`;
  return `<article class="blog-card">
    <a href="${detailUrl}"><img class="blog-image" src="${escapeHTML(categoryImage(post.category))}" alt="${escapeHTML(post.category)}" loading="lazy"></a>
    <span class="blog-category">${escapeHTML(post.category)}</span>
    <h3><a href="${detailUrl}" class="card-link">${escapeHTML(post.title)}</a></h3>
    <p>${escapeHTML(post.excerpt)}</p>
    <p class="blog-meta">By ${escapeHTML(post.author)} · ${escapeHTML(formatDate(post.createdAt))}</p>
  </article>`;
}

// 9. REGISTER PAGE: create an account on the backend ----------------------------
const registerForm = document.getElementById("register-form");
if (registerForm) {
  registerForm.addEventListener("submit", async event => {
    event.preventDefault();

    const name = document.getElementById("register-name").value.trim();
    const email = document.getElementById("register-email").value.trim();
    const password = document.getElementById("register-password").value;

    showMessage("register-message", "Creating your account…");
    try {
      const data = await apiFetch("/auth/register", {
        method: "POST",
        body: JSON.stringify({ name, email, password })
      });
      saveSession(data.token, data.user);
      window.location.href = "dashboard.html";
    } catch (error) {
      showMessage("register-message", error.message);
    }
  });
}

// 10. LOGIN PAGE: check credentials against the backend -------------------------
const loginForm = document.getElementById("login-form");
if (loginForm) {
  loginForm.addEventListener("submit", async event => {
    event.preventDefault();

    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;

    showMessage("login-message", "Signing in…");
    try {
      const data = await apiFetch("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password })
      });
      saveSession(data.token, data.user);
      window.location.href = "dashboard.html";
    } catch (error) {
      showMessage("login-message", error.message);
    }
  });
}

// 11. CREATE BLOG PAGE: publish a new article for the logged-in user -------------
const createForm = document.getElementById("create-form");
if (createForm) {
  createForm.addEventListener("submit", async event => {
    event.preventDefault();

    const user = getCurrentUser();
    if (!user) {
      showMessage("create-message", "Please register or login before publishing.");
      return;
    }

    const newPost = {
      title: document.getElementById("blog-title").value.trim(),
      category: document.getElementById("blog-category").value,
      excerpt: document.getElementById("blog-excerpt").value.trim(),
      content: document.getElementById("blog-content").value.trim()
    };

    showMessage("create-message", "Publishing…");
    try {
      await apiFetch("/blogs", { method: "POST", body: JSON.stringify(newPost) });
      window.location.href = "dashboard.html";
    } catch (error) {
      showMessage("create-message", error.message);
    }
  });
}

// 12. EDIT BLOG PAGE (edit.html): update an existing article --------------------
const editForm = document.getElementById("edit-form");
if (editForm) {
  const params = new URLSearchParams(window.location.search);
  const editId = params.get("id");

  if (!getCurrentUser()) window.location.href = "login.html";

  apiFetch(`/blogs/${editId}`).then(({ blog }) => {
    document.getElementById("blog-title").value = blog.title;
    document.getElementById("blog-category").value = blog.category;
    document.getElementById("blog-excerpt").value = blog.excerpt;
    document.getElementById("blog-content").value = blog.content;
  }).catch(() => window.location.href = "dashboard.html");

  editForm.addEventListener("submit", async event => {
    event.preventDefault();

    const updated = {
      title: document.getElementById("blog-title").value.trim(),
      category: document.getElementById("blog-category").value,
      excerpt: document.getElementById("blog-excerpt").value.trim(),
      content: document.getElementById("blog-content").value.trim()
    };

    showMessage("edit-message", "Saving changes…");
    try {
      await apiFetch(`/blogs/${editId}`, { method: "PUT", body: JSON.stringify(updated) });
      window.location.href = "dashboard.html";
    } catch (error) {
      showMessage("edit-message", error.message);
    }
  });
}

// 13. HOME PAGE: display topics and all published blogs from MongoDB -------------
const topicList = document.getElementById("topic-list");
const blogList = document.getElementById("blog-list");

if (topicList || blogList) {
  const searchInput = document.getElementById("search-input");
  const emptyMessage = document.getElementById("empty-message");

  let allBlogs = [];

  function renderHomePosts() {
    const searchText = (searchInput ? searchInput.value : "").trim().toLowerCase();

    const filteredPosts = allBlogs.filter(post =>
      post.title.toLowerCase().includes(searchText) ||
      post.category.toLowerCase().includes(searchText) ||
      post.excerpt.toLowerCase().includes(searchText)
    );

    if (blogList) {
      blogList.innerHTML = filteredPosts.map(createPostCard).join("");
      if (emptyMessage) emptyMessage.classList.toggle("hidden", filteredPosts.length > 0);
    }
  }

  if (topicList) {
    topicList.innerHTML = BLOG_TOPICS.map(topic =>
      `<a class="topic-card" href="#latest" data-topic="${escapeHTML(topic.name)}">
        <img class="topic-image" src="${escapeHTML(topic.image)}" alt="${escapeHTML(topic.name)}" loading="lazy">
        <span class="topic-icon">${topic.icon}</span>
        <b>${escapeHTML(topic.name)}</b>
        <small>${escapeHTML(topic.desc)}</small>
        <em>${allBlogs.filter(post => post.category === topic.name).length} stories</em>
      </a>`
    ).join("");

    topicList.querySelectorAll("[data-topic]").forEach(card => {
      card.addEventListener("click", () => {
        if (searchInput) searchInput.value = card.dataset.topic;
        renderHomePosts();
      });
    });
  }

  apiFetch("/blogs").then(data => {
    allBlogs = data.blogs;

    // Topic story counts are only known after the blogs arrive.
    if (topicList) {
      topicList.querySelectorAll("[data-topic]").forEach(card => {
        const count = allBlogs.filter(post => post.category === card.dataset.topic).length;
        const em = card.querySelector("em");
        if (em) em.textContent = `${count} stories`;
      });
    }

    renderHomePosts();
  }).catch(error => {
    if (emptyMessage) {
      emptyMessage.textContent = "Could not load stories. Is the backend running? (npm start in backend/)";
      emptyMessage.classList.remove("hidden");
    }
  });

  if (searchInput) searchInput.addEventListener("input", renderHomePosts);
}

// 14. DASHBOARD PAGE: show only the logged-in user's articles --------------------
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

    apiFetch("/my-blogs").then(data => {
      dashboardList.innerHTML = data.blogs.map(post => createDashboardCard(post)).join("");
      emptyMessage.classList.toggle("hidden", data.blogs.length > 0);
    }).catch(error => {
      // A bad or expired JWT means the session is over.
      if (error.message.includes("expired") || error.message.includes("Login required")) {
        clearSession();
        window.location.href = "login.html";
        return;
      }
      emptyMessage.textContent = "Could not load your stories. Is the backend running?";
      emptyMessage.classList.remove("hidden");
    });
  }
}

// Dashboard cards include Edit and Delete buttons (full CRUD).
function createDashboardCard(post) {
  return `<article class="blog-card" data-id="${post._id}">
    <a href="blog.html?id=${post._id}"><img class="blog-image" src="${escapeHTML(categoryImage(post.category))}" alt="${escapeHTML(post.category)}" loading="lazy"></a>
    <span class="blog-category">${escapeHTML(post.category)}</span>
    <h3><a href="blog.html?id=${post._id}" class="card-link">${escapeHTML(post.title)}</a></h3>
    <p>${escapeHTML(post.excerpt)}</p>
    <p class="blog-meta">By ${escapeHTML(post.author)} · ${escapeHTML(formatDate(post.createdAt))}</p>
    <div class="card-actions">
      <a class="button button-light small-button" href="edit.html?id=${post._id}">Edit</a>
      <button class="button button-danger small-button" data-delete>Delete</button>
    </div>
  </article>`;
}

// Delete button handling (delegated so it works after every dashboard render).
document.addEventListener("click", async event => {
  const button = event.target.closest("[data-delete]");
  if (!button) return;

  if (!confirm("Delete this blog permanently?")) return;

  const card = button.closest("[data-id]");
  try {
    await apiFetch(`/blogs/${card.dataset.id}`, { method: "DELETE" });
    card.remove();
  } catch (error) {
    alert(error.message);
  }
});

// 15. BLOG DETAIL PAGE (blog.html): view one full story --------------------------
const blogArticle = document.getElementById("blog-article");
if (blogArticle) {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  apiFetch(`/blogs/${id}`).then(({ blog }) => {
    document.getElementById("blog-loading").classList.add("hidden");
    document.getElementById("blog-image").src = categoryImage(blog.category);
    document.getElementById("blog-image").alt = blog.category;
    document.getElementById("blog-image").classList.remove("hidden");
    document.getElementById("blog-category").textContent = blog.category;
    document.getElementById("blog-category").classList.remove("hidden");
    document.title = `${blog.title} | Ramnad Mart`;
    document.getElementById("blog-title").textContent = blog.title;
    document.getElementById("blog-meta").textContent =
      `By ${blog.author} · ${formatDate(blog.createdAt)}`;
    document.getElementById("blog-content").textContent = blog.content;

    // Owners can edit the story directly from the detail page.
    const user = getCurrentUser();
    if (user && user.email === blog.authorEmail) {
      const actions = document.createElement("div");
      actions.className = "detail-actions";
      actions.innerHTML = `<a class="button button-primary" href="edit.html?id=${blog._id}">Edit this story</a>`;
      blogArticle.appendChild(actions);
    }

    // Related stories in the same category.
    const relatedList = document.getElementById("related-list");
    return apiFetch(`/blogs?category=${encodeURIComponent(blog.category)}`).then(data => {
      const others = data.blogs.filter(item => item._id !== blog._id).slice(0, 3);
      relatedList.innerHTML = others.map(createPostCard).join("");
    });
  }).catch(() => {
    document.getElementById("blog-loading").classList.add("hidden");
    document.getElementById("blog-error").classList.remove("hidden");
  });
}
