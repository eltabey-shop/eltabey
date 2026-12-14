// ===== بيانات بتتغير من هنا بس: رقم الواتساب وألبومات الصور =====
// الخدمات والأسعار والفروع مكتوبة HTML ثابت في index.html، وبتشتغل من غير جافاسكريبت.
window.SITE = {
  whatsapp: "201003669893",
  // ألبومات الصور: مفتاح = data-service بتاع الخدمة في index.html.
  // خدمة من غير صور = مفيش زرار ألبوم بيظهر خالص.
  // لإضافة صورة: حط الملف في فولدر images/ وضيف مساره، مثال:
  //   "metal-sign-lit": ["images/metal-1.jpg", "images/metal-2.jpg"],
  // وممكن كابشن: { src: "images/metal-1.jpg", caption: "يفطة معدن" }
  albums: {
    "wood-sign": [],
    "wood-sign-lit": [],
    "metal-sign-lit": [],
    "banner-vinyl-flex": [],
    "door-sign": [],
    "gate-wall-lettering": [],
    "business-cards": [],
    "id-cards-color-sep": [],
    "shields-trophies": [],
    "tshirts": [],
    "mugs": [],
    "pens": [],
    "medals": [],
    "marble-engraving": []
}
};
