// RAMNAD MART BLOG APPLICATION
// This file controls demo registration, login, blog publishing and search.

// 1. These names identify the data stored in this browser.
const USERS_KEY = "ramnad_mart_users";
const CURRENT_USER_KEY = "ramnad_mart_current_user";
const POSTS_KEY = "ramnad_mart_posts";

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

// 1b. Demo community accounts and their blog posts.
// These are seeded into localStorage the first time the site is opened.
const DEMO_ACCOUNTS = [
  { name: "currentgenz", email: "currentgenz@ramnadmart.com", password: "zaki123" },
  { name: "ramnadshopper", email: "ramnadshopper@ramnadmart.com", password: "zaki123" },
  { name: "marketwatcher", email: "marketwatcher@ramnadmart.com", password: "zaki123" }
];

const DEMO_POSTS = [
  // ---- 1. Fresh Fruits & Vegetables (by currentgenz) ----
  {
    title: "Top 10 Seasonal Fruits in Tamil Nadu",
    category: "Fresh Fruits & Vegetables",
    excerpt: "From mangoes to jackfruit, here are the ten fruits that taste best in Ramanathapuram this season.",
    author: "currentgenz", email: "currentgenz@ramnadmart.com",
    content: "Tamil Nadu is blessed with fruit almost all year, but each season has its stars. Here are ten fruits to look for at Ramnad Mart right now:\n\n1. Mango (Mango season is April to June) - Banginapalli and Neelam varieties are sweet and fibre-free.\n2. Jackfruit - Big, fragrant and perfect for both eating fresh and making chips.\n3. Banana - Poovan and Karpuravalli bananas are local favourites.\n4. Guava - Buy the ones that are light yellow and slightly soft near the stem.\n5. Papaya - Red-gold papaya is sweet and great for breakfast.\n6. Sapota (Chikoo) - Best when it gives slightly to gentle pressure.\n7. Watermelon - Heavy for its size means juicy inside.\n8. Muskmelon - Smell the bottom; a sweet smell means it is ready.\n9. Pomegranate - Choose fruits with a tight, unbroken skin.\n10. Amla (Indian gooseberry) - Sour, healthy and perfect for juice.\n\nBuying tip: seasonal fruit is cheaper, fresher and has travelled less, so it is better for you and for local farmers. Visit the store and ask our staff what came in this morning!"
  },
  {
    title: "Benefits of Eating Green Vegetables",
    category: "Fresh Fruits & Vegetables",
    excerpt: "Spinach, moringa leaves, fenugreek and more - why a plate of greens every day is the cheapest health insurance.",
    author: "currentgenz", email: "currentgenz@ramnadmart.com",
    content: "Our grandparents knew it well: one serving of greens a day keeps the doctor away. Tamil Nadu grows many wonderful greens - keerai (spinach), murungai keerai (moringa leaves), vendhaya keerai (fenugreek) and arai keerai.\n\nHere is what a daily serving of greens does for you:\n- Iron and folate keep your blood healthy and prevent tiredness.\n- Vitamin A supports good eyesight, especially important for children.\n- Fibre keeps digestion smooth and helps control blood sugar.\n- Calcium and vitamin K build strong bones.\n- Antioxidants protect the body from everyday cell damage.\n\nSimple ways to eat more greens: put a handful into your morning omelette, cook a quick poricha keerai with lunch, or blend moringa leaves into a soup. At Ramnad Mart we stock fresh greens twice a day, morning and evening, so you always get crisp leaves."
  },
  {
    title: "How to Select Fresh Vegetables - A Simple Guide",
    category: "Fresh Fruits & Vegetables",
    excerpt: "Check the stem, feel the weight and look at the colour: easy tricks for picking the best tomato, onion and more.",
    author: "currentgenz", email: "currentgenz@ramnadmart.com",
    content: "Never sure if a vegetable is fresh? Use these simple checks next time you shop:\n\nTomatoes - Pick ones that feel heavy and smell like tomato near the stem. Avoid soft spots.\nOnions - The skin should be papery and dry, with no green shoots.\nCarrots - Firm and bright orange; if they bend easily they are old.\nPotatoes - Smooth skin, no sprouts and no green patches (green means solanine, which is bitter).\nLady's finger - Snaps cleanly when bent. If it bends like rubber, it is stale.\nCabbage - Heavy for its size with tightly packed leaves.\nCucumber - Dark green and firm, with a fresh smell.\nBrinjal - Glossy skin and a green, springy cap.\n\nGeneral rule: fresh vegetables feel heavy for their size, have bright natural colour and no bad smell. Our staff sorts the produce every morning, so anything on the shelf passes these checks already."
  },

  // ---- 2. Grocery & Shopping Tips (by ramnadshopper) ----
  {
    title: "Monthly Grocery Shopping Checklist for Every Home",
    category: "Grocery & Shopping Tips",
    excerpt: "Never run out of rice, oil or masala mid-month again - a complete checklist you can copy.",
    author: "ramnadshopper", email: "ramnadshopper@ramnadmart.com",
    content: "A planned monthly shopping trip saves money, time and last-minute stress. Use this checklist before your next visit:\n\nStaples: rice, toor dal, urad dal, moong dal, atta, idli rice, poha.\nOils and ghee: cooking oil, coconut oil, gingelly oil, ghee.\nSpices: turmeric, chilli powder, coriander powder, cumin, mustard seeds, sambar powder, rasam powder, garam masala.\nSalt, sugar and jaggery.\nTamarind and tamarind paste.\nTea, coffee powder and milk powder.\nBiscuits and snacks for the family.\nCleaning: dishwash bar, floor cleaner, detergent, phenyl.\nPersonal care: soap, shampoo, toothpaste, coconut hair oil.\n\nPro tip: keep a small notepad in the kitchen. Every time something finishes, write it down. Then one monthly trip covers everything, and you avoid expensive small buys during the month."
  },
  {
    title: "How to Save Money While Grocery Shopping",
    category: "Grocery & Shopping Tips",
    excerpt: "Ten practical habits that can cut your monthly grocery bill without cutting quality.",
    author: "ramnadshopper", email: "ramnadshopper@ramnadmart.com",
    content: "Groceries are a big part of every family's budget. Here are habits that genuinely save money:\n\n1. Shop with a list - and stick to it. Impulse buys are the biggest budget killers.\n2. Never shop hungry. You will buy snacks you do not need.\n3. Buy staples like rice, dal and oil in larger packs - cost per kilo drops.\n4. Compare the price per kg or per litre, not the packet price.\n5. Choose seasonal fruits and vegetables - they are always cheaper.\n6. Look for the weekly offers board at Ramnad Mart before you fill your basket.\n7. Store food correctly so nothing is wasted - airtight containers keep grains safe from moisture and insects.\n8. Cook at home more often; even two extra home meals a week shows in the bill.\n9. Use leftovers creatively - yesterday's rice becomes today's curd rice or fried rice.\n10. Track your spending for one month. You cannot save on what you do not measure.\n\nSmall savings every week become a meaningful amount by year end."
  },
  {
    title: "Essential Groceries for Every Home",
    category: "Grocery & Shopping Tips",
    excerpt: "Setting up a new kitchen or moving to Ramnad? Start with these fifteen basics.",
    author: "ramnadshopper", email: "ramnadshopper@ramnadmart.com",
    content: "Whether you are a student moving to Ramanathapuram or a family setting up a new kitchen, these essentials cover 90% of everyday cooking:\n\n1. Rice - the base of most Tamil meals.\n2. Toor dal - for sambar.\n3. Urad dal - for idli, dosa and vada.\n4. Wheat flour (atta) - for chapati and parotta.\n5. Cooking oil - sunflower or groundnut.\n6. Coconut oil - for tempering and hair care.\n7. Salt and sugar.\n8. Turmeric, chilli and coriander powders.\n9. Mustard seeds and urad dal for seasoning.\n10. Sambar and rasam powder.\n11. Tamarind - essential for Tamil cooking.\n12. Tea or coffee powder.\n13. Onions, tomatoes, potatoes, garlic - the everyday vegetable base.\n14. Curd or a culture to set your own.\n15. Biscuits and quick snacks for guests.\n\nWith this list you can cook sambar, rasam, poriyal, rice and chapati from day one. Everything is available at Ramnad Mart at fair prices."
  },

  // ---- 3. Recipes & Food (by ramnadshopper) ----
  {
    title: "Traditional Ramnad Food Recipes You Should Try",
    category: "Recipes & Food",
    excerpt: "Kari dosa, meen kuzhambu and coin parotta - the dishes Ramanathapuram is famous for.",
    author: "ramnadshopper", email: "ramnadshopper@ramnadmart.com",
    content: "Ramanathapuram has a food identity of its own - bold, spicy and full of coastal flavour. Three dishes define it:\n\nKari Dosa: a thick, fluffy dosa topped with spicy minced mutton masala. The trick is a well-fermented batter and a slow-cooked kari masala with shallots, tomato and freshly ground pepper.\n\nMeen Kuzhambu: a tangy fish curry made with tamarind, the day's catch from the Gulf of Mannar, and a roasted spice paste. It tastes even better the next day.\n\nCoin Parotta: small, crispy layered parottas fried in a pan until golden. Perfect with salna or kuzhambu.\n\nVegetarian? Try the local kathirikai (brinjal) thokku with idiyappam, or a simple puliyodharai made with Ramnad's dark tamarind.\n\nAll the ingredients for these dishes - seeraga samba rice, good tamarind, fresh shallots and quality chilli powder - are stocked at Ramnad Mart. Ask at the counter and we will point you to everything."
  },
  {
    title: "Healthy Breakfast Ideas for Busy Mornings",
    category: "Recipes & Food",
    excerpt: "Five quick Tamil breakfasts that take under twenty minutes and keep you full till lunch.",
    author: "ramnadshopper", email: "ramnadshopper@ramnadmart.com",
    content: "Skipping breakfast makes mornings harder. These five ideas are quick, healthy and use everyday ingredients:\n\n1. Poha with vegetables - soak flattened rice, toss with peanuts, onion and a squeeze of lemon. Ready in ten minutes.\n2. Broken wheat upma (samba rava) - filling, high in fibre and pairs with any chutney.\n3. Vegetable omelette with whole wheat toast - protein to start the day right.\n4. Overnight oats - mix oats, milk, banana and a spoon of honey the night before. No cooking at all.\n5. Idli with sambar - batch-make idli batter on the weekend; steaming takes minutes on busy days.\n\nTip: keep cut vegetables and boiled eggs ready in the fridge. Half the work of a healthy breakfast is preparation done in advance.\n\nAll ingredients - poha, samba rava, oats, idli rice and urad dal - are available in the staples aisle at Ramnad Mart."
  },
  {
    title: "Easy Lunch Recipes for Families",
    category: "Recipes & Food",
    excerpt: "Three one-pot family lunches that please kids and adults without hours in the kitchen.",
    author: "ramnadshopper", email: "ramnadshopper@ramnadmart.com",
    content: "Family lunch should be filling, balanced and not take all afternoon. These three one-pot meals work every time:\n\n1. Sambar rice (sambar sadam): cook rice and sambar together with vegetables, tamarind and a spoon of ghee. One pot, complete meal, and children love it with papad.\n2. Vegetable biryani: seeraga samba rice, mixed vegetables, curd, biryani masala and mint. Serve with raita.\n3. Lemon rice with potato fry: the fastest option - rice tossed with lemon, turmeric and peanuts, plus a quick pan-fried potato on the side.\n\nBalance rule for a good family plate: one grain (rice or chapati), one dal or curry for protein, one vegetable poriyal, and curd.\n\nBuy everything in one trip: rice, dal, tamarind, spices, vegetables and curd are all in the same store at Ramnad Mart. Ask for the family-size packs - they work out cheaper."
  },

  // ---- 4. Ramnad Local Updates (by marketwatcher) ----
  {
    title: "Local Market News: What's Moving in Ramnad Markets",
    category: "Ramnad Local Updates",
    excerpt: "Prices, arrivals and what to expect at Ramanathapuram markets this week.",
    author: "marketwatcher", email: "marketwatcher@ramnadmart.com",
    content: "Here is a quick look at what is happening in and around Ramanathapuram's markets this week:\n\n- Vegetable arrivals from the district's farmlands are steady, so tomato, onion and brinjal prices have stayed stable.\n- Seafood catch from the coastal belt has been good after calm weather - expect fresh sardines, mackerel and prawns at reasonable rates.\n- Chilli and tamarind prices have eased slightly, good news for anyone stocking up on masala staples.\n- Banana and guava supplies from neighbouring districts are strong this month.\n\nWhat this means for shoppers: it is a good week to buy and store dry staples like tamarind and chilli powder, and a good week for seafood lovers.\n\nWe keep our shelves aligned with local market movements, so prices at Ramnad Mart reflect fair local rates. Watch this space for a weekly update."
  },
  {
    title: "Meet Our Farmers: Local Products We're Proud Of",
    category: "Ramnad Local Updates",
    excerpt: "The growers behind the fresh produce on our shelves, and why buying local matters.",
    author: "marketwatcher", email: "marketwatcher@ramnadmart.com",
    content: "Every fresh item on our shelves has a story. Ramnad Mart works with growers and suppliers from in and around Ramanathapuram district:\n\n- Vegetable farmers from the interior villages who bring morning-picked produce directly to our store, cutting out middle layers and keeping prices fair for both sides.\n- Coconut and banana suppliers from the district's groves - you taste the difference in freshness.\n- Coastal fish suppliers who follow sustainable, seasonal fishing practices.\n- Small spice producers whose chilli and coriander powders are ground in small batches, not mass-produced.\n\nWhy buying local matters: money stays in the district, produce travels less so it is fresher, and traditional crops keep finding buyers.\n\nNext time you shop, look for the local produce shelf. Every purchase supports a family right here in Ramanathapuram."
  },
  {
    title: "Community Events and Announcements Around Ramnad",
    category: "Ramnad Local Updates",
    excerpt: "Upcoming local events, store timings and announcements for our shoppers and neighbours.",
    author: "marketwatcher", email: "marketwatcher@ramnadmart.com",
    content: "Announcements from the Ramnad Mart community corner:\n\n- Weekly offer day: every Sunday we refresh the weekly offers board with new discounts on staples, snacks and fresh produce. Come early - popular items run out.\n- Free nutrition talk: a local dietitian will answer everyday food questions at our store this month. Ask at the counter for the date.\n- Farmer's corner: we will be displaying and selling produce from a different partner farm each fortnight. Ask our staff what is on the shelf this week.\n- Store timings: open daily from 7:00 AM to 10:00 PM. Morning hours are the quietest and have the freshest arrivals.\n- Feedback box: suggestions for products you want stocked can be dropped at the counter - we read every note.\n\nRamnad Mart is more than a store - it is part of the neighbourhood. Have an event or announcement to share? Write about it here on the blog."
  },

  // ---- 5. Offers & Product Updates (by marketwatcher) ----
  {
    title: "This Week's Grocery Offers at Ramnad Mart",
    category: "Offers & Product Updates",
    excerpt: "Fresh discounts on rice, oil, snacks and produce - updated every Sunday.",
    author: "marketwatcher", email: "marketwatcher@ramnadmart.com",
    content: "Every week we put together a fresh set of offers across the store. Here is the kind of value you can expect this week:\n\n- Staples: special rates on family-size rice and dal packs - the best time to stock up.\n- Cooking oil: combo pricing on 1-litre packs.\n- Fresh produce: seasonal fruits at peak-season prices, the cheapest they will be all year.\n- Snacks and biscuits: buy-two offers on popular brands.\n- Cleaning and household: bundled offers on detergents and dishwash.\n\nHow to make the most of offers:\n1. Check the offers board at the entrance before you pick your items.\n2. Buy non-perishable offers in larger quantity - they keep well.\n3. For fresh items, buy only what your family will finish in a few days, even on discount.\n\nOffers change every Sunday, so check back here or in store. Follow this blog for the weekly update."
  },
  {
    title: "New Product Arrivals This Month",
    category: "Offers & Product Updates",
    excerpt: "New brands and products that just landed on our shelves.",
    author: "marketwatcher", email: "marketwatcher@ramnadmart.com",
    content: "We keep adding to our shelves based on what shoppers ask for. New arrivals this month:\n\n- Millet-based products: millet rava, millet noodles and millet cookies - healthy and increasingly popular with families.\n- Cold-pressed gingelly (sesame) oil from a local oil mill - traditional taste for Tamil cooking.\n- Organic jaggery powder, easy to measure and dissolve in sweets and drinks.\n- Ready-to-cook idiyappam and paniyaram mixes for quick breakfasts.\n- A wider range of herbal soaps and shampoos.\n\nMissed something you wanted? Drop a note in our feedback box - shopper suggestions decide most of our new arrivals.\n\nTry the millet cookies if you have children - they are a much better snack choice than fried options."
  },
  {
    title: "Festival Shopping Specials - Plan Ahead and Save",
    category: "Offers & Product Updates",
    excerpt: "How to shop smart for festival seasons: what to buy early, what to buy fresh and what to watch for.",
    author: "marketwatcher", email: "marketwatcher@ramnadmart.com",
    content: "Festival seasons bring joy - and crowded shops. A little planning makes everything easier:\n\nBuy early (two weeks ahead): rice, dal, oil, ghee, jaggery, dry fruits and sweets ingredients. Prices only climb closer to the festival.\n\nBuy fresh (two days before): vegetables, fruits, milk, curd and flowers. Fresh is the whole point here.\n\nWatch for specials: we run festival combo offers on sweets ingredients, gift packs and household items in the weeks before every major festival.\n\nShopping tips for busy days:\n1. Shop early morning - shelves are freshly stocked and queues are short.\n2. Make a festival menu list first, then convert it into a shopping list.\n3. Split the list between two days to avoid the biggest rush.\n\nWishing every family in Ramanathapuram happy festival shopping. Check the blog for festival special announcements as each season approaches."
  }
];

