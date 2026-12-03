document.addEventListener("DOMContentLoaded", () => {
  /* =========================================
     1. ギャラリーの横スクロールボタン制御
     ========================================= */
  const galleryTrack = document.getElementById("galleryTrack");
  const galleryPrev = document.getElementById("galleryPrev");
  const galleryNext = document.getElementById("galleryNext");

  if (galleryTrack && galleryPrev && galleryNext) {
    const scrollAmount = 268; // カード幅(240px) + gap(28px)

    galleryPrev.addEventListener("click", () => {
      galleryTrack.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    });

    galleryNext.addEventListener("click", () => {
      galleryTrack.scrollBy({ left: scrollAmount, behavior: "smooth" });
    });
  }

  /* =========================================
     2. ギャラリーモーダル（拡大表示＆前後切り替え）
     ========================================= */
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImg");
  const modalTitle = document.getElementById("modalTitle");
  const modalGenre = document.getElementById("modalGenre");
  const modalChara = document.getElementById("modalChara");
  const modalDesc = document.getElementById("modalDesc");
  const modalCounter = document.getElementById("modalCounter");
  const modalClose = document.getElementById("modalClose");
  const modalPrev = document.getElementById("modalPrev");
  const modalNext = document.getElementById("modalNext");

  let currentIndex = 0;

  // 指定インデックスの作品情報をモーダルに反映する関数
  function updateModalContent(index) {
    const item = galleryItems[index];
    if (!item) return;

    modalImg.src = item.dataset.src || "";
    modalImg.alt = item.dataset.title || "ギャラリー作品";
    modalTitle.textContent = item.dataset.title || "";
    modalGenre.textContent = item.dataset.genre || "";
    modalChara.textContent = item.dataset.chara || "";
    modalDesc.textContent = item.dataset.desc || "";
    modalCounter.textContent = `${index + 1} / ${galleryItems.length}`;
  }

  // モーダルを開く
  function openModal(index) {
    currentIndex = index;
    updateModalContent(currentIndex);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; // 背景スクロール固定
  }

  // モーダルを閉じる
  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  // 前の画像へ（ループ対応）
  function showPrevImage() {
    currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    updateModalContent(currentIndex);
  }

  // 次の画像へ（ループ対応）
  function showNextImage() {
    currentIndex = (currentIndex + 1) % galleryItems.length;
    updateModalContent(currentIndex);
  }

  // 各サムネイルにクリックイベントを設定
  galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => openModal(index));
  });

  // ボタン操作
  modalClose.addEventListener("click", closeModal);
  modalPrev.addEventListener("click", showPrevImage);
  modalNext.addEventListener("click", showNextImage);

  // 暗幕（背景）クリックで閉じる
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // キーボード操作（Escで閉じる、左右矢印で切り替え）
  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("is-open")) return;

    if (e.key === "Escape") {
      closeModal();
    } else if (e.key === "ArrowLeft") {
      showPrevImage();
    } else if (e.key === "ArrowRight") {
      showNextImage();
    }
  });
});