// يبني index.html و data.js من content.json — نفس الشكل اللي الموقع بيستخدمه.
(function(root){
  function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
  function waNum(c){ return String(c.whatsapp||"").replace(/\D/g,""); }
  function wa(c, msg){ return "https://wa.me/"+waNum(c)+"?text="+encodeURIComponent(msg); }
  var DEFAULT_MSG = "السلام عليكم، عايز أستفسر عن خدمة عندكم.";
  // رقم النسخة: بيتغير مع كل تعديل في style.css أو app.js عشان موبايل الزائر
  // ما يفضلش ماسك نسخة قديمة من الكاش.
  var V = "20261215s";
  function arNum(n){ return String(n).replace(/[0-9]/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[+d];}); }
  function countWord(n){ return n===1 ? "صنف واحد" : n===2 ? "صنفين" : arNum(n)+" أصناف"; }

  function renderSite(c){
    var o=[], a=function(s){o.push(s);};
    var hero=c.hero||{};
    a('<!doctype html>');
    a('<html lang="ar" dir="rtl">');
    a('<head>');
    a('<meta charset="utf-8">');
    a('<meta name="viewport" content="width=device-width,initial-scale=1">');
    a('<meta name="color-scheme" content="only light">');
    a('<meta name="theme-color" content="#faf6ef">');
    a('<title>'+esc(c.title)+'</title>');
    a('<meta name="description" content="'+esc(c.description)+'">');
    a('<link rel="stylesheet" href="style.css?v='+V+'">');
    a('<script>document.documentElement.className+=" js";</script>');
    a('</head>');
    a('<body>');
    a('<div class="progress" id="progress" aria-hidden="true"></div>');
    a('<header class="top">');
    a('  <div class="wrap bar">');
    a('    <a class="brand" href="#top"><span class="logo">ت</span><span>'+esc(c.brand)+'<small>'+esc(c.brandSub)+'</small></span><em class="lat">'+esc(c.lat)+'</em></a>');
    a('    <nav>');
    a('      <a href="#about">عن المكتب</a><a href="#services">الأصناف</a><a href="#prices">الأسعار</a><a href="#hours">المواعيد</a><a href="#contact">تواصل</a>');
    a('    </nav>');
    a('    <div class="cta">');
    a('      <a class="phone" href="tel:'+esc(c.phone)+'" dir="ltr">'+esc(c.phone)+'</a>');
    a('      <a class="btn wa" href="'+wa(c,DEFAULT_MSG)+'" target="_blank" rel="noopener">واتساب</a>');
    a('    </div>');
    a('  </div>');
    a('  <nav class="tabs" aria-label="أقسام الموقع"><div class="wrap tabs-in">');
    a('    <a href="#services">الأصناف</a>');
    a('    <a href="#prices">الأسعار</a>');
    a('    <a href="#hours">المواعيد</a>');
    a('    <a href="#contact" class="t-contact">تواصل</a>');
    a('  </div></nav>');
    a('</header>');
    a('<main id="top">');
    a('<section class="hero">');
    a('  <div class="hero-glow"></div>');
    a('  <div class="wrap hero-in">');
    a('    <div class="hero-copy">');
    a('      <p class="welcome"><span>'+esc(hero.welcome||"أهلا بك في مكتب التابعي للدعاية والإعلان")+'</span></p>');
    a('      <p class="eyebrow">'+esc(hero.eyebrow)+'</p>');
    a('      <h1>'+String(hero.title||"")+'</h1>');
    a('      <p class="lead">'+esc(hero.lead)+'</p>');
    if(hero.exp) a('      <p class="exp">'+esc(hero.exp)+'</p>');
    a('      <div class="actions"><a class="btn wa big" href="'+wa(c,DEFAULT_MSG)+'" target="_blank" rel="noopener">'+esc(hero.cta1)+'</a><a class="btn ghost big" href="#services">'+esc(hero.cta2)+'</a></div>');
    a('    </div>');
    a('    <div class="hero-shot"><img src="hero.png" alt="'+esc(c.brand)+'" width="900" height="900"></div>');
    a('  </div>');
    a('</section>');
    var ab = c.about || {};
    a('<section id="about" class="sec about">');
    a('  <div class="wrap">');
    a('    <h2>'+esc(ab.title||"عن المكتب")+'</h2>');
    a('    <p class="sub">'+esc(ab.sub||"")+'</p>');
    a('    <div class="about-grid">');
    a('      <p class="about-text reveal">'+esc(ab.text||"")+'</p>');
    a('      <div class="feats">');
    (ab.feats||[]).forEach(function(f){
      a('        <div class="feat reveal"><b>'+esc(f.title)+'</b><span>'+esc(f.text)+'</span></div>');
    });
    a('      </div>');
    a('    </div>');
    a('  </div>');
    a('</section>');
    a('<section id="services" class="wrap sec">');
    a('  <h2>الأصناف</h2>');
    a('  <p class="sub">تلات مجموعات أساسية: يفط ولوحات، مطبوعات، وهدايا وحفر. لو محتاج حاجة مش مكتوبة، اسأل برضه.</p>');
    a('  <div id="groups">');
    (c.groups||[]).forEach(function(g,n){
      a('    <div class="group reveal" id="group-'+(n+1)+'">');
      a('      <h3><span class="ic">'+esc(g.icon)+'</span>'+esc(g.title)+'</h3>');
      a('      <div class="cards">');
      (g.items||[]).forEach(function(it){
        a('        <article class="card" data-service="'+esc(it.id)+'">'
          +'<div class="shot">'+(it.photo
            ? '<button class="shot-open" type="button" data-photo="'+esc(it.photo)+'" data-alt="'+esc(it.name)+'" aria-label="اعرض صورة '+esc(it.name)+' كاملة"><img class="shot-img" src="'+esc(it.photo)+'" alt="'+esc(it.name)+'" loading="lazy"><span class="shot-zoom" aria-hidden="true">&#43;</span></button>'
            : '<span class="shot-ic" aria-hidden="true">'+esc(g.icon)+'</span><span class="shot-t" aria-hidden="true">'+esc(g.title)+'</span>')+'</div>'
          +'<div class="card-b"><h4>'+esc(it.name)+'</h4><p>'+esc(it.desc)+'</p>'
          +'<a class="chip" href="'+wa(c,"السلام عليكم، عايز أعرف سعر: "+it.name)+'" target="_blank" rel="noopener">اسأل عن السعر</a></div></article>');
      });
      a('      </div>');
      a('    </div>');
    });
    a('  </div>');
    a('</section>');
    a('<section id="prices" class="wrap sec">');
    a('  <h2>الأسعار</h2>');
    a('  <p class="sub">السعر بيختلف حسب المقاس والخامة والكمية. اتصل بنا ونديك سعر واضح.</p>');
    a('  <div id="pricelist" class="pricelist">');
    (c.groups||[]).forEach(function(g){
      a('    <div class="pgroup reveal">');
      a('      <h3>'+esc(g.title)+'</h3>');
      (g.items||[]).forEach(function(it){
        var label = (it.price && String(it.price).trim()) ? esc(it.price) : 'اسأل عن السعر';
        a('      <a class="prow" href="'+wa(c,"السلام عليكم، عايز أعرف سعر: "+it.name)+'" target="_blank" rel="noopener"><span>'+esc(it.name)+'</span><b class="call">'+label+'</b></a>');
      });
      a('    </div>');
    });
    a('  </div>');
    a('</section>');
    a('<section id="hours" class="wrap sec">');
    a('  <h2>مواعيد العمل</h2>');
    a('  <p class="sub">الفرع الأول بيفتح من الظهر، والثاني من المغرب لحد بالليل.</p>');
    a('  <div class="hours">');
    (c.hours||[]).forEach(function(h){
      a('    <div class="hcard reveal"><b>'+esc(h.name)+'</b><span>'+esc(h.time)+'</span></div>');
    });
    a('  </div>');
    a('</section>');
    a('<section id="contact" class="sec alt">');
    a('  <div class="wrap two">');
    a('    <div>');
    a('      <h2>تواصل معنا</h2>');
    a('      <ul class="info">');
    a('        <li><b>واتساب</b><a href="'+wa(c,DEFAULT_MSG)+'" target="_blank" rel="noopener">ابعت رسالة على واتساب</a></li>');
    a('        <li><b>التليفون</b><a href="tel:'+esc(c.phone)+'" dir="ltr">'+esc(c.phone)+'</a></li>');
    a('        <li><b>الفروع</b><span id="addr">'+(c.branches||[]).map(function(b){return '<span class="br">'+esc(b)+'</span>';}).join('')+'</span></li>');
    a('      </ul>');
    a('    </div>');
    a('    <div class="form" id="form">');
    a('      <h3>ابعت طلبك</h3>');
    a('      <label>الاسم<input name="name" id="fName" autocomplete="name"></label>');
    a('      <label>الخدمة<select name="service" id="svcSel">');
    a('        <option value="">اختار الخدمة</option>');
    (c.groups||[]).forEach(function(g){
      a('        <optgroup label="'+esc(g.title)+'">');
      (g.items||[]).forEach(function(it){ a('          <option>'+esc(it.name)+'</option>'); });
      a('        </optgroup>');
    });
    a('        <option>حاجة تانية</option>');
    a('      </select></label>');
    a('      <label>تفاصيل الطلب (المقاس، الكمية، الكلام المكتوب)<textarea name="details" id="fDetails" rows="4"></textarea></label>');
    a('      <a class="btn wa big" id="formBtn" href="'+wa(c,DEFAULT_MSG)+'" target="_blank" rel="noopener">افتح واتساب وابعت</a>');
    a('      <p class="note">الزرار بيفتح واتساب برسالة جاهزة، وإنت اللي بتبعتها.</p>');
    a('    </div>');
    a('  </div>');
    a('</section>');
    a('</main>');
    a('<footer><div class="wrap">© '+esc(c.brand)+' '+esc(c.brandSub)+' · '+esc(c.lat)+'</div></footer>');
    a('<div id="album" class="album" role="dialog" aria-modal="true" aria-label="ألبوم الصور" hidden>');
    a('  <div class="al-top"><b id="alTitle"></b><span id="alCount" dir="rtl"></span><button type="button" id="alClose" aria-label="إغلاق">✕</button></div>');
    a('  <div class="al-stage" id="alStage">');
    a('    <button type="button" class="al-nav al-prev" id="alPrev" aria-label="السابق">›</button>');
    a('    <figure><img id="alImg" alt=""><figcaption id="alCap"></figcaption></figure>');
    a('    <button type="button" class="al-nav al-next" id="alNext" aria-label="التالي">‹</button>');
    a('  </div>');
    a('</div>');
    a('<script src="data.js?v='+V+'"></script>');
    a('<script src="app.js?v='+V+'"></script>');
    a('    <div class="photo-view" id="photoViewer" role="dialog" aria-modal="true" aria-label="صورة الخدمة" aria-hidden="true">'
      +'<button class="pv-x" type="button" aria-label="إغلاق الصورة">&times;</button>'
      +'<img alt="">'
      +'</div>');
    a('</body>');
    a('</html>');
    var html = o.join("\n") + "\n";

    var d = '// ===== بيانات بتتغير من هنا بس: رقم الواتساب وألبومات الصور =====\n';
    d += '// الخدمات والأسعار والفروع مكتوبة HTML ثابت في index.html، وبتشتغل من غير جافاسكريبت.\n';
    d += 'window.SITE = {\n';
    d += '  whatsapp: "' + waNum(c) + '",\n';
    d += '  // ألبومات الصور: مفتاح = data-service بتاع الخدمة في index.html.\n';
    d += '  // خدمة من غير صور = مفيش زرار ألبوم بيظهر خالص.\n';
    d += '  // لإضافة صورة: حط الملف في فولدر images/ وضيف مساره، مثال:\n';
    d += '  //   "metal-sign-lit": ["images/metal-1.jpg", "images/metal-2.jpg"],\n';
    d += '  // وممكن كابشن: { src: "images/metal-1.jpg", caption: "يفطة معدن" }\n';
    d += '  albums: ' + JSON.stringify(c.albums||{}, null, 4) + '\n';
    d += '};\n';
    return { html: html, dataJs: d };
  }
  root.renderSite = renderSite;
  if (typeof module !== "undefined" && module.exports) module.exports = { renderSite: renderSite };
})(typeof window !== "undefined" ? window : globalThis);
