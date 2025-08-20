// Load blogs dynamically from blogs.json
document.addEventListener("DOMContentLoaded", () => {
    fetch("blog.json")
        .then(response => response.json())
        .then(data => {
            const blogContainer = document.getElementById("blog-container");

            data.forEach(blog => {
                const blogCard = document.createElement("div");
                blogCard.classList.add("blog-card");

                blogCard.innerHTML = `
          <img src="${blog.image}" alt="${blog.title}">
          <div class="blog-content">
            <h3>${blog.title}</h3>
            <p>${blog.description}</p>
            <a href="${blog.link}">Read More</a>
          </div>
        `;

                blogContainer.appendChild(blogCard);
            });
        })
        .catch(error => console.error("Error loading blogs:", error));

    // Popup logic
    const popup = document.getElementById("popup");
    const openPopup = document.getElementById("open-popup");
    const closePopup = document.getElementById("close-popup");

    openPopup.addEventListener("click", () => {
        popup.style.display = "flex";
    });

    closePopup.addEventListener("click", () => {
        popup.style.display = "none";
    });

    window.addEventListener("click", (e) => {
        if (e.target === popup) {
            popup.style.display = "none";
        }
    });
});