// 1c. Seed demo data the first time the site is opened.
function seedDemoData() {
  const users = readData(USERS_KEY, []);
  if (users.length === 0) saveData(USERS_KEY, DEMO_ACCOUNTS);

  const posts = readData(POSTS_KEY, []);
  if (posts.length === 0) {
    saveData(POSTS_KEY, DEMO_POSTS.map(post => ({ ...post, date: new Date().toLocaleDateString() })));
  }
}
seedDemoData();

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
    <img class="blog-image" src="${escapeHTML(categoryImage(post.category))}" alt="${escapeHTML(post.category)}" loading="lazy">
    <span class="blog-category">${escapeHTML(post.category)}</span>
    <h3>${escapeHTML(post.title)}</h3>
    <p>${escapeHTML(post.excerpt)}</p>
    <p class="blog-meta">By ${escapeHTML(post.author)} · ${escapeHTML(post.date)}</p>
  </article>`;
}

// 13. HOME PAGE: display topics, all published blogs and search them.
const topicList = document.getElementById("topic-list");
if (topicList) {
  topicList.innerHTML = BLOG_TOPICS.map(topic =>
    `<a class="topic-card" href="#latest" data-topic="${escapeHTML(topic.name)}">
      <img class="topic-image" src="${escapeHTML(topic.image)}" alt="${escapeHTML(topic.name)}" loading="lazy">
      <span class="topic-icon">${topic.icon}</span>
      <b>${escapeHTML(topic.name)}</b>
      <small>${escapeHTML(topic.desc)}</small>
      <em>${getPosts().filter(post => post.category === topic.name).length} stories</em>
    </a>`
  ).join("");

  topicList.querySelectorAll("[data-topic]").forEach(card => {
    card.addEventListener("click", () => {
      searchInput.value = card.dataset.topic;
      renderHomePosts();
    });
  });
}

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
