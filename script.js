

document.addEventListener("DOMContentLoaded", function () {

    // 1. rimuovi twitter
    document.querySelectorAll('.list-unstyled a').forEach(link => {
        if (link.textContent === "Twitter") {
            link.parentElement.remove();
        }
    });

    // 2. elimina post
    document.querySelectorAll('.stretched-link').forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            link.closest(".blog-post").remove();
        });
    });

    // 3. alert autore
    document.querySelectorAll('.blog-post-meta a').forEach(author => {
        author.addEventListener("mouseover", function () {
            alert(author.textContent);
        });
    });

});