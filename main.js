document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;

  // 로컬 스토리지에서 테마 설정 가져오기
  const currentTheme = localStorage.getItem('theme') || 'light';
  
  // 초기 테마 설정
  if (currentTheme === 'dark') {
    body.setAttribute('data-theme', 'dark');
    themeToggle.textContent = '라이트 모드';
  }

  // 테마 전환 버튼 클릭 이벤트
  themeToggle.addEventListener('click', () => {
    const isDarkMode = body.getAttribute('data-theme') === 'dark';
    
    if (isDarkMode) {
      body.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
      themeToggle.textContent = '다크 모드';
    } else {
      body.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
      themeToggle.textContent = '라이트 모드';
    }
  });
});
