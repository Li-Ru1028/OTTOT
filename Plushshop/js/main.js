let isAnimating = false; // 動畫期間鎖定點擊，避免連點錯亂

document.addEventListener("DOMContentLoaded", () => {
  updateNavCartCount();

  const pageType = document.body.dataset.page;
  if (pageType === "shop") {
    const category = document.body.dataset.category;
    renderShelf(category);
  } else if (pageType === "cart") {
    renderCartPage();
  }
});

// 產生商品圖像 HTML（有填 image 路徑就顯示圖片，沒有就顯示 emoji）
function createVisualHTML(product) {
  if (product.image) {
    return `<img src="${product.image}" alt="${product.name}">`;
  }
  return product.icon;
}

// ===== 渲染商品頁貨架 =====
function renderShelf(category) {
  const container = document.getElementById("shelf-container");
  if (!container) return;

  const list = getProductsByCategory(category);
  container.innerHTML = "";

  list.forEach(product => {
    const soldOut = isInCart(product.id);
    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.id = product.id;

    card.innerHTML = `
      <div>
        <div class="product-visual" style="background-color: ${product.bg};">
          ${createVisualHTML(product)}
        </div>
        <div class="product-name">${product.name}</div>
        <div class="product-price">$${product.price}</div>
      </div>
      <button class="buy-btn" ${soldOut ? "disabled" : ""}>
        ${soldOut ? "已售清" : "選購帶回家"}
      </button>
      <div class="sold-out-sign ${soldOut ? "show" : ""}">
        <div class="sign-board">已售清</div>
      </div>
    `;

    const buyBtn = card.querySelector(".buy-btn");
    buyBtn.addEventListener("click", () => {
      if (isAnimating || isInCart(product.id)) return;
      playDropAnimation(card, product);
    });

    container.appendChild(card);
  });
}

// ===== 關鍵動畫：總時長約 2.4 秒（符合 3 秒以內） =====
function playDropAnimation(card, product) {
  isAnimating = true;
  const visualEl = card.querySelector(".product-visual");
  const buyBtn = card.querySelector(".buy-btn");
  const soldOutSign = card.querySelector(".sold-out-sign");

  const rect = visualEl.getBoundingClientRect();

  // 目標購物車停在商品正下方（且不超出視窗底部）
  const cartWidth = 96;
  const cartHeight = 76;
  const targetCartLeft = rect.left + rect.width / 2 - cartWidth / 2;
  const targetCartTop = Math.min(window.innerHeight - cartHeight - 24, rect.bottom + 90);

  // 建立從右側進場的購物車
  const cartEl = document.createElement("div");
  cartEl.className = "moving-cart";
  cartEl.textContent = "🛒";
  cartEl.style.top = `${targetCartTop}px`;
  cartEl.style.left = `${window.innerWidth + 120}px`; // 初始在畫面右側外
  document.body.appendChild(cartEl);

  // 強制瀏覽器重繪，確保 transition 順暢啟動
  cartEl.getBoundingClientRect();

  // [0.0s] 商品開始輕微晃動 + 購物車從右側滑入停在正下方
  visualEl.classList.add("animate-wobble");
  cartEl.style.left = `${targetCartLeft}px`;

  // [0.5s] 晃動結束，建立分身並開始直線掉落
  setTimeout(() => {
    visualEl.classList.remove("animate-wobble");

    const clone = visualEl.cloneNode(true);
    clone.className = "product-visual falling-clone";
    clone.style.backgroundColor = product.bg;
    clone.style.left = `${rect.left}px`;
    clone.style.top = `${rect.top}px`;
    clone.style.width = `${rect.width}px`;
    clone.style.height = `${rect.height}px`;
    document.body.appendChild(clone);

    // 原位置先浮現「已售清」立牌並鎖定按鈕
    buyBtn.disabled = true;
    buyBtn.textContent = "已售清";
    soldOutSign.classList.add("show");

    clone.getBoundingClientRect();
    // 直線掉進購物車位置
    clone.style.top = `${targetCartTop - 20}px`;

    // [1.35s] 商品與購物車接觸 → 膨脹 5%
    setTimeout(() => {
      clone.style.opacity = "0";
      cartEl.classList.add("bump");

      // [1.6s] 膨脹復原，寫入購物車暫存並更新右上角數字
      setTimeout(() => {
        cartEl.classList.remove("bump");
        clone.remove();

        addToCart(product.id);

        // [1.85s] 購物車向右滑出退場
        setTimeout(() => {
          cartEl.style.left = `${window.innerWidth + 140}px`;
          setTimeout(() => {
            cartEl.remove();
            isAnimating = false;
          }, 450);
        }, 150);
      }, 220);
    }, 850);
  }, 500);
}

// ===== 渲染購物車頁面 =====
function renderCartPage() {
  const listEl = document.getElementById("cart-list");
  const summaryEl = document.getElementById("cart-summary");
  const totalEl = document.getElementById("cart-total-price");
  const clearBtn = document.getElementById("clear-cart-btn");
  const checkoutBtn = document.getElementById("checkout-btn");

  if (!listEl) return;

  const cartIds = getCartIds();
  listEl.innerHTML = "";

  if (cartIds.length === 0) {
    listEl.innerHTML = `
      <div class="cart-empty">
        目前購物車是空的喔！快去 <a href="bear.html">小熊攤</a>、<a href="bunny.html">小兔攤</a> 或 <a href="dog.html">小狗攤</a> 逛逛吧～
      </div>
    `;
    summaryEl.style.display = "none";
    return;
  }

  let total = 0;

  cartIds.forEach(id => {
    const product = getProductById(id);
    if (!product) return;

    total += product.price;

    const itemEl = document.createElement("div");
    itemEl.className = "cart-item";
    itemEl.innerHTML = `
      <div class="cart-item-info">
        <div class="cart-item-visual" style="background-color: ${product.bg};">
          ${createVisualHTML(product)}
        </div>
        <div>
          <div class="cart-item-name">${product.name}</div>
          <div class="cart-item-meta">${CATEGORY_NAMES[product.category]} ｜ 單價 $${product.price}</div>
        </div>
      </div>
      <button class="remove-btn">取消購買（放回貨架）</button>
    `;

    itemEl.querySelector(".remove-btn").addEventListener("click", () => {
      removeFromCart(product.id);
      renderCartPage(); // 重新整理購物車畫面
    });

    listEl.appendChild(itemEl);
  });

  totalEl.textContent = `$${total}`;
  summaryEl.style.display = "flex";

  clearBtn.onclick = () => {
    clearCart();
    renderCartPage();
  };

  checkoutBtn.onclick = () => {
    alert(`模擬結帳成功！共帶走 ${cartIds.length} 隻可愛玩偶，總金額 $${total}。`);
    clearCart();
    renderCartPage();
  };
}