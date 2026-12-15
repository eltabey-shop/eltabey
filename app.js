// جافاسكريبت اختياري: ألبوم الصور + لينك الواتساب الذكي.
// الصفحة كلها (الخدمات والأسعار والفروع واللينكات) شغالة HTML ثابت من غيره.
(function(){
  var S = window.SITE || {}, $ = function(i){ return document.getElementById(i); };
  function num(){ return String(S.whatsapp || "201003669893").replace(/\D/g, ""); }
  function waLink(msg){ return "https://wa.me/" + num() + "?text=" + encodeURIComponent(msg); }
  var DEFAULT_MSG = "السلام عليكم، عايز أستفسر عن خدمة عندكم.";

  // ===== ألبوم الصور =====
  function photosOf(id){
    var raw = (S.albums && S.albums[id]) || [];
    return raw.map(function(p){ return typeof p === "string" ? {src:p} : p; }).filter(function(p){ return p && p.src; });
  }
  var al = $("album"), img = $("alImg"), cap = $("alCap"), cnt = $("alCount"), cur = 0, list = [], opener = null;
  function show(i){
    cur = (i + list.length) % list.length;
    var p = list[cur];
    img.src = p.src;
    img.alt = p.caption || ($("alTitle").textContent || "");
    cap.textContent = p.caption || "";
    cnt.textContent = (cur + 1) + " من " + list.length;
    $("alPrev").hidden = $("alNext").hidden = list.length < 2;
    [1, -1].forEach(function(d){
      if(list.length > 1){ new Image().src = list[(cur + d + list.length) % list.length].src; }
    });
  }
  function openAlbum(title, ph, btn){
    list = ph; opener = btn;
    $("alTitle").textContent = title || "";
    al.hidden = false;
    document.body.style.overflow = "hidden";
    show(0);
    $("alClose").focus();
  }
  function closeAlbum(){
    al.hidden = true;
    document.body.style.overflow = "";
    img.removeAttribute("src");
    if(opener) opener.focus();
  }
  if(al){
    $("alClose").addEventListener("click", closeAlbum);
    $("alNext").addEventListener("click", function(){ show(cur + 1); });
    $("alPrev").addEventListener("click", function(){ show(cur - 1); });
    al.addEventListener("click", function(e){ if(e.target === al || e.target === $("alStage")) closeAlbum(); });
    document.addEventListener("keydown", function(e){
      if(al.hidden) return;
      if(e.key === "Escape") closeAlbum();
      else if(e.key === "ArrowLeft") show(cur + 1);   // اتجاه عربي: يسار = التالي
      else if(e.key === "ArrowRight") show(cur - 1);
    });
    var sx = null;
    $("alStage").addEventListener("touchstart", function(e){ sx = e.touches[0].clientX; }, {passive:true});
    $("alStage").addEventListener("touchend", function(e){
      if(sx === null) return;
      var dx = e.changedTouches[0].clientX - sx; sx = null;
      if(Math.abs(dx) > 40) show(dx < 0 ? cur + 1 : cur - 1);
    });
    // زرار الألبوم بيظهر بس للخدمة اللي فيها صور
    Array.prototype.forEach.call(document.querySelectorAll("[data-service]"), function(card){
      var id = card.getAttribute("data-service"), ph = photosOf(id);
      if(!ph.length) return;
      var b = document.createElement("button");
      b.type = "button"; b.className = "album-btn";
      b.textContent = "شوف الشغل (" + ph.length + ")";
      b.addEventListener("click", function(){
        var h = card.querySelector("h4");
        openAlbum(h ? h.textContent : "", ph, b);
      });
      card.appendChild(b);
    });
  }

  // ===== الفورم: بيظبط لينك الواتساب وإنت بتكتب =====
  var fName = $("fName"), svc = $("svcSel"), det = $("fDetails"), btn = $("formBtn");
  function refresh(){
    if(!btn) return;
    var name = fName ? fName.value.trim() : "";
    var s = svc ? svc.value : "";
    var d = det ? det.value.trim() : "";
    var msg;
    if(!name && !d && !s){ msg = DEFAULT_MSG; }
    else {
      msg = "السلام عليكم" + (name ? "، أنا " + name : "") + ".";
      if(s) msg += "\nعايز أستفسر عن: " + s;
      if(d) msg += "\nالتفاصيل: " + d;
    }
    btn.href = waLink(msg);
  }
  if(btn){
    [fName, svc, det].forEach(function(el){
      if(!el) return;
      el.addEventListener("input", refresh);
      el.addEventListener("change", refresh);
    });
    refresh();
  }

  // ===== شريط تقدم القراءة + ظهور العناصر مع السكرول =====
  var pbar = document.getElementById("progress");
  if(pbar){
    var onScroll = function(){
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      var top = window.pageYOffset || h.scrollTop || 0;
      pbar.style.width = (max > 0 ? (top / max) * 100 : 0).toFixed(2) + "%";
    };
    window.addEventListener("scroll", onScroll, {passive:true});
    window.addEventListener("resize", onScroll);
    onScroll();
  }
  var revs = document.querySelectorAll(".reveal");
  if("IntersectionObserver" in window && revs.length){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, {rootMargin:"0px 0px -6% 0px", threshold:0.06});
    Array.prototype.forEach.call(revs, function(el){ io.observe(el); });
  } else {
    Array.prototype.forEach.call(revs, function(el){ el.classList.add("in"); });
  }
})();

/* card photo viewer */
(function(){
  function init(){
  var v = document.getElementById('photoViewer');
  if(!v) return;
  var im = v.querySelector('img'), last = null;
  function open(src, alt){
    if(!src) return;
    im.src = src; im.alt = alt || '';
    v.classList.add('on'); v.setAttribute('aria-hidden','false');
    document.body.classList.add('no-scroll');
    last = document.activeElement;
    var x = v.querySelector('.pv-x'); if(x) x.focus({preventScroll:true});
  }
  function close(){
    v.classList.remove('on'); v.setAttribute('aria-hidden','true');
    document.body.classList.remove('no-scroll');
    im.removeAttribute('src');
    if(last && last.focus) last.focus({preventScroll:true});
  }
  document.addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('.shot-open') : null;
    if(!b) return;
    e.preventDefault();
    open(b.getAttribute('data-photo'), b.getAttribute('data-alt'));
  });
  v.addEventListener('click', close);
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && v.classList.contains('on')) close();
  });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
