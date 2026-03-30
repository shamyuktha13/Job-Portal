// ✅ Register
function register() {
  fetch("http://localhost:3000/register", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      name: name.value,
      email: email.value,
      password: password.value
    })
  })
  .then(res => res.text())
  .then(data => alert(data));
}


// ✅ Login
function login() {
  fetch("http://localhost:3000/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      email: l_email.value,
      password: l_password.value
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data.id) {
      localStorage.setItem("user", data.id);
      window.location = "dashboard.html";
    } else {
      alert("Login failed");
    }
  });
}


// ✅ Add Job
function addJob() {
  fetch("http://localhost:3000/addJob", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      title: title.value,
      company: company.value,
      description: desc.value
    })
  })
  .then(res => res.text())
  .then(data => alert(data));
}


// ✅ Load Jobs
function loadJobs() {
  fetch("http://localhost:3000/jobs")
  .then(res => res.json())
  .then(data => {
    jobs.innerHTML = data.map(j =>
      `<p>${j.title} - ${j.company}
      <button onclick="selectJob(${j.id})">Apply</button></p>`
    ).join("");
  });
}

let selectedJob = null;

function selectJob(id) {
  selectedJob = id;
  alert("Job selected: " + id);
}


// ✅ Apply Job (PDF only)
function applyJob() {
  const fileInput = document.getElementById("resume");
  const file = fileInput.files[0];

  if (!file) {
    alert("Please select a file");
    return;
  }

  if (file.type !== "application/pdf") {
    alert("Only PDF files allowed");
    return;
  }

  if (!selectedJob) {
    alert("Please select a job first");
    return;
  }

  const formData = new FormData();
  formData.append("resume", file);
  formData.append("user_id", localStorage.getItem("user"));
  formData.append("job_id", selectedJob);

  fetch("http://localhost:3000/apply", {
    method: "POST",
    body: formData
  })
  .then(res => res.text())
  .then(data => alert(data));
}


// ✅ Auto load jobs
if (window.location.pathname.includes("dashboard")) {
  loadJobs();
}