function showMessage() {
    let name = document.getElementById("username").value.trim();
    if (name) {
        document.getElementById("namePlaceholder").textContent = name;
        document.getElementById("circle").style.display = "none";
        document.getElementById("welcome").style.display = "flex";
        // document.getElementById("music").style.display = "block"
    } 
    else {
        alert("Oh joke😂, enter your name!");
    }
}

const num = num;
