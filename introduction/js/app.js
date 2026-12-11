/* =========================================
   1. Dark / Light Theme Toggle (Personal Research Feature)
   ========================================= */
(function initTheme() {
  var toggleBtn = document.getElementById("theme-toggle");
  var savedTheme = "light";

  try {
    savedTheme = localStorage.getItem("jps_theme") || "light";
  } catch (e) {
    savedTheme = "light";
  }

  function applyTheme(theme) {
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      if (toggleBtn) toggleBtn.textContent = "Light Mode";
    } else {
      document.documentElement.removeAttribute("data-theme");
      if (toggleBtn) toggleBtn.textContent = "Dark Mode";
    }
  }

  applyTheme(savedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      var isDark = document.documentElement.getAttribute("data-theme") === "dark";
      var nextTheme = isDark ? "light" : "dark";
      applyTheme(nextTheme);
      try {
        localStorage.setItem("jps_theme", nextTheme);
      } catch (e) {
        // Ignore storage errors in restricted modes
      }
    });
  }
})();

/* =========================================
   2. Vue.js Component: Picture Gallery + Lightbox
   ========================================= */
var galleryApp = Vue.createApp({
  template: "<picture-gallery></picture-gallery>"
});

galleryApp.component("picture-gallery", {
  data: function () {
    return {
      activeIndex: null,
      photos: [
        {
          title: "Snapshot 01",
          caption: "Personal Highlight",
          alt: "John Patrick Sia gallery photo 1",
          src: "https://scontent-mnl3-3.xx.fbcdn.net/v/t1.15752-9/870849251_2119942928884639_6416651642339931073_n.jpg?stp=dst-jpg_tt6&cstp=mx1366x2048&ctp=s1366x2048&_nc_cat=109&ccb=1-7&_nc_sid=9f807c&_nc_eui2=AeGWYCM5ZE06abCMfcucerZ8IXJxCtgAEHwhcnEK2AAQfAIrdU1hX6PyMOM1o81WEGfcqJJQPn_I0XOI17WLtoxa&_nc_ohc=tKxxM0DBuPgQ7kNvwHJRBpC&_nc_oc=AdpIZ8ZstwJul5lHxBT4_ep53y0mIxIWRk7u9Qa50QRQu6qGzHORDwQK87ctyG5rDlaWCap15q0cWE8UubrI24bT&_nc_zt=23&_nc_ht=scontent-mnl3-3.xx&_nc_ss=7b2a8&oh=03_Q7cD6wHXfRNhWK6ileIxcqxo09oHbwjvgakTpeHHD5hwexckKw&oe=6B14B5B5"
        },
        {
          title: "Snapshot 02",
          caption: "Featured Moment",
          alt: "John Patrick Sia gallery photo 2",
          src: "https://scontent-mnl3-3.xx.fbcdn.net/v/t1.15752-9/825312048_1730639848004820_9006861511276240458_n.png?stp=dst-png&cstp=mx1080x1350&ctp=s1080x1350&_nc_cat=101&ccb=1-7&_nc_sid=9f807c&_nc_eui2=AeF6IZEHFILWnBZK8ynm9PdK4e8GvKnLFmLh7wa8qcsWYl3xRfYAnLZJuFMhqZZgCqi3kc1UWDQqmOWEwL80PxSK&_nc_ohc=d0zfaacAIGIQ7kNvwGA1Gl0&_nc_oc=AdojCauBoW_JiVppd2nytsBCzNK45FpPn-m9dDLh8cwv3CxF8FR_VmvPguecf7Aky_37Rba1fxsYT75_ffVOhoN6&_nc_zt=23&_nc_ht=scontent-mnl3-3.xx&_nc_ss=7b2a8&oh=03_Q7cD6wHtlAEbEoiZcS0NYIMWUOcDuihWhe1dSnIOsY2XaO-LWA&oe=6B14B494"
        },
        {
          title: "Snapshot 03",
          caption: "Memorable Capture",
          alt: "John Patrick Sia gallery photo 3",
          src: "https://scontent-mnl1-1.xx.fbcdn.net/v/t1.15752-9/825311901_1740414483714783_3348317883305088551_n.png?stp=dst-png&cstp=mx1080x1350&ctp=s1080x1350&_nc_cat=111&ccb=1-7&_nc_sid=9f807c&_nc_eui2=AeG1CNdT_ZoPhuey9e_w-AgT6z2UWzgXc7jrPZRbOBdzuEpyXj0qy1Ucvdq7XBX7fnsjfVKlXJ9Awrzi-Tjhskim&_nc_ohc=ljLF1ZoHxSMQ7kNvwFJdUCM&_nc_oc=Adooqen6EqM90AEbkCBLSK4iry98FY34gpw_48fNnoMBHfY8osR36TK2pUXCK_1NSSQ8PulhGhG27p5WOwul_Phx&_nc_zt=23&_nc_ht=scontent-mnl1-1.xx&_nc_ss=7b2a8&oh=03_Q7cD6wHUrmZOm7uzNoxCKc84yXnf3rFgFk9D0_LU46QFjUunlw&oe=6B14BE78"
        }
      ]
    };
  },
  computed: {
    activePhoto: function () {
      return this.activeIndex !== null ? this.photos[this.activeIndex] : null;
    }
  },
  methods: {
    openModal: function (idx) {
      this.activeIndex = idx;
    },
    closeModal: function () {
      this.activeIndex = null;
    },
    nextPhoto: function () {
      this.activeIndex = (this.activeIndex + 1) % this.photos.length;
    },
    prevPhoto: function () {
      this.activeIndex = (this.activeIndex - 1 + this.photos.length) % this.photos.length;
    }
  },
  template: [
    '<div>',
    '  <div class="gallery-grid">',
    '    <figure class="gallery-item" v-for="(photo, index) in photos" :key="index" @click="openModal(index)">',
    '      <img :src="photo.src" :alt="photo.alt" loading="lazy">',
    '      <figcaption class="gallery-caption">',
    '        <strong>{{ photo.title }}</strong>',
    '        <span>{{ photo.caption }}</span>',
    '      </figcaption>',
    '    </figure>',
    '  </div>',
    '  <div class="lightbox-overlay" v-if="activePhoto" @click.self="closeModal">',
    '    <div class="lightbox-box">',
    '      <img :src="activePhoto.src" :alt="activePhoto.alt">',
    '      <div class="lightbox-controls">',
    '        <button type="button" class="btn-secondary" @click="prevPhoto">Previous</button>',
    '        <span><strong>{{ activePhoto.title }}</strong> ({{ activeIndex + 1 }} / {{ photos.length }})</span>',
    '        <div>',
    '          <button type="button" class="btn-secondary" @click="nextPhoto">Next</button> ',
    '          <button type="button" class="btn-primary" @click="closeModal">Close</button>',
    '        </div>',
    '      </div>',
    '    </div>',
    '  </div>',
    '</div>'
  ].join("\n")
});

