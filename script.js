// ------------- Contact Form Validation -------------
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // گرفتن مقادیر فرم
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

    let valid = true;

    // پاک کردن پیام‌های قبلی
    const errors = document.querySelectorAll('.error-msg');
    errors.forEach(err => err.remove());

    // نام
    if (name.value.trim() === '') {
      showError(name, 'Name is required');
      valid = false;
    }

    // ایمیل
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() === '') {
      showError(email, 'Email is required');
      valid = false;
    } else if (!emailPattern.test(email.value)) {
      showError(email, 'Invalid email format');
      valid = false;
    }

    // پیام
    if (message.value.trim() === '') {
      showError(message, 'Message is required');
      valid = false;
    }

    if (valid) {
      alert('Form submitted successfully!');
      contactForm.reset();
    }
  });
}

// ------------- Login Form Validation -------------
const loginForm = document.getElementById('loginForm');

if (loginForm) {
  loginForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const username = document.getElementById('username');
    const password = document.getElementById('password');

    let valid = true;

    // پاک کردن پیام‌های قبلی
    const errors = document.querySelectorAll('.error-msg');
    errors.forEach(err => err.remove());

    // Username
    if (username.value.trim() === '') {
      showError(username, 'Username is required');
      valid = false;
    }

    // Password
    if (password.value.trim() === '') {
      showError(password, 'Password is required');
      valid = false;
    } else if (password.value.length < 6) {
      showError(password, 'Password must be at least 6 characters');
      valid = false;
    }

    if (valid) {
      alert('Login successful!');
      loginForm.reset();
    }
  });
}

// ------------- Show error function -------------
function showError(input, message) {
  const error = document.createElement('div');
  error.className = 'error-msg text-danger mt-1';
  error.innerText = message;
  input.parentElement.appendChild(error);
}



// ------------------- Contact Form Validation -------------------
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    let valid = true;

    const errors = document.querySelectorAll('.error-msg');
    errors.forEach(err => err.remove());

    if (name.value.trim() === '') {
      showError(name, 'Name is required');
      valid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() === '') {
      showError(email, 'Email is required');
      valid = false;
    } else if (!emailPattern.test(email.value)) {
      showError(email, 'Invalid email format');
      valid = false;
    }

    if (message.value.trim() === '') {
      showError(message, 'Message is required');
      valid = false;
    }

    if (valid) {
      alert('Form submitted successfully!');
      contactForm.reset();
    }
  });
}

// ------------------- Login Form Validation -------------------
const loginForm = document.getElementById('loginForm');

if (loginForm) {
  loginForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const username = document.getElementById('username');
    const password = document.getElementById('password');
    let valid = true;

    const errors = document.querySelectorAll('.error-msg');
    errors.forEach(err => err.remove());

    if (username.value.trim() === '') {
      showError(username, 'Username is required');
      valid = false;
    }

    if (password.value.trim() === '') {
      showError(password, 'Password is required');
      valid = false;
    } else if (password.value.length < 6) {
      showError(password, 'Password must be at least 6 characters');
      valid = false;
    }

    if (valid) {
      alert('Login successful!');
      loginForm.reset();
    }
  });
}

// ------------------- Show Error Function -------------------
function showError(input, message) {
  const error = document.createElement('div');
  error.className = 'error-msg text-danger mt-1';
  error.innerText = message;
  input.parentElement.appendChild(error);
}

// ------------------- Interactive Feature 1: Dark Mode Toggle -------------------
const darkModeToggle = document.getElementById('darkModeToggle');
if (darkModeToggle) {
  darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const status = document.body.classList.contains('dark-mode') ? 'Dark Mode On' : 'Dark Mode Off';
    darkModeToggle.innerText = status;
  });
}

