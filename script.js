document.addEventListener("DOMContentLoaded", () => {
    const block = document.getElementById("block");

    console.log("ブロック取得:", block);

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            block.classList.add("move");
            console.log("move を付けた後:", block.className);
        });
    });
});