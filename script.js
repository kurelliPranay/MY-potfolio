const API_URL = "http://localhost:5000/api/projects";

async function fetchProjects() {
  try {
    const response = await fetch(API_URL);
    const projects = await response.json();

    const projectList = document.getElementById("project-list");

    projectList.innerHTML = "";

    projects.forEach(project => {
      const card = document.createElement("div");
      card.className = "project-card";

      card.innerHTML = `
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <a href="${project.github}" target="_blank">GitHub</a>
      `;

      projectList.appendChild(card);
    });
  } catch (error) {
    console.log(error);
  }
}