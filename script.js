(() => {
  'use strict';

  const STORAGE_KEY = 'pricing_module_v2_state';

  // 6 ситуаційних бізнес-задач (по 1 балу)
  const CASES_DATA = [
    {
      id: 'case-1',
      code: 'Задача 1',
      title: 'Торгова націнка на питну воду',
      text: 'Магазин закупив питну воду у постачальника за ціною 25 грн за пляшку, а встановив роздрібну ціну 30 грн. Обчисліть торгову націнку у відсотках (%) від закупівельної ціни.',
      unit: '%',
      answer: 20,
      tolerance: 0.01,
      explanation: 'Націнка у гривнях: 30 − 25 = 5 грн. У відсотках: (5 ÷ 25) × 100% = 20%.'
    },
    {
      id: 'case-2',
      code: 'Задача 2',
      title: 'Розрахунок роздрібної ціни за відсотком націнки',
      text: 'Закупівельна ціна плитки шоколаду становить 20 грн. Магазин встановлює торгову націнку 25%. Якою буде роздрібна ціна шоколаду для покупця (у грн)?',
      unit: 'грн',
      answer: 25,
      tolerance: 0.01,
      explanation: '20 грн + 25% від 20 грн = 20 + (20 × 0,25) = 20 + 5 = 25 грн.'
    },
    {
      id: 'case-3',
      code: 'Задача 3',
      title: 'Прибуток від партії шкільних зошитів',
      text: 'Канцелярський магазин закупив 300 зошитів по 18 грн і продав усі по 27 грн. Постійні витрати відділу на оренду та роботу каси за цей період склали 900 грн. Обчисліть чистий прибуток магазину (у грн).',
      unit: 'грн',
      answer: 1800,
      tolerance: 0.01,
      explanation: 'Виручка: 27 × 300 = 8 100 грн. Витрати: (18 × 300) + 900 = 6 300 грн. Прибуток: 8 100 − 6 300 = 1 800 грн.'
    },
    {
      id: 'case-4',
      code: 'Задача 4',
      title: 'Виручка та націнка на комп’ютерні миші',
      text: 'Магазин електроніки закупив комп’ютерні миші по 250 грн за штуку та продає їх по 350 грн. За тиждень було продано 40 мишей. Яку загальну виручку (TR) отримав магазин від продажу цієї партії (у грн)?',
      unit: 'грн',
      answer: 14000,
      tolerance: 0.01,
      explanation: 'Виручка = Роздрібна ціна × Кількість = 350 × 40 = 14 000 грн.'
    },
    {
      id: 'case-5',
      code: 'Задача 5',
      title: 'Ланцюг від собівартості виробника до роздрібної ціни',
      text: 'Собівартість виготовлення рюкзака на фабриці становить 400 грн. Фабрика закладає свій прибуток 100 грн і продає рюкзак магазину (доставка відсутня). Магазин додає торгову націнку 30%. Якою буде роздрібна ціна рюкзака (у грн)?',
      unit: 'грн',
      answer: 650,
      tolerance: 0.01,
      explanation: 'Ціна виробника (і закупівельна для магазину): 400 + 100 = 500 грн. Роздрібна ціна: 500 × 1,30 = 650 грн.'
    },
    {
      id: 'case-6',
      code: 'Задача 6',
      title: 'Точка беззбитковості мінікав’ярні',
      text: 'Постійні витрати точки з продажу кави становлять 2 400 грн на день. Закупівельна собівартість інгредієнтів однієї порції — 15 грн, а роздрібна ціна — 45 грн. Скільки порцій кави потрібно продати за день, щоб вийти в нуль (точка беззбитковості)?',
      unit: 'порцій',
      answer: 80,
      tolerance: 0.01,
      explanation: 'Маржинальний дохід з 1 порції: 45 − 15 = 30 грн. Точка беззбитковості: 2 400 ÷ 30 = 80 порцій.'
    }
  ];

  // 5 тестових питань (по 1 балу)
  const QUIZ_DATA = [
    {
      id: 'quiz-1',
      code: 'Тест 1',
      question: 'Яка економічна категорія відображає грошове вираження всіх витрат підприємства на виготовлення одиниці продукції (сировина, зарплата робітників, електроенергія)?',
      options: [
        'Роздрібна ціна',
        'Собівартість продукції',
        'Торгова націнка',
        'Валова виручка'
      ],
      correctIndex: 1,
      explanation: 'Собівартість — це сума всіх витрат на виробництво та реалізацію продукції.'
    },
    {
      id: 'quiz-2',
      code: 'Тест 2',
      question: 'Чим відрізняється виручка підприємства від його чистого прибутку?',
      options: [
        'Виручка — це кошти лише від оптових продажів, а прибуток — від роздрібних',
        'Виручка та прибуток є однаковими поняттями',
        'Виручка — це вся сума грошей від продажу товарів, а прибуток — різниця між виручкою та загальними витратами',
        'Прибуток завжди більший за виручку на величину торгової націнки'
      ],
      correctIndex: 2,
      explanation: 'Прибуток = Виручка − Загальні витрати.'
    },
    {
      id: 'quiz-3',
      code: 'Тест 3',
      question: 'Як зміниться відсоток торгової націнки, якщо закупівельна ціна товару зросла з 20 грн до 25 грн, а роздрібна ціна залишилася 30 грн?',
      options: [
        'Зменшиться з 50% до 20%',
        'Збільшиться з 20% до 50%',
        'Не зміниться, бо роздрібна ціна не змінилася',
        'Зменшиться з 25% до 20%'
      ],
      correctIndex: 0,
      explanation: 'Було: (30 − 20) ÷ 20 = 50%. Стало: (30 − 25) ÷ 25 = 20%.'
    },
    {
      id: 'quiz-4',
      code: 'Тест 4',
      question: 'Які витрати торговельного магазину належать до постійних?',
      options: [
        'Оплата закупівлі партії шоколаду у постачальника',
        'Вартість пакувальних пакетів на кожну покупку',
        'Щомісячна орендна плата за приміщення магазину',
        'Комісія банку за кожну транзакцію по терміналу'
      ],
      correctIndex: 2,
      explanation: 'Орендна плата не залежить від кількості проданих одиниць товару за місяць.'
    },
    {
      id: 'quiz-5',
      code: 'Тест 5',
      question: 'Який фінансовий результат отримає підприємець, якщо виручка за місяць склала 42 000 грн, а загальні витрати — 45 500 грн?',
      options: [
        'Прибуток 3 500 грн',
        'Збиток 3 500 грн',
        'Нульовий результат (точка беззбитковості)',
        'Прибуток 87 500 грн'
      ],
      correctIndex: 1,
      explanation: '42 000 − 45 500 = −3 500 грн, тобто бізнес зазнав збитку 3 500 грн.'
    }
  ];

  const TOTAL_TASKS = CASES_DATA.length + QUIZ_DATA.length; // 11 балів сирих -> переведення у 12-бальну шкалу

  function createDefaultState() {
    const tasks = {};
    [...CASES_DATA, ...QUIZ_DATA].forEach(item => {
      tasks[item.id] = {
        solved: false,
        attempts: 0,
        errors: 0,
        lastValue: null
      };
    });

    return {
      studentName: '',
      studentClass: '',
      registered: false,
      elapsedSeconds: 0,
      activeTab: 'theory',
      tasks
    };
  }

  let state = loadState();
  let timerInterval = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const base = createDefaultState();
      return {
        ...base,
        ...parsed,
        tasks: {
          ...base.tasks,
          ...(parsed.tasks || {})
        }
      };
    } catch (e) {
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ігноруємо помилку квоти у приватному режимі
    }
  }

  // Переведення набраних балів (0..11) у 12-бальну шкалу (1..12)
  function computeGrade12(correctCount) {
    if (correctCount <= 0) return 1;
    // 11 балів -> 12; 10 -> 11; 9 -> 10; 8 -> 9; 7 -> 8; 6 -> 7; 5 -> 6; 4 -> 5; 3 -> 4; 2 -> 3; 1 -> 2
    return Math.min(12, Math.max(1, correctCount + 1));
  }

  function getStats() {
    let casesCorrect = 0;
    let quizCorrect = 0;
    let totalAttempts = 0;
    let totalErrors = 0;

    CASES_DATA.forEach(c => {
      const t = state.tasks[c.id];
      if (t.solved) casesCorrect += 1;
      totalAttempts += t.attempts;
      totalErrors += t.errors;
    });

    QUIZ_DATA.forEach(q => {
      const t = state.tasks[q.id];
      if (t.solved) quizCorrect += 1;
      totalAttempts += t.attempts;
      totalErrors += t.errors;
    });

    const totalCorrect = casesCorrect + quizCorrect;
    const grade12 = computeGrade12(totalCorrect);
    const percent = Math.round((totalCorrect / TOTAL_TASKS) * 100);

    return {
      casesCorrect,
      quizCorrect,
      totalCorrect,
      totalAttempts,
      totalErrors,
      grade12,
      percent
    };
  }

  function formatTime(sec) {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      if (!state.registered) return;
      state.elapsedSeconds += 1;
      document.getElementById('hud-timer').textContent = formatTime(state.elapsedSeconds);
      document.getElementById('rep-time').textContent = formatTime(state.elapsedSeconds);
      if (state.elapsedSeconds % 5 === 0) {
        saveState();
      }
    }, 1000);
  }

  // Реєстрація учня
  function initRegistration() {
    const overlay = document.getElementById('registration-overlay');
    const form = document.getElementById('registration-form');
    const nameInput = document.getElementById('student-name');
    const classInput = document.getElementById('student-class');
    const nameErr = document.getElementById('name-error');
    const classErr = document.getElementById('class-error');

    if (state.registered && state.studentName && state.studentClass) {
      overlay.hidden = true;
      startTimer();
    } else {
      overlay.hidden = false;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameVal = nameInput.value.trim();
      const classVal = classInput.value.trim();
      let valid = true;

      nameErr.textContent = '';
      classErr.textContent = '';

      if (nameVal.length < 3) {
        nameErr.textContent = 'Введіть коректне прізвище та ім’я (мінімум 3 символи).';
        valid = false;
      }
      if (classVal.length < 1) {
        classErr.textContent = 'Вкажіть клас (наприклад, 10-А).';
        valid = false;
      }

      if (!valid) return;

      state.studentName = nameVal;
      state.studentClass = classVal;
      state.registered = true;
      saveState();

      overlay.hidden = true;
      updateAllUI();
      startTimer();
    });
  }

  // Навігація по вкладках
  function switchTab(tabId) {
    state.activeTab = tabId;
    saveState();

    document.querySelectorAll('.nav-tab').forEach(btn => {
      const isMatch = btn.dataset.tab === tabId;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    document.querySelectorAll('.tab-panel').forEach(panel => {
      panel.hidden = panel.id !== `tab-${tabId}`;
    });

    if (tabId === 'report') {
      renderReport();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function initNavigation() {
    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.querySelectorAll('[data-goto-tab]').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.gotoTab));
    });
  }

  // ==================== СИМУЛЯТОРИ ====================
  function initSimulators() {
    const costIn = document.getElementById('sim1-cost');
    const prodProfitIn = document.getElementById('sim1-prod-profit');
    const logIn = document.getElementById('sim1-logistics');
    const markupPctIn = document.getElementById('sim1-markup-pct');
    const sim1Warn = document.getElementById('sim1-warning');

    function recalcSim1() {
      const cost = parseFloat(costIn.value);
      const prodProfit = parseFloat(prodProfitIn.value);
      const logistics = parseFloat(logIn.value);
      const markupPct = parseFloat(markupPctIn.value);

      if ([cost, prodProfit, logistics, markupPct].some(v => isNaN(v) || v < 0)) {
        sim1Warn.hidden = false;
        sim1Warn.textContent = 'Увага: усі вхідні параметри повинні бути невід’ємними числами (≥ 0).';
        return;
      }
      sim1Warn.hidden = true;

      const prodPrice = cost + prodProfit;
      const buyPrice = prodPrice + logistics;
      const markupUah = buyPrice * (markupPct / 100);
      const retailPrice = buyPrice + markupUah;

      document.getElementById('sim1-out-prod-price').textContent = `${prodPrice.toFixed(2)} грн`;
      document.getElementById('sim1-out-buy-price').textContent = `${buyPrice.toFixed(2)} грн`;
      document.getElementById('sim1-out-markup-uah').textContent = `${markupUah.toFixed(2)} грн`;
      document.getElementById('sim1-out-retail-price').textContent = `${retailPrice.toFixed(2)} грн`;

      if (retailPrice > 0) {
        const pCost = (cost / retailPrice) * 100;
        const pProd = (prodProfit / retailPrice) * 100;
        const pLog = (logistics / retailPrice) * 100;
        const pMarkup = (markupUah / retailPrice) * 100;

        document.getElementById('bar-cost').style.width = `${pCost}%`;
        document.getElementById('bar-prod').style.width = `${pProd}%`;
        document.getElementById('bar-log').style.width = `${pLog}%`;
        document.getElementById('bar-markup').style.width = `${pMarkup}%`;

        document.getElementById('lbl-pct-cost').textContent = `${Math.round(pCost)}%`;
        document.getElementById('lbl-pct-prod').textContent = `${Math.round(pProd)}%`;
        document.getElementById('lbl-pct-log').textContent = `${Math.round(pLog)}%`;
        document.getElementById('lbl-pct-markup').textContent = `${Math.round(pMarkup)}%`;
      } else {
        ['bar-cost', 'bar-prod', 'bar-log', 'bar-markup'].forEach(id => {
          document.getElementById(id).style.width = '0%';
        });
        ['lbl-pct-cost', 'lbl-pct-prod', 'lbl-pct-log', 'lbl-pct-markup'].forEach(id => {
          document.getElementById(id).textContent = '0%';
        });
      }
    }

    [costIn, prodProfitIn, logIn, markupPctIn].forEach(el => {
      el.addEventListener('input', recalcSim1);
    });

    const presets = {
      water: { cost: 18, prodProfit: 7, logistics: 0, markupPct: 20 },       // 25 / 30 грн
      choco: { cost: 14, prodProfit: 6, logistics: 0, markupPct: 25 },       // 20 / 25 грн
      notebook: { cost: 12, prodProfit: 6, logistics: 0, markupPct: 50 },    // 18 / 27 грн
      mouse: { cost: 180, prodProfit: 70, logistics: 0, markupPct: 40 }      // 250 / 350 грн
    };

    document.querySelectorAll('[data-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = presets[btn.dataset.preset];
        if (!p) return;
        costIn.value = p.cost;
        prodProfitIn.value = p.prodProfit;
        logIn.value = p.logistics;
        markupPctIn.value = p.markupPct;
        recalcSim1();
      });
    });

    // Симулятор 2
    const buyIn = document.getElementById('sim2-buy-price');
    const retailIn = document.getElementById('sim2-retail-price');
    const qtyIn = document.getElementById('sim2-qty');
    const fixedIn = document.getElementById('sim2-fixed-costs');
    const sim2Warn = document.getElementById('sim2-warning');

    function recalcSim2() {
      const buy = parseFloat(buyIn.value);
      const retail = parseFloat(retailIn.value);
      const qty = parseFloat(qtyIn.value);
      const fixed = parseFloat(fixedIn.value);

      if ([buy, retail, qty, fixed].some(v => isNaN(v) || v < 0)) {
        sim2Warn.hidden = false;
        sim2Warn.textContent = 'Увага: усі вхідні параметри повинні бути невід’ємними числами (≥ 0).';
        return;
      }

      const unitMargin = retail - buy;
      const markupPct = buy > 0 ? (unitMargin / buy) * 100 : 0;
      const revenue = retail * qty;
      const totalCosts = buy * qty + fixed;
      const profit = revenue - totalCosts;

      if (unitMargin <= 0) {
        sim2Warn.hidden = false;
        sim2Warn.textContent = 'Увага: роздрібна ціна менша або дорівнює закупівельній — кожен продаж не покриває навіть собівартість закупівлі!';
      } else {
        sim2Warn.hidden = true;
      }

      document.getElementById('sim2-out-unit-margin').textContent =
        `${unitMargin.toFixed(2)} грн (${markupPct.toFixed(1)}%)`;
      document.getElementById('sim2-out-revenue').textContent = `${revenue.toFixed(2)} грн`;
      document.getElementById('sim2-out-costs').textContent = `${totalCosts.toFixed(2)} грн`;

      const profitBox = document.getElementById('sim2-profit-box');
      const profitOut = document.getElementById('sim2-out-profit');
      if (profit >= 0) {
        profitBox.classList.remove('res-box-loss');
        profitBox.classList.add('res-box-highlight');
        profitOut.textContent = `+${profit.toFixed(2)} грн (прибуток)`;
      } else {
        profitBox.classList.remove('res-box-highlight');
        profitBox.classList.add('res-box-loss');
        profitOut.textContent = `${profit.toFixed(2)} грн (збиток)`;
      }

      const bepEl = document.getElementById('sim2-out-bep');
      const bepBar = document.getElementById('sim2-bep-bar');
      if (unitMargin > 0) {
        const bepUnits = Math.ceil(fixed / unitMargin);
        bepEl.textContent = `${bepUnits} шт.`;
        const ratio = bepUnits > 0 ? Math.min(100, Math.round((qty / bepUnits) * 100)) : 100;
        bepBar.style.width = `${ratio}%`;
      } else {
        bepEl.textContent = 'Недосяжна (націнка ≤ 0)';
        bepBar.style.width = '0%';
      }
    }

    [buyIn, retailIn, qtyIn, fixedIn].forEach(el => {
      el.addEventListener('input', recalcSim2);
    });

    document.getElementById('sim2-sync-btn').addEventListener('click', () => {
      const cost = parseFloat(costIn.value) || 0;
      const prodProfit = parseFloat(prodProfitIn.value) || 0;
      const logistics = parseFloat(logIn.value) || 0;
      const markupPct = parseFloat(markupPctIn.value) || 0;

      const buy = cost + prodProfit + logistics;
      const retail = buy * (1 + markupPct / 100);

      buyIn.value = buy.toFixed(2);
      retailIn.value = retail.toFixed(2);
      recalcSim2();
    });

    recalcSim1();
    recalcSim2();
  }

  // ==================== РЕНДЕР СИТУАЦІЙНИХ ЗАДАЧ ====================
  function renderCases() {
    const container = document.getElementById('cases-container');
    container.innerHTML = '';

    CASES_DATA.forEach(item => {
      const taskState = state.tasks[item.id];
      const card = document.createElement('article');
      card.className = `task-card ${taskState.solved ? 'solved' : ''}`;
      card.id = `card-${item.id}`;

      card.innerHTML = `
        <div class="task-top">
          <span class="task-badge">${item.code}: ${item.title}</span>
          <span class="task-status" id="status-${item.id}">
            ${taskState.solved ? '✓ Зараховано (1 бал)' : `Спроб: ${taskState.attempts} | Помилок: ${taskState.errors}`}
          </span>
        </div>
        <p class="task-text">${item.text}</p>
        <div class="task-answer-row">
          <input
            type="number"
            step="any"
            id="input-${item.id}"
            placeholder="Введіть відповідь"
            value="${taskState.lastValue !== null ? taskState.lastValue : ''}"
            ${taskState.solved ? 'disabled' : ''}
            aria-label="Відповідь для ${item.code}"
          >
          <span class="unit-label">${item.unit}</span>
          <button
            type="button"
            class="btn btn-primary"
            id="btn-${item.id}"
            ${taskState.solved ? 'disabled' : ''}
          >
            ${taskState.solved ? 'Відповідь зараховано' : 'Перевірити задачу'}
          </button>
        </div>
        <div class="feedback-msg ${taskState.solved ? 'feedback-ok' : ''}" id="fb-${item.id}" ${taskState.solved ? '' : 'hidden'}>
          ${taskState.solved ? `Правильно! ${item.explanation}` : ''}
        </div>
      `;

      container.appendChild(card);

      const btn = card.querySelector(`#btn-${item.id}`);
      const input = card.querySelector(`#input-${item.id}`);
      const fb = card.querySelector(`#fb-${item.id}`);
      const statusEl = card.querySelector(`#status-${item.id}`);

      btn.addEventListener('click', () => {
        // Захист від повторного нарахування балів
        if (state.tasks[item.id].solved) {
          return;
        }

        const rawVal = input.value.trim().replace(',', '.');
        const numVal = parseFloat(rawVal);

        if (rawVal === '' || isNaN(numVal)) {
          fb.hidden = false;
          fb.className = 'feedback-msg feedback-err';
          fb.textContent = 'Введіть числове значення перед перевіркою.';
          return;
        }

        state.tasks[item.id].attempts += 1;
        state.tasks[item.id].lastValue = numVal;

        const isCorrect = Math.abs(numVal - item.answer) <= item.tolerance;

        if (isCorrect) {
          state.tasks[item.id].solved = true;
          card.classList.add('solved');
          input.disabled = true;
          btn.disabled = true;
          btn.textContent = 'Відповідь зараховано';
          statusEl.textContent = '✓ Зараховано (1 бал)';

          fb.hidden = false;
          fb.className = 'feedback-msg feedback-ok';
          fb.textContent = `Правильно! +1 бал. ${item.explanation}`;
        } else {
          state.tasks[item.id].errors += 1;
          statusEl.textContent = `Спроб: ${state.tasks[item.id].attempts} | Помилок: ${state.tasks[item.id].errors}`;

          fb.hidden = false;
          fb.className = 'feedback-msg feedback-err';
          fb.textContent = `Неправильно. Перевірте розрахунки за формулами з розділу «Теорія» та спробуйте ще раз.`;
        }

        saveState();
        updateAllUI();
      });
    });
  }

  // ==================== РЕНДЕР КОНТРОЛЬНОГО ТЕСТУ ====================
  function renderQuiz() {
    const container = document.getElementById('quiz-container');
    container.innerHTML = '';

    QUIZ_DATA.forEach(item => {
      const taskState = state.tasks[item.id];
      const card = document.createElement('article');
      card.className = `task-card ${taskState.solved ? 'solved' : ''}`;

      const optionsHtml = item.options.map((opt, idx) => `
        <label class="quiz-option">
          <input
            type="radio"
            name="radio-${item.id}"
            value="${idx}"
            ${taskState.lastValue === idx ? 'checked' : ''}
            ${taskState.solved ? 'disabled' : ''}
          >
          <span>${opt}</span>
        </label>
      `).join('');

      card.innerHTML = `
        <div class="task-top">
          <span class="task-badge">${item.code}</span>
          <span class="task-status" id="status-${item.id}">
            ${taskState.solved ? '✓ Зараховано (1 бал)' : `Спроб: ${taskState.attempts} | Помилок: ${taskState.errors}`}
          </span>
        </div>
        <p class="task-text"><strong>${item.question}</strong></p>
        <div class="quiz-options">${optionsHtml}</div>
        <button
          type="button"
          class="btn btn-primary"
          id="btn-${item.id}"
          ${taskState.solved ? 'disabled' : ''}
        >
          ${taskState.solved ? 'Відповідь зараховано' : 'Перевірити відповідь'}
        </button>
        <div class="feedback-msg ${taskState.solved ? 'feedback-ok' : ''}" id="fb-${item.id}" ${taskState.solved ? '' : 'hidden'}>
          ${taskState.solved ? `Правильно! ${item.explanation}` : ''}
        </div>
      `;

      container.appendChild(card);

      const btn = card.querySelector(`#btn-${item.id}`);
      const fb = card.querySelector(`#fb-${item.id}`);
      const statusEl = card.querySelector(`#status-${item.id}`);

      btn.addEventListener('click', () => {
        if (state.tasks[item.id].solved) {
          return;
        }

        const selected = card.querySelector(`input[name="radio-${item.id}"]:checked`);
        if (!selected) {
          fb.hidden = false;
          fb.className = 'feedback-msg feedback-err';
          fb.textContent = 'Оберіть один із варіантів відповіді перед перевіркою.';
          return;
        }

        const chosenIdx = parseInt(selected.value, 10);
        state.tasks[item.id].attempts += 1;
        state.tasks[item.id].lastValue = chosenIdx;

        if (chosenIdx === item.correctIndex) {
          state.tasks[item.id].solved = true;
          card.classList.add('solved');
          card.querySelectorAll('input[type="radio"]').forEach(r => { r.disabled = true; });
          btn.disabled = true;
          btn.textContent = 'Відповідь зараховано';
          statusEl.textContent = '✓ Зараховано (1 бал)';

          fb.hidden = false;
          fb.className = 'feedback-msg feedback-ok';
          fb.textContent = `Правильно! +1 бал. ${item.explanation}`;
        } else {
          state.tasks[item.id].errors += 1;
          statusEl.textContent = `Спроб: ${state.tasks[item.id].attempts} | Помилок: ${state.tasks[item.id].errors}`;

          fb.hidden = false;
          fb.className = 'feedback-msg feedback-err';
          fb.textContent = 'Відповідь неправильна. Проаналізуйте визначення та спробуйте інший варіант.';
        }

        saveState();
        updateAllUI();
      });
    });
  }

  // ==================== ПІДСУМКОВИЙ ЗВІТ (ЛИШЕ СТАТИСТИКА БЕЗ УМОВ ЗАВДАНЬ) ====================
  function renderReport() {
    const stats = getStats();
    const today = new Date().toLocaleDateString('uk-UA');

    document.getElementById('rep-student').textContent = state.studentName || '—';
    document.getElementById('rep-class').textContent = state.studentClass || '—';
    document.getElementById('rep-date').textContent = today;
    document.getElementById('rep-time').textContent = formatTime(state.elapsedSeconds);
    document.getElementById('rep-grade').textContent = `${stats.grade12} / 12`;

    document.getElementById('rep-cases-score').textContent = `${stats.casesCorrect} з ${CASES_DATA.length}`;
    document.getElementById('rep-quiz-score').textContent = `${stats.quizCorrect} з ${QUIZ_DATA.length}`;
    document.getElementById('rep-total-correct').textContent = `${stats.totalCorrect} з ${TOTAL_TASKS} (${stats.percent}%)`;
    document.getElementById('rep-attempts-errors').textContent = `${stats.totalAttempts} / ${stats.totalErrors}`;

    const tbody = document.getElementById('rep-table-body');
    tbody.innerHTML = '';

    const allItems = [
      ...CASES_DATA.map(c => ({ id: c.id, code: c.code, block: 'Ситуаційна задача' })),
      ...QUIZ_DATA.map(q => ({ id: q.id, code: q.code, block: 'Контрольний тест' }))
    ];

    allItems.forEach(item => {
      const t = state.tasks[item.id];
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${item.code}</strong></td>
        <td>${item.block}</td>
        <td>${t.solved ? 'Виконано' : 'Не виконано'}</td>
        <td>${t.attempts}</td>
        <td>${t.errors}</td>
        <td>${t.solved ? '1' : '0'}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  function initReportActions() {
    document.getElementById('btn-download-pdf').addEventListener('click', () => {
      renderReport();
      window.print();
    });

    document.getElementById('btn-reset-progress').addEventListener('click', () => {
      const confirmed = window.confirm('Ви дійсно бажаєте скинути весь прогрес, обнулити таймер і почати модуль заново?');
      if (!confirmed) return;

      localStorage.removeItem(STORAGE_KEY);
      state = createDefaultState();
      if (timerInterval) clearInterval(timerInterval);

      document.getElementById('student-name').value = '';
      document.getElementById('student-class').value = '';
      document.getElementById('registration-overlay').hidden = false;

      renderCases();
      renderQuiz();
      switchTab('theory');
      updateAllUI();
    });
  }

  function updateAllUI() {
    const stats = getStats();
    const shortName = state.studentName ? `${state.studentName} (${state.studentClass})` : '—';

    document.getElementById('hud-student').textContent = shortName;
    document.getElementById('hud-timer').textContent = formatTime(state.elapsedSeconds);
    document.getElementById('hud-attempts').textContent = stats.totalAttempts;
    document.getElementById('hud-errors').textContent = stats.totalErrors;
    document.getElementById('hud-completed').textContent = stats.totalCorrect;
    document.getElementById('hud-total').textContent = TOTAL_TASKS;
    document.getElementById('hud-grade').textContent = stats.grade12;

    renderReport();
  }

  // Ініціалізація застосунку
  document.addEventListener('DOMContentLoaded', () => {
    initRegistration();
    initNavigation();
    initSimulators();
    renderCases();
    renderQuiz();
    initReportActions();
    updateAllUI();

    if (state.activeTab && state.activeTab !== 'theory') {
      switchTab(state.activeTab);
    }
  });
})();
