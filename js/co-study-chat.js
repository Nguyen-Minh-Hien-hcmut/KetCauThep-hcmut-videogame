/* ==========================================================================
   BK-STEEL SPRINT — SIMULATED CO-STUDY CHAT ("Phòng tự học CI2133")
   A make-believe chat channel of fictional fellow students, opened ONLY when the user clicks
   the co-study pill (desktop/tablet) or the 💬 button (mobile).
   - No AI, no network: ~60 ambient messages + ~46 keyword-matched canned replies (≈106 lines).
   - While open: a fake player "đang gõ…" every 5–10s, then posts a line (shuffled, no repeats
     until the pool is used up). The user can type; a fake player answers by keyword.
   - While closed: no DOM work; only an unread counter ticks up slowly.
   - Locked in Exam Mode, hidden in Focus Mode and print. Nothing is stored.
   ========================================================================== */

(function () {
  const PLAYERS = [
    { name: 'Thép Non K23', av: '🧱', color: '#F97316' },
    { name: 'Bu Lông Lỏng', av: '🔩', color: '#94A3B8' },
    { name: 'Hàn Xì Khói', av: '🔥', color: '#EF4444' },
    { name: 'Dầm Võng 1/400', av: '📏', color: '#22C55E' },
    { name: 'Cột Không Oằn', av: '🏛️', color: '#0EA5E9' },
    { name: 'Mèo Tính Tải', av: '🐱', color: '#F59E0B' },
    { name: 'Kỹ Sư Tương Lai', av: '👷', color: '#EAB308' },
    { name: 'Sigma Tương Đương', av: '🧮', color: '#A855F7' },
    { name: 'Lambda Gạch Ngang', av: '📐', color: '#6366F1' },
    { name: 'Gà Mờ Chương 4', av: '🐣', color: '#FACC15' },
    { name: 'Cú Đêm Bách Khoa', av: '🦉', color: '#8B5CF6' },
    { name: 'Phao A4 Thần Thánh', av: '📄', color: '#14B8A6' },
    { name: 'Gió Lốc Tải Trọng', av: '🌪️', color: '#06B6D4' },
    { name: 'Trà Sữa Full Topping', av: '🧋', color: '#D97706' },
    { name: 'Bé Na Kết Cấu', av: '🌸', color: '#EC4899' },
    { name: 'Anh Ba Giằng Chéo', av: '✖️', color: '#10B981' }
  ];

  // ---- 60 ambient lines: encouragement, tips, study-room banter ----
  const AMBIENT = [
    'Mới giải xong BT-01, cột qua hết 3 điều kiện, sướng ghê 😭✨',
    'Ai đang cày Chương 7 Liên kết điểm danh cái nào 🙋',
    'Nhắc cả phòng: đổi kN·m → kN·cm nhớ ×100 nha, tui vừa sai câu này xong 🥲',
    'Pomodoro thứ 4 rồi, nghỉ 5 phút uống nước xíu',
    'CCT34, t ≤ 20 thì f = 21 kN/cm² — thuộc lòng chưa mọi người?',
    'Hôm nay tui đặt mục tiêu 2 bài tự luận, ai chơi cùng không?',
    'Mọi người ơi Bảng D.8 λ̄ thì dò kỹ nha, đừng nhầm cột như tui hôm qua',
    'Cố lên cả phòng, 23/12 là ngày mình ăn mừng chứ không phải ngày lo 💪',
    'Vừa hiểu ra vì sao thanh nén dùng A nguyên chứ không dùng A_n, đỉnh thật',
    'Tui in Phao A4 rồi, gọn gàng 2 cột, nhìn mà thấy tự tin hẳn',
    'Ai cần nhạc lofi học bài thì bật đi, tui đang nghe nè 🎧',
    'Dầm tổ hợp nhớ kiểm tra σ_td tại chỗ tiếp giáp bụng–cánh nha',
    'Đường hàn góc: l_w tính toán = chiều dài thực trừ 1 cm, đừng quên!',
    'Hôm nay học chậm mà chắc, không sao đâu mọi người',
    'Tui vừa được huy hiệu mới trong app, vui xỉu 🏅',
    'Ai làm BT-05 bu lông chưa, N_max ra bao nhiêu vậy? Tui so đáp số cái',
    'Nhớ kiểm tra cả cắt [N]_vb lẫn ép mặt [N]_cb rồi lấy min nha',
    'Đêm nay thức tới 11h thôi, ngủ đủ mới nhớ công thức được 😴',
    'Sai một bước không sao, mở gợi ý ra đọc rồi làm lại là nhớ lâu lắm',
    'Phòng mình đông vui ghê, học chung có động lực hẳn',
    'Tui tự thưởng ly trà sữa sau 3 bài, giờ còn 1 bài nữa thôi 🧋',
    'Mẹo: viết đơn vị bên cạnh mọi con số, bắt lỗi bậc 10ⁿ cực nhanh',
    'Ai thấy Chương 6 dàn khó không, tui thấy l_ox với l_oy dễ lẫn quá',
    'Mới làm thi thử 60 phút, được 7.5 điểm rồi, lên dần lên dần 📈',
    'Chúc cả phòng hôm nay mỗi người hiểu thêm 1 công thức nha ✨',
    'Thanh dàn nhớ xác định điểm giằng trước khi tính chiều dài tính toán',
    'Đọc đề 2 lần trước khi bấm máy, tui mất điểm oan vì đọc lướt hoài',
    'Hôm nay tui hiểu (βf_w)_min rồi: lấy min giữa vùng kim loại hàn và biên nóng chảy',
    'Ai đang buồn ngủ thì đứng dậy vươn vai 30 giây đi, hiệu quả lắm đó',
    'Mình không cần giỏi nhất, chỉ cần tốt hơn hôm qua 🌱',
    'Bu lông M20: cắt dùng A = 3.14 cm², kéo dùng A_bn = 2.45 cm² nha',
    'Độ võng dầm nhớ dùng tải tiêu chuẩn q_tc chứ không dùng q tính toán',
    'Tui vừa giải thích bài cho đứa bạn, tự nhiên hiểu sâu hơn hẳn',
    'Còn mấy ngày nữa thôi, mỗi ngày 1 chương là kịp nè',
    'Mọi người ơi γ_c đề cho thì nhân vào nha, đừng bỏ quên',
    'Học xong bài nào gạch bài đó, nhìn danh sách ngắn dần sướng lắm',
    'Hít thở sâu nào, kết cấu thép không đáng sợ như mình nghĩ đâu 🫶',
    'Thép góc đều cạnh: đường hàn sống chịu 0.70, mép chịu 0.30 nha',
    'Ai có mẹo nhớ hệ số φ không? Tui đang tự làm flashcard',
    'Tui mới bật chế độ Focus, tắt hết thông báo điện thoại rồi 📵',
    'Bài thanh kéo lỗ so le: so sánh các đường phá hoại rồi lấy A_n nhỏ nhất nha',
    'Học nhóm online vui ghê, cảm ơn mọi người đã ở đây 💛',
    'Nếu thấy rối thì vẽ lại sơ đồ, nhìn hình là ra hướng giải liền',
    'Ai đang ôn Chương 4 cột đặc thì nhớ tính cả λ_x lẫn λ_y nha',
    'Vừa xong 1 Pomodoro không cầm điện thoại, tự hào xíu 😎',
    'Mỗi bài sai là một bài mình sẽ không sai lần hai nữa',
    'Ai cần động lực: nghĩ tới cảm giác nộp bài xong bước ra phòng thi đi 🎉',
    'Đừng học dồn, chia nhỏ ra từng bước như app hướng dẫn là thấm',
    'Tui thấy mở tài liệu gốc trong tab Tài liệu tiện ghê, khỏi lục máy',
    'Kiểm tra ổn định cục bộ: b_0/t_f với h_w/t_w, đừng để sót nha',
    'Ăn tối xong rồi, giờ quay lại chiến tiếp thôi 🍜',
    'Có ai muốn thi đua số bước tự luận hôm nay không? Tui đang 14 bước',
    'Học tới đâu chắc tới đó, cuối kỳ mình sẽ ổn thôi',
    'Mẹo nhỏ: tính xong nhớ so lại với giới hạn [λ] = 120 cho cột nha',
    'Ai bị sai số ±1.5% trong app thì kiểm tra cách làm tròn nha',
    'Ngồi lâu đau lưng quá, mọi người nhớ chỉnh tư thế 🪑',
    'Phòng mình toàn chiến binh, ai cũng sẽ qua môn thôi 🔥',
    'Chương 5 dầm hàn xong rồi, mai tui qua Chương 6 dàn',
    'Hôm nay mưa, học bài với tiếng mưa chill ghê ☔',
    'Tối nay ai online tới khuya thì nhớ ngủ bù nha, sức khỏe là số 1'
  ];

  // ---- Keyword-matched canned replies (first matching group wins) ----
  const REPLIES = [
    { keys: ['mệt', 'buồn ngủ', 'oải', 'chán', 'đuối', 'kiệt'], lines: [
      'Nghỉ 5 phút đi bạn ơi, đứng dậy uống nước rồi quay lại nha 💧',
      'Mệt là dấu hiệu bạn đã cố gắng rồi đó. Chợp mắt 15 phút rồi chiến tiếp!',
      'Thử bật Pomodoro 25 phút thôi, làm xong 1 bước là thưởng bản thân 1 viên kẹo 🍬',
      'Ai cũng có lúc đuối, nhưng bạn vẫn đang ở đây học — vậy là giỏi rồi 💛',
      'Đi rửa mặt bằng nước mát đi, tỉnh liền luôn á',
      'Chán thì đổi qua tab Mô phỏng kéo thanh trượt chơi chút, vừa vui vừa hiểu bài'
    ] },
    { keys: ['khó', 'không hiểu', 'ko hiểu', 'k hiểu', 'rối', 'sai', 'bí'], lines: [
      'Bấm "Xem gợi ý" từng bước đi bạn, đừng nhảy thẳng vào đáp số nha',
      'Bài nào khó thì vẽ lại sơ đồ chịu lực trước, nhìn hình sẽ ra hướng',
      'Sai là bình thường mà, kiểm tra đơn vị trước, 80% lỗi nằm ở kN·m với kN·cm',
      'Chia bài ra từng bước nhỏ như app làm, mỗi bước chỉ 1 công thức thôi',
      'Tui cũng từng bí y chang, đọc lại phần TCVN Bridge là sáng ra nhiều lắm',
      'Thử giải thích lại đề bằng lời của bạn, thường chỗ nào nói không được là chỗ chưa hiểu'
    ] },
    { keys: ['chào', 'hello', 'hi ', 'alo', 'xin chào', 'hế lô', 'hey'], lines: [
      'Chào bạn! Vào phòng học chung vui lắm nè 👋',
      'Hello chiến hữu mới! Hôm nay bạn định cày chương mấy?',
      'Chào nha, nhớ đặt mục tiêu nhỏ cho hôm nay nhé ✨',
      'Hí hí chào bạn, phòng mình đang ôn thi CI2133 rần rần nè'
    ] },
    { keys: ['thi', 'đề', 'rớt', 'sợ', 'lo', 'điểm', 'qua môn'], lines: [
      'Đừng lo quá, làm hết 6 bài tự luận trong app là đủ phủ dạng đề rồi',
      'Thử vào Phòng thi 60\' làm một đề thật nghiêm túc, quen áp lực là bớt sợ',
      'Lo lắng chứng tỏ bạn quan tâm. Biến nó thành thêm 1 bài luyện nữa đi 💪',
      'Nhớ in Phao A4 mang vào phòng thi (đề mở) nha, cứu cánh đó',
      'Qua môn là chắc rồi, giờ mình nhắm điểm cao thôi 🎯',
      'Mỗi ngày 1 chương, tới 23/12 là bạn sẵn sàng 100%'
    ] },
    { keys: ['hàn', 'đường hàn', 'l_w', 'h_f'], lines: [
      'Hàn góc: nhớ (βf_w)_min và l_w = chiều dài thực − 1 cm nha',
      'Que N42 + CCT34 thì (βf_w)_min = 12.6 kN/cm² đó bạn',
      'Hàn chịu V + M thì tính τ_M, τ_V rồi gộp τ_td = √(τ_M² + τ_V²)',
      'Thép góc đều cạnh: sống 0.70, mép 0.30 — đừng chia đôi 50/50 nha'
    ] },
    { keys: ['bu lông', 'bulong', 'bu-lông', 'bolt', 'm20'], lines: [
      'Bu lông: lấy min giữa chịu cắt [N]_vb và ép mặt [N]_cb nha',
      'M20: A = 3.14 cm² khi cắt, A_bn = 2.45 cm² khi kéo',
      'Nhóm bu lông chịu M: tìm bu lông xa nhất, nhớ Σr² cộng đủ mọi bu lông',
      'Ép mặt nhớ dùng Σt_min — tổng chiều dày nhỏ nhất bị ép về một phía'
    ] },
    { keys: ['cột', 'oằn', 'ổn định', 'lambda', 'λ', 'nén'], lines: [
      'Cột: tính cả λ_x, λ_y, lấy λ_max để tra φ nha',
      'Thanh nén dùng diện tích nguyên A, chỉ thanh kéo mới dùng A_n',
      'Nhớ so λ_max với [λ] = 120 trước khi tra bảng',
      'Bảng D.8 tra kỹ dòng–cột, λ=120 với f=240 là 419 chứ không phải 719 nha'
    ] },
    { keys: ['dầm', 'võng', 'uốn', 'momen', 'mômen'], lines: [
      'Dầm: kiểm tra σ_max, τ_max, σ_td rồi độ võng Δ/L ≤ 1/400',
      'Độ võng dùng q_tc (tiêu chuẩn), đổi kN/m ÷ 100 → kN/cm trước khi bấm',
      'σ_td tính ở mép bụng chỗ tiếp giáp cánh, dùng S_f của cánh nha'
    ] },
    { keys: ['cảm ơn', 'cám ơn', 'thanks', 'thank', 'tks', 'cảm ơn nha'], lines: [
      'Không có chi! Học chung mà 💛',
      'Có gì cứ hỏi phòng mình nha, ai cũng sẵn lòng',
      'Cảm ơn bạn đã ở đây học cùng mọi người 🫶'
    ] },
    { keys: ['*'], lines: [
      'Chuẩn luôn! Học tiếp nào cả phòng 🔥',
      'Hay quá, bạn làm tới bài mấy rồi?',
      '+1 năng lượng cho bạn ⚡',
      'Nghe hợp lý đó, cố lên nha!',
      'Phòng mình đồng ý 100% 😄',
      'Ghi chú lại vào Phao A4 luôn đi bạn ơi 📄'
    ] }
  ];

  const CHEER_REPLIES = [
    '👷‍♂️ Cụng mũ! Nhận được năng lượng thép CCT34 rồi nha!',
    'Cảm ơn bạn tiếp sức, tui làm thêm 1 bài nữa liền 💪',
    '+100 động lực! Cả phòng cùng chiến thôi 🔥',
    'Mũ bảo hộ đã cụng, cột không oằn, dầm không võng ✨'
  ];

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const shuffled = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  let panel = null;
  let listEl = null;
  let typingEl = null;
  let isOpen = false;
  let feedTimer = null;
  let replyTimer = null;
  let unread = 0;
  let unreadTimer = null;
  let queue = [];
  let lastPlayer = null;

  const locked = () => !!window.BK_EXAM_LOCKED;

  function nextAmbient() {
    if (!queue.length) queue = shuffled(AMBIENT);
    return queue.pop();
  }

  function randomPlayer() {
    let p;
    do { p = pick(PLAYERS); } while (p === lastPlayer && PLAYERS.length > 1);
    lastPlayer = p;
    return p;
  }

  function timeLabel(minAgo) {
    if (!minAgo) return 'vừa xong';
    return `${minAgo} phút trước`;
  }

  function addMessage(player, text, minAgo, mine) {
    const row = document.createElement('div');
    row.className = 'bk-chat-msg' + (mine ? ' mine' : '');
    const av = document.createElement('span');
    av.className = 'bk-chat-av';
    av.textContent = mine ? '🫵' : player.av;
    av.style.background = mine ? 'var(--accent-soft)' : player.color + '33';
    const body = document.createElement('div');
    body.className = 'bk-chat-body';
    const meta = document.createElement('div');
    meta.className = 'bk-chat-meta';
    const nm = document.createElement('strong');
    nm.textContent = mine ? 'Bạn' : player.name;
    if (!mine) nm.style.color = player.color;
    const tm = document.createElement('span');
    tm.textContent = timeLabel(minAgo);
    meta.append(nm, tm);
    const txt = document.createElement('div');
    txt.className = 'bk-chat-text';
    txt.textContent = text;           // never innerHTML: user text stays plain text
    body.append(meta, txt);
    row.append(av, body);
    listEl.appendChild(row);
    // keep the log light
    while (listEl.children.length > 80) listEl.removeChild(listEl.firstChild);
    listEl.scrollTop = listEl.scrollHeight;
  }

  function showTyping(player, ms, then) {
    typingEl.textContent = `${player.av} ${player.name} đang gõ…`;
    typingEl.classList.add('show');
    return setTimeout(() => {
      typingEl.classList.remove('show');
      if (isOpen) then();
    }, ms);
  }

  function scheduleFeed() {
    clearTimeout(feedTimer);
    feedTimer = setTimeout(() => {
      if (!isOpen) return;
      if (locked()) { close(); return; }
      const p = randomPlayer();
      feedTimer = showTyping(p, 900 + Math.random() * 1300, () => {
        addMessage(p, nextAmbient(), 0, false);
        scheduleFeed();
      });
    }, 5000 + Math.random() * 5000);
  }

  function replyTo(text) {
    // Match at word starts only (so "lo" ≠ "hello", "thi" ≠ "thích"…)
    const q = ' ' + text.toLowerCase().replace(/[.,!?;:()"'…]/g, ' ') + ' ';
    const hit = (k) => k === '*' || q.includes(' ' + k.trim() + ' ') || (k.trim().length > 3 && q.includes(' ' + k.trim()));
    const group = REPLIES.find((g) => g.keys.some(hit)) || REPLIES[REPLIES.length - 1];
    const p = randomPlayer();
    clearTimeout(replyTimer);
    replyTimer = setTimeout(() => {
      replyTimer = showTyping(p, 900 + Math.random() * 900, () => {
        addMessage(p, pick(group.lines), 0, false);
        // Sometimes a second player chimes in
        if (Math.random() < 0.3) {
          const p2 = randomPlayer();
          replyTimer = setTimeout(() => {
            replyTimer = showTyping(p2, 800, () => addMessage(p2, pick(REPLIES[REPLIES.length - 1].lines), 0, false));
          }, 700);
        }
      });
    }, 400);
  }

  function setUnread(n) {
    unread = n;
    const label = n > 9 ? '9+' : String(n);
    document.querySelectorAll('.bk-chat-unread').forEach((b) => {
      b.textContent = n ? label : '';
      b.classList.toggle('show', n > 0);
    });
  }

  function tickUnread() {
    clearTimeout(unreadTimer);
    unreadTimer = setTimeout(() => {
      if (!isOpen && !locked() && !document.hidden) setUnread(unread + 1);
      tickUnread();
    }, 35000 + Math.random() * 25000);
  }

  function build() {
    if (panel) return;
    panel = document.getElementById('bk-chat');
    panel.innerHTML = `
      <div class="bk-chat-head">
        <div>
          <div class="bk-chat-title"><span class="live-dot"></span> Phòng tự học CI2133</div>
          <div class="bk-chat-sub" id="bk-chat-room"></div>
        </div>
        <button type="button" class="btn btn-sm btn-icon" id="bk-chat-close" aria-label="Đóng kênh chat">✕</button>
      </div>
      <div class="bk-chat-note">🎮 Kênh chat giả tưởng: các "chiến hữu" là nhân vật ảo, tin nhắn được soạn sẵn để tiếp thêm động lực học.</div>
      <div class="bk-chat-list" role="log" aria-live="polite"></div>
      <div class="bk-chat-typing" aria-hidden="true"></div>
      <form class="bk-chat-form" autocomplete="off">
        <input type="text" class="bk-chat-input" maxlength="160" placeholder="Nhắn gì đó cho cả phòng…" aria-label="Tin nhắn" />
        <button type="submit" class="btn btn-sm btn-primary">Gửi</button>
      </form>
      <button type="button" class="btn btn-sm bk-chat-cheer" id="btn-cheer" title="Chạm mũ bảo hộ tiếp sức">👷‍♂️ Cụng mũ tiếp sức cả phòng</button>
    `;
    listEl = panel.querySelector('.bk-chat-list');
    typingEl = panel.querySelector('.bk-chat-typing');
    panel.querySelector('#bk-chat-close').addEventListener('click', close);
    const input = panel.querySelector('.bk-chat-input');
    panel.querySelector('.bk-chat-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      input.value = '';
      addMessage(null, text, 0, true);
      replyTo(text);
    });
    panel.querySelector('#btn-cheer').addEventListener('click', () => {
      window.BK_STORE?.incrementCounter('cheersSent', 1, 'cheers');
      addMessage(null, '👷‍♂️ *Cụng mũ bảo hộ!* Gửi năng lượng thép CCT34 tới cả phòng!', 0, true);
      const p = randomPlayer();
      clearTimeout(replyTimer);
      replyTimer = setTimeout(() => {
        replyTimer = showTyping(p, 800, () => addMessage(p, pick(CHEER_REPLIES), 0, false));
      }, 300);
    });
    // Seed: a short recent history so the room feels alive
    const seed = 7;
    for (let i = 0; i < seed; i++) addMessage(randomPlayer(), nextAmbient(), (seed - i) * 2 - 1, false);
  }

  function syncRoomLabel() {
    const src = document.getElementById('co-study-text');
    const dst = document.getElementById('bk-chat-room');
    if (!src || !dst) return;
    // Copy the RAW notation (σ_td), not KaTeX's rendered text, so the typesetter re-renders it here
    const clone = src.cloneNode(true);
    clone.querySelectorAll('.bk-math').forEach((m) => m.replaceWith(m.getAttribute('data-raw') || m.textContent));
    dst.textContent = clone.textContent;
  }

  function open() {
    if (locked()) {
      window.showToast && window.showToast('🔒 Phòng thi đang khóa kênh chat — tập trung làm bài nhé!');
      return;
    }
    build();
    syncRoomLabel();
    panel.hidden = false;
    isOpen = true;
    document.body.classList.add('bk-chat-open');
    setUnread(0);
    listEl.scrollTop = listEl.scrollHeight;
    scheduleFeed();
    document.querySelectorAll('[data-chat-toggle]').forEach((b) => b.setAttribute('aria-expanded', 'true'));
  }

  function close() {
    if (!panel) return;
    panel.hidden = true;
    isOpen = false;
    document.body.classList.remove('bk-chat-open');
    clearTimeout(feedTimer);
    clearTimeout(replyTimer);
    if (typingEl) typingEl.classList.remove('show');
    document.querySelectorAll('[data-chat-toggle]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
  }

  function toggle() { (isOpen ? close : open)(); }

  window.initCoStudyChat = function () {
    document.querySelectorAll('[data-chat-toggle]').forEach((el) => {
      el.addEventListener('click', toggle);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
      });
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && isOpen) close(); });
    // Room label follows the rotating pill text
    const src = document.getElementById('co-study-text');
    if (src) new MutationObserver(syncRoomLabel).observe(src, { childList: true, characterData: true, subtree: true });
    setUnread(2);
    tickUnread();
  };

  window.BK_CHAT = {
    open, close, toggle,
    isOpen: () => isOpen,
    counts: () => ({ ambient: AMBIENT.length, replies: REPLIES.reduce((n, g) => n + g.lines.length, 0) + CHEER_REPLIES.length })
  };
})();
