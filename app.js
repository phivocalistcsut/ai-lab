(() => {
  const curriculum = window.AI_CURRICULUM ?? [];
  const resources = window.AI_RESOURCES ?? [];
  const labs = window.AI_LABS ?? [];
  const main = document.querySelector('#main-content');
  const sidebar = document.querySelector('#sidebar');
  const topbar = document.querySelector('#topbar');
  const dialog = document.querySelector('#search-dialog');
  const storeKey = 'ai-lab-vn-v1';

  const glyphs = {
    brand: '<path d="m4 18 5-10 5 10m-8-4h6m5 4V8m4-4v6m-3-3h6"/>',
    home: '<path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 21v-6h6v6"/>',
    map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15"/>',
    flask: '<path d="M9 3h6m-5 0v7l-5.2 8a2 2 0 0 0 1.7 3h11a2 2 0 0 0 1.7-3L14 10V3M8 15h8"/>',
    book: '<path d="M4 19V5a2 2 0 0 1 2-2h14v18H6a2 2 0 1 1 0-4h14M8 7h8m-8 4h6"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    chart: '<path d="M3 3v18h18M8 16v-3m5 3V7m5 9v-6"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4 4"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
    terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3m6 0h4"/>',
    code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/>',
    network: '<circle cx="12" cy="5" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><circle cx="12" cy="14" r="2"/><path d="M12 7v5m-1.7 3.1-3.6 1.8m7-1.8 3.6 1.8M10.7 6.5 6 16m7.3-9.5L18 16"/>',
    spark: '<path d="M12 2c.5 5.1 3 7.5 8 8-5 .5-7.5 3-8 8-.5-5-3-7.5-8-8 5-.5 7.5-2.9 8-8Zm6 15v5m-2.5-2.5h5"/>',
    microscope: '<path d="M4 21h16M10 21v-3m-4 0h11m-2-8a5 5 0 0 1 2 8m-6-4L8 12l5-8 3 2zm3-9 1-2m-9 9 2 1"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    file: '<path d="M7 3h7l4 4v14H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM14 3v5h4m-9 4h5m-5 4h6"/>',
    video: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>',
    play: '<path d="m8 5 12 7-12 7z"/>',
  };

  const modules = [
    { id: 'foundations', title: 'Nền tảng Python và Toán', category: 'Nền tảng', description: 'Làm quen với NumPy, vector và tối ưu qua ví dụ nhỏ.', icon: 'terminal', tone: 'mint', group: 'Kiến thức chung' },
    { id: 'ml', title: 'Machine Learning', category: 'Machine Learning', description: 'Huấn luyện mô hình đầu tiên và đo xem mô hình học được gì.', icon: 'chart', tone: 'blue', group: 'Kiến thức chung' },
    { id: 'dl', title: 'Deep Learning', category: 'Deep Learning', description: 'Tự viết vòng lặp huấn luyện PyTorch và nhận diện ảnh với CNN.', icon: 'network', tone: 'purple', group: 'Kiến thức chung' },
    { id: 'applied', title: 'AI ứng dụng', category: 'AI ứng dụng', description: 'Thử phân loại văn bản, tìm hiểu Transformer và truy xuất tài liệu.', icon: 'spark', tone: 'amber', group: 'Kiến thức chung' },
    { id: 'research', title: 'Hướng nghiên cứu', category: 'Nghiên cứu', description: 'Đọc paper, thiết kế đối chứng và tái lập thí nghiệm.', icon: 'microscope', tone: 'rose', group: 'Nghiên cứu' },
    { id: 'engineering', title: 'Hướng kỹ sư AI', category: 'Kỹ sư AI', description: 'Đóng gói mô hình thành API và theo dõi chất lượng khi vận hành.', icon: 'code', tone: 'cyan', group: 'Kỹ sư AI' },
  ];

  const projects = [
    {
      id: 'tai-lap', title: 'Tái lập một thí nghiệm nhận diện ảnh', track: 'Nghiên cứu', tone: 'rose', icon: 'microscope', duration: '6–8 giờ', module: 'research',
      question: 'Phép tăng cường dữ liệu bằng dịch ảnh nhẹ có giúp một CNN nhỏ cải thiện độ chính xác trên Fashion-MNIST không?',
      description: 'Dùng Fashion-MNIST để so sánh một mô hình cơ sở với một biến thể, rồi viết báo cáo thí nghiệm ngắn.',
      prerequisite: 'Ôn Deep Learning và đọc bài về ablation. Chạy thử trên CPU với một tập con trước khi huấn luyện trên tập đầy đủ.',
      link: { title: 'Dữ liệu Fashion-MNIST', url: 'https://github.com/zalandoresearch/fashion-mnist' },
      steps: [
        'Cố định phân chia train/validation/test. Dùng train chính thức để tách validation và giữ test chính thức cho báo cáo cuối.',
        'Viết baseline CNN nhỏ với hai lớp tích chập. Lưu cấu hình, seed và số epoch.',
        'Thử thêm dịch ảnh tối đa hai pixel trên train. Giữ nguyên kiến trúc, ngân sách huấn luyện và bộ seed ở cả hai điều kiện.',
        'Chạy ít nhất ba seed cho mỗi điều kiện. Báo cáo accuracy trung bình và độ lệch chuẩn, rồi phân tích một nhóm ảnh hay bị nhầm.',
        'Nộp notebook hoặc mã chạy lại được, bảng kết quả theo seed và báo cáo một trang về giả thuyết, kết quả và giới hạn.',
      ],
    },
    {
      id: 'api-tin-nhan', title: 'Xây API phân loại tin nhắn rác', track: 'Kỹ sư AI', tone: 'cyan', icon: 'code', duration: '6–8 giờ', module: 'engineering',
      question: 'Làm thế nào để cung cấp dự đoán nhanh và biết khi mô hình phân loại tin nhắn bắt đầu kém đi?',
      description: 'Huấn luyện bộ phân loại nhẹ trên SMS Spam Collection và đưa mô hình vào một API có kiểm thử.',
      prerequisite: 'Ôn phân loại văn bản và bài inference API. Có thể chạy toàn bộ dự án trên máy cá nhân.',
      link: { title: 'Dữ liệu SMS Spam Collection', url: 'https://archive.ics.uci.edu/dataset/228/sms+spam+collection' },
      steps: [
        'Kiểm tra tỷ lệ lớp và loại tin nhắn trùng trước khi chia dữ liệu. Dùng pipeline TF-IDF + Logistic Regression và đối chiếu với baseline dự đoán lớp đa số.',
        'Chọn ngưỡng trên validation và báo cáo precision, recall của lớp spam trên test. Giải thích chi phí khi gắn nhầm tin hợp lệ.',
        'Đóng gói pipeline cùng phiên bản mô hình. Tạo /health và POST /predict, kiểm tra đầu vào rỗng và giới hạn độ dài.',
        'Viết kiểm thử với tin hợp lệ, tin rác và yêu cầu lỗi. Đo thời gian phản hồi cục bộ và ghi tỷ lệ lỗi, độ trễ, tỷ lệ dự đoán spam.',
        'Nộp mã, kiểm thử, hướng dẫn cài đặt, ví dụ lệnh gọi API và ghi chú về cách xử lý nếu số liệu lệch khỏi mức tham chiếu.',
      ],
    },
  ];

  const nav = [
    { id: 'tong-quan', label: 'Tổng quan', icon: 'home' },
    { id: 'lo-trinh', label: 'Lộ trình học', icon: 'map' },
    { id: 'thuc-hanh', label: 'Phòng thực hành', icon: 'flask' },
    { id: 'thu-vien', label: 'Thư viện tài liệu', icon: 'book' },
    { id: 'du-an', label: 'Dự án cuối khóa', icon: 'folder' },
  ];

  const html = (value = '') => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const icon = name => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyphs[name] ?? glyphs.book}</svg>`;
  const tile = (name, tone = 'mint') => `<span class="icon-tile tone-${tone}">${icon(name)}</span>`;
  const tag = (label, tone = 'mint') => `<span class="tag tone-${tone}">${html(label)}</span>`;
  const route = (id, sub = '') => `#${id}${sub ? `/${sub}` : ''}`;
  const button = (label, href, style = 'primary', name = '') => `<a class="button button-${style}" href="${href}">${name ? icon(name) : ''}${html(label)}</a>`;
  const pageHead = (title, description, extra = '') => `<div class="page-head">${extra}<h1>${html(title)}</h1><p>${html(description)}</p></div>`;
  const sectionHead = (title, description, action = '') => `<div class="section-head"><div><h2>${html(title)}</h2>${description ? `<p>${html(description)}</p>` : ''}</div>${action}</div>`;
  const textLink = (label, href) => `<a class="text-link" href="${href}">${html(label)}</a>`;
  const external = 'target="_blank" rel="noopener noreferrer"';
  const moduleFor = id => modules.find(item => item.id === id);
  const lessonsIn = id => curriculum.filter(item => item.module === id);
  const normalize = search => search.normalize('NFD').toLocaleLowerCase('vi').replace(/\p{Diacritic}/gu, '').replace(/đ/g, 'd').trim();

  const temporaryProgress = new Map();
  const progressKeyFor = uid => uid ? `${storeKey}:${uid}` : storeKey;
  function loadProgress(key) {
    if (temporaryProgress.has(key)) return temporaryProgress.get(key);
    let persisted;
    try { persisted = JSON.parse(localStorage.getItem(key)); } catch { persisted = null; }
    return {
      completed: Array.isArray(persisted?.completed) ? persisted.completed : [],
      answers: persisted?.answers ?? {},
      projects: persisted?.projects ?? {},
      lastLesson: persisted?.lastLesson ?? '',
    };
  }

  let progressKey = progressKeyFor(window.AI_LAB_AUTH?.uid);
  let state = loadProgress(progressKey);
  const save = () => {
    try {
      localStorage.setItem(progressKey, JSON.stringify(state));
      temporaryProgress.delete(progressKey);
    } catch {
      temporaryProgress.set(progressKey, state);
    }
  };
  const completed = id => state.completed.includes(id);
  const lessonCount = () => curriculum.filter(item => completed(item.id)).length;
  const percentage = (done, total) => total ? Math.round(100 * done / total) : 0;
  const progressBar = (done, total) => `<span class="progress-track" role="progressbar" aria-label="Tiến độ hoàn thành" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percentage(done, total)}"><span style="width:${percentage(done, total)}%"></span></span>`;
  const resumeLesson = () => curriculum.find(item => item.id === state.lastLesson && !completed(item.id)) ?? curriculum.find(item => !completed(item.id));
  const optionAnswer = (id, index) => state.answers[id]?.[index];
  const projectChecks = id => state.projects[id] ?? [];

  function currentRoute() {
    const [id, sub] = location.hash.slice(1).split('/');
    return { id: id || 'tong-quan', sub };
  }

  function renderSidebar(active) {
    const open = sidebar.dataset.open === 'true';
    sidebar.innerHTML = `<a class="brand" href="#tong-quan"><span class="brand-mark">${icon('brand')}</span><span><strong class="brand-title">AI Lab</strong><small class="brand-sub">Học AI bằng tiếng Việt</small></span></a>
      <div class="nav-title">Không gian học</div><nav class="nav-stack">${nav.map(item => `<a class="nav-link" href="${route(item.id)}" ${active === item.id ? 'aria-current="page"' : ''}>${icon(item.icon)}${item.label}</a>`).join('')}</nav>
      <div class="sidebar-bottom"><a class="sidebar-progress" href="#tien-do" ${active === 'tien-do' ? 'aria-current="page"' : ''}>
      <strong><span>Tiến độ của bạn</span><span>${percentage(lessonCount(), curriculum.length)}%</span></strong>${progressBar(lessonCount(), curriculum.length)}<small>${lessonCount()} / ${curriculum.length} bài đã hoàn thành</small></a></div>`;
    sidebar.dataset.open = String(open);
  }

  function renderTopbar(active, title) {
    const label = nav.find(item => item.id === active)?.label ?? (active === 'tien-do' ? 'Tiến độ của bạn' : 'AI Lab');
    topbar.innerHTML = `<div class="topbar-left"><button type="button" class="icon-button menu-toggle" data-menu aria-controls="sidebar" aria-expanded="false" aria-label="Mở điều hướng">${icon('menu')}</button>
      <div class="crumb">${title ? `<a href="${route(active)}">${label}</a>${icon('chevron')}` : icon(active === 'tien-do' ? 'chart' : nav.find(item => item.id === active)?.icon ?? 'home')}<strong>${html(title || label)}</strong></div></div>
      <div class="topbar-actions"><button type="button" class="search-button" data-search aria-label="Tìm bài học, tài liệu hoặc dự án">${icon('search')}<span>Tìm trong AI Lab</span><kbd>Ctrl K</kbd></button>
      <a class="icon-button" href="#tien-do" aria-label="Tiến độ của bạn" title="Tiến độ của bạn">${icon('chart')}</a><div data-account hidden></div></div>`;
    window.AI_LAB_AUTH?.mount(topbar.querySelector('[data-account]'));
  }

  function moduleCard(module) {
    const lessons = lessonsIn(module.id);
    const done = lessons.filter(item => completed(item.id)).length;
    return `<a class="card card-interactive module-card" href="${route('lo-trinh', module.id)}">
      <div class="card-top">${tile(module.icon, module.tone)}${tag(module.group, module.tone)}</div>
      <h3>${module.title}</h3><p>${module.description}</p>
      <div class="card-bottom"><span>${icon('book')}${lessons.length} bài học</span>${done ? `<span class="card-status">${icon('check')}${done}/${lessons.length}</span>` : `<span>${icon('clock')}${lessons.reduce((total, item) => total + item.minutes, 0)} phút</span>`}</div></a>`;
  }

  const labIcons = { regression: ['chart', 'blue'], threshold: ['target', 'purple'], gradient: ['network', 'mint'] };
  function labCard(lab) {
    const [name, tone] = labIcons[lab.id] ?? ['flask', 'mint'];
    return `<a class="card card-interactive feature-card" href="${route('thuc-hanh', lab.id)}"><div class="card-top">${tile(name, tone)}${tag(lab.tag, tone)}</div>
      <h3>${html(lab.title)}</h3><p>${html(lab.summary)}</p><div class="card-bottom"><span>${icon('clock')}${html(lab.minutes)} phút</span><span class="card-status">Mở thực hành</span></div></a>`;
  }

  function projectCard(project) {
    const count = projectChecks(project.id).length;
    return `<a class="card card-interactive feature-card" href="${route('du-an', project.id)}"><div class="card-top">${tile(project.icon, project.tone)}${tag(project.track, project.tone)}</div>
      <h3>${project.title}</h3><p>${project.description}</p><div class="card-bottom"><span>${icon('clock')}${project.duration}</span><span class="card-status">${count ? `${count}/${project.steps.length} bước` : 'Xem đề bài'}</span></div></a>`;
  }

  function home() {
    const next = resumeLesson();
    const stats = [[modules.length, 'học phần', 'layers'], [curriculum.length, 'bài học', 'book'], [labs.length, 'mô phỏng', 'flask']];
    main.innerHTML = `<section class="hero" aria-labelledby="hero-title"><img class="hero-art" src="hero.webp" alt="" fetchpriority="high"><div class="hero-copy">
      <div class="hero-kicker">${icon('spark')} Dành cho sinh viên năm hai</div>
      <h1 id="hero-title">Học AI từ nền tảng <span>đến thực hành.</span></h1>
      <p>Học Machine Learning và Deep Learning qua ví dụ, mô phỏng và dự án. Xây nền tảng để nghiên cứu hoặc trở thành kỹ sư AI.</p>
      <div class="hero-actions">${button(next && state.lastLesson ? 'Học tiếp' : 'Bắt đầu học', next ? route('bai-hoc', next.id) : '#lo-trinh', 'light', 'play')}${button('Thử mô phỏng', '#thuc-hanh', 'ghost', 'flask')}</div>
      </div></section>
      <div class="overview-stats" aria-label="Nội dung khóa học">${stats.map(([count, label, name]) => `<div class="overview-stat">${icon(name)}<span><strong>${count}</strong> ${label}</span></div>`).join('')}</div>
      <section class="section">${sectionHead('Lộ trình học', 'Học bốn học phần chung, rồi chọn hướng nghiên cứu hoặc kỹ sư AI.', textLink('Xem lộ trình', '#lo-trinh'))}<div class="grid grid-three">${modules.map(moduleCard).join('')}</div></section>
      <section class="section">${sectionHead('Phòng thực hành', 'Thay đổi tham số và quan sát mô hình phản ứng ngay trên biểu đồ.', textLink('Tất cả mô phỏng', '#thuc-hanh'))}<div class="grid grid-three">${labs.map(labCard).join('')}</div></section>
      <section class="section">${sectionHead('Dự án cuối khóa', 'Chọn một đề bài để vận dụng kiến thức và xây hồ sơ năng lực.')}<div class="grid grid-two">${projects.map(projectCard).join('')}</div></section>`;
  }

  function roadmap() {
    main.innerHTML = pageHead('Lộ trình học', 'Bắt đầu với Python và Toán, rồi học Machine Learning, Deep Learning và AI ứng dụng. Sau đó, chọn hướng phù hợp với mục tiêu của bạn hoặc học cả hai.') +
      `<section>${sectionHead('Kiến thức chung', 'Học theo thứ tự để mỗi bài có thể dùng lại kiến thức từ bài trước.')}<div class="grid grid-two">${modules.slice(0, 4).map(moduleCard).join('')}</div></section>
      <section class="section">${sectionHead('Định hướng chuyên sâu', 'Thử tái lập một kết quả nghiên cứu hoặc đưa mô hình vào ứng dụng.')}<div class="grid grid-two">${modules.slice(4).map(moduleCard).join('')}</div></section>`;
  }

  function lessonRow(lesson, active) {
    const done = completed(lesson.id);
    return `<a class="${active !== undefined ? '' : 'card card-interactive '}lesson-row" href="${route('bai-hoc', lesson.id)}" ${active ? 'aria-current="page"' : ''}>
      ${active === undefined ? tile(done ? 'check' : 'book', done ? 'mint' : moduleFor(lesson.module).tone) : ''}<span class="lesson-row-body"><strong>${html(lesson.title)}</strong>${active === undefined ? `<p>${html(lesson.summary)}</p>` : ''}</span><span class="lesson-row-meta">${done ? '<span class="card-status">Đã học</span>' : `${lesson.minutes} phút`}</span></a>`;
  }

  function modulePage(module) {
    const all = lessonsIn(module.id);
    const references = resources.filter(item => item.category === module.category);
    main.innerHTML = pageHead(module.title, module.description, tag(module.group, module.tone)) +
      `<div class="lesson-list">${all.map(item => lessonRow(item)).join('')}</div>${references.length ? `<section class="section">${sectionHead('Đọc và luyện thêm', '')}<div class="grid grid-two">${references.map(resourceCard).join('')}</div></section>` : ''}`;
  }

  function quizQuestion(lesson, question, index) {
    const selected = optionAnswer(lesson.id, index);
    const attempted = Number.isInteger(selected);
    const correct = selected === question.answer;
    const feedback = attempted ? (correct ? `Chính xác. ${question.explanation}` : `Chưa đúng. ${question.explanation} Hãy thử lại.`) : '';
    return `<div class="quiz-question" data-question="${index}"><h3 id="quiz-title-${index}">${index + 1}. ${html(question.question)}</h3>
      <div class="quiz-options" role="group" aria-labelledby="quiz-title-${index}">${question.options.map((option, optionIndex) => `<button type="button" class="quiz-option${selected === optionIndex ? (correct ? ' correct' : ' incorrect') : ''}" data-answer="${optionIndex}" aria-pressed="${selected === optionIndex}">${html(option)}</button>`).join('')}</div>
      <p class="quiz-feedback" role="status">${html(feedback)}</p></div>`;
  }

  function lessonPage(lesson) {
    const index = curriculum.indexOf(lesson);
    const module = moduleFor(lesson.module);
    const next = curriculum[index + 1];
    const demo = { 'math-optimization': 'gradient', 'supervised-learning': 'regression', 'model-evaluation': 'threshold', 'pytorch-training': 'gradient' }[lesson.id];
    const example = lesson.example;
    const exercise = lesson.exercise;
    if (!window.AI_LAB_AUTH?.loading) {
      state.lastLesson = lesson.id;
      save();
    }
    main.innerHTML = pageHead(lesson.title, lesson.summary, tag(`${module.category} · ${lesson.minutes} phút`, module.tone)) +
      `<div class="article-layout"><article class="article-content">
      <section class="card body-card"><h2>Kiến thức chính</h2>${lesson.sections.map(item => `<h3>${html(item.title)}</h3><p>${html(item.text)}</p>`).join('')}</section>
      <section class="card body-card"><h2>${html(example.title)}</h2><p>${html(example.text)}</p>${example.code ? `<div class="code-wrap"><button type="button" data-copy class="copy-button">Sao chép mã</button><pre tabindex="0"><code>${html(example.code)}</code></pre></div>` : ''}</section>
      <section class="card body-card"><h2>Bài tập thực hành</h2><p>${html(exercise.prompt)}</p><details><summary>Gợi ý</summary><p>${html(exercise.hint)}</p></details><details><summary>Xem lời giải</summary><p>${html(exercise.solution)}</p></details></section>
      <section class="card body-card"><h2>Kiểm tra hiểu bài</h2>${lesson.quiz.map((question, i) => quizQuestion(lesson, question, i)).join('')}</section>
      <div class="lesson-actions"><button type="button" data-complete class="button ${completed(lesson.id) ? 'button-secondary' : 'button-primary'}" aria-pressed="${completed(lesson.id)}">${icon('check')}${completed(lesson.id) ? 'Đã hoàn thành' : 'Đánh dấu hoàn thành'}</button>${next ? button('Bài tiếp theo', route('bai-hoc', next.id), 'secondary') : button('Xem dự án', '#du-an', 'secondary')}</div>
      </article><aside class="article-side card body-card" aria-label="Trong học phần"><h2>Trong học phần</h2>${lessonsIn(lesson.module).map(item => lessonRow(item, item.id === lesson.id)).join('')}${demo ? `<div class="section-inline">${button('Mở mô phỏng', route('thuc-hanh', demo), 'secondary', 'flask')}</div>` : ''}</aside></div>`;

    main.querySelectorAll('[data-answer]').forEach(option => option.addEventListener('click', () => {
      const current = option.closest('[data-question]');
      const i = Number(current.dataset.question);
      const answer = Number(option.dataset.answer);
      const question = lesson.quiz[i];
      const correct = answer === question.answer;
      state.answers[lesson.id] ??= {};
      state.answers[lesson.id][i] = answer;
      save();
      current.querySelectorAll('[data-answer]').forEach(item => {
        item.classList.remove('correct', 'incorrect');
        item.setAttribute('aria-pressed', String(item === option));
      });
      option.classList.add(correct ? 'correct' : 'incorrect');
      current.querySelector('.quiz-feedback').textContent = correct ? `Chính xác. ${question.explanation}` : `Chưa đúng. ${question.explanation} Hãy thử lại.`;
    }));

    main.querySelector('[data-complete]').addEventListener('click', event => {
      state.completed = completed(lesson.id) ? state.completed.filter(id => id !== lesson.id) : [...state.completed, lesson.id];
      save();
      const done = completed(lesson.id);
      const control = event.currentTarget;
      control.innerHTML = `${icon('check')}${done ? 'Đã hoàn thành' : 'Đánh dấu hoàn thành'}`;
      control.classList.toggle('button-secondary', done);
      control.classList.toggle('button-primary', !done);
      control.setAttribute('aria-pressed', String(done));
      const row = main.querySelector('.article-side [aria-current="page"]');
      row.querySelector('.lesson-row-meta').textContent = done ? 'Đã học' : `${lesson.minutes} phút`;
      renderSidebar('lo-trinh');
    });

    main.querySelector('[data-copy]')?.addEventListener('click', async event => {
      const trigger = event.currentTarget;
      try {
        await navigator.clipboard.writeText(example.code);
        trigger.textContent = 'Đã sao chép';
      } catch {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(main.querySelector('pre code'));
        selection.removeAllRanges();
        selection.addRange(range);
        trigger.textContent = 'Mã đã được chọn';
      }
    });
  }

  function labsPage() {
    main.innerHTML = pageHead('Phòng thực hành', 'Thử thay đổi một tham số, dự đoán kết quả, rồi quan sát biểu đồ. Mỗi mô phỏng có một câu hỏi để kiểm tra trực giác của bạn.') + `<div class="grid grid-three">${labs.map(labCard).join('')}</div>`;
  }

  function labPage(lab) {
    main.innerHTML = pageHead(lab.title, lab.summary, tag(`${lab.tag} · ${lab.minutes} phút`)) + '<div id="lab-root"></div>';
    window.renderAILab(lab.id, main.querySelector('#lab-root'));
  }

  function resourceCard(resource) {
    const tone = modules.find(item => item.category === resource.category)?.tone ?? 'mint';
    return `<a class="card card-interactive resource-card" href="${html(resource.url)}" ${external}><div class="card-top">${tile(resource.icon, tone)}${tag(resource.category, tone)}</div>
      <h3>${html(resource.title)}</h3><p>${html(resource.description)}</p><div class="card-bottom"><span>${html(resource.source)}</span><span class="card-status">${html(resource.status ?? 'Mở tài liệu')}</span></div></a>`;
  }

  function resourcePage() {
    const category = ['Tất cả', ...modules.map(item => item.category)];
    main.innerHTML = pageHead('Thư viện tài liệu', 'Tìm sách, khóa học và tài liệu kỹ thuật công khai theo chủ đề.') +
      `<label class="field library-search">${icon('search')}<input type="search" id="library-input" aria-label="Tìm tài liệu" placeholder="Tìm tài liệu"></label>
      <div class="filter-row" role="group" aria-label="Lọc theo chủ đề">${category.map((item, i) => `<button type="button" class="filter" data-filter="${html(item)}" aria-pressed="${i === 0}">${html(item)}</button>`).join('')}</div>
      <p class="progress-label" id="resource-count" role="status"></p><div id="resource-list" class="grid grid-three section-inline"></div>`;
    let filter = category[0];
    const list = main.querySelector('#resource-list');
    const input = main.querySelector('#library-input');
    function draw() {
      const needle = normalize(input.value);
      const hits = resources.filter(item => (filter === 'Tất cả' || item.category === filter) && normalize(`${item.title} ${item.description} ${item.source}`).includes(needle));
      main.querySelector('#resource-count').textContent = `${hits.length} tài liệu`;
      list.innerHTML = hits.length ? hits.map(resourceCard).join('') : '<p class="empty">Không tìm thấy tài liệu phù hợp.</p>';
    }
    input.addEventListener('input', draw);
    main.querySelectorAll('[data-filter]').forEach(control => control.addEventListener('click', () => {
      filter = control.dataset.filter;
      main.querySelectorAll('[data-filter]').forEach(option => option.setAttribute('aria-pressed', String(option === control)));
      draw();
    }));
    draw();
  }

  function projectsPage() {
    main.innerHTML = pageHead('Dự án cuối khóa', 'Chọn một dự án theo mục tiêu của bạn. Mỗi dự án có dữ liệu, các bước thực hiện và yêu cầu nộp bài.') + `<div class="grid grid-two">${projects.map(projectCard).join('')}</div>`;
  }

  function projectPage(project) {
    const checks = projectChecks(project.id);
    main.innerHTML = pageHead(project.title, project.description, tag(`${project.track} · ${project.duration}`, project.tone)) +
      `<div class="article-layout"><div class="article-content"><section class="card body-card"><h2>Câu hỏi dự án</h2><p>${project.question}</p><h3>Chuẩn bị</h3><p>${project.prerequisite}</p><p><a class="text-link" href="${project.link.url}" ${external}>${project.link.title}</a></p></section>
      <section class="card body-card"><h2>Các bước thực hiện</h2><div id="project-progress">${projectProgress(project)}</div>${project.steps.map((step, index) => `<label class="project-check"><input type="checkbox" data-step="${index}" ${checks.includes(index) ? 'checked' : ''}><span>${index + 1}. ${step}</span></label>`).join('')}</section></div>
      <aside class="article-side card body-card"><h2>Ôn kiến thức</h2>${lessonsIn(project.module).map(item => lessonRow(item, false)).join('')}</aside></div>`;
    main.querySelectorAll('[data-step]').forEach(input => input.addEventListener('change', () => {
      const step = Number(input.dataset.step);
      const history = projectChecks(project.id);
      state.projects[project.id] = input.checked ? [...new Set([...history, step])] : history.filter(item => item !== step);
      save();
      main.querySelector('#project-progress').innerHTML = projectProgress(project);
    }));
  }

  function projectProgress(project) {
    const done = projectChecks(project.id).length;
    return `<p class="progress-label" aria-live="polite">${done} / ${project.steps.length} bước đã hoàn thành</p>${progressBar(done, project.steps.length)}`;
  }

  function progressPage() {
    const next = resumeLesson();
    const correct = curriculum.reduce((total, lesson) => total + lesson.quiz.filter((question, i) => optionAnswer(lesson.id, i) === question.answer).length, 0);
    const questions = curriculum.reduce((total, lesson) => total + lesson.quiz.length, 0);
    const note = progressKey === storeKey
      ? 'Tiến độ học với tư cách khách tự lưu trên trình duyệt này.'
      : 'Tiến độ của tài khoản này tự lưu trên trình duyệt bạn đang dùng.';
    main.innerHTML = pageHead('Tiến độ của bạn', `Theo dõi bài đã học, câu trả lời đúng và các bước dự án. ${note}`) +
      `<section class="card body-card"><h2>${lessonCount()} / ${curriculum.length} bài đã hoàn thành</h2>${progressBar(lessonCount(), curriculum.length)}<p>${correct} / ${questions} câu hỏi đang có đáp án đúng</p>${next ? `<div class="button-row section-inline">${button('Tiếp tục học', route('bai-hoc', next.id))}</div>` : ''}</section>
      <section class="section">${sectionHead('Theo học phần', '')}<div class="grid grid-three">${modules.map(module => {
        const lessons = lessonsIn(module.id);
        const done = lessons.filter(item => completed(item.id)).length;
        return `<div class="card progress-card"><h3>${module.title}</h3>${progressBar(done, lessons.length)}<p>${done} / ${lessons.length} bài</p>${textLink('Mở học phần', route('lo-trinh', module.id))}</div>`;
      }).join('')}</div></section>
      <section class="section">${sectionHead('Dự án', '')}<div class="grid grid-two">${projects.map(projectCard).join('')}</div></section>`;
  }

  function notFound() {
    main.innerHTML = pageHead('Không tìm thấy nội dung', 'Bạn có thể chọn một học phần, mô phỏng hoặc dự án từ trang tổng quan.') + button('Về tổng quan', '#tong-quan');
  }

  function render(focus = false) {
    const { id, sub } = currentRoute();
    let active = id;
    let title = '';
    setMenu(false);
    if (id === 'tong-quan' || id === 'main-content') {
      active = 'tong-quan';
      home();
    } else if (id === 'lo-trinh' && !sub) {
      roadmap();
    } else if (id === 'lo-trinh' && moduleFor(sub)) {
      const module = moduleFor(sub);
      title = module.title;
      modulePage(module);
    } else if (id === 'bai-hoc' && curriculum.some(item => item.id === sub)) {
      const lesson = curriculum.find(item => item.id === sub);
      title = lesson.title;
      active = 'lo-trinh';
      lessonPage(lesson);
    } else if (id === 'thuc-hanh' && !sub) {
      labsPage();
    } else if (id === 'thuc-hanh' && labs.some(item => item.id === sub)) {
      const lab = labs.find(item => item.id === sub);
      title = lab.title;
      labPage(lab);
    } else if (id === 'thu-vien') {
      resourcePage();
    } else if (id === 'du-an' && !sub) {
      projectsPage();
    } else if (id === 'du-an' && projects.some(item => item.id === sub)) {
      const project = projects.find(item => item.id === sub);
      title = project.title;
      projectPage(project);
    } else if (id === 'tien-do') {
      progressPage();
    } else {
      notFound();
    }
    renderSidebar(active);
    renderTopbar(active, title);
    document.title = `${main.querySelector('h1')?.textContent?.trim() ?? 'Học AI'} · AI Lab`;
    if (focus) {
      window.scrollTo(0, 0);
      main.focus({ preventScroll: true });
    }
  }

  const index = [
    ...modules.map(item => ({ title: item.title, type: 'Học phần', icon: item.icon, href: route('lo-trinh', item.id), text: item.description })),
    ...curriculum.map(item => ({ title: item.title, type: 'Bài học', icon: 'book', href: route('bai-hoc', item.id), text: item.summary })),
    ...labs.map(item => ({ title: item.title, type: 'Mô phỏng', icon: 'flask', href: route('thuc-hanh', item.id), text: item.summary })),
    ...projects.map(item => ({ title: item.title, type: 'Dự án', icon: item.icon, href: route('du-an', item.id), text: item.description })),
    ...resources.map(item => ({ title: item.title, type: 'Tài liệu', icon: item.icon, href: item.url, text: `${item.category} ${item.description}`, external: true })),
  ];

  function openSearch() {
    if (dialog.open) return;
    dialog.innerHTML = `<div class="search-dialog-inner"><div class="search-dialog-head"><h2 id="search-title">Tìm trong AI Lab</h2><button type="button" class="icon-button" data-close-search aria-label="Đóng tìm kiếm">${icon('close')}</button></div>
      <label class="field">${icon('search')}<input type="search" autofocus aria-label="Tìm bài học, tài liệu hoặc dự án" placeholder="Ví dụ: hồi quy, PyTorch, dự án"></label><div class="search-results" aria-live="polite"></div></div>`;
    const input = dialog.querySelector('input');
    const results = dialog.querySelector('.search-results');
    function draw() {
      const needle = normalize(input.value);
      const hits = needle ? index.filter(item => normalize(`${item.title} ${item.text} ${item.type}`).includes(needle)).slice(0, 12) : index.filter(item => item.type === 'Học phần');
      results.innerHTML = hits.length ? hits.map(item => `<a class="search-result" href="${html(item.href)}" ${item.external ? external : ''}>${icon(item.icon)}${html(item.title)}<span class="search-result-type">${item.type}</span></a>`).join('') : '<p class="empty">Không tìm thấy kết quả phù hợp.</p>';
    }
    draw();
    input.addEventListener('input', draw);
    input.addEventListener('keydown', event => {
      if (event.key === 'Enter') results.querySelector('a')?.click();
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        results.querySelector('a')?.focus();
      }
    });
    dialog.showModal();
    input.focus();
  }

  const overlay = document.createElement('div');
  overlay.className = 'nav-overlay';
  overlay.hidden = true;
  document.body.append(overlay);
  const smallScreen = matchMedia('(max-width: 900px)');
  function setMenu(open, restoreFocus = false) {
    sidebar.dataset.open = String(open);
    sidebar.inert = smallScreen.matches && !open;
    overlay.hidden = !open;
    const control = topbar.querySelector('[data-menu]');
    control?.setAttribute('aria-expanded', String(open));
    if (open) sidebar.querySelector('[aria-current="page"], .brand')?.focus();
    else if (restoreFocus) control?.focus();
  }

  smallScreen.addEventListener('change', () => setMenu(false));
  overlay.addEventListener('click', () => setMenu(false, true));
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target.closest('[data-close-search], .search-result')) dialog.close();
  });
  sidebar.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  topbar.addEventListener('click', event => {
    if (event.target.closest('[data-search]')) openSearch();
    if (event.target.closest('[data-menu]')) setMenu(sidebar.dataset.open !== 'true', true);
  });
  document.querySelector('.skip').addEventListener('click', event => {
    event.preventDefault();
    main.focus();
  });
  document.addEventListener('keydown', event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openSearch();
    }
    if (event.key === 'Escape' && sidebar.dataset.open === 'true') setMenu(false, true);
  });
  window.addEventListener('hashchange', () => render(true));
  window.addEventListener('ailab-authchange', ({ detail }) => {
    const key = progressKeyFor(detail.uid);
    const { id, sub } = currentRoute();
    if (key !== progressKey) {
      progressKey = key;
      state = loadProgress(progressKey);
      render();
    } else if (id === 'bai-hoc' && curriculum.some(item => item.id === sub)) {
      state.lastLesson = sub;
      save();
    }
  });
  render();
})();
