(() => {
  const news = document.querySelector('#news > .updates');
  const archive = document.querySelector('#news-archive');
  for (const item of news.children) {
    archive.querySelector('.updates').append(item.cloneNode(true));
  }
  for (const item of [...news.children].slice(5)) item.hidden = true;
  document.querySelector('#all-news').onclick = () => archive.showModal();
  archive.querySelector('button').onclick = () => archive.close();
  archive.addEventListener('click', event => {
    if (event.target === archive) archive.close();
  });

  const filters = document.querySelectorAll('#tagFilter button');
  const papers = document.querySelectorAll('#publications tr[data-tags]');
  // Keep links shared from the previous homepage working.
  function followOldLink() {
    const target = {'#News':'news', '#Academic':'service', '#Publications':'research-heading', '#Honors':'awards'}[location.hash];
    if (target) document.getElementById(target).scrollIntoView({behavior:'instant'});
  }
  addEventListener('hashchange', followOldLink);
  addEventListener('load', followOldLink);
  function selectTopic(topic) {
    for (const btn of filters) {
      const current = topic === btn.dataset.tag;
      btn.classList.toggle('active', current);
      btn.setAttribute('aria-pressed', current);
    }
    for (const row of papers) {
      row.hidden = topic !== 'all' && !row.dataset.tags.split(' ').includes(topic);
    }
    window.dispatchEvent(new Event('resize'));
  }
  for (const button of filters) button.onclick = () => selectTopic(button.dataset.tag);
  const notice = document.querySelector('#notice');
  let noticeTimer;
  async function copy(text, message) {
    try {
      await navigator.clipboard.writeText(text);
      notice.textContent = message;
      clearTimeout(noticeTimer);
      noticeTimer = setTimeout(() => notice.textContent = '', 2100);
    } catch {
      window.prompt('Copy the following text', text);
    }
  }
  const contact = document.querySelector('#email-copy');
  contact.onclick = event => {
    event.preventDefault();
    copy(contact.getAttribute('href').slice(7), 'Email address copied');
  };
  document.querySelector('#astronaut-btn').onclick = () =>
    copy(['Hongsheng Zheng (郑洪笙)', ...Array.from(document.querySelectorAll('.biography p'), p => p.innerText)].join('\n\n'), 'Biography copied');

  const cv = document.querySelector('#cv-preview');
  function item(list, ...parts) {
    const li = document.createElement('li');
    li.append(...parts);
    cv.querySelector(list).append(li);
  }
  for (const row of document.querySelectorAll('.experience-item')) {
    item('#cv-education', row.querySelector('h3').textContent, ' · ',
      row.querySelector('.experience-role').textContent, ' (', row.querySelector('.experience-date').textContent, ')');
  }
  for (const paper of papers) {
    const title = paper.querySelector('.paper-title').cloneNode(true);
    item('#cv-papers', title, ' · ', paper.querySelector('.venue-badge').textContent,
      document.createElement('br'), paper.querySelector('.publication-authors').textContent);
  }
  for (const award of document.querySelectorAll('#awards li')) {
    item('#cv-awards', award.querySelector('time').textContent, ' · ', award.querySelector('span').textContent);
  }
  document.querySelector('#cv-open').onclick = event => {
    if (!cv.showModal) return;
    event.preventDefault();
    cv.showModal();
    cv.scrollTop = 0;
  };
  document.querySelector('#cv-close').onclick = () => cv.close();
  document.querySelector('#cv-print').onclick = () => window.print();
  cv.addEventListener('click', event => { if (event.target === cv) cv.close(); });

  const top = document.querySelector('#backToTop');
  function toggleTop() {
    const visible = scrollY > 550;
    top.classList.toggle('visible', visible);
    top.tabIndex = visible ? 0 : -1;
  }
  addEventListener('scroll', toggleTop, {passive:true});
  toggleTop();
  top.onclick = () => {
    document.querySelector('#profile-name').focus({preventScroll: true});
    scrollTo(0, 0);
  };
})();
