(function (global) {
  'use strict';

  const STORAGE_KEY = 'socialization_test_v1_history';
  const DRAFT_KEY = 'socialization_test_v1_draft';
  const ACCESS_KEY = 'socialization_test_v1_access_174';
  const VALID_ACCESS_CODE = '174';
  const LETTERS = ['A', 'B', 'C', 'D'];

  const state = {
    orderedQuestions: [],
    optionOrders: {},
    currentIndex: 0,
    answers: {},
    autoTimer: null,
    isFinishing: false,
    lastResult: null,
    previousScore: null,
    posterDataUrl: ''
  };

  function $(id) {
    return document.getElementById(id);
  }

  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function saveHistory(result) {
    try {
      const list = loadHistory();
      list.unshift({
        createdAt: result.createdAt,
        totalScore: result.totalScore,
        archetypeTitle: result.archetype.title,
        answers: Object.assign({}, state.answers)
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 10)));
    } catch (e) {}
  }

  function loadDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return null;
      const d = JSON.parse(raw);
      if (!d || !Array.isArray(d.qIds) || !d.answers || typeof d.currentIndex !== 'number') return null;
      const count = Object.keys(d.answers).length;
      if (count === 0 || count >= 24) return null;
      return d;
    } catch (e) {
      return null;
    }
  }

  function saveDraft() {
    try {
      const payload = {
        qIds: state.orderedQuestions.map(q => q.id),
        optionOrders: state.optionOrders,
        answers: state.answers,
        currentIndex: state.currentIndex
      };
      localStorage.setItem(DRAFT_KEY, JSON.stringify(payload));
    } catch (e) {}
  }

  function clearDraft() {
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch (e) {}
  }

  function buildInterleavedQuestions() {
    const { DIMENSIONS, QUESTIONS } = global.SocialTest;
    const buckets = DIMENSIONS.map(d => QUESTIONS.filter(q => q.dim === d.id));
    const result = [];
    const maxLen = Math.max.apply(null, buckets.map(b => b.length));
    for (let round = 0; round < maxLen; round++) {
      for (let b = 0; b < buckets.length; b++) {
        if (buckets[b][round]) result.push(buckets[b][round]);
      }
    }
    return result;
  }

  function shuffleIndices(n) {
    const arr = [];
    for (let i = 0; i < n; i++) arr.push(i);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function switchView(viewId) {
    ['homeView', 'quizView', 'resultView'].forEach(id => {
      $(id).classList.toggle('hidden', id !== viewId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function isUnlocked() {
    try {
      return localStorage.getItem(ACCESS_KEY) === '1';
    } catch (e) {
      return state._memUnlocked === true;
    }
  }

  function markUnlocked() {
    state._memUnlocked = true;
    try {
      localStorage.setItem(ACCESS_KEY, '1');
    } catch (e) {}
  }

  function normalizeAccessCode(val) {
    let s = String(val || '');
    if (typeof s.normalize === 'function') s = s.normalize('NFKC');
    return s.trim();
  }

  function showAccessError(msg) {
    const errEl = $('accessError');
    const ipt = $('accessCodeInput');
    errEl.textContent = msg;
    errEl.classList.remove('hidden');
    ipt.classList.remove('shake');
    void ipt.offsetWidth;
    ipt.classList.add('shake');
    ipt.focus();
  }

  function clearAccessError() {
    $('accessError').classList.add('hidden');
    $('accessError').textContent = '';
  }

  function verifyAccessCode() {
    if (isUnlocked()) return true;
    const raw = normalizeAccessCode($('accessCodeInput').value);
    if (!raw) {
      showAccessError('请先输入访问码再开始评估');
      return false;
    }
    if (raw !== VALID_ACCESS_CODE) {
      showAccessError('访问码不正确，请核对后重新输入');
      return false;
    }
    clearAccessError();
    markUnlocked();
    return true;
  }

  function renderHome() {
    const { DIMENSIONS } = global.SocialTest;
    $('dimPreviewGrid').innerHTML = DIMENSIONS.map(d =>
      '<div class="dim-preview-item">' +
        '<span class="dim-preview-icon">' + d.icon + '</span>' +
        '<div>' +
          '<div class="dim-preview-name">' + d.name + '</div>' +
          '<div class="dim-preview-desc">' + d.desc + '</div>' +
        '</div>' +
      '</div>'
    ).join('');

    const unlocked = isUnlocked();
    $('accessGateBox').classList.toggle('hidden', unlocked);
    $('accessUnlockedPill').classList.toggle('hidden', !unlocked);
    $('startBtn').textContent = unlocked ? '立即开始 24 题场景评估' : '验证并开始 24 题场景评估';
    if (!unlocked) clearAccessError();

    const draft = loadDraft();
    const resumeBtn = $('resumeDraftBtn');
    if (unlocked && draft) {
      const answered = Object.keys(draft.answers).length;
      resumeBtn.classList.remove('hidden');
      resumeBtn.textContent = '继续未完成的答题（已答 ' + answered + ' / 24 题）';
    } else {
      resumeBtn.classList.add('hidden');
    }

    const history = loadHistory();
    const btn = $('viewHistoryBtn');
    if (unlocked && history.length > 0 && history[0].answers) {
      btn.classList.remove('hidden');
      btn.textContent = '查看上次评估报告（' + history[0].totalScore + '分 · ' + history[0].archetypeTitle.split(' · ')[0] + '）';
    } else {
      btn.classList.add('hidden');
    }
  }

  function startNewTest() {
    if (!verifyAccessCode()) return;
    clearTimeout(state.autoTimer);
    state.isFinishing = false;
    clearDraft();
    const history = loadHistory();
    state.previousScore = history.length > 0 ? history[0].totalScore : null;
    state.orderedQuestions = buildInterleavedQuestions();
    state.optionOrders = {};
    state.orderedQuestions.forEach(q => {
      state.optionOrders[q.id] = shuffleIndices(q.options.length);
    });
    state.answers = {};
    state.currentIndex = 0;
    switchView('quizView');
    renderQuestion();
  }

  function resumeDraftTest() {
    if (!verifyAccessCode()) return;
    const draft = loadDraft();
    if (!draft) {
      startNewTest();
      return;
    }
    clearTimeout(state.autoTimer);
    state.isFinishing = false;
    const { QUESTIONS } = global.SocialTest;
    const qMap = {};
    QUESTIONS.forEach(q => { qMap[q.id] = q; });
    const restored = draft.qIds.map(id => qMap[id]).filter(Boolean);
    if (restored.length !== QUESTIONS.length) {
      startNewTest();
      return;
    }
    const history = loadHistory();
    state.previousScore = history.length > 0 ? history[0].totalScore : null;
    state.orderedQuestions = restored;
    state.optionOrders = draft.optionOrders || {};
    state.orderedQuestions.forEach(q => {
      if (!Array.isArray(state.optionOrders[q.id]) || state.optionOrders[q.id].length !== q.options.length) {
        state.optionOrders[q.id] = shuffleIndices(q.options.length);
      }
    });
    state.answers = draft.answers || {};
    state.currentIndex = Math.min(Math.max(0, draft.currentIndex), restored.length - 1);
    switchView('quizView');
    renderQuestion();
  }

  function renderQuestion() {
    const q = state.orderedQuestions[state.currentIndex];
    const total = state.orderedQuestions.length;
    const { DIMENSIONS, SCENES } = global.SocialTest;
    const dimMeta = DIMENSIONS.find(d => d.id === q.dim);
    const sceneMeta = SCENES.find(s => s.id === q.scene);

    $('quizCounter').textContent = (state.currentIndex + 1) + ' / ' + total;
    $('progressFill').style.width = Math.round(((state.currentIndex + 1) / total) * 100) + '%';

    $('qTags').innerHTML =
      '<span class="q-tag q-tag-accent">' + dimMeta.icon + ' ' + dimMeta.name + '</span>' +
      '<span class="q-tag">' + sceneMeta.icon + ' ' + sceneMeta.name + '</span>' +
      '<span class="q-tag">#' + q.tag + '</span>';

    $('qTitle').textContent = (state.currentIndex + 1) + '. ' + q.text;

    const order = state.optionOrders[q.id];
    const selectedOrigIdx = state.answers[q.id];

    $('optionsList').innerHTML = order.map((origIdx, dispIdx) => {
      const opt = q.options[origIdx];
      const isSel = selectedOrigIdx === origIdx;
      return (
        '<button type="button" class="opt-card' + (isSel ? ' selected' : '') + '" data-orig="' + origIdx + '">' +
          '<span class="opt-badge">' + LETTERS[dispIdx] + '</span>' +
          '<span class="opt-text">' + opt.label + '</span>' +
        '</button>'
      );
    }).join('');

    $('optionsList').querySelectorAll('.opt-card').forEach(btn => {
      btn.addEventListener('click', function () {
        selectOption(Number(this.getAttribute('data-orig')));
      });
    });

    $('prevBtn').disabled = state.currentIndex === 0;
    $('prevBtn').style.opacity = state.currentIndex === 0 ? '0.45' : '1';
    $('nextBtn').textContent = state.currentIndex === total - 1 ? '生成深度评估报告 →' : '下一题';

    const card = $('quizCard');
    card.classList.remove('fade-in');
    void card.offsetWidth;
    card.classList.add('fade-in');
  }

  function selectOption(origIdx) {
    if (state.isFinishing) return;
    clearTimeout(state.autoTimer);
    const q = state.orderedQuestions[state.currentIndex];
    state.answers[q.id] = origIdx;
    saveDraft();

    $('optionsList').querySelectorAll('.opt-card').forEach(btn => {
      btn.classList.toggle('selected', Number(btn.getAttribute('data-orig')) === origIdx);
    });

    if (state.currentIndex < state.orderedQuestions.length - 1) {
      state.autoTimer = setTimeout(() => {
        state.currentIndex++;
        saveDraft();
        renderQuestion();
      }, 240);
    } else {
      state.autoTimer = setTimeout(() => {
        finishTest();
      }, 280);
    }
  }

  function goPrev() {
    if (state.isFinishing) return;
    clearTimeout(state.autoTimer);
    if (state.currentIndex > 0) {
      state.currentIndex--;
      saveDraft();
      renderQuestion();
    }
  }

  function goNext() {
    if (state.isFinishing) return;
    clearTimeout(state.autoTimer);
    const q = state.orderedQuestions[state.currentIndex];
    if (typeof state.answers[q.id] !== 'number') {
      showToast('请先选择最符合你真实反应的选项');
      return;
    }
    if (state.currentIndex < state.orderedQuestions.length - 1) {
      state.currentIndex++;
      saveDraft();
      renderQuestion();
    } else {
      finishTest();
    }
  }

  function finishTest() {
    if (state.isFinishing) return;
    const missing = state.orderedQuestions.findIndex(q => typeof state.answers[q.id] !== 'number');
    if (missing !== -1) {
      state.currentIndex = missing;
      renderQuestion();
      showToast('还有第 ' + (missing + 1) + ' 题未完成哦');
      return;
    }
    state.isFinishing = true;
    clearDraft();
    const result = global.SocialTest.evaluate(state.answers);
    state.lastResult = result;
    saveHistory(result);
    renderResult(result, state.previousScore);
  }

  function openLastHistory() {
    if (!verifyAccessCode()) return;
    const history = loadHistory();
    if (!history.length || !history[0].answers) return;
    state.answers = Object.assign({}, history[0].answers);
    const prevScore = history.length > 1 ? history[1].totalScore : null;
    const result = global.SocialTest.evaluate(state.answers);
    result.createdAt = history[0].createdAt || Date.now();
    state.lastResult = result;
    renderResult(result, prevScore);
  }

  function animateCharts(result) {
    const { Charts } = global.SocialTest;
    const gaugeCanvas = $('gaugeCanvas');
    const radarCanvas = $('radarCanvas');
    const quadCanvas = $('quadrantCanvas');

    const startTime = performance.now();
    const duration = 760;

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function frame(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const p = easeOutCubic(t);
      Charts.drawScoreGauge(gaugeCanvas, result, p);
      Charts.drawRadarChart(radarCanvas, result, p);
      Charts.drawQuadrantChart(quadCanvas, result, p);
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function renderResult(result, prevScore) {
    switchView('resultView');

    const deltaEl = $('deltaBadge');
    if (typeof prevScore === 'number') {
      const diff = result.totalScore - prevScore;
      deltaEl.classList.remove('hidden', 'down');
      if (diff > 0) {
        deltaEl.textContent = '📈 较上次提升 +' + diff + ' 分';
      } else if (diff < 0) {
        deltaEl.classList.add('down');
        deltaEl.textContent = '📉 较上次变化 ' + diff + ' 分';
      } else {
        deltaEl.textContent = '⚖️ 与上次评估得分持平';
      }
    } else {
      deltaEl.classList.add('hidden');
    }

    // 5-tier compact ladder
    $('tierLadder').innerHTML = result.tiers.map(t =>
      '<div class="tier-step' + (t.id === result.tier.id ? ' active' : '') + '">' +
        '<div class="tier-step-name">' + t.shortName + '</div>' +
        '<div class="tier-step-range">' + t.range + '</div>' +
      '</div>'
    ).join('');

    const a = result.archetype;

    // 3-row quick scan box right inside first card
    $('quickScanBox').innerHTML =
      '<div class="qs-title">📌 核心社会化画像速览</div>' +
      '<div class="qs-row"><span class="qs-label">画像标签：</span><span class="qs-val">' + a.emoji + ' ' + a.title + '</span></div>' +
      '<div class="qs-row"><span class="qs-label">主要表现：</span><span class="qs-val">' + a.manifestation + '</span></div>' +
      '<div class="qs-row"><span class="qs-label">需要留意：</span><span class="qs-val warn">' + a.caution + '</span></div>';

    // 3 Core Decision Cards
    $('decisionStack').innerHTML = result.decisionCards.map(c =>
      '<div class="decision-card">' +
        '<div class="dc-badge">' + c.badge + '</div>' +
        '<div class="dc-title" style="color:' + c.color + '">' + c.title + '</div>' +
        '<p class="dc-desc">' + c.desc + '</p>' +
      '</div>'
    ).join('');

    // Horizontal gradient dimension progress bars under radar
    global.SocialTest.Charts.renderDimensionBars($('dimBarsList'), result);

    // Deep Archetype Narrative Card (综合处境 -> 隐性心理机制 -> 高频行为切片 -> 破局微习惯)
    $('archetypeCard').innerHTML =
      '<div class="arch-head">' +
        '<div class="arch-emoji">' + a.emoji + '</div>' +
        '<div>' +
          '<h2 class="arch-title">' + a.title + '</h2>' +
          '<div class="arch-sub">' + a.subtitle + '</div>' +
        '</div>' +
      '</div>' +
      '<blockquote class="arch-quote">' + a.quote + '</blockquote>' +
      '<div class="kw-list">' + a.keywords.map(k => '<span class="kw-pill">' + k + '</span>').join('') + '</div>' +
      '<div class="narrative-section">' +
        '<div class="ns-head">综合处境画像</div>' +
        '<p class="ns-body">' + a.summary + '</p>' +
      '</div>' +
      '<div class="narrative-section">' +
        '<div class="ns-head">深度心理机制</div>' +
        '<p class="ns-body">' + a.deepMechanism + '</p>' +
      '</div>' +
      '<div class="narrative-section">' +
        '<div class="ns-head">高频行为切片</div>' +
        '<ul class="ns-list">' + a.behaviorSlices.map(item => '<li>' + item + '</li>').join('') + '</ul>' +
      '</div>' +
      '<div class="narrative-section" style="background:#F3FAF6; border-color:rgba(45,106,79,0.2);">' +
        '<div class="ns-head sage">优先破局方向</div>' +
        '<p class="ns-body" style="color:#1E3A2F; font-weight:600;">' + a.breakthrough + '</p>' +
      '</div>';

    // Quadrant explanation (nuanced between moderate entry & deep mastery)
    const qx = result.quadrant.x;
    const qy = result.quadrant.y;
    const qZoneDesc =
      qx >= 50 && qy >= 50
        ? (qx >= 70 && qy >= 70
            ? '你稳居右上象限【松弛操盘区】：既深谙成年人世界的潜规则，又能牢牢守住精力与利益底线，属于低摩擦高体面的成熟状态。'
            : '你已踏入右上象限【松弛操盘区（进阶带）】：在规则适应与自我边界上都跨过了及格线，正从“稳健应对”向“游刃有余”持续升级。')
        : qx < 50 && qy >= 50
        ? '你位于左上象限【带刺刺猬区】：自我边界非常清醒、不吃画饼，但如果能适当加一层“给台阶”的柔软外壳，沟通阻力会大幅降低。'
        : qx >= 50 && qy < 50
        ? '你位于右下象限【委屈海绵区】：其实你很会看空气、懂人情，但习惯先委屈自己成全场面，当务之急是练出“温和而坚定拒绝”的肌肉。'
        : '你位于左下象限【象牙塔小鹿区】：习惯按真诚与对错直来直去，在单纯环境里极其珍贵，进入复杂职场时建议先补强留痕与边界意识。';

    $('quadrantNote').innerHTML =
      '<strong>定位解读：</strong>横轴「世故与规则运用」<strong>' + qx + '分</strong>，纵轴「自我边界与稳态」<strong>' + qy + '分</strong>。' + qZoneDesc;

    // Chart 4: Scene Bars
    global.SocialTest.Charts.renderSceneBars($('sceneBarsBox'), result);

    // Chart 5: Balance Panel
    global.SocialTest.Charts.renderBalancePanel($('balancePanel'), result);

    // Deep Dimension Breakdown
    $('dimBreakdownBox').innerHTML = result.sortedDims.map((d, idx) => {
      const pillCls = d.level === 'high' ? 'good' : (d.level === 'mid' ? 'mid' : 'warn');
      return (
        '<div class="dim-detail-card">' +
          '<div class="ddc-top">' +
            '<span class="ddc-name">' + (idx + 1) + '. ' + d.icon + ' ' + d.name + '</span>' +
            '<span style="display:inline-flex; align-items:center; gap:7px;">' +
              '<span class="scene-pill ' + pillCls + '">' + d.levelLabel + '</span>' +
              '<span class="ddc-score" style="color:' + d.color + '">' + d.score + '分</span>' +
            '</span>' +
          '</div>' +
          '<p class="ddc-text">' + d.diagnosis + '</p>' +
          '<div class="ddc-tip"><strong>💡 实战解法：</strong>' + d.tip + '</div>' +
        '</div>'
      );
    }).join('');

    // Tailored Scripts
    $('scriptsBox').innerHTML = result.recommendedScripts.map((s, idx) =>
      '<div class="script-card">' +
        '<span class="q-tag" style="color:' + s.dimColor + '; background:#F8F6F1;">' + s.dimIcon + ' 补强「' + s.dimName + '」</span>' +
        '<div class="script-scene">场景 ' + (idx + 1) + '：' + s.scene + '</div>' +
        '<div class="script-sub">' + s.subtext + '</div>' +
        '<div class="script-reply">' + s.reply + '</div>' +
        '<button type="button" class="copy-btn" data-copy-idx="' + idx + '">📋 一键复制这段话术</button>' +
      '</div>'
    ).join('');

    $('scriptsBox').querySelectorAll('.copy-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        const idx = Number(this.getAttribute('data-copy-idx'));
        copyText(result.recommendedScripts[idx].reply, '已复制话术，可直接粘贴使用');
      });
    });

    // 14-day Action Plan
    $('planBox').innerHTML = result.actionPlan.map((p, idx) =>
      '<div class="plan-item">' +
        '<div class="plan-num">' + (idx + 1) + '</div>' +
        '<div>' +
          '<div class="plan-phase">' + p.phase + '</div>' +
          '<div class="plan-focus">' + p.focus + '</div>' +
          '<div class="plan-task">' + p.task + '</div>' +
        '</div>' +
      '</div>'
    ).join('');

    requestAnimationFrame(() => animateCharts(result));
  }

  function copyText(text, successMsg) {
    const msg = successMsg || '已复制到剪贴板';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(msg)).catch(() => fallbackCopy(text, msg));
    } else {
      fallbackCopy(text, msg);
    }
  }

  function fallbackCopy(text, msg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(msg);
    } catch (e) {
      showToast('复制失败，请手动长按复制');
    }
    document.body.removeChild(ta);
  }

  function openPosterModal() {
    if (!state.lastResult) return;
    state.posterDataUrl = global.SocialTest.Charts.generateSharePoster(state.lastResult);
    $('posterPreviewImg').src = state.posterDataUrl;
    $('posterModal').classList.remove('hidden');
  }

  function closePosterModal() {
    $('posterModal').classList.add('hidden');
  }

  function downloadPoster() {
    if (!state.posterDataUrl || !state.lastResult) return;
    const link = document.createElement('a');
    link.href = state.posterDataUrl;
    link.download = '社会化成熟度评估-' + state.lastResult.totalScore + '分.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('高清结果长图已开始下载');
  }

  function bindEvents() {
    $('startBtn').addEventListener('click', startNewTest);
    $('accessCodeInput').addEventListener('input', clearAccessError);
    $('accessCodeInput').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        startNewTest();
      }
    });
    $('resumeDraftBtn').addEventListener('click', resumeDraftTest);
    $('viewHistoryBtn').addEventListener('click', openLastHistory);
    $('backHomeBtn').addEventListener('click', () => {
      clearTimeout(state.autoTimer);
      renderHome();
      switchView('homeView');
    });
    $('prevBtn').addEventListener('click', goPrev);
    $('nextBtn').addEventListener('click', goNext);

    $('shareTopBtn').addEventListener('click', openPosterModal);
    $('shareBottomBtn').addEventListener('click', openPosterModal);
    $('copyShareTextBtn').addEventListener('click', () => {
      if (state.lastResult) copyText(state.lastResult.shareCopy, '已复制小红书晒图文案');
    });
    $('retakeTopBtn').addEventListener('click', startNewTest);
    $('retakeBottomBtn').addEventListener('click', startNewTest);

    $('closeModalBtn').addEventListener('click', closePosterModal);
    $('posterModal').addEventListener('click', function (e) {
      if (e.target === this) closePosterModal();
    });
    $('downloadPosterBtn').addEventListener('click', downloadPoster);

    document.addEventListener('keydown', function (e) {
      if ($('quizView').classList.contains('hidden')) return;
      if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        const q = state.orderedQuestions[state.currentIndex];
        const order = state.optionOrders[q.id];
        if (order && typeof order[idx] === 'number') {
          selectOption(order[idx]);
        }
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
        goNext();
      }
    });

    let resizeTimer = null;
    window.addEventListener('resize', function () {
      if (!state.lastResult || $('resultView').classList.contains('hidden')) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const { Charts } = global.SocialTest;
        Charts.drawScoreGauge($('gaugeCanvas'), state.lastResult, 1);
        Charts.drawRadarChart($('radarCanvas'), state.lastResult, 1);
        Charts.drawQuadrantChart($('quadrantCanvas'), state.lastResult, 1);
      }, 150);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderHome();
    bindEvents();
  });
})(window);
