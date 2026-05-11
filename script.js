const subjects = [
  {
    id: "oops",
    name: "OOPS",
    icon: "OP",
    description: "Core object-oriented concepts, design principles, and language-neutral interview patterns.",
    questions: [
      "What are the four pillars of object-oriented programming?",
      "Explain encapsulation with a real-world example.",
      "What is the difference between abstraction and encapsulation?",
      "How does inheritance improve code reuse?",
      "What is polymorphism and what are its types?",
      "Differentiate method overloading and method overriding.",
      "What is a constructor and how is it different from a method?",
      "Explain the use of access modifiers in OOP.",
      "What is an interface and why is it useful?",
      "How is an abstract class different from an interface?",
      "What is multiple inheritance and why can it be problematic?",
      "Explain composition vs inheritance.",
      "What is coupling and cohesion in object-oriented design?",
      "What are SOLID principles?",
      "What is the Liskov Substitution Principle?",
      "What is dynamic binding?",
      "What is a static member in a class?",
      "Explain association, aggregation, and composition.",
      "What is object cloning?",
      "What are common OOP design patterns used in interviews?",
      "What is dependency injection?",
      "How would you design a simple parking lot using OOP?"
    ]
  },
  {
    id: "dsa",
    name: "DSA",
    icon: "DS",
    description: "Data structures, algorithms, complexity analysis, and problem-solving essentials.",
    questions: [
      "How do you analyze time and space complexity?",
      "Explain the difference between array and linked list.",
      "How do stack and queue differ?",
      "What are common applications of hash maps?",
      "How does collision handling work in hashing?",
      "Explain binary search and its prerequisites.",
      "What is recursion and how does the call stack work?",
      "Differentiate DFS and BFS.",
      "What is a binary search tree?",
      "How do you detect a cycle in a linked list?",
      "What is a heap and where is it used?",
      "Explain merge sort vs quick sort.",
      "What is dynamic programming?",
      "How do memoization and tabulation differ?",
      "What is a greedy algorithm?",
      "Explain graph representations using adjacency matrix and list.",
      "What is topological sorting?",
      "How does Dijkstra's algorithm work?",
      "What are sliding window problems?",
      "Explain two-pointer technique with an example.",
      "What is backtracking?",
      "How do you approach string pattern matching?"
    ]
  },
  {
    id: "dbms",
    name: "DBMS",
    icon: "DB",
    description: "Database design, normalization, transactions, indexing, and relational fundamentals.",
    questions: [
      "What is a DBMS and how is it different from an RDBMS?",
      "Explain primary key, foreign key, and candidate key.",
      "What is normalization and why is it needed?",
      "Explain 1NF, 2NF, 3NF, and BCNF.",
      "What is denormalization?",
      "What are ACID properties?",
      "Explain transaction states.",
      "What are dirty read, non-repeatable read, and phantom read?",
      "What are database isolation levels?",
      "How does indexing improve query performance?",
      "What is the difference between clustered and non-clustered index?",
      "Explain joins and their types.",
      "What is a view?",
      "What are stored procedures and triggers?",
      "What is a deadlock in DBMS?",
      "How does concurrency control work?",
      "What is a schema?",
      "What is ER modeling?",
      "Explain weak and strong entities.",
      "What is a composite key?",
      "What is query optimization?",
      "What are advantages of relational databases?"
    ]
  },
  {
    id: "os",
    name: "Operating Systems",
    icon: "OS",
    description: "Processes, threads, memory, scheduling, deadlocks, and core OS internals.",
    questions: [
      "What is an operating system?",
      "Differentiate process and thread.",
      "What are process states?",
      "What is context switching?",
      "Explain CPU scheduling and common algorithms.",
      "What is a deadlock?",
      "What are the four necessary conditions for deadlock?",
      "How can deadlocks be prevented or avoided?",
      "What is a semaphore?",
      "Differentiate mutex and semaphore.",
      "What is virtual memory?",
      "Explain paging and segmentation.",
      "What is page fault?",
      "What are common page replacement algorithms?",
      "What is thrashing?",
      "Explain system calls.",
      "What is kernel mode vs user mode?",
      "What is inter-process communication?",
      "Explain critical section problem.",
      "What is starvation and aging?",
      "What is a file system?",
      "How does memory allocation work?"
    ]
  },
  {
    id: "cn",
    name: "Computer Networks",
    icon: "CN",
    description: "Networking models, protocols, addressing, routing, and web communication basics.",
    questions: [
      "Explain the OSI model layers.",
      "How is TCP different from UDP?",
      "What is the TCP three-way handshake?",
      "What is IP addressing?",
      "Differentiate IPv4 and IPv6.",
      "What is subnetting?",
      "What is DNS and how does it work?",
      "What happens when you enter a URL in a browser?",
      "What is HTTP vs HTTPS?",
      "Explain common HTTP methods.",
      "What are status codes 200, 301, 400, 401, 403, 404, and 500?",
      "What is a firewall?",
      "What is NAT?",
      "Differentiate switch, router, and hub.",
      "What is congestion control?",
      "What is flow control?",
      "Explain ARP.",
      "What is DHCP?",
      "What are cookies and sessions?",
      "What is socket programming?",
      "What is latency vs bandwidth?",
      "What is CDN?"
    ]
  },
  {
    id: "aptitude",
    name: "Aptitude",
    icon: "AP",
    description: "Quantitative aptitude, logical reasoning, percentages, time, work, and puzzles.",
    questions: [
      "How do you solve percentage increase and decrease problems?",
      "Explain profit, loss, and discount formulas.",
      "How do simple interest and compound interest differ?",
      "What is the shortcut for ratio and proportion problems?",
      "How do you solve time and work questions?",
      "Explain pipes and cistern problems.",
      "How do you approach time, speed, and distance problems?",
      "What are relative speed problems?",
      "How do you solve average-based questions?",
      "Explain permutation and combination basics.",
      "What is probability?",
      "How do you approach number series questions?",
      "What are common divisibility rules?",
      "How do you solve ages problems?",
      "What is allegation and mixture?",
      "How do you solve seating arrangement puzzles?",
      "Explain syllogism solving techniques.",
      "How do you approach coding-decoding questions?",
      "What are blood relation problems?",
      "How do you solve direction sense questions?",
      "What is data interpretation?",
      "How do you manage time in aptitude rounds?"
    ]
  },
  {
    id: "java",
    name: "Java",
    icon: "JV",
    description: "Java language fundamentals, collections, exceptions, JVM, concurrency, and streams.",
    questions: [
      "What are the main features of Java?",
      "Explain JVM, JRE, and JDK.",
      "Why is Java platform independent?",
      "What is the difference between == and equals()?",
      "Explain String, StringBuilder, and StringBuffer.",
      "What are wrapper classes?",
      "What is exception handling in Java?",
      "Differentiate checked and unchecked exceptions.",
      "What is the Collections Framework?",
      "Differentiate ArrayList and LinkedList.",
      "How do HashMap and HashSet work?",
      "What is the difference between Comparable and Comparator?",
      "Explain final, finally, and finalize.",
      "What is multithreading?",
      "How does synchronization work in Java?",
      "What are Java streams?",
      "What is lambda expression?",
      "What is garbage collection?",
      "Explain static keyword.",
      "What is method overriding in Java?",
      "What are functional interfaces?",
      "What is the difference between interface and abstract class in Java?"
    ]
  },
  {
    id: "spring-boot",
    name: "Spring Boot",
    icon: "SB",
    description: "Spring Boot architecture, REST APIs, dependency injection, JPA, security, and production basics.",
    questions: [
      "What is Spring Boot and why is it used?",
      "How is Spring Boot different from Spring Framework?",
      "What is auto-configuration?",
      "Explain starter dependencies.",
      "What is dependency injection in Spring?",
      "Differentiate @Component, @Service, @Repository, and @Controller.",
      "What is @SpringBootApplication?",
      "How do you create REST APIs in Spring Boot?",
      "Differentiate @RequestParam, @PathVariable, and @RequestBody.",
      "What is ResponseEntity?",
      "How do you handle exceptions globally?",
      "What is Spring Data JPA?",
      "Explain entity, repository, and service layers.",
      "What is Hibernate?",
      "How do you validate request payloads?",
      "What is application.properties or application.yml?",
      "What are profiles in Spring Boot?",
      "How do you secure APIs with Spring Security?",
      "What is JWT authentication?",
      "How do you test Spring Boot applications?",
      "What are actuator endpoints?",
      "How do you connect Spring Boot with a database?"
    ]
  },
  {
    id: "sql",
    name: "SQL",
    icon: "SQ",
    description: "Query writing, joins, grouping, subqueries, window functions, and practical database tasks.",
    questions: [
      "What is SQL?",
      "Differentiate DDL, DML, DCL, and TCL.",
      "How do WHERE and HAVING differ?",
      "Explain INNER JOIN, LEFT JOIN, RIGHT JOIN, and FULL JOIN.",
      "What is GROUP BY?",
      "How do aggregate functions work?",
      "What is a subquery?",
      "Differentiate correlated and non-correlated subqueries.",
      "What are window functions?",
      "Explain ROW_NUMBER, RANK, and DENSE_RANK.",
      "How do you find duplicate records?",
      "How do you fetch the second highest salary?",
      "What is a common table expression?",
      "What is UNION vs UNION ALL?",
      "What is the difference between DELETE, TRUNCATE, and DROP?",
      "How do indexes affect SQL queries?",
      "What is a constraint?",
      "Explain unique, not null, check, and default constraints.",
      "How do transactions work in SQL?",
      "What is a stored procedure?",
      "How do you optimize a slow query?",
      "How do you write pagination queries?"
    ]
  },
  {
    id: "hr",
    name: "HR Questions",
    icon: "HR",
    description: "Behavioral questions, communication, project storytelling, strengths, goals, and negotiation.",
    questions: [
      "Tell me about yourself.",
      "Why do you want to join our company?",
      "What are your strengths?",
      "What are your weaknesses?",
      "Why should we hire you?",
      "Describe your final year or recent project.",
      "Tell me about a challenge you solved.",
      "How do you handle conflict in a team?",
      "Where do you see yourself in five years?",
      "Why are you leaving your current role or looking for a job?",
      "What motivates you?",
      "How do you handle pressure?",
      "Tell me about a time you failed.",
      "What is your preferred work environment?",
      "Are you comfortable relocating?",
      "What are your salary expectations?",
      "How do you prioritize work?",
      "What did you learn from your internships or projects?",
      "How do you keep improving your skills?",
      "What are your hobbies?",
      "Do you have any questions for us?",
      "How would your friends or teammates describe you?"
    ]
  }
];