// ------------------- Interactive Feature 2: Show/Hide Featured Stories -------------------
const toggleStoriesBtn = document.getElementById('toggleStories');
if (toggleStoriesBtn) {
  toggleStoriesBtn.addEventListener('click', () => {
    const storiesSection = document.querySelector('.featured-stories');
    if (storiesSection) {
      storiesSection.style.display = storiesSection.style.display === 'none' ? 'block' : 'none';
      toggleStoriesBtn.innerText = storiesSection.style.display === 'none' ? 'Show Stories' : 'Hide Stories';
    }
  });
}

// ------------------- Interactive Feature 3: Add New Story Card Dynamically -------------------
const addStoryBtn = document.getElementById('addStory');
if (addStoryBtn) {
  addStoryBtn.addEventListener('click', () => {
    const storiesContainer = document.querySelector('.featured-stories .row');
    if (storiesContainer) {
      const newCol = document.createElement('div');
      newCol.className = 'col-md-4';
      newCol.innerHTML = `
        <div class="card mb-4">
          <img src="images/story-placeholder.jpg" class="card-img-top" alt="New Story">
          <div class="card-body">
            <h5 class="card-title">New Story</h5>
            <p class="card-text">This is a dynamically added story.</p>
            <a href="#" class="btn btn-outline-primary"><i class="fas fa-arrow-right"></i> Read More</a>
          </div>
        </div>
      `;
      storiesContainer.appendChild(newCol);
    }
  });
}


// ------------------- Fetch Stories from local JSON -------------------
const fetchedStoriesContainer = document.getElementById('fetchedStories');
const loadingStatus = document.getElementById('loadingStatus');

if (fetchedStoriesContainer) {
  fetch('stories.json')
    .then(response => {
      if (!response.ok) throw new Error('Network response was not ok');
      return response.json();
    })
    .then(data => {
      loadingStatus.style.display = 'none'; // Hide loading text
      data.forEach(story => {
        const col = document.createElement('div');
        col.className = 'col-md-4';
        col.innerHTML = `
          <div class="card mb-4">
            <img src="${story.image}" class="card-img-top" alt="${story.name}">
            <div class="card-body">
              <h5 class="card-title">${story.name}</h5>
              <p class="card-text"><strong>Country:</strong> ${story.country}</p>
              <p class="card-text"><strong>Field:</strong> ${story.field}</p>
              <p class="card-text"><strong>Achievement:</strong> ${story.achievement}</p>
              <p class="card-text"><strong>Year:</strong> ${story.year}</p>
            </div>
          </div>
        `;
        fetchedStoriesContainer.appendChild(col);
      });
    })
    .catch(error => {
      loadingStatus.innerText = 'Failed to load stories. Please try again later.';
      loadingStatus.classList.add('text-danger');
      console.error('Fetch error:', error);
    });
}


// ------------------- Login Session Flow -------------------
const dashboard = document.getElementById('dashboard');
const loginFormSession = document.getElementById('loginForm');
const logoutBtn = document.getElementById('logoutBtn');

if (loginFormSession) {
  loginFormSession.addEventListener('submit', function(e) {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    // اعتبارسنجی ساده
    if (username === '' || password === '') {
      alert('Please enter username and password');
      return;
    }

    // ذخیره اطلاعات کاربر در sessionStorage
    sessionStorage.setItem('loggedUser', username);

    // انتقال به صفحه Dashboard
    window.location.href = 'dashboard.html';
  });
}

// ------------------- Dashboard Page -------------------
if (dashboard) {
  const loggedUser = sessionStorage.getItem('loggedUser');
  const welcomeMsg = document.getElementById('welcomeMsg');

  if (loggedUser) {
    welcomeMsg.innerText = `Welcome, ${loggedUser}!`;
  } else {
    // اگر کاربر وارد نشده بود، بازگشت به Login
    window.location.href = 'login.html';
  }
}

// ------------------- Logout -------------------
if (logoutBtn) {
  logoutBtn.addEventListener('click', () => {
    sessionStorage.removeItem('loggedUser');
    window.location.href = 'login.html';
  });
}

