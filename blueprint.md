# 별난이 (Byeolnani) Project Blueprint

## Project Overview
별난이(Byeolnani)는 엉뚱하지만 매력적인 캐릭터 '별난이'를 소개하는 간단한 웹 페이지입니다. 
HTML, CSS, JavaScript를 사용한 프레임워크 없는 순수 웹 프로젝트입니다.

## Current State
- `index.html`: 별난이 소개 내용과 이미지(`image1.png`, `image2.png`) 포함.
- `style.css`: 기본적인 레이아웃 및 스타일링.
- `main.js`: 현재 비어 있음.
- **Git**: `https://github.com/coolhot4299-sketch/byeolnani-test.git` 리포지토리에 연결되어 있음.

## Plan: Theme Toggle (Light/Dark Mode)
1. **HTML**: 테마 전환을 위한 토글 버튼 추가.
2. **CSS**: CSS 변수(`--bg-color`, `--text-color`, `--card-bg`, 등)를 사용하여 라이트/다크 모드 스타일 정의.
3. **JS**: 버튼 클릭 시 테마 전환 로직 구현 및 `localStorage`를 사용한 테마 설정 유지.
4. **Deploy**: 변경 사항을 GitHub에 푸시하여 배포.

## Action Steps
1. `style.css`에 CSS 변수 및 다크 모드 스타일 적용.
2. `index.html`에 테마 전환 버튼 추가 및 스타일 연동.
3. `main.js`에 테마 전환 스크립트 작성.
4. GitHub에 푸시.
