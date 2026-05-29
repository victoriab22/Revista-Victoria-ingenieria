const pages = document.querySelectorAll(".page");

let currentPage = 0;

function showPage(index){

    pages.forEach((page) => {

        page.style.display = "none";
        page.classList.remove("active");

    });

    pages[index].style.display = "block";
    pages[index].classList.add("active");

    document.getElementById("indicator").innerText =
    `Página ${index + 1} de ${pages.length}`;

    document.getElementById("prev").disabled = index === 0;

    document.getElementById("next").disabled =
    index === pages.length - 1;
}

document.getElementById("next").addEventListener("click", () => {

    if(currentPage < pages.length - 1){

        currentPage++;

        showPage(currentPage);
    }
});

document.getElementById("prev").addEventListener("click", () => {

    if(currentPage > 0){

        currentPage--;

        showPage(currentPage);
    }
});

showPage(currentPage);