const STORAGE_KEY = "interviewPrepProgress";
const THEME_KEY = "interviewPrepTheme";
const STREAK_KEY = "interviewPrepStreak";
const ACTIVITY_KEY = "interviewPrepActivity";
const app = document.querySelector("#app");
const themeToggle = document.querySelector("#themeToggle");

let progress = loadProgress();
let activity = loadActivity();

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function getDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function loadActivity() {
  const fallback = { streak: 0, lastActive: "", history: {} };
  try {
    const saved = JSON.parse(localStorage.getItem(ACTIVITY_KEY));
    if (saved) return { ...fallback, ...saved, history: saved.history || {} };

    const oldStreak = JSON.parse(localStorage.getItem(STREAK_KEY));
    if (oldStreak) {
      return {
        ...fallback,
        streak: oldStreak.count || 0,
        lastActive: oldStreak.lastActive || ""
      };
    }

    return fallback;
  } catch {
    return fallback;
  }
}

function saveActivity() {
  localStorage.setItem(ACTIVITY_KEY, JSON.stringify(activity));
}

function recordActivity(previousStatus, nextStatus) {
  const today = getDateKey();
  const yesterday = getDateKey(new Date(Date.now() - 86400000));

  activity.history[today] = activity.history[today] || { changes: 0, completed: 0 };
  activity.history[today].changes += 1;

  if (previousStatus !== "completed" && nextStatus === "completed") {
    activity.history[today].completed += 1;
  }

  if (previousStatus === "completed" && nextStatus !== "completed") {
    activity.history[today].completed = Math.max(0, activity.history[today].completed - 1);
  }

  if (activity.lastActive !== today) {
    activity.streak = activity.lastActive === yesterday ? activity.streak + 1 : 1;
    activity.lastActive = today;
  }

  saveActivity();
}

