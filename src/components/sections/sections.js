import About from "./About.astro";
import Jobs from "./Jobs.astro";
import Projects from "./Projects.astro";

export const sections = [
 { id: "about", title: "About", component: About },
 { id: "experience", title: "Experience", component: Jobs },
 { id: "projects", title: "Projects", component: Projects }
];