/* ==========================================================================
   SITE DATA: the one file to edit when something changes.
   The page in index.html reads everything below and draws itself.
   ========================================================================== */

window.SITE = {

  /* ---- 1. SEMESTER AND RESULT -----------------------------------------
     When a new semester starts, change TWO things:
        current  -> the semester you are in now (6, 7 ... 12)
        lastCgpa -> the CGPA you got in the semester that just finished
     The boxes fill up automatically and the result card reads
     "After semester <current - 1>". At 12 all 12 boxes are full.
     Leave lastCgpa as "" to hide the result card.                          */
  semester: { current: 5, total: 12, lastCgpa: "3.75" },

  /* ---- 2. EARLIER EDUCATION (shown under the university card) --------- */
  earlier: [
    { badge: "HSC", level: "Higher Secondary Certificate", school: "Shah Makhdum College", place: "Rajshahi", gpa: "4.78", batch: "2021\u20132022" },
    { badge: "SSC", level: "Secondary School Certificate", school: "Salanga Islamia High School", place: "", gpa: "5.00", batch: "2019\u20132020" }
  ],

  /* ---- 3. SKILLS --------------------------------------------------------
     To add a skill, add one line to the list:
        { name: "React", group: "web" }
     Add  main: true  to show it in the "Most used" row.
     To add a new category, add one entry to `groups` and use its id.       */
  groups: [
    { id: "languages", title: "Programming languages", sub: "Core languages I write code in.",            icon: "code"  },
    { id: "web",       title: "Web and backend",       sub: "Pages, interfaces and the databases behind them.", icon: "web"   },
    { id: "data",      title: "Data analysis",         sub: "Cleaning, exploring and presenting data.",   icon: "chart" },
    { id: "ai",        title: "AI and machine learning", sub: "Models that learn from data.",             icon: "spark" },
    { id: "core",      title: "Core concepts",         sub: "The fundamentals behind good software.",     icon: "brain" },
    { id: "tools",     title: "Tools",                 sub: "Version control and collaboration.",         icon: "git"   }
  ],
  skills: [
    { name: "Python",     group: "languages", main: true, note: "Data, scripts, machine learning" },
    { name: "JavaScript", group: "languages", main: true, note: "Interactive web apps" },
    { name: "Java",       group: "languages" },
    { name: "C",          group: "languages" },
    { name: "C++",        group: "languages" },
    { name: "SQL",        group: "languages" },

    { name: "HTML",       group: "web" },
    { name: "CSS",        group: "web" },
    { name: "JavaScript", group: "web" },
    { name: "PostgreSQL", group: "web" },
    { name: "Supabase",   group: "web" },

    { name: "NumPy",      group: "data" },
    { name: "Pandas",     group: "data" },
    { name: "Matplotlib", group: "data" },
    { name: "Seaborn",    group: "data" },
    { name: "Microsoft Excel", group: "data" },
    { name: "Power BI",   group: "data" },
    { name: "SQL",        group: "data" },
    { name: "Data cleaning",        group: "data" },
    { name: "Exploratory analysis", group: "data" },

    { name: "Machine learning",    group: "ai" },
    { name: "Recommender systems", group: "ai" },
    { name: "scikit-learn",        group: "ai" },
    { name: "Streamlit",           group: "ai" },

    { name: "Data structures & algorithms", group: "core" },
    { name: "Object-oriented programming",  group: "core" },
    { name: "Problem solving",              group: "core" },
    { name: "Database design",              group: "core" },

    { name: "Git",    group: "tools" },
    { name: "GitHub", group: "tools" }
  ],

  /* ---- 4. PROJECTS ------------------------------------------------------
     Featured projects, shown in this order. Each entry is one block.
       url  = the GitHub repository      live = the running site (optional)
     Other repositories go in `otherRepos` below, as names only.            */
  projects: [
    {
      title: "Chicken Farm",
      tags: ["HTML", "CSS", "JavaScript", "Supabase", "Built for my father's farm"],
      summary: "An online shop and admin dashboard I built for my father's poultry farm. Customers order by the number of birds and pay by bKash or cash on delivery. My father manages orders, stock, prices and discounts from one dashboard.",
      points: [
        "English and Bangla switch, live stock counts and delivery by GPS or map pin.",
        "Order history with a status tracker, plus Google or email sign-in.",
        "Each bKash transaction ID works for one order only, and the server rechecks every price.",
        "Admin analytics, delivery map and an email alert for each new order."
      ],
      side: {
        title: "Built with",
        rows: [
          ["Front end", "One HTML file in plain JavaScript, no framework."],
          ["Back end",  "Supabase with a PostgreSQL database and row-level security."],
          ["Extras",    "Leaflet maps and Chart.js analytics."]
        ],
        flowTitle: "Deployment",
        flow: ["Push", "GitHub Actions", "GitHub Pages"]
      },
      url: "https://github.com/mr-imran-haq/Chicken-Farm",
      live: "https://mr-imran-haq.github.io/Chicken-Farm/"
    },
    {
      title: "Movie Recommender",
      tags: ["Python", "NumPy", "scikit-learn", "Streamlit"],
      summary: "A movie recommendation system in Python that answers three questions: what to watch next, what to suggest to a user, and what to show a new user. Built and tested on the MovieLens dataset of about 100,000 ratings from 610 users.",
      points: [
        "Content-based matching with TF-IDF over genres and tags.",
        "Item-based collaborative filtering and a hybrid that blends both scores.",
        "Matrix factorization written from scratch in NumPy and trained with SGD.",
        "Checked with RMSE, Precision@K, Recall@K and NDCG@K, with a Streamlit app and tests."
      ],
      side: {
        title: "Four ways it recommends",
        rows: [
          ["Popular",       "A Bayesian weighted rating ranks what is well liked."],
          ["Similar",       "Movies with close genres and tags, by cosine similarity."],
          ["Collaborative", "Items rated alike by the same users."],
          ["Personal",      "Matrix factorization predicts each user's ratings."]
        ],
        flowTitle: "Evaluation",
        flow: ["RMSE", "Precision@K", "Recall@K", "NDCG@K"]
      },
      url: "https://github.com/mr-imran-haq/movie-recommender"
    },
    {
      title: "Smart Hospital",
      tags: ["Java 17", "SQLite", "JDBC", "Maven"],
      summary: "A terminal-based hospital management system in Java. It covers patient registration, appointments, emergency triage, prescriptions, pharmacy stock, admission and billing, with an embedded SQLite database that needs no setup.",
      points: [
        "Four roles with permissions enforced in the service layer.",
        "Booking shows only free slots, and doctors see a queue sorted by triage priority.",
        "Medicine stock with low-stock and expiry alerts, ward and bed management, and an audit log.",
        "Payment by cash, card, bKash, Nagad or insurance, with printable receipts."
      ],
      side: {
        title: "Four roles, one system",
        rows: [
          ["Admin",        "Reports, staff, medicine stock and the audit log."],
          ["Receptionist", "Registers patients, books slots and takes payment."],
          ["Doctor",       "Works the triage queue and writes prescriptions."],
          ["Patient",      "Books appointments, reads prescriptions and pays bills."]
        ],
        flowTitle: "Patient journey",
        flow: ["Register", "Consult", "Prescribe", "Pay"]
      },
      url: "https://github.com/mr-imran-haq/smart-hospital"
    }
    /* Add the next project here, same shape as above. */
  ],

  /* ---- MORE ON GITHUB ---------------------------------------------------
     Add a new repository with ONE line. Both forms work and can be mixed:
        "repo-name",                                   (name only)
        { name: "repo-name", desc: "One short line" }, (name and a line of text)
     Every entry becomes a card that links to github.com/mr-imran-haq/<name>.
     To link somewhere else, add  url: "https://..."  to the entry.
     The grid grows by itself, so just keep adding lines.                   */
  otherRepos: [
    "smart-parking-",
    "Online-Exam-Management-System",
    "Career-Making",
    "animated-web-"
    /* , { name: "my-next-project", desc: "What it does in one line" } */
  ],

  /* ---- 5. CERTIFICATES and ACHIEVEMENTS ---------------------------------
     Put a picture in the folder with the exact file name:
         certificates/cert-1.jpg    certificates/cert-2.jpg   ... up to 12
         achievements/ach-1.jpg     achievements/ach-2.jpg    ... up to 12
     (.jpg, .png or .webp all work.)  A card appears for every picture that
     exists. With no pictures the whole section, and its menu link, stay hidden.
     Optional captions: fill in the matching number below.                  */
  certificates: {
    folder: "certificates/", prefix: "cert-", slots: 12,
    info: {
      /* 1: { title: "Python for Data Science", issuer: "Coursera", date: "2026" }, */
    }
  },
  achievements: {
    folder: "achievements/", prefix: "ach-", slots: 12,
    info: {
      /* 1: { title: "Programming contest, 2nd place", issuer: "DIU", date: "2026" }, */
    }
  },

  /* ---- 6. RESUME --------------------------------------------------------
     Replace MD-Imranul-Haque-CV.pdf (and cv-preview.png) with a new version to update it.   */
  resume: { file: "MD-Imranul-Haque-CV.pdf", preview: "cv-preview.png", downloadName: "MD-Imranul-Haque-CV.pdf" },

  /* ---- 7. CONTACT -------------------------------------------------------  */
  github: "https://github.com/mr-imran-haq",
  contacts: [
    { label: "Email",    value: "haque.613imran@gmail.com", copy: "haque.613imran@gmail.com", href: "mailto:haque.613imran@gmail.com" },
    { label: "Phone",    value: "01741883046",              copy: "01741883046",              href: "tel:+8801741883046" },
    { label: "WhatsApp", value: "+880 1814 146948",         copy: "+8801814146948",           href: "https://wa.me/8801814146948" },
    { label: "LinkedIn", value: "linkedin.com/in/md-imranul-haque-490a1b436", copy: "https://www.linkedin.com/in/md-imranul-haque-490a1b436", href: "https://www.linkedin.com/in/md-imranul-haque-490a1b436" },
    { label: "GitHub",   value: "github.com/mr-imran-haq",  copy: "https://github.com/mr-imran-haq", href: "https://github.com/mr-imran-haq" },
    { label: "Facebook", value: "facebook.com/share/1KmPXq6d5W", copy: "https://www.facebook.com/share/1KmPXq6d5W/", href: "https://www.facebook.com/share/1KmPXq6d5W/" },
    { label: "Instagram", value: "instagram.com/mr.imran_haq46", copy: "https://www.instagram.com/mr.imran_haq46/", href: "https://www.instagram.com/mr.imran_haq46/" }
  ]
};