function getStatus(subjectId, index) {
  return progress[subjectId]?.[index] || "incomplete";
}

function setStatus(subjectId, index, status) {
  const previousStatus = getStatus(subjectId, index);
  if (previousStatus === status) return;

  progress[subjectId] = progress[subjectId] || {};
  progress[subjectId][index] = status;
  saveProgress();
  recordActivity(previousStatus, status);
}

function getSubjectStats(subject) {
  const total = subject.questions.length;
  const completed = subject.questions.filter((_, index) => getStatus(subject.id, index) === "completed").length;
  const ongoing = subject.questions.filter((_, index) => getStatus(subject.id, index) === "ongoing").length;
  const percent = Math.round((completed / total) * 100);
  return { total, completed, ongoing, incomplete: total - completed - ongoing, percent };
}

function getOverallStats() {
  const totals = subjects.reduce(
    (acc, subject) => {
      const stats = getSubjectStats(subject);
      acc.total += stats.total;
      acc.completed += stats.completed;
      acc.ongoing += stats.ongoing;
      return acc;
    },
    { total: 0, completed: 0, ongoing: 0 }
  );
  return {
    ...totals,
    percent: Math.round((totals.completed / totals.total) * 100)
  };
}

function getReadinessScore(overall) {
  const balancedSubjects = subjects.filter((subject) => getSubjectStats(subject).percent >= 50).length;
  const progressScore = overall.percent * 0.7;
  const balanceScore = (balancedSubjects / subjects.length) * 20;
  const streakScore = Math.min(activity.streak, 7) * (10 / 7);
  return Math.round(progressScore + balanceScore + streakScore);
}

