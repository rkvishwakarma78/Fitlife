console.log("JS is running");

// ================= BACK TO TOP =================
const backToTop = document.getElementById("backToTop");

if (backToTop) {
  window.addEventListener("scroll", () => {
    backToTop.style.display = window.scrollY > 300 ? "block" : "none";
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}


// ================= SEARCH (BACKEND + FRONTEND) =================
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const resultBox = document.getElementById("searchResults");

if (searchBtn && searchInput) {
  searchBtn.addEventListener("click", async () => {
    const query = searchInput.value.trim();

    if (!query) return;

    try {
      const res = await fetch(`http://localhost:5000/search?q=${query}`);
      const data = await res.json();

      if (resultBox) {
        resultBox.innerHTML =
          data.length > 0
            ? data.map(item => `<p>🔍 ${item}</p>`).join("")
            : "<p>No results found</p>";
      }

    } catch (err) {
      console.error(err);
    }
  });
}


// ================= CONTACT FORM =================
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name")?.value.trim();
    const email = document.getElementById("email")?.value.trim();
    const phone = document.getElementById("phone")?.value.trim();
    const service = document.getElementById("service")?.value;
    const message = document.getElementById("message")?.value.trim();

    if (!name || !email || !message) {
      alert("❌ Please fill all required fields");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, phone, service, message })
      });

      const result = await res.json();
      alert(result.message);

      contactForm.reset();

    } catch (error) {
      console.error(error);
      alert("❌ Failed to send message");
    }
  });
}


// ================= NEWSLETTER (FIXED WITH BACKEND) =================
const subscribeBtn = document.getElementById("subscribeBtn");

if (subscribeBtn) {
  subscribeBtn.addEventListener("click", async () => {
    const email = document.getElementById("newsletterEmail")?.value.trim();

    if (!email || !email.includes("@")) {
      alert("❌ Enter valid email");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email })
      });

      const result = await res.json();
      alert(result.message);

    } catch (error) {
      console.error(error);
      alert("❌ Subscription failed");
    }
  });
}


// ================= SCROLL ANIMATION =================
const elements = document.querySelectorAll(".program-card, .trainer-card, .price-card, .transform-card");

if (elements.length > 0) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, { threshold: 0.2 });

  elements.forEach(el => {
    el.style.opacity = 0;
    el.style.transform = "translateY(40px)";
    observer.observe(el);
  });
}


// ================= COUNTER ANIMATION =================
const counters = document.querySelectorAll(".stat-card");

counters.forEach(counter => {
  const number = counter.innerText.match(/\d+/);
  if (!number) return;

  const target = +number[0];
  let count = 0;

  const update = () => {
    count += Math.ceil(target / 50);

    if (count >= target) {
      counter.innerText = target + "+";
    } else {
      counter.innerText = count;
      setTimeout(update, 40);
    }
  };

  update();
});


// ================= DARK MODE =================
const toggleBtn = document.createElement("button");
toggleBtn.innerText = "🌙";
toggleBtn.style.position = "fixed";
toggleBtn.style.bottom = "80px";
toggleBtn.style.right = "20px";
toggleBtn.style.padding = "10px";
toggleBtn.style.borderRadius = "50%";
toggleBtn.style.cursor = "pointer";
toggleBtn.style.zIndex = "999";

document.body.appendChild(toggleBtn);

if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-mode");
  toggleBtn.innerText = "☀️";
}

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {
    localStorage.setItem("theme", "light");
    toggleBtn.innerText = "☀️";
  } else {
    localStorage.setItem("theme", "dark");
    toggleBtn.innerText = "🌙";
  }
});


// ================= LOGIN (FIXED) =================
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email")?.value.trim();
    const password = document.getElementById("password")?.value;

    if (!email || !password) {
      alert("❌ Please enter email and password");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const result = await res.json();

      if (result.success) {
        alert("✅ Login successful");
        window.location.href = "index.html";
      } else {
        alert("❌ Invalid credentials");
      }

    } catch (error) {
      console.error(error);
      alert("❌ Server error");
    }
  });
}