galleryApp.mount("#vue-gallery");

/* =========================================
   3. Vue.js Component: Visitor Survey & Guestbook
   ========================================= */
var guestbookApp = Vue.createApp({
  template: "<guestbook-survey></guestbook-survey>"
});

guestbookApp.component("guestbook-survey", {
  data: function () {
    return {
      visitorName: "",
      favoriteSection: "Overall Design",
      rating: 5,
      message: "",
      feedback: "",
      entries: []
    };
  },
  created: function () {
    var defaultEntries = [
      {
        id: 1,
        name: "Classmate Visitor",
        section: "Overall Design",
        rating: 5,
        message: "Clean orange and charcoal aesthetic! The layout is easy to read on mobile.",
        date: "Dec 2026"
      }
    ];
    try {
      var stored = localStorage.getItem("jps_guestbook_v1");
      this.entries = stored ? JSON.parse(stored) : defaultEntries;
    } catch (e) {
      this.entries = defaultEntries;
    }
  },
  computed: {
    averageRating: function () {
      if (!this.entries.length) return "0.0";
      var total = this.entries.reduce(function (sum, item) {
        return sum + item.rating;
      }, 0);
      return (total / this.entries.length).toFixed(1);
    }
  },
  methods: {
    submitEntry: function () {
      var trimmedName = this.visitorName.trim();
      var trimmedMsg = this.message.trim();

      if (!trimmedName || !trimmedMsg) {
        this.feedback = "Please enter both your name and a short message.";
        return;
      }

      var newEntry = {
        id: Date.now(),
        name: trimmedName,
        section: this.favoriteSection,
        rating: this.rating,
        message: trimmedMsg,
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric"
        })
      };

      this.entries.unshift(newEntry);
      this.saveEntries();

      this.visitorName = "";
      this.message = "";
      this.rating = 5;
      this.feedback = "Thank you for signing the guestbook!";
    },
    removeEntry: function (id) {
      this.entries = this.entries.filter(function (entry) {
        return entry.id !== id;
      });
      this.saveEntries();
    },
    saveEntries: function () {
      try {
        localStorage.setItem("jps_guestbook_v1", JSON.stringify(this.entries));
      } catch (e) {
        // Ignore storage errors
      }
    }
  },
  template: [
    '<div>',
    '  <div class="survey-stats">',
    '    <div class="stat-pill">Responses: <strong>{{ entries.length }}</strong></div>',
    '    <div class="stat-pill">Average Rating: <strong>{{ averageRating }} / 5</strong></div>',
    '  </div>',
    '  <form class="guestbook-form" @submit.prevent="submitEntry">',
    '    <div class="form-group">',
    '      <label for="gb-name">Your Name</label>',
    '      <input id="gb-name" type="text" v-model="visitorName" placeholder="e.g., Alex" required>',
    '    </div>',
    '    <div class="form-group">',
    '      <label for="gb-section">Favorite Part of the Website</label>',
    '      <select id="gb-section" v-model="favoriteSection">',
    '        <option value="Overall Design">Overall Design</option>',
    '        <option value="About Me & Profile">About Me & Profile</option>',
    '        <option value="Education & Achievements">Education & Achievements</option>',
    '        <option value="Picture Gallery">Picture Gallery</option>',
    '      </select>',
    '    </div>',
    '    <div class="form-group">',
    '      <label>Rate This Website (1 to 5)</label>',
    '      <div class="rating-row">',
    '        <button type="button" class="star-btn" v-for="n in 5" :key="n" :class="{ active: rating === n }" @click="rating = n">{{ n }} ★</button>',
    '      </div>',
    '    </div>',
    '    <div class="form-group">',
    '      <label for="gb-msg">Comment or Feedback</label>',
    '      <textarea id="gb-msg" rows="3" v-model="message" placeholder="Write a quick comment or suggestion..." required></textarea>',
    '    </div>',
    '    <button type="submit" class="btn-primary">Post to Guestbook</button>',
    '    <p class="form-feedback" v-if="feedback">{{ feedback }}</p>',
    '  </form>',
    '  <div class="entry-list">',
    '    <article class="entry-card" v-for="entry in entries" :key="entry.id">',
    '      <div class="entry-meta">',
    '        <div><strong>{{ entry.name }}</strong> • {{ entry.rating }}/5 ★ • Liked: {{ entry.section }}</div>',
    '        <div>{{ entry.date }} <button type="button" class="btn-secondary" @click="removeEntry(entry.id)">Delete</button></div>',
    '      </div>',
    '      <p class="entry-text">{{ entry.message }}</p>',
    '    </article>',
    '  </div>',
    '</div>'
  ].join("\n")
});

guestbookApp.mount("#vue-guestbook");