function getAnalytics(overall) {
  const ranked = subjects
    .map((subject) => ({ subject, stats: getSubjectStats(subject) }))
    .sort((a, b) => b.stats.percent - a.stats.percent);
  const started = ranked.filter((item) => item.stats.completed > 0 || item.stats.ongoing > 0);
  const weakestPool = started.length ? started : ranked;
  const weakest = [...weakestPool].sort((a, b) => a.stats.percent - b.stats.percent)[0];
  const strongest = ranked[0];
  const nearlyDone = ranked.filter((item) => item.stats.percent >= 70 && item.stats.percent < 100).length;
  const completedSubjects = ranked.filter((item) => item.stats.percent === 100).length;
  const today = activity.history[getDateKey()] || { changes: 0, completed: 0 };

  return {
    readiness: getReadinessScore(overall),
    strongest,
    weakest,
    nearlyDone,
    completedSubjects,
    today
  };
}

function getReadinessMessage(score) {
  if (score >= 85) return "Interview-ready rhythm. Keep revising weak edges.";
  if (score >= 60) return "Strong progress. Balance the lower topics next.";
  if (score >= 35) return "Good start. Convert ongoing questions into completed ones.";
  return "Early stage. Pick one subject and build momentum today.";
}

function statusClass(status) {
  return `status-${status}`;
}

