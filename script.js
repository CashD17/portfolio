const projects = document.querySelectorAll(".pro");

projects.forEach((project, index) => {

    const viewCode = document.createElement("a");
    viewCode.textContent = "VIEW CODE";
    viewCode.href = "#"; 
    

    const viewProject = document.createElement("a");
    viewProject.textContent = "VIEW PROJECT";
    viewProject.href = "#";
   

    project.appendChild(viewCode);
    project.appendChild(viewProject);

    project.addEventListener("mouseenter", () => {
        viewCode.style.opacity = "1";
        viewProject.style.opacity = "1";
    });

    project.addEventListener("mouseleave", () => {
        viewCode.style.opacity = "0";
        viewProject.style.opacity = "0";
    });

});