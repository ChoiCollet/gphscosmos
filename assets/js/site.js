// 공통 스크립트: 꼬리말 연도, 메인 페이지 프로젝트 카드.
(function () {
  var y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());

  var box = document.getElementById('projects');
  var list = window.GPHS_PROJECTS;
  if (!box || !list) return;
  var base = box.getAttribute('data-base') || '';
  box.textContent = '';
  list.forEach(function (p) {
    var a = document.createElement('a');
    a.className = 'card-p';
    a.href = base + p.href;
    var img = document.createElement('img');
    img.src = base + p.img; img.alt = p.title + ' 미리보기'; img.loading = 'lazy'; img.decoding = 'async'; img.width = 720; img.height = 378;
    var inr = document.createElement('div'); inr.className = 'in';
    var tag = document.createElement('span'); tag.className = 'tag'; tag.textContent = p.tag;
    var h = document.createElement('h3'); h.textContent = p.title;
    var d = document.createElement('p'); d.textContent = p.desc;
    inr.append(tag, h, d); a.append(img, inr); box.appendChild(a);
  });
  var soon = document.createElement('div');
  soon.className = 'card-p soon';
  soon.textContent = '다음 프로젝트·실험이 여기에 추가돼요';
  box.appendChild(soon);
})();