function renderProgress(stats) {
  return `
    <div class="progress-meta">
      <span>${stats.completed}/${stats.total} completed</span>
      <span>${stats.percent}%</span>
    </div>
    <div class="progress-track" aria-label="${stats.percent}% complete">
      <div class="progress-fill" style="width: ${stats.percent}%"></div>
    </div>
  `;
}

function renderDashboard() {
  const overall = getOverallStats();
  const analytics = getAnalytics(overall);
  app.innerHTML = `
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">Dashboard</p>
        <h1>Track every interview topic with calm, visible momentum.</h1>
        <p>Pick a subject, mark each question as completed, ongoing, or incomplete, and your progress will stay saved in this browser.</p>
        <div class="hero-actions">
          <label class="search-box" for="subjectSearch">
            <span>S</span>
            <input id="subjectSearch" type="search" placeholder="Search subjects">
          </label>
          <button class="ghost-button" type="button" id="resetProgress">Reset progress</button>
        </div>
      </div>

      <aside class="stats-panel" aria-label="Overall statistics">
        <div class="stat-card">
          <div class="stat-label">Overall Progress</div>
          <div class="stat-value">${overall.percent}%</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Completed</div>
          <div class="stat-value">${overall.completed}/${overall.total}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Current Streak</div>
          <div class="stat-value">${activity.streak} day${activity.streak === 1 ? "" : "s"}</div>
        </div>
      </aside>
    </section>

    <section class="insights-grid" aria-label="Interview analytics">
      <div class="readiness-card">
        <div>
          <p class="eyebrow">Readiness Score</p>
          <h2>${analytics.readiness}/100</h2>
          <p>${getReadinessMessage(analytics.readiness)}</p>
        </div>
        <div class="score-ring" style="--score: ${analytics.readiness * 3.6}deg">
          <span>${analytics.readiness}%</span>
        </div>
      </div>
      <div class="insight-card">
        <span class="insight-label">Strongest</span>
        <strong>${analytics.strongest.subject.name}</strong>
        <small>${analytics.strongest.stats.percent}% complete</small>
      </div>
      <div class="insight-card">
        <span class="insight-label">Needs Focus</span>
        <strong>${analytics.weakest.subject.name}</strong>
        <small>${analytics.weakest.stats.percent}% complete</small>
      </div>
      <div class="insight-card">
        <span class="insight-label">Today</span>
        <strong>${analytics.today.completed}</strong>
        <small>${analytics.today.changes} status updates</small>
      </div>
      <div class="insight-card">
        <span class="insight-label">Topic Wins</span>
        <strong>${analytics.completedSubjects}</strong>
        <small>${analytics.nearlyDone} close to done</small>
      </div>
    </section>

    <section>
      <div class="section-title">
        <h2>Interview Subjects</h2>
        <span class="percent-pill">${overall.ongoing} ongoing</span>
      </div>
      <div class="subjects-grid" id="subjectsGrid">
        ${subjects.map(renderSubjectCard).join("")}
      </div>
    </section>
  `;

  document.querySelector("#subjectSearch").addEventListener("input", filterSubjects);
  document.querySelector("#resetProgress").addEventListener("click", resetProgress);
}

function renderSubjectCard(subject) {
  const stats = getSubjectStats(subject);
  return `
    <a class="subject-card" href="#/topic/${subject.id}" data-subject-card data-name="${subject.name.toLowerCase()}">
      <div>
        <div class="subject-top">
          <span class="subject-icon">${subject.icon}</span>
          <span class="percent-pill">${stats.percent}%</span>
        </div>
        <h3>${subject.name}</h3>
        <p>${subject.description}</p>
      </div>
      <div>${renderProgress(stats)}</div>
    </a>
  `;
}

function filterSubjects(event) {
  const query = event.target.value.trim().toLowerCase();
  document.querySelectorAll("[data-subject-card]").forEach((card) => {
    card.hidden = !card.dataset.name.includes(query);
  });
}

