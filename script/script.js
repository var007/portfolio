const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navBar a");
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  const top = window.scrollY;


  header.classList.toggle("scrolled", top > 50);

  sections.forEach(section => {
    const offset = section.offsetTop - header.offsetHeight - 1;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navLinks.forEach(link => link.classList.remove("active"));

      const activeLink = document.querySelector(
        `.navBar a[href="#${id}"]`
      );

      if (activeLink) {
        activeLink.classList.add("active");
      }
    }
  });
});
