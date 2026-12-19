// Sample data: replace with your own courses and grades
const courses = [
  { code: "INSC2101", name: "Database Systems",      credits: 4, grade: "A",  semester: 1 },
  { code: "INSC2102", name: "Systems Analysis",      credits: 3, grade: "B+", semester: 1 },
  { code: "INSC2103", name: "Data Structures",       credits: 3, grade: "A-", semester: 1 },
  { code: "INSC2201", name: "Web Design Basics",     credits: 3, grade: "A",  semester: 2 },
  { code: "INSC2202", name: "Information Retrieval", credits: 3, grade: "B",  semester: 2 },
  { code: "INSC3613", name: "Internet Programming",  credits: 3, grade: "A-", semester: 3 },
  { code: "INSC3614", name: "Network Fundamentals",  credits: 3, grade: "B+", semester: 3 }
];
const points = { "A": 4, "A-": 3.75, "B+": 3.5, "B": 3, "B-": 2.75, "C+": 2.5, "C": 2, "D": 1, "F": 0 };

const tbody = document.getElementById("tbody");
const search = document.getElementById("search");
const semesterSel = document.getElementById("semester");
const gpaEl = document.getElementById("gpa");
const emptyMsg = document.getElementById("empty");
let sortKey = "code", sortDir = 1;

[...new Set(courses.map(c => c.semester))].sort().forEach(s => {
  const o = document.createElement("option");
  o.value = s; o.textContent = "Semester " + s;
  semesterSel.appendChild(o);
});

function render() {
  const q = search.value.trim().toLowerCase();
  const sem = semesterSel.value;
  const rows = courses
    .filter(c => (sem === "all" || String(c.semester) === sem) &&
                 (c.code + " " + c.name).toLowerCase().includes(q))
    .sort((a, b) => (a[sortKey] > b[sortKey] ? 1 : a[sortKey] < b[sortKey] ? -1 : 0) * sortDir);

  tbody.innerHTML = rows.map(c =>
    `<tr><td>${c.code}</td><td>${c.name}</td><td>${c.credits}</td><td>${c.grade}</td><td>${c.semester}</td></tr>`
  ).join("");
  emptyMsg.hidden = rows.length > 0;

  const totalCredits = rows.reduce((s, c) => s + c.credits, 0);
  const totalPoints = rows.reduce((s, c) => s + c.credits * points[c.grade], 0);
  gpaEl.textContent = totalCredits ? (totalPoints / totalCredits).toFixed(2) : "0.00";
}

document.querySelectorAll("th[data-key]").forEach(th => {
  const sort = () => {
    const key = th.dataset.key;
    sortDir = key === sortKey ? -sortDir : 1;
    sortKey = key;
    document.querySelectorAll("th").forEach(h => h.classList.remove("asc", "desc"));
    th.classList.add(sortDir === 1 ? "asc" : "desc");
    render();
  };
  th.addEventListener("click", sort);
  th.addEventListener("keydown", e => { if (e.key === "Enter") sort(); });
});
search.addEventListener("input", render);
semesterSel.addEventListener("change", render);
render();