function resetProgress() {
  const confirmed = window.confirm("Reset all saved progress for every subject?");
  if (!confirmed) return;
  progress = {};
  activity = { streak: 0, lastActive: "", history: {} };
  saveProgress();
  saveActivity();
  renderDashboard();
}

function renderTopic(subjectId) {
  const subject = subjects.find((item) => item.id === subjectId);
  if (!subject) {
    location.hash = "#/";
    return;
  }

  const stats = getSubjectStats(subject);
  app.innerHTML = `
    <section class="topic-header">
      <div class="topic-title-card">
        <p class="eyebrow">Question Tracker</p>
        <h1>${subject.name}</h1>
        <p>${subject.description}</p>
        ${renderProgress(stats)}
        <div class="topic-tools">
          <a class="back-button" href="#/">Back to dashboard</a>
          <label class="search-box" for="questionSearch">
            <span>S</span>
            <input id="questionSearch" type="search" placeholder="Search questions">
          </label>
        </div>
      </div>

      <aside class="topic-summary" aria-label="${subject.name} summary">
        <div class="stat-card">
          <div class="stat-label">Completed</div>
          <div class="stat-value">${stats.completed}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Ongoing</div>
          <div class="stat-value">${stats.ongoing}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Incomplete</div>
          <div class="stat-value">${stats.incomplete}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Topic Score</div>
          <div class="stat-value">${stats.percent}%</div>
        </div>
      </aside>
    </section>

    <section class="question-list" id="questionList">
      ${subject.questions.map((question, index) => renderQuestion(subject, question, index)).join("")}
    </section>
  `;

  document.querySelectorAll(".status-select").forEach((select) => {
    select.addEventListener("change", handleStatusChange);
  });
  document.querySelector("#questionSearch").addEventListener("input", filterQuestions);
}

function renderQuestion(subject, question, index) {
  const status = getStatus(subject.id, index);
  return `
    <article class="question-card" data-question-card data-question="${question.toLowerCase()}">
      <span class="question-number">${index + 1}</span>
      <p class="question-text">${question}</p>
      <select class="status-select ${statusClass(status)}" data-subject="${subject.id}" data-index="${index}" aria-label="Status for question ${index + 1}">
        <option value="completed" ${status === "completed" ? "selected" : ""}>Completed</option>
        <option value="ongoing" ${status === "ongoing" ? "selected" : ""}>Ongoing</option>
        <option value="incomplete" ${status === "incomplete" ? "selected" : ""}>Incomplete</option>
      </select>
    </article>
  `;
}

function handleStatusChange(event) {
  const select = event.target;
  setStatus(select.dataset.subject, select.dataset.index, select.value);
  select.className = `status-select ${statusClass(select.value)}`;
  renderTopic(select.dataset.subject);
}

function filterQuestions(event) {
  const query = event.target.value.trim().toLowerCase();
  let visible = 0;
  document.querySelectorAll("[data-question-card]").forEach((card) => {
    const matches = card.dataset.question.includes(query);
    card.hidden = !matches;
    if (matches) visible += 1;
  });

  const list = document.querySelector("#questionList");
  const oldEmpty = document.querySelector(".empty-state");
  if (oldEmpty) oldEmpty.remove();

  if (visible === 0) {
    list.insertAdjacentHTML("afterend", '<div class="empty-state">No matching questions found.</div>');
  }
}

function route() {
  const [, page, subjectId] = location.hash.split("/");
  app.classList.add("is-switching");
  window.setTimeout(() => {
    if (page === "topic") {
      renderTopic(subjectId);
    } else {
      renderDashboard();
    }
    requestAnimationFrame(() => app.classList.remove("is-switching"));
  }, 120);
}

function applyTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.body.classList.toggle("dark", savedTheme ? savedTheme === "dark" : prefersDark);
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem(THEME_KEY, document.body.classList.contains("dark") ? "dark" : "light");
});

window.addEventListener("hashchange", route);
applyTheme();
route();
