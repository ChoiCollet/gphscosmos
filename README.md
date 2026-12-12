# GPHScosmos

김포호수고등학교 물리지구 동아리 **코스모스(cosmos)** 의 프로젝트 사이트예요. 이름은 김포호수(GPHS) + cosmos.

- 사이트: https://gphscosmos.pages.dev
- 문의: [Issues](https://github.com/ChoiCollet/gphscosmos/issues)

## 구조

```
index.html              메인 (프로젝트 카드)
about.html              동아리 소개
contact.html            문의 (GitHub Issues)
privacy.html            개인정보처리방침
404.html
assets/css/site.css     공통 디자인
assets/js/projects.js   프로젝트 목록 ← 새 프로젝트는 여기에 한 줄 추가
assets/js/site.js       공통 스크립트
assets/img/             로고, 공유 이미지, 프로젝트 사진 (go-kart/s/ 는 목록용 작은 사진)
assets/vendor/          three.js r128 (CDN 대신 직접 올려 둠, MIT 라이선스)
projects/go-kart/       고카트 3D 조립 가이드 (index.html, kart.css, app.js, physics.html)
sitemap.xml, robots.txt, _headers
```

## 새 프로젝트 추가

1. `projects/<이름>/index.html` 을 만들고 다른 페이지처럼 `assets/css/site.css` 와 공통 머리말·꼬리말을 넣어요.
2. `assets/js/projects.js` 배열에 항목을 추가해요.
3. 메인 `index.html` 의 `#projects` 안에도 같은 카드를 넣어요(자바스크립트 없이 보이는 기본 카드).
4. `sitemap.xml` 에 주소를 추가해요.

CSS·JS를 고치면 HTML에서 불러오는 주소 끝의 `?v=날짜` 를 새 날짜로 바꿔 주세요. 휴대폰에 저장된 옛 파일 대신 새 파일을 받게 해요.

빌드 과정은 없어요. Cloudflare Pages에서 Framework preset: None, Build command 비움, Output directory: 루트.
