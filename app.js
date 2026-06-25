console.log("JS loaded");

document.getElementById("addBtn").addEventListener("click", function () {
    console.log("Button clicked");

    let input = document.getElementById("productName");
    let value = input.value;

    if (value === "") return;

    let li = document.createElement("li");
    li.textContent = value;

    document.getElementById("list").appendChild(li);

    input.value = "";
});
