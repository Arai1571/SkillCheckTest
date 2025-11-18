window.addEventListener("load", () => {
    const block = document.getElementById("block");
    const inner = document.querySelector(".inner");

    const innerRect = inner.getBoundingClientRect();
    const blockRect = block.getBoundingClientRect();

    //現在位置（inner 基準）
    const startX = blockRect.left - innerRect.left;
    const startY = blockRect.top - innerRect.top;

    //目標位置（left:10px, bottom:10px -> inner 高さから引く）
    const targetX = 10;
    const targetY = innerRect.height - blockRect.height - 10;

    //移動量（translateの量）
    const moveX = targetX - startX;  //左方向なので負になる
    const moveY = targetY - startY;  //下方向なので正になる

    requestAnimationFrame(() => {
        block.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
});
