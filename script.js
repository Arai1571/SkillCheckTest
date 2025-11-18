window.addEventListener("load", () => {
    const block = document.getElementById("block");

    // 初期位置の設定をブラウザに確定させる

    // 1回目のRAF: 初期描画を待つ
    window.requestAnimationFrame(() => {
        // 2回目のRAF: 確実に次のフレームでクラスを追加し、アニメーションを開始させる
        window.requestAnimationFrame(() => {
            block.classList.add("move");
        });
    });
});