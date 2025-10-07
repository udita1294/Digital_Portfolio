const projects = [
  {
    name: "PlateForward",
    description: "A platform for surplus food donations.",
    image: "./assets/project1.png",
    link: ""
  },
  {
    name: "Restaurant Application",
    description: "A full-stack Restaurant Management Web App using MERN stack (MongoDB, Express, React, Node.js).",
    image: "./assets/project2.png",
    link: "https://restaurant-app-i9xw.onrender.com"
  },
  {
    name: "Gemini Clone",
    description: "Functional clone of Google's Gemini AI using React & Gemini API.",
    image: "./assets/project3.png",
    link: "https://gemini-clone-6a07.vercel.app"
  }
];

const projectGrid = document.getElementById("projectGrid");
projects.forEach(project => {
  const card = document.createElement("div");
  card.classList.add("project-card");
  card.setAttribute("data-aos", "fade-up");
  card.innerHTML = `
    <img src="${project.image}" alt="${project.name}">
    <h3>${project.name}</h3>
    <p>${project.description}</p>
    <a href="${project.link}" target="_blank" class="btn-primary">View Project</a>
  `;
  projectGrid.appendChild(card);
});


const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});


const form = document.getElementById("contactForm");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thanks for reaching out! Your message has been sent successfully ✨");
  form.reset();
});
