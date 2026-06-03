//상품 조회
async function fetchProducts() {
  try {
    const res = await fetch("./data/products.json");

    // 응답 상태가 정상(200~299)이 아닐 경우 에러 던지기
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const data = await res.json();
    const products = data.products.slice(0, 12);

    // 1. 빈 fragment(가상 DOM 노드) 생성
    const fragment = document.createDocumentFragment();

    // 2. products마다 할 일
    products.forEach(product => {
      // 빈 요소에 article 생성
      const article = document.createElement("article");
      article.classList.add("product-item"); // 스타일링을 위한 클래스 추가 (선택)

      // article 내부에 상품 정보 채우기 (데이터 구조에 맞게 수정 가능)
      article.innerHTML = `
        <img src="${product.image || "https://via.placeholder.com/150"}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>${product.price.toLocaleString()}원</p>
      `;

      // fragment에 생성한 article 추가
      fragment.appendChild(article);
    });

    // 3. product-grid에 fragment의 내용을 html 태그로 생성 (DOM에 한 번에 렌더링)
    const productGrid = document.querySelector(".product-grid");
    if (productGrid) {
      productGrid.appendChild(fragment);
    } else {
      console.error(".product-grid 요소를 찾을 수 없습니다.");
    }
  } catch (error) {
    // 에러 발생 시 처리
    console.error("상품 데이터를 불러오는 중 오류가 발생했습니다:", error);
  } finally {
    // 성공/실패 여부와 상관없이 항상 실행되는 코드 (예: 로딩 스피너 숨기기 등)
    console.log("상품 조회 프로세스 완료");
  }
}

fetchProducts();
