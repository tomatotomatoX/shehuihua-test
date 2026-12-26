(function (global) {
  'use strict';

  function setupCanvas(canvas, cssW, cssH) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.width = cssW + 'px';
    canvas.style.height = cssH + 'px';
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  // ================= 图 1：社会化成熟度半圆仪表盘 =================
  function drawScoreGauge(canvas, result, progress) {
    const p = typeof progress === 'number' ? progress : 1;
    const rawW = canvas.parentElement ? canvas.parentElement.clientWidth : 340;
    const width = Math.max(280, Math.min(rawW, 420));
    const height = 218;
    const ctx = setupCanvas(canvas, width, height);

    const cx = width / 2;
    const cy = 150;
    const r = Math.min(width * 0.35, 118);
    const startAngle = Math.PI * 0.88;
    const endAngle = Math.PI * 2.12;
    const totalSpan = endAngle - startAngle;

    ctx.clearRect(0, 0, width, height);

    // Outer tick marks
    for (let i = 0; i <= 40; i++) {
      const ratio = i / 40;
      const angle = startAngle + totalSpan * ratio;
      const isMajor = i % 10 === 0;
      const innerR = r + (isMajor ? 12 : 14);
      const outerR = r + (isMajor ? 21 : 18);
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * innerR, cy + Math.sin(angle) * innerR);
      ctx.lineTo(cx + Math.cos(angle) * outerR, cy + Math.sin(angle) * outerR);
      ctx.strokeStyle = isMajor ? 'rgba(30, 41, 59, 0.30)' : 'rgba(30, 41, 59, 0.11)';
      ctx.lineWidth = isMajor ? 2 : 1;
      ctx.stroke();
    }

    // Background track
    ctx.beginPath();
    ctx.arc(cx, cy, r, startAngle, endAngle);
    ctx.strokeStyle = '#ECE8DF';
    ctx.lineWidth = 17;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Active gradient arc
    const currentScore = Math.max(0.5, result.totalScore * p);
    const fillEnd = startAngle + totalSpan * (currentScore / 100);
    const grad = ctx.createLinearGradient(cx - r, cy, cx + r, cy);
    grad.addColorStop(0, '#D97706');
    grad.addColorStop(0.52, '#C84B31');
    grad.addColorStop(1, '#2D6A4F');

    ctx.beginPath();
    ctx.arc(cx, cy, r, startAngle, fillEnd);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 17;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Glowing indicator dot
    const dotX = cx + Math.cos(fillEnd) * r;
    const dotY = cy + Math.sin(fillEnd) * r;
    ctx.beginPath();
    ctx.arc(dotX, dotY, 9.5, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(200, 75, 49, 0.35)';
    ctx.shadowBlur = 10;
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.beginPath();
    ctx.arc(dotX, dotY, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = '#C84B31';
    ctx.fill();

    // Min & Max labels right under arc endpoints (never colliding with bottom pill)
    const leftEndX = cx + Math.cos(startAngle) * r;
    const leftEndY = cy + Math.sin(startAngle) * r;
    const rightEndX = cx + Math.cos(endAngle) * r;
    const rightEndY = cy + Math.sin(endAngle) * r;
    ctx.fillStyle = '#94A3B8';
    ctx.font = '600 11px -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('0', leftEndX, leftEndY + 13);
    ctx.fillText('100', rightEndX, rightEndY + 13);

    // Center score text
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#64748B';
    ctx.font = '600 12px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText('您的社会化成熟度得分', cx, cy - 52);

    ctx.fillStyle = '#C84B31';
    ctx.font = '900 56px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(String(Math.round(result.totalScore * p)), cx, cy - 6);

    // Percentile pill cleanly separated at bottom
    const pillText = '超越 ' + Math.round(result.percentile * p) + '% 测试者 · ' + result.tier.name;
    ctx.font = '700 12px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    const pillW = Math.min(width - 28, ctx.measureText(pillText).width + 26);
    roundRectPath(ctx, cx - pillW / 2, cy + 32, pillW, 25, 12.5);
    ctx.fillStyle = 'rgba(200, 75, 49, 0.10)';
    ctx.fill();
    ctx.fillStyle = '#C84B31';
    ctx.fillText(pillText, cx, cy + 44.5);
  }

  // ================= 图 2：六维社会化能力雷达图（自适应防裁切） =================
  function drawRadarChart(canvas, result, progress) {
    const p = typeof progress === 'number' ? progress : 1;
    const rawW = canvas.parentElement ? canvas.parentElement.clientWidth : 340;
    const width = Math.max(286, Math.min(rawW, 440));
    // Reserve ~78px on both left and right for 5-char labels so side labels NEVER clip or overlap
    const maxR = Math.max(72, Math.min((width - 156) / 1.74, 108));
    const height = Math.round(maxR * 2 + 96);
    const ctx = setupCanvas(canvas, width, height);
    drawRadarCore(ctx, width / 2, height / 2 + 2, maxR, result.dimensions, p, false);
  }

  function drawRadarCore(ctx, cx, cy, maxR, dims, progress, isPoster) {
    const count = dims.length;
    const levels = 4;

    // Concentric hex webs
    for (let lvl = levels; lvl >= 1; lvl--) {
      const r = (maxR * lvl) / levels;
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + (Math.PI * 2 * i) / count;
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = lvl % 2 === 0 ? 'rgba(247, 245, 240, 0.8)' : 'rgba(255, 255, 255, 0.95)';
      ctx.fill();
      ctx.strokeStyle = lvl === levels ? 'rgba(30, 41, 59, 0.18)' : 'rgba(30, 41, 59, 0.08)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Spokes
    for (let i = 0; i < count; i++) {
      const angle = -Math.PI / 2 + (Math.PI * 2 * i) / count;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(angle) * maxR, cy + Math.sin(angle) * maxR);
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.10)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Benchmark dashed polygon
    ctx.beginPath();
    dims.forEach((d, i) => {
      const angle = -Math.PI / 2 + (Math.PI * 2 * i) / count;
      const r = (d.benchmark / 100) * maxR;
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(100, 116, 139, 0.65)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    // User polygon
    const grad = ctx.createRadialGradient(cx, cy, 6, cx, cy, maxR);
    grad.addColorStop(0, 'rgba(200, 75, 49, 0.14)');
    grad.addColorStop(1, 'rgba(200, 75, 49, 0.36)');

    const pts = dims.map((d, i) => {
      const angle = -Math.PI / 2 + (Math.PI * 2 * i) / count;
      const r = ((d.score * progress) / 100) * maxR;
      return {
        x: cx + Math.cos(angle) * r,
        y: cy + Math.sin(angle) * r,
        angle,
        dim: d
      };
    });

    ctx.beginPath();
    pts.forEach((pt, i) => {
      if (i === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    });
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = '#C84B31';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Vertices & directional outward labels (zero collision!)
    const fontName = (isPoster ? '700 15px' : '700 12.5px') + ' -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    const fontScore = (isPoster ? '900 15px' : '900 13px') + ' -apple-system, BlinkMacSystemFont, sans-serif';

    pts.forEach(pt => {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, isPoster ? 5 : 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = '#C84B31';
      ctx.lineWidth = 2.3;
      ctx.stroke();

      const cos = Math.cos(pt.angle);
      const sin = Math.sin(pt.angle);
      const pad = isPoster ? 18 : 13;
      let lx = cx + cos * (maxR + pad);
      let ly = cy + sin * (maxR + pad);

      if (Math.abs(cos) < 0.25) {
        ctx.textAlign = 'center';
        ly = sin < 0 ? cy - maxR - (isPoster ? 26 : 22) : cy + maxR + (isPoster ? 26 : 22);
      } else if (cos > 0) {
        ctx.textAlign = 'left';
      } else {
        ctx.textAlign = 'right';
      }

      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#1E293B';
      ctx.font = fontName;
      ctx.fillText(pt.dim.name, lx, ly - (isPoster ? 9 : 8));

      ctx.fillStyle = '#C84B31';
      ctx.font = fontScore;
      ctx.fillText(Math.round(pt.dim.score * progress) + '分', lx, ly + (isPoster ? 10 : 8));
    });
  }

  // ================= 雷达图下方：六维渐变进度条（带均值刻度线） =================
  function renderDimensionBars(container, result) {
    container.innerHTML = result.dimensions.map(d => {
      const sign = d.diffFromBench >= 0 ? '+' : '';
      const diffCls = d.diffFromBench >= 0 ? 'pos' : 'neg';
      return (
        '<div class="dim-bar-row">' +
          '<div class="dim-bar-label">' + d.icon + ' ' + d.name + '</div>' +
          '<div class="dim-bar-track-wrap">' +
            '<div class="dim-bar-track">' +
              '<div class="dim-bar-fill" style="width:' + d.score + '%"></div>' +
              '<span class="dim-bar-bench" style="left:' + d.benchmark + '%" title="同龄均值 ' + d.benchmark + '分"></span>' +
            '</div>' +
          '</div>' +
          '<div class="dim-bar-val">' +
            '<strong>' + d.score + '分</strong>' +
            '<em class="' + diffCls + '">' + sign + d.diffFromBench + '</em>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  // ================= 图 3：社会化风格四象限坐标图（四角标签不挡落点） =================
  function drawQuadrantChart(canvas, result, progress) {
    const p = typeof progress === 'number' ? progress : 1;
    const rawW = canvas.parentElement ? canvas.parentElement.clientWidth : 340;
    const width = Math.max(286, Math.min(rawW, 440));
    const height = 282;
    const ctx = setupCanvas(canvas, width, height);
    drawQuadrantCore(ctx, 34, 26, width - 68, height - 54, result, p);
  }

  function drawQuadrantCore(ctx, left, top, boxW, boxH, result, progress) {
    const midX = left + boxW / 2;
    const midY = top + boxH / 2;

    const quads = [
      {
        x: left, y: top, w: boxW / 2, h: boxH / 2,
        fill: 'rgba(43, 91, 132, 0.075)', label: '🦔 带刺刺猬区', sub: '高边界 · 低圆滑',
        color: '#2B5B84', align: 'left', lx: left + 10, ly: top + 18
      },
      {
        x: midX, y: top, w: boxW / 2, h: boxH / 2,
        fill: 'rgba(45, 106, 79, 0.095)', label: '🦊 松弛操盘区', sub: '高边界 · 高圆滑',
        color: '#2D6A4F', align: 'right', lx: left + boxW - 10, ly: top + 18
      },
      {
        x: left, y: midY, w: boxW / 2, h: boxH / 2,
        fill: 'rgba(148, 163, 184, 0.095)', label: '🦌 象牙塔小鹿区', sub: '低边界 · 低圆滑',
        color: '#64748B', align: 'left', lx: left + 10, ly: top + boxH - 28
      },
      {
        x: midX, y: midY, w: boxW / 2, h: boxH / 2,
        fill: 'rgba(217, 119, 6, 0.095)', label: '🧽 委屈海绵区', sub: '低边界 · 高圆滑',
        color: '#B45309', align: 'right', lx: left + boxW - 10, ly: top + boxH - 28
      }
    ];

    ctx.save();
    roundRectPath(ctx, left, top, boxW, boxH, 12);
    ctx.clip();

    quads.forEach(q => {
      ctx.fillStyle = q.fill;
      ctx.fillRect(q.x, q.y, q.w, q.h);
    });

    // Inner 25%/75% grid lines
    ctx.strokeStyle = 'rgba(30, 41, 59, 0.06)';
    ctx.lineWidth = 1;
    [0.25, 0.75].forEach(ratio => {
      ctx.beginPath();
      ctx.moveTo(left + boxW * ratio, top);
      ctx.lineTo(left + boxW * ratio, top + boxH);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(left, top + boxH * ratio);
      ctx.lineTo(left + boxW, top + boxH * ratio);
      ctx.stroke();
    });

    // Crosshairs
    ctx.strokeStyle = 'rgba(30, 41, 59, 0.22)';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(midX, top);
    ctx.lineTo(midX, top + boxH);
    ctx.moveTo(left, midY);
    ctx.lineTo(left + boxW, midY);
    ctx.stroke();

    // Corner-anchored quadrant titles (center stays unobstructed!)
    ctx.textBaseline = 'middle';
    quads.forEach(q => {
      ctx.textAlign = q.align;
      ctx.fillStyle = q.color;
      ctx.font = '800 11.5px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      ctx.fillText(q.label, q.lx, q.ly);
      ctx.fillStyle = 'rgba(71, 85, 105, 0.74)';
      ctx.font = '500 10px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      ctx.fillText(q.sub, q.lx, q.ly + 15);
    });

    ctx.restore();

    // Outer frame
    roundRectPath(ctx, left, top, boxW, boxH, 12);
    ctx.strokeStyle = 'rgba(30, 41, 59, 0.14)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Axis captions
    ctx.fillStyle = '#475569';
    ctx.font = '700 11px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('▲ 自我边界与内核稳态高', midX, top - 11);
    ctx.fillText('▼ 易被消耗 / 边界薄弱', midX, top + boxH + 15);

    ctx.save();
    ctx.translate(left - 14, midY);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('直球 / 纯真', 0, 0);
    ctx.restore();

    ctx.save();
    ctx.translate(left + boxW + 14, midY);
    ctx.rotate(Math.PI / 2);
    ctx.fillText('世故 / 懂规则', 0, 0);
    ctx.restore();

    // Clamp visual dot slightly inside border padding so 100/100 doesn't clip halo
    const curX = 50 + (result.quadrant.x - 50) * progress;
    const curY = 50 + (result.quadrant.y - 50) * progress;
    const padIn = 12;
    const px = left + padIn + (curX / 100) * (boxW - padIn * 2);
    const py = top + boxH - padIn - (curY / 100) * (boxH - padIn * 2);

    // Dashed drop lines to axes
    ctx.save();
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = 'rgba(200, 75, 49, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px, top + boxH);
    ctx.moveTo(px, py);
    ctx.lineTo(left, py);
    ctx.stroke();
    ctx.restore();

    // Outer halo + dot
    ctx.beginPath();
    ctx.arc(px, py, 13, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(200, 75, 49, 0.20)';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(px, py, 6.5, 0, Math.PI * 2);
    ctx.fillStyle = '#C84B31';
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Smart non-overlapping coordinate pill
    const badge = '你在 (' + result.quadrant.x + ', ' + result.quadrant.y + ')';
    ctx.font = '700 11px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    const bw = ctx.measureText(badge).width + 16;
    const bx = Math.max(left + 8, Math.min(left + boxW - bw - 8, px - bw / 2));
    // If dot is in upper 38% (near top corner labels), place badge below dot; otherwise above dot
    const by = py < top + boxH * 0.38 ? py + 13 : py - 31;

    roundRectPath(ctx, bx, by, bw, 20, 10);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(badge, bx + bw / 2, by + 10);
  }

  // ================= 图 4：四大高频修罗场胜率对比 =================
  function renderSceneBars(container, result) {
    const html = result.scenes
      .slice()
      .sort((a, b) => b.score - a.score)
      .map(s => {
        const barColor = s.statusClass === 'good' ? '#2D6A4F' : (s.statusClass === 'mid' ? '#C69749' : '#C84B31');
        return (
          '<div class="scene-bar-item">' +
            '<div class="scene-bar-top">' +
              '<span class="scene-bar-name">' + s.icon + ' ' + s.name + '</span>' +
              '<span class="scene-bar-meta">' +
                '<span class="scene-pill ' + s.statusClass + '">' + s.status + '</span>' +
                '<strong style="color:' + barColor + '">' + s.score + '分</strong>' +
              '</span>' +
            '</div>' +
            '<div class="scene-track">' +
              '<div class="scene-fill" style="width:' + s.score + '%; background:' + barColor + ';"></div>' +
            '</div>' +
          '</div>'
        );
      })
      .join('');
    container.innerHTML = html;
  }

  // ================= 图 5：主我 vs 客我平衡 + 反应倾向构成 =================
  function renderBalancePanel(container, result) {
    const frictionLevel =
      result.frictionIndex >= 65 ? { text: '偏高 · 警惕情绪透支', cls: 'warn' } :
      result.frictionIndex >= 42 ? { text: '中等 · 偶尔隐性疲惫', cls: 'mid' } :
      { text: '较低 · 松弛度优秀', cls: 'good' };

    const styles = [
      { key: 'diplomat', label: '体面破局', pct: result.stylePct.diplomat, color: '#2D6A4F' },
      { key: 'rebel', label: '清醒硬刚', pct: result.stylePct.rebel, color: '#2B5B84' },
      { key: 'pleaser', label: '隐忍内耗', pct: result.stylePct.pleaser, color: '#D97706' },
      { key: 'naive', label: '纯真直球', pct: result.stylePct.naive, color: '#94A3B8' }
    ];

    const segments = styles
      .filter(s => s.pct > 0)
      .map(s => '<div class="stack-seg" style="width:' + s.pct + '%; background:' + s.color + ';" title="' + s.label + ' ' + s.pct + '%"></div>')
      .join('');

    const legends = styles
      .map(s =>
        '<div class="stack-leg-item">' +
          '<span class="stack-dot" style="background:' + s.color + '"></span>' +
          '<span>' + s.label + '</span>' +
          '<strong>' + s.pct + '%</strong>' +
        '</div>'
      )
      .join('');

    container.innerHTML =
      '<div class="dual-meters">' +
        '<div class="dual-meter-box">' +
          '<div class="dm-head"><span>🎭 客我 · 社会面具度</span><strong>' + result.maskScore + '%</strong></div>' +
          '<div class="dm-track"><div class="dm-fill" style="width:' + result.maskScore + '%; background:#2B5B84;"></div></div>' +
          '<div class="dm-sub">对外维持得体、读空气与配合规则的熟练度</div>' +
        '</div>' +
        '<div class="dual-meter-box">' +
          '<div class="dm-head"><span>🌱 主我 · 真实舒适度</span><strong>' + result.selfScore + '%</strong></div>' +
          '<div class="dm-track"><div class="dm-fill" style="width:' + result.selfScore + '%; background:#2D6A4F;"></div></div>' +
          '<div class="dm-sub">在社交互动中保全自我、不委屈内耗的底气</div>' +
        '</div>' +
      '</div>' +
      '<div class="friction-row">' +
        '<div>' +
          '<div class="fr-title">🔥 隐性社交内耗指数</div>' +
          '<div class="fr-desc">综合讨好占比、面具与真实自我落差计算</div>' +
        '</div>' +
        '<div class="fr-right">' +
          '<span class="fr-num">' + result.frictionIndex + '</span>' +
          '<span class="scene-pill ' + frictionLevel.cls + '">' + frictionLevel.text + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="stack-wrap">' +
        '<div class="stack-title">24道场景题 · 你的真实反应风格占比</div>' +
        '<div class="stack-bar">' + segments + '</div>' +
        '<div class="stack-legend">' + legends + '</div>' +
      '</div>';
  }

  // ================= 一键生成小红书分享海报长图 (750×1360 PNG) =================
  function generateSharePoster(result) {
    const W = 750;
    const H = 1360;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Warm paper background
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#F7F4EC');
    bg.addColorStop(1, '#EDE7DA');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = '#1E293B';
    ctx.fillRect(0, 0, W, 12);

    // Header badge & date
    roundRectPath(ctx, 38, 38, 252, 36, 18);
    ctx.fillStyle = 'rgba(200, 75, 49, 0.12)';
    ctx.fill();
    ctx.fillStyle = '#C84B31';
    ctx.font = '700 18px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('社会化成熟度 · 24题场景评估', 38 + 126, 56);

    const d = new Date(result.createdAt);
    const dateStr = d.getFullYear() + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + String(d.getDate()).padStart(2, '0');
    ctx.textAlign = 'right';
    ctx.fillStyle = '#94A3B8';
    ctx.font = '600 18px -apple-system, sans-serif';
    ctx.fillText(dateStr, W - 38, 56);

    // Card 1: Hero Summary (y: 92..446, height 354) - strictly separated left/right columns!
    roundRectPath(ctx, 36, 92, W - 72, 354, 24);
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(30, 41, 59, 0.07)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 8;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    // Left column (x: 66..505)
    ctx.textAlign = 'left';
    ctx.fillStyle = '#64748B';
    ctx.font = '600 17px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText('📌 核心社会化画像', 66, 132);

    ctx.fillStyle = '#1E293B';
    ctx.font = '900 38px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(result.archetype.emoji + ' ' + result.archetype.shortTitle, 66, 180);

    // Role subtitle badge
    const roleBadge = result.archetype.roleTag + ' · ' + result.tier.name;
    ctx.font = '700 16px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    const rbw = ctx.measureText(roleBadge).width + 24;
    roundRectPath(ctx, 66, 206, rbw, 30, 15);
    ctx.fillStyle = '#FFF8E6';
    ctx.fill();
    ctx.fillStyle = '#9A6B16';
    ctx.textAlign = 'center';
    ctx.fillText(roleBadge, 66 + rbw / 2, 221);

    // Vertical divider between title and big score
    ctx.strokeStyle = '#F1ECE2';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(516, 120);
    ctx.lineTo(516, 236);
    ctx.stroke();

    // Right column (center around x=608)
    const rcx = 608;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#C84B31';
    ctx.font = '900 72px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(String(result.totalScore), rcx, 168);

    ctx.fillStyle = '#64748B';
    ctx.font = '700 15px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText('超越 ' + result.percentile + '% 测试者', rcx, 220);

    // Horizontal divider
    ctx.beginPath();
    ctx.moveTo(66, 254);
    ctx.lineTo(W - 66, 254);
    ctx.stroke();

    // 2 quick-scan rows + quote
    ctx.textAlign = 'left';
    ctx.font = '700 17px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillStyle = '#64748B';
    ctx.fillText('主要表现：', 66, 286);
    ctx.fillStyle = '#1E293B';
    ctx.fillText(truncateText(ctx, result.archetype.manifestation, W - 220), 154, 286);

    ctx.fillStyle = '#64748B';
    ctx.fillText('需要留意：', 66, 320);
    ctx.fillStyle = '#C84B31';
    ctx.fillText(truncateText(ctx, result.archetype.caution, W - 220), 154, 320);

    // Quote box at bottom of Card 1
    roundRectPath(ctx, 66, 348, W - 132, 76, 14);
    ctx.fillStyle = '#FAF7F0';
    ctx.fill();
    ctx.fillStyle = '#475569';
    ctx.font = '600 17px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    drawWrappedText(ctx, result.archetype.quote, 84, 376, W - 168, 26);

    // Card 2: Six-Axis Radar (y: 466..876, height 410)
    roundRectPath(ctx, 36, 466, W - 72, 410, 24);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#1E293B';
    ctx.font = '800 22px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText('🕸️ 六维社会化能力模型', 66, 506);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#94A3B8';
    ctx.font = '600 15px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText('实线=你的得分   虚线=同龄均值', W - 66, 506);

    drawRadarCore(ctx, W / 2, 688, 126, result.dimensions, 1, true);

    // Card 3: Quadrant + Key Decision Metrics (y: 896..1278, height 382)
    roundRectPath(ctx, 36, 896, W - 72, 382, 24);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#1E293B';
    ctx.font = '800 22px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText('🧭 风格四象限 & 核心诊断', 66, 936);

    drawQuadrantCore(ctx, 72, 978, 286, 244, result, 1);

    const rx = 398;
    const rw = W - 398 - 60;
    const isAllHigh = result.weakDims[0].score >= 80;
    const stats = [
      { label: '🔎 最先被看见的王牌', val: result.topDims[0].icon + ' ' + result.topDims[0].name + ' · ' + result.topDims[0].score + '分', color: '#2D6A4F' },
      isAllHigh
        ? { label: '🛡️ 六维均衡度诊断', val: '全维高分无短板（最低 ' + result.weakDims[0].score + '分）', color: '#2D6A4F' }
        : { label: '⚠️ 最容易吃亏的环节', val: result.weakDims[0].icon + ' ' + result.weakDims[0].name + ' · ' + result.weakDims[0].score + '分', color: '#C84B31' },
      isAllHigh
        ? { label: '🧭 本周精力杠杆主线', val: '做减法防透支，放大「' + result.topDims[0].short + '」', color: '#2B5B84' }
        : { label: '🧭 本周最小阻力主线', val: '先稳「' + result.weakDims[0].short + '」借力「' + result.topDims[0].short + '」', color: '#2B5B84' },
      { label: '🔥 隐性社交内耗指数', val: result.frictionIndex + '分 (面具' + result.maskScore + '% / 真我' + result.selfScore + '%)', color: '#9A6B16' }
    ];

    stats.forEach((st, idx) => {
      const sy = 964 + idx * 71;
      roundRectPath(ctx, rx, sy, rw, 60, 14);
      ctx.fillStyle = '#F8F6F1';
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.fillStyle = '#64748B';
      ctx.font = '600 13px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      ctx.fillText(st.label, rx + 14, sy + 20);

      ctx.fillStyle = st.color;
      ctx.font = '800 16px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      ctx.fillText(truncateText(ctx, st.val, rw - 24), rx + 14, sy + 43);
    });

    // Footer
    ctx.textAlign = 'center';
    ctx.fillStyle = '#64748B';
    ctx.font = '600 16px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText('社会化成熟度深度评估 · 24道真实场景题 · 仅供自我觉察参考', W / 2, 1320);

    return canvas.toDataURL('image/png');
  }

  function truncateText(ctx, text, maxWidth) {
    if (ctx.measureText(text).width <= maxWidth) return text;
    let s = text;
    while (s.length > 1 && ctx.measureText(s + '…').width > maxWidth) {
      s = s.slice(0, -1);
    }
    return s + '…';
  }

  function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight) {
    const chars = Array.from(text);
    let line = '';
    let cy = y;
    for (let i = 0; i < chars.length; i++) {
      const testLine = line + chars[i];
      if (ctx.measureText(testLine).width > maxWidth && line.length > 0) {
        ctx.fillText(line, x, cy);
        line = chars[i];
        cy += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line) ctx.fillText(line, x, cy);
  }

  global.SocialTest = global.SocialTest || {};
  global.SocialTest.Charts = {
    drawScoreGauge,
    drawRadarChart,
    renderDimensionBars,
    drawQuadrantChart,
    renderSceneBars,
    renderBalancePanel,
    generateSharePoster
  };
})(window);
