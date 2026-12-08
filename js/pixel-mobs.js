/* ==========================================================================
   BK-STEEL SPRINT — TINY PIXEL ENGINEERING MOBS (BOTTOM PATROL MASCOTS)
   5 tiny crisp pixel-art sprites (22–28px) scurrying along the bottom edge:
   1. Mini BK Engineer  2. Weld-Bot N42  3. Walking M20 Bolt
   4. Site Hardhat Cat  5. Mini I-Beam Crane Cart
   Click any mob for a cute hop + HCMUT CI2133 steel tip bubble!
   Drag a mob up (mouse or touch): it swings, talks (focus nudges / encouragement, a new line
   every ~2.2s); let go and it falls back to the lane with gravity + a small bounce.
   Auto-pauses & hides in Exam Mode, Focus Mode, hidden tab, or print.
   ========================================================================== */

(function () {
  const MOBS_SPEC = [
    {
      id: 'engineer',
      name: 'Kỹ sư Bách Khoa',
      w: 36,
      h: 36,
      speed: 34,
      quotes: [
        'Nhớ ×100 khi đổi kN·m → kN·cm nha!',
        'CCT34 t≤20: f = 21 kN/cm²!',
        'Cố lên, sắp tới 23/12 rồi! 💪',
        'Kiểm tra lại hệ số γ_c đề cho nhé!'
      ],
      svg: `<svg width="36" height="36" viewBox="0 0 12 12" shape-rendering="crispEdges">
        <rect x="3" y="1" width="6" height="2" fill="#FACC15"/>
        <rect x="2" y="3" width="8" height="1" fill="#EAB308"/>
        <rect x="3" y="4" width="6" height="3" fill="#FDBA74"/>
        <rect x="4" y="5" width="1" height="1" fill="#0F172A"/>
        <rect x="7" y="5" width="1" height="1" fill="#0F172A"/>
        <rect x="3" y="7" width="6" height="3" fill="#0088E8"/>
        <rect x="5" y="7" width="2" height="3" fill="#032B91"/>
        <rect x="9" y="7" width="2" height="2" fill="#E0F2FE"/>
        <rect x="3" y="10" width="2" height="2" fill="#334155"/>
        <rect x="7" y="10" width="2" height="2" fill="#334155"/>
      </svg>`
    },
    {
      id: 'weldbot',
      name: 'Robot Hàn N42',
      w: 36,
      h: 36,
      speed: 28,
      quotes: [
        'Bzzzt! N42 + CCT34 → (βf_w)_min = 12.6!',
        'Đừng quên cộng +1 cm từ l_w → L_w!',
        'Thép góc đều cạnh: sống 0.70 / mép 0.30!',
        'Hồ quang sẵn sàng hàn dính điểm 10! ⚡'
      ],
      svg: `<svg width="36" height="36" viewBox="0 0 12 12" shape-rendering="crispEdges">
        <rect x="5" y="0" width="2" height="1" fill="#38BDF8"/>
        <rect x="3" y="1" width="6" height="4" fill="#64748B"/>
        <rect x="4" y="2" width="4" height="2" fill="#0F172A"/>
        <rect x="5" y="2" width="2" height="1" fill="#38BDF8"/>
        <rect x="2" y="5" width="8" height="4" fill="#475569"/>
        <rect x="4" y="6" width="4" height="2" fill="#F59E0B"/>
        <rect x="10" y="6" width="2" height="1" fill="#FACC15"/>
        <rect x="11" y="5" width="1" height="1" fill="#FEF08A"/>
        <rect x="3" y="9" width="2" height="3" fill="#334155"/>
        <rect x="7" y="9" width="2" height="3" fill="#334155"/>
      </svg>`
    },
    {
      id: 'bolt',
      name: 'Bu lông M20 (8.8)',
      w: 33,
      h: 36,
      speed: 24,
      quotes: [
        'M20 cắt dùng A = 3.14, kéo dùng A_bn = 2.45!',
        'Nhớ kiểm tra cả Cắt [N]_vb lẫn Ép mặt [N]_cb!',
        'Siết chặt Turn-of-the-Nut thôi nào! 🔩',
        'Đừng quên nhân số bu lông mỗi hàng trong Σr²!'
      ],
      svg: `<svg width="33" height="36" viewBox="0 0 11 12" shape-rendering="crispEdges">
        <rect x="2" y="1" width="7" height="3" fill="#94A3B8"/>
        <rect x="3" y="1" width="5" height="1" fill="#E2E8F0"/>
        <rect x="3" y="4" width="5" height="5" fill="#CBD5E1"/>
        <rect x="4" y="5" width="1" height="1" fill="#0F172A"/>
        <rect x="6" y="5" width="1" height="1" fill="#0F172A"/>
        <rect x="3" y="7" width="5" height="1" fill="#64748B"/>
        <rect x="3" y="9" width="2" height="2" fill="#475569"/>
        <rect x="6" y="9" width="2" height="2" fill="#475569"/>
      </svg>`
    },
    {
      id: 'sitecat',
      name: 'Mèo Công trường',
      w: 36,
      h: 33,
      speed: 46,
      quotes: [
        'Meow~ Bảng D.8 λ=120 f=240 là 419, không phải 719!',
        'Meow~ Thanh nén dùng diện tích nguyên A nhé!',
        'Uống ngụm nước rồi cày tiếp nào! 🐱',
        'Dầm tổ hợp nhớ tính σ_td bằng S_f nha meow!'
      ],
      svg: `<svg width="36" height="33" viewBox="0 0 12 11" shape-rendering="crispEdges">
        <rect x="7" y="1" width="4" height="2" fill="#FACC15"/>
        <rect x="7" y="3" width="4" height="3" fill="#FB923C"/>
        <rect x="9" y="4" width="1" height="1" fill="#0F172A"/>
        <rect x="3" y="5" width="6" height="3" fill="#FB923C"/>
        <rect x="4" y="5" width="2" height="2" fill="#F97316"/>
        <rect x="1" y="3" width="2" height="2" fill="#FB923C"/>
        <rect x="2" y="4" width="1" height="2" fill="#FB923C"/>
        <rect x="3" y="8" width="1" height="2" fill="#EA580C"/>
        <rect x="5" y="8" width="1" height="2" fill="#EA580C"/>
        <rect x="7" y="8" width="1" height="2" fill="#EA580C"/>
        <rect x="9" y="8" width="1" height="2" fill="#EA580C"/>
      </svg>`
    },
    {
      id: 'steelcart',
      name: 'Xe đẩy Thép chữ I',
      w: 42,
      h: 33,
      speed: 30,
      quotes: [
        'Đang chở dầm I 600×250×8×12 ra công trường!',
        'Cẩn thận ổn định cục bộ cánh b_0/t_f & bụng h_w/t_w!',
        'Nhớ kiểm tra độ võng Δ/L ≤ 1/400 bằng q_tc!',
        'Đổi q_tc (kN/m) ÷ 100 → kN/cm trước khi bấm võng!'
      ],
      svg: `<svg width="42" height="33" viewBox="0 0 14 11" shape-rendering="crispEdges">
        <rect x="1" y="2" width="9" height="1" fill="#38BDF8"/>
        <rect x="2" y="3" width="7" height="1" fill="#0284C7"/>
        <rect x="1" y="4" width="9" height="1" fill="#38BDF8"/>
        <rect x="2" y="5" width="10" height="3" fill="#F59E0B"/>
        <rect x="9" y="3" width="3" height="3" fill="#EAB308"/>
        <rect x="10" y="4" width="2" height="1" fill="#BAE6FD"/>
        <rect x="3" y="8" width="2" height="2" fill="#1E293B"/>
        <rect x="9" y="8" width="2" height="2" fill="#1E293B"/>
      </svg>`
    }
  ];

  // Lines a mob says while it is being dragged up (focus nudges, reminders, encouragement)
  const LIFT_LINES = [
    'Ơ kìa, nhấc tớ lên làm gì? Quay lại làm bài đi nào! 📚',
    'Á á! Thả tớ xuống, còn 1 bước tự luận đang chờ cậu kìa!',
    'Tớ bay rồi nè… nhưng điểm 10 thì không tự bay tới đâu nha!',
    'Nghịch xíu thôi nha, xong rồi cày tiếp Chương 7 Liên kết!',
    'Đang treo lơ lửng như dầm công-xôn… cậu thì đừng treo deadline nha!',
    'Nhìn từ trên này thấy rõ: cậu học được 80% rồi đó, cố lên!',
    'Kéo tớ thì dễ, kéo điểm lên mới khó — học tiếp nào! 💪',
    'Hít sâu… thở ra… rồi mở lại bài tập đi nhé!',
    'Nhắc nhẹ: đổi kN·m → kN·cm nhớ ×100 đó!',
    'Giải lao 30 giây thôi, sau đó quay lại Pomodoro nha ⏱',
    'Cậu giỏi hơn cậu nghĩ đó. Làm thêm 1 bài nữa nhé!',
    'Trời ơi chóng mặt quá! Thôi cậu học bài đi cho tớ yên 😵',
    'Tớ mà rơi là hỏng mất công thức σ_td đó, cẩn thận!',
    'Còn mấy ngày nữa là 23/12 rồi — tập trung nào chiến hữu!',
    'Mỗi lần kéo tớ là phải giải thêm 1 bước tự luận nha, giao kèo đó!',
    'Đừng lo, ai cũng từng sai bậc 10ⁿ. Làm lại là đúng thôi!',
    'Uống ngụm nước, duỗi vai, rồi chiến tiếp nhé! 💧',
    'Hôm nay cậu đã tiến bộ hơn hôm qua rồi đấy ✨'
  ];
  const DROP_LINES = [
    'Phù! Về chỗ rồi. Học tiếp thôi!',
    'Hạ cánh an toàn ✅ Giờ tới lượt cậu hạ gục đề thi!',
    'Bịch! Không sao, tớ cứng như thép CCT34 mà 😎',
    'Ok tớ đi tuần tiếp đây, cậu làm bài đi nha!',
    'Đã tiếp đất. Quay lại bài tập nào! 📐'
  ];
  const GRAVITY = 2400;     // px/s²
  const DRAG_THRESHOLD = 5; // px before a press becomes a drag (a plain click still pokes)

  class PixelMobController {
    constructor(trackEl) {
      this.track = trackEl;
      this.enabled = true;
      this.examLocked = false;
      this.focusLocked = false;
      this.running = false;
      this.rafId = null;
      this.lastTime = performance.now();
      this.reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.mobs = [];

      this.buildMobs();
      this.syncVisibility();
      document.addEventListener('visibilitychange', () => this.syncVisibility());
      window.addEventListener('resize', () => this.clampPositions(), { passive: true });
    }

    buildMobs() {
      const vw = Math.max(360, window.innerWidth);
      this.track.innerHTML = '';
      this.mobs = MOBS_SPEC.map((spec, idx) => {
        const el = document.createElement('button');
        el.type = 'button';
        el.className = 'pixel-mob no-vibrate';
        el.setAttribute('aria-label', spec.name);
        el.setAttribute('title', `${spec.name} — Click để nhận mẹo thi!`);
        el.innerHTML = `<span class="mob-sprite">${spec.svg}</span><span class="mob-bubble"></span>`;
        this.track.appendChild(el);

        const mob = {
          spec,
          el,
          sprite: el.querySelector('.mob-sprite'),
          bubble: el.querySelector('.mob-bubble'),
          x: Math.round(((idx + 0.5) / MOBS_SPEC.length) * (vw - 60)),
          dir: idx % 2 === 0 ? 1 : -1,
          pauseUntil: 0,
          bobPhase: idx * 1.3,
          hopUntil: 0,
          bubbleTimer: null,
          quoteIdx: idx % spec.quotes.length,
          // drag / fall state (y = offset above the track, negative = up)
          y: 0,
          vy: 0,
          dragging: false,
          falling: false,
          press: null,
          suppressClick: false,
          lineTimer: null,
          swing: 0
        };

        el.addEventListener('click', (e) => {
          e.stopPropagation();
          if (mob.suppressClick) { mob.suppressClick = false; return; }
          this.pokeMob(mob);
        });
        this.bindDrag(mob);

        return mob;
      });
    }

    say(mob, text, ms, wrap) {
      mob.bubble.textContent = text;
      mob.bubble.classList.toggle('wrap', !!wrap);
      mob.bubble.classList.add('show');
      this.placeBubble(mob);
      if (mob.bubbleTimer) clearTimeout(mob.bubbleTimer);
      if (ms) mob.bubbleTimer = setTimeout(() => mob.bubble.classList.remove('show'), ms);
    }

    // Keep the bubble on screen: below the mob near the top edge, shifted in from the sides
    placeBubble(mob) {
      const b = mob.bubble;
      b.style.marginLeft = '0px';
      const mr = mob.el.getBoundingClientRect();
      b.classList.toggle('below', mr.top < 90);
      const br = b.getBoundingClientRect();
      let shift = 0;
      if (br.left < 6) shift = 6 - br.left;
      else if (br.right > window.innerWidth - 6) shift = window.innerWidth - 6 - br.right;
      if (shift) b.style.marginLeft = shift.toFixed(0) + 'px';
    }

    pokeMob(mob) {
      const now = performance.now();
      mob.hopUntil = now + 380;
      mob.pauseUntil = now + 1100;
      const text = mob.spec.quotes[mob.quoteIdx % mob.spec.quotes.length];
      mob.quoteIdx += 1;
      this.say(mob, text, 2600, false);
    }

    /* ---------- Drag & drop: pick a mob up, it talks; let go, it falls back with a bounce ---------- */
    bindDrag(mob) {
      const el = mob.el;
      el.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        mob.press = { x: e.clientX, y: e.clientY, id: e.pointerId };
        try { el.setPointerCapture(e.pointerId); } catch (_) {}
      });
      el.addEventListener('pointermove', (e) => {
        const p = mob.press;
        if (!p || p.id !== e.pointerId) return;
        if (!mob.dragging) {
          if (Math.hypot(e.clientX - p.x, e.clientY - p.y) < DRAG_THRESHOLD) return;
          this.startDrag(mob);
        }
        this.dragTo(mob, e.clientX, e.clientY);
      });
      const end = (e) => {
        const p = mob.press;
        if (!p || p.id !== e.pointerId) return;
        mob.press = null;
        try { el.releasePointerCapture(e.pointerId); } catch (_) {}
        if (mob.dragging) this.endDrag(mob);
      };
      el.addEventListener('pointerup', end);
      el.addEventListener('pointercancel', end);
      el.addEventListener('lostpointercapture', (e) => { if (mob.dragging) end(e); });
    }

    startDrag(mob) {
      mob.dragging = true;
      mob.falling = false;
      mob.suppressClick = true;
      mob.el.classList.add('dragging');
      this.track.classList.add('has-drag');
      window.BK_STORE && window.BK_STORE.incrementCounter('mobsLifted', 1, 'counter');
      const lines = LIFT_LINES;
      let i = Math.floor(Math.random() * lines.length);
      this.say(mob, lines[i], 0, true);
      // A few lines while held, one every ~2.2s
      if (mob.lineTimer) clearInterval(mob.lineTimer);
      mob.lineTimer = setInterval(() => {
        i = (i + 1 + Math.floor(Math.random() * 3)) % lines.length;
        this.say(mob, lines[i], 0, true);
      }, 2200);
      if (!this.running) this.syncVisibility();
    }

    dragTo(mob, cx, cy) {
      const tr = this.track.getBoundingClientRect();
      const w = mob.spec.w;
      const h = mob.spec.h;
      const nx = Math.max(0, Math.min(window.innerWidth - w, cx - w / 2));
      const ny = Math.min(0, Math.max(-(tr.bottom - h), cy - tr.bottom + h / 2));
      mob.swing = Math.max(-18, Math.min(18, (nx - mob.x) * 1.6));
      mob.x = nx;
      mob.y = ny;
      this.render(mob, performance.now());
      if (mob.bubble.classList.contains('show')) this.placeBubble(mob);
    }

    endDrag(mob) {
      mob.dragging = false;
      mob.el.classList.remove('dragging');
      if (mob.lineTimer) { clearInterval(mob.lineTimer); mob.lineTimer = null; }
      mob.vy = 0;
      mob.falling = mob.y < -0.5;
      if (!mob.falling) this.land(mob);
      if (!this.mobs.some((m) => m.dragging)) this.track.classList.remove('has-drag');
      // suppressClick is cleared by the click handler that follows a pointerup
      setTimeout(() => { mob.suppressClick = false; }, 60);
    }

    land(mob) {
      mob.y = 0;
      mob.vy = 0;
      mob.falling = false;
      mob.swing = 0;
      mob.pauseUntil = performance.now() + 900;
      this.say(mob, DROP_LINES[Math.floor(Math.random() * DROP_LINES.length)], 2400, true);
    }

    render(mob, now) {
      let hopY = 0;
      if (now < mob.hopUntil) {
        const p = (mob.hopUntil - now) / 380;
        hopY = -Math.sin(p * Math.PI) * 12;
      }
      const walking = !mob.dragging && !mob.falling && now >= mob.pauseUntil;
      const stepBob = walking ? Math.abs(Math.sin(mob.bobPhase)) * -2.5 : 0;
      const yOffset = mob.y + hopY + stepBob;
      const rot = mob.dragging ? mob.swing + Math.sin(now / 90) * 6 : mob.falling ? mob.swing : 0;
      mob.el.style.transform = `translate3d(${mob.x.toFixed(1)}px, ${yOffset.toFixed(1)}px, 0)`;
      // Only the sprite swings; the speech bubble stays level and readable
      mob.sprite.style.transform = `rotate(${rot.toFixed(1)}deg) scaleX(${mob.dir < 0 ? -1 : 1})`;
    }

    clampPositions() {
      const maxX = Math.max(40, window.innerWidth - 36);
      this.mobs.forEach((m) => {
        if (m.x > maxX) m.x = maxX;
        if (m.x < 8) m.x = 8;
      });
    }

    shouldRun() {
      return this.enabled && !this.examLocked && !this.focusLocked && !this.reducedMotion && !document.hidden;
    }

    setEnabled(val) {
      this.enabled = !!val;
      this.syncVisibility();
    }

    setExamLocked(locked) {
      this.examLocked = !!locked;
      this.syncVisibility();
    }

    setFocusLocked(locked) {
      this.focusLocked = !!locked;
      this.syncVisibility();
    }

    syncVisibility() {
      const visible = this.enabled && !this.examLocked && !this.focusLocked && !this.reducedMotion;
      this.track.style.display = visible ? 'block' : 'none';
      if (this.shouldRun()) {
        if (!this.running) {
          this.running = true;
          this.lastTime = performance.now();
          this.rafId = requestAnimationFrame((t) => this.tick(t));
        }
      } else {
        this.running = false;
        if (this.rafId) {
          cancelAnimationFrame(this.rafId);
          this.rafId = null;
        }
      }
    }

    tick(now) {
      if (!this.shouldRun()) {
        this.running = false;
        this.rafId = null;
        return;
      }

      const dt = Math.min(0.05, (now - this.lastTime) / 1000);
      this.lastTime = now;
      const minX = 8;
      // Leave room on the right for the Co-Study pill on desktop
      const rightPad = window.innerWidth >= 768 ? 310 : 34;
      const maxX = Math.max(120, window.innerWidth - rightPad);

      for (const m of this.mobs) {
        if (m.dragging) {
          m.swing *= 0.86;            // swing settles while held still
          this.render(m, now);
          continue;
        }
        if (m.falling) {
          m.vy += GRAVITY * dt;
          m.y += m.vy * dt;
          m.swing *= 0.9;
          if (m.y >= 0) {
            if (m.vy > 260) {
              m.y = 0;
              m.vy = -m.vy * 0.32;     // small bounce
            } else {
              this.land(m);
            }
          }
          this.render(m, now);
          continue;
        }

        if (now >= m.pauseUntil) {
          m.x += m.dir * m.spec.speed * dt;
          m.bobPhase += dt * (m.spec.speed * 0.32);

          if (m.x <= minX) {
            m.x = minX;
            m.dir = 1;
            m.pauseUntil = now + 500 + Math.random() * 900;
          } else if (m.x >= maxX && m.dir > 0) {
            // (no snap: a mob dropped further right simply walks back in)
            m.dir = -1;
            m.pauseUntil = now + 500 + Math.random() * 900;
          } else if (Math.random() < 0.0022) {
            // Occasional playful pause or spontaneous turn
            m.pauseUntil = now + 700 + Math.random() * 1400;
            if (Math.random() < 0.45) m.dir *= -1;
          }
        }

        // A mob dropped outside the patrol lane walks back into it
        if (m.x > maxX + 1) { m.dir = -1; }
        this.render(m, now);
      }

      this.rafId = requestAnimationFrame((t) => this.tick(t));
    }
  }

  window.initPixelMobs = function () {
    const track = document.getElementById('pixel-mobs-track');
    if (!track) return null;
    const ctrl = new PixelMobController(track);
    window.BK_MOBS = ctrl;
    return ctrl;
  };
})();
