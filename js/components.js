// 공통 컴포넌트 - 헤더와 푸터를 한 곳에서 관리

// 현재 페이지 확인
function getCurrentPage() {
  const path = window.location.pathname;
  const page = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
  return page;
}

// 네비게이션 생성
function createHeader() {
  const currentPage = getCurrentPage();

  const menuItems = [
    { href: 'index.html', text: 'Home' },
    { href: 'about.html', text: 'About' },
    { href: 'photography.html', text: 'Photography' },
    { href: 'development.html', text: 'IT Project' },
    { href: 'contact.html', text: 'Contact' }
  ];

  const menuHTML = menuItems.map(item => {
    const isActive = currentPage === item.href ? ' active' : '';
    return `<li><a href="${item.href}" class="nav-link${isActive}">${item.text}</a></li>`;
  }).join('\n        ');

  return `
  <nav class="nav">
    <div class="nav-container">
      <a href="index.html" class="nav-logo">사진 찍는 개발자</a>
      <button class="nav-toggle" aria-label="메뉴 열기">
        <span></span>
        <span></span>
        <span></span>
      </button>
      <ul class="nav-menu">
        ${menuHTML}
      </ul>
    </div>
  </nav>`;
}

// 푸터 생성
function createFooter() {
  const year = new Date().getFullYear();
  return `
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <p class="footer-text">&copy; ${year} 선정. All rights reserved.</p>
      </div>
    </div>
  </footer>`;
}

// 모바일 메뉴 토글 기능
function initMobileMenu() {
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }
}

// 컴포넌트 삽입
function initComponents() {
  // 헤더 삽입
  const headerPlaceholder = document.getElementById('header');
  if (headerPlaceholder) {
    headerPlaceholder.outerHTML = createHeader();
  }

  // 푸터 삽입
  const footerPlaceholder = document.getElementById('footer');
  if (footerPlaceholder) {
    footerPlaceholder.outerHTML = createFooter();
  }

  // 모바일 메뉴 초기화
  initMobileMenu();
}

// DOM 로드 후 실행
document.addEventListener('DOMContentLoaded', initComponents);
