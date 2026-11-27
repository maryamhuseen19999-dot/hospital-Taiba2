// تحميل الشريطين من ملفات منفصلة، مع بديل مدمج عند فتح المشروع محليًا على الهاتف.
document.addEventListener('DOMContentLoaded', async () => {
  const fallback = {
    'components/topbar.html': '<div class="topbar"><div class="topbar-inner"><span>☎ 01012345678</span><span>✉ info@taibahospital.com</span><span>⌖ مصر</span><div class="top-social"><a href="https://www.facebook.com/">Facebook</a><a href="https://www.youtube.com/">YouTube</a><a href="https://www.instagram.com/">Instagram</a></div></div></div>',
    'components/navbar.html': '<header class="site-header"><a class="brand" href="home.html"><span class="brand-mark">❤</span><span><strong>مستشفى طيبة</strong><small>لرعايتك .. صحتنا</small></span></a><nav class="main-nav"><a href="home.html#home">الرئيسية</a><a href="home.html#departments">الأقسام الطبية</a><a href="doctors.html">الأطباء</a><a href="booking.html">حجز موعد</a><a href="home.html#about">من نحن</a><a href="contact.html">تواصل معنا</a></nav></header>'
  };
  const slots = document.querySelectorAll('[data-include]');
  await Promise.all([...slots].map(async slot => {
    try {
      const response = await fetch(slot.dataset.include);
      if (!response.ok) throw new Error('fetch unavailable');
      slot.innerHTML = await response.text();
    } catch (error) {
      slot.innerHTML = fallback[slot.dataset.include] || '';
    }
  }));
});
