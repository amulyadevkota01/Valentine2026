let currentPage = 1;

function nextPage() {
    document.getElementById("page" + currentPage).classList.remove("active");
    currentPage++;
    document.getElementById("page" + currentPage).classList.add("active");
}

function moveButton() {
    let button = document.querySelector(".no");

    let x = Math.random() * window.innerWidth;
    let y = Math.random() * window.innerHeight;

    button.style.left = x + "px";
    button.style.top = y + "px";
}
