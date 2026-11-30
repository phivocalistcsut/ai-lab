(() => {
  'use strict';

  window.AI_LABS = [
    {
      id: 'regression',
      title: 'Kéo đường hồi quy',
      summary: 'Thay đổi độ dốc và hệ số chặn để xem sai số của mô hình dự đoán thay đổi thế nào.',
      tag: 'Machine Learning',
      minutes: 8,
    },
    {
      id: 'threshold',
      title: 'Thử ngưỡng phân loại',
      summary: 'Thay đổi ngưỡng phát hiện thư rác và đọc ma trận nhầm lẫn, precision và recall.',
      tag: 'Machine Learning',
      minutes: 10,
    },
    {
      id: 'gradient',
      title: 'Quan sát Gradient Descent',
      summary: 'Điều chỉnh tốc độ học và số bước để quan sát khi mô hình tiến về nghiệm hoặc đi xa dần.',
      tag: 'Deep Learning',
      minutes: 12,
    },
  ];

  const formatNumber = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 3 });
  const formatPercent = new Intl.NumberFormat('vi-VN', {
    style: 'percent',
    maximumFractionDigits: 1,
  });
  const formatLargeNumber = new Intl.NumberFormat('vi-VN', {
    notation: 'compact',
    maximumFractionDigits: 1,
  });
  const number = formatNumber.format;
  const percent = (value) => (value === null ? '—' : formatPercent.format(value));
  const COLORS = {
    ink: 'var(--lab-axis, #52617c)',
    grid: 'var(--lab-grid, #8b9bb6)',
    violet: 'var(--lab-primary, #6658de)',
    teal: 'var(--lab-secondary, #0a8b80)',
    amber: 'var(--lab-warning, #bc6e19)',
  };
  const frame = { left: 65, top: 25, right: 554, bottom: 250 };

  function slider(id, label, minimum, maximum, step, initial) {
    return `<label class="lab-slider">
      <span>${label} <output data-value="${id}" aria-hidden="true"></output></span>
      <input type="range" name="${id}" min="${minimum}" max="${maximum}" step="${step}" value="${initial}">
    </label>`;
  }

  function metric(label, key) {
    return `<div class="lab-metric"><span>${label}</span><strong data-metric="${key}"></strong></div>`;
  }

  function question(prompt, answer) {
    return `<details class="lab-question"><summary>${prompt}</summary><p>${answer}</p></details>`;
  }

  function legend(items) {
    return `<div class="lab-legend">${items.map(([label, color]) => (
      `<span><i aria-hidden="true" style="display:inline-block;width:.65em;height:.65em;margin-inline-end:.35em;border-radius:50%;background:${color}"></i>${label}</span>`
    )).join('')}</div>`;
  }

  function chart(label, title, content) {
    return `<svg class="lab-chart" role="img" aria-label="${label}" viewBox="0 0 590 300" style="display:block;width:100%;height:auto;overflow:visible">
      <title>${title}</title>
      ${content}
    </svg>`;
  }

  function boundedScale(domainMin, domainMax, rangeMin, rangeMax) {
    return (value) => rangeMin + ((value - domainMin) / (domainMax - domainMin)) * (rangeMax - rangeMin);
  }

  function gridLine(x1, y1, x2, y2, opacity = 0.25) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${COLORS.grid}" opacity="${opacity}" vector-effect="non-scaling-stroke"/>`;
  }

  function axisLabel(x, y, value, anchor = 'middle') {
    return `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${COLORS.ink}" font-size="15" font-family="inherit">${value}</text>`;
  }

  function axes(x, y, xTicks, yTicks, xTitle, yTitle, formatY = number) {
    const { left, top, right, bottom } = frame;
    const vertical = xTicks.map((tick) => (
      `${gridLine(x(tick), top, x(tick), bottom)}${axisLabel(x(tick), bottom + 23, number(tick))}`
    ));
    const horizontal = yTicks.map((tick) => (
      `${gridLine(left, y(tick), right, y(tick))}${axisLabel(left - 11, y(tick) + 5, formatY(tick), 'end')}`
    ));
    return `${vertical.join('')}${horizontal.join('')}
      ${gridLine(left, bottom, right, bottom, 0.8)}${gridLine(left, bottom, left, top, 0.8)}
      ${axisLabel(right, 296, xTitle, 'end')}${axisLabel(left, 15, yTitle, 'start')}`;
  }

  function wireSliders(root, update) {
    const sliders = [...root.querySelectorAll('input[type="range"]')];
    const render = () => {
      const values = Object.fromEntries(sliders.map((input) => {
        const value = Number(input.value);
        root.querySelector(`[data-value="${input.name}"]`).textContent = number(value);
        input.setAttribute('aria-valuetext', number(value));
        return [input.name, value];
      }));
      update(values);
    };
    for (const input of sliders) input.addEventListener('input', render);
    root.querySelector('[data-lab-reset]').addEventListener('click', () => {
      for (const input of sliders) input.value = input.defaultValue;
      render();
    });
    render();
  }

  const RESET_BUTTON = '<button class="lab-reset" type="button" data-lab-reset>Đặt lại</button>';
  const chartTarget = '<div data-lab-chart></div>';
  const regressionPoints = [[1, 3], [2, 4], [3, 5], [4, 8], [5, 8], [6, 10], [7, 12], [8, 14]];

  function renderRegression(root) {
    root.innerHTML = `<p class="lab-guide">Mô hình dự đoán điểm bài kiểm tra từ số giờ ôn tập trên 8 điểm dữ liệu giả lập. Hãy kéo hai thanh và thử đưa MSE xuống dưới 0,5.</p>
      <div class="lab-layout">
        <div class="lab-controls">
          ${slider('slope', 'Độ dốc a', 0, 3, 0.05, 0.75)}
          ${slider('intercept', 'Hệ số chặn b', -2, 5, 0.05, 0.5)}
          <div class="lab-metrics" aria-live="polite">${metric('Sai số bình phương trung bình (MSE)', 'mse')}${metric('Phương trình dự đoán', 'equation')}</div>
          ${RESET_BUTTON}
        </div>
        <div class="lab-visual">
          ${chartTarget}
          ${legend([['Điểm thực tế', COLORS.teal], ['Đường dự đoán', COLORS.violet], ['Sai số từng điểm', COLORS.amber]])}
        </div>
      </div>
      ${question('Nếu tăng a và giữ nguyên b, điểm nào thay đổi dự đoán nhiều nhất?', 'Điểm có 8 giờ ôn tập. Khi a tăng thêm 0,1, dự đoán của điểm đó tăng 0,8. Với điểm 1 giờ, dự đoán tăng 0,1.')}`;

    const chartElement = root.querySelector('[data-lab-chart]');
    const mseElement = root.querySelector('[data-metric="mse"]');
    const equationElement = root.querySelector('[data-metric="equation"]');
    const x = boundedScale(0, 8, frame.left, frame.right);
    const y = boundedScale(-2, 29, frame.bottom, frame.top);
    const grid = axes(x, y, [0, 1, 2, 3, 4, 5, 6, 7, 8], [0, 5, 10, 15, 20, 25], 'Giờ ôn tập', 'Điểm (thang 30)');

    wireSliders(root, ({ slope, intercept }) => {
      const predict = (hours) => slope * hours + intercept;
      const squaredError = regressionPoints.reduce((sum, [hours, score]) => sum + (score - predict(hours)) ** 2, 0);
      const mse = number(squaredError / regressionPoints.length);
      const residuals = regressionPoints.map(([hours, score]) => (
        `<line x1="${x(hours)}" x2="${x(hours)}" y1="${y(score)}" y2="${y(predict(hours))}" stroke="${COLORS.amber}" stroke-dasharray="4 3" stroke-width="2"/>`
      )).join('');
      const points = regressionPoints.map(([hours, score]) => (
        `<circle cx="${x(hours)}" cy="${y(score)}" r="5.5" fill="${COLORS.teal}"><title>${hours} giờ, ${score} điểm</title></circle>`
      )).join('');
      const predictionLine = `<line x1="${x(0)}" x2="${x(8)}" y1="${y(predict(0))}" y2="${y(predict(8))}" stroke="${COLORS.violet}" stroke-width="3"/>`;
      const sign = intercept < 0 ? '−' : '+';
      mseElement.textContent = mse;
      equationElement.textContent = `ŷ = ${number(slope)}x ${sign} ${number(Math.abs(intercept))}`;
      chartElement.innerHTML = chart(`Hồi quy tuyến tính với 8 điểm dữ liệu và MSE bằng ${mse}.`, 'Đường hồi quy tuyến tính', `${grid}${residuals}${predictionLine}${points}`);
    });
  }

  const classificationExamples = [
    [0.10, false], [0.19, false], [0.26, true], [0.33, false],
    [0.41, true], [0.46, false], [0.55, false], [0.59, true],
    [0.65, true], [0.73, false], [0.80, true], [0.92, true],
  ];

  function renderThreshold(root) {
    root.innerHTML = `<p class="lab-guide">Mỗi chấm là một email giả lập. Mô hình gắn nhãn “thư rác” khi điểm dự đoán lớn hơn hoặc bằng ngưỡng. Hãy thử ngưỡng 0,5 và 0,8 để so sánh.</p>
      <div class="lab-layout">
        <div class="lab-controls">
          ${slider('threshold', 'Ngưỡng dự đoán thư rác', 0, 1, 0.01, 0.5)}
          <div class="lab-metrics" aria-live="polite">
            ${metric('Precision', 'precision')}${metric('Recall', 'recall')}
          </div>
          <p class="lab-guide">Precision là tỉ lệ thư rác thật trong số thư được gắn nhãn rác. Recall là tỉ lệ thư rác thật mà mô hình phát hiện được. Dấu “—” xuất hiện khi tỉ lệ có mẫu số bằng 0.</p>
          ${RESET_BUTTON}
        </div>
        <div class="lab-visual">
          ${chartTarget}
          <table class="lab-matrix">
            <caption>Ma trận nhầm lẫn</caption>
            <thead><tr><th scope="col">Nhãn thật</th><th scope="col">Dự đoán rác</th><th scope="col">Dự đoán thường</th></tr></thead>
            <tbody>
              <tr><th scope="row">Thư rác</th><td data-cell="tp"></td><td data-cell="fn"></td></tr>
              <tr><th scope="row">Thư thường</th><td data-cell="fp"></td><td data-cell="tn"></td></tr>
            </tbody>
          </table>
        </div>
      </div>
      ${question('Ở ngưỡng 0,8, vì sao precision có thể đạt 100% trong khi recall chỉ đạt khoảng 33%?', 'Mô hình chỉ gắn nhãn rác cho 2 email và cả 2 đều là thư rác thật. Nó tìm được 2 trong 6 thư rác nên bỏ sót 4 thư.')}`;

    const chartElement = root.querySelector('[data-lab-chart]');
    const precisionElement = root.querySelector('[data-metric="precision"]');
    const recallElement = root.querySelector('[data-metric="recall"]');
    const matrix = Object.fromEntries([...root.querySelectorAll('[data-cell]')].map((cell) => [cell.dataset.cell, cell]));
    const x = boundedScale(0, 1, 126, frame.right);
    const ticks = [0, 0.2, 0.4, 0.6, 0.8, 1].map((tick) => (
      `${gridLine(x(tick), 34, x(tick), 142)}${axisLabel(x(tick), 166, number(tick))}`
    )).join('');
    const rows = `${gridLine(126, 70, frame.right, 70, 0.7)}${gridLine(126, 119, frame.right, 119, 0.7)}
      ${axisLabel(113, 75, 'Thư rác', 'end')}${axisLabel(113, 124, 'Thư thường', 'end')}`;
    const points = classificationExamples.map(([score, actual]) => (
      `<circle cx="${x(score)}" cy="${actual ? 70 : 119}" r="6.5" fill="${actual ? COLORS.violet : COLORS.teal}"><title>${actual ? 'Thư rác' : 'Thư thường'}, điểm ${number(score)}</title></circle>`
    )).join('');

    wireSliders(root, ({ threshold }) => {
      const counts = { tp: 0, fn: 0, fp: 0, tn: 0 };
      for (const [score, actual] of classificationExamples) {
        const predicted = score >= threshold;
        if (actual) counts[predicted ? 'tp' : 'fn'] += 1;
        else counts[predicted ? 'fp' : 'tn'] += 1;
      }
      const predictedPositive = counts.tp + counts.fp;
      const actualPositive = counts.tp + counts.fn;
      precisionElement.textContent = percent(predictedPositive ? counts.tp / predictedPositive : null);
      recallElement.textContent = percent(actualPositive ? counts.tp / actualPositive : null);
      for (const [key, count] of Object.entries(counts)) matrix[key].textContent = String(count);
      chartElement.innerHTML = `<svg class="lab-chart" role="img" aria-label="Điểm dự đoán của 12 email, ngưỡng ${number(threshold)}. Các email từ ngưỡng trở lên được gắn nhãn rác." viewBox="0 0 590 180" style="display:block;width:100%;height:auto">
        <title>Điểm dự đoán và ngưỡng phân loại</title>
        <rect x="${x(threshold)}" y="35" width="${frame.right - x(threshold)}" height="107" fill="${COLORS.amber}" opacity="0.09"/>
        ${ticks}${rows}
        <line x1="${x(threshold)}" x2="${x(threshold)}" y1="30" y2="143" stroke="${COLORS.amber}" stroke-width="2.5" stroke-dasharray="5 4"/>
        ${axisLabel(Math.max(140, Math.min(534, x(threshold))), 21, 'Ngưỡng')}
        ${points}
      </svg>`;
    });
  }

  function renderGradient(root) {
    root.innerHTML = `<p class="lab-guide">Giả sử hàm mất mát L(w) = (w − 3)² và trọng số ban đầu w = 0. Mỗi bước cập nhật w theo công thức w mới = w − η × 2(w − 3). Hãy thử η bằng 0,1, 0,5, 0,9 và 1,1.</p>
      <div class="lab-layout">
        <div class="lab-controls">
          ${slider('rate', 'Tốc độ học η', 0.05, 1.2, 0.05, 0.1)}
          ${slider('steps', 'Số bước cập nhật', 1, 20, 1, 10)}
          <div class="lab-metrics" aria-live="polite">
            ${metric('Trọng số cuối', 'weight')}${metric('Loss cuối', 'loss')}
          </div>
          ${RESET_BUTTON}
        </div>
        <div class="lab-visual">
          ${chartTarget}
          <p class="lab-guide" data-gradient-note></p>
        </div>
      </div>
      ${question('Vì sao η = 0,9 làm trọng số dao động mà loss vẫn giảm?', 'Khoảng cách có dấu đến nghiệm được nhân với 1 − 2η = −0,8 sau mỗi bước. Dấu đổi sau mỗi lần cập nhật, còn độ lớn giảm. Với η = 1,1, độ lớn của hệ số là 1,2 nên khoảng cách tăng dần.')}`;

    const chartElement = root.querySelector('[data-lab-chart]');
    const weightElement = root.querySelector('[data-metric="weight"]');
    const lossElement = root.querySelector('[data-metric="loss"]');
    const note = root.querySelector('[data-gradient-note]');

    wireSliders(root, ({ rate, steps }) => {
      let weight = 0;
      const losses = [9];
      for (let step = 1; step <= steps; step += 1) {
        weight -= rate * 2 * (weight - 3);
        losses.push((weight - 3) ** 2);
      }
      const loss = losses[steps];
      const upper = Math.ceil(Math.max(...losses) / 3) * 3;
      const x = boundedScale(0, steps, frame.left, frame.right);
      const y = boundedScale(0, upper, frame.bottom, frame.top);
      const xTicks = Array.from({ length: Math.min(steps, 5) + 1 }, (_, index) => (
        Math.round(index * steps / Math.min(steps, 5))
      ));
      const yTicks = [0, upper / 3, upper * 2 / 3, upper];
      const grid = axes(x, y, xTicks, yTicks, 'Bước cập nhật', 'Loss', formatLargeNumber.format);
      const path = losses.map((value, index) => `${x(index)},${y(value)}`).join(' ');
      const points = losses.map((value, index) => (
        `<circle cx="${x(index)}" cy="${y(value)}" r="${index === steps ? 5.5 : 3}" fill="${COLORS.violet}"><title>Bước ${index}, loss ${number(value)}</title></circle>`
      )).join('');
      weightElement.textContent = number(weight);
      const smallLoss = loss > 0 && loss < 0.001;
      lossElement.textContent = smallLoss ? '< 0,001' : number(loss);
      if (rate > 1) note.textContent = 'Loss tăng dần vì mỗi bước đưa trọng số ra xa nghiệm hơn. Trục tung tự đổi thang theo dữ liệu.';
      else if (rate === 1) note.textContent = 'Trọng số nhảy qua lại cách đều nghiệm nên loss giữ nguyên.';
      else if (rate > 0.5) note.textContent = 'Trọng số nhảy qua hai phía của nghiệm nhưng ngày càng đến gần 3.';
      else if (rate === 0.5) note.textContent = 'Mô hình đạt nghiệm w = 3 sau bước đầu tiên và giữ loss ở 0.';
      else note.textContent = 'Loss giảm vì mỗi bước đưa trọng số đến gần 3.';
      const accessibleLoss = smallLoss ? 'ít hơn 0,001' : lossElement.textContent;
      chartElement.innerHTML = chart(`Loss qua ${steps} bước, từ 9 đến ${accessibleLoss}.`, 'Loss theo bước cập nhật', `${grid}<polyline fill="none" stroke="${COLORS.violet}" stroke-width="3" points="${path}"/>${points}`);
    });
  }

  const renderers = {
    regression: renderRegression,
    threshold: renderThreshold,
    gradient: renderGradient,
  };

  window.renderAILab = (id, root) => {
    if (Object.hasOwn(renderers, id)) renderers[id](root);
  };
})();
