(function () {
  // 「無料相談」「無料査定」ボタンから来たら、フォームの「ご相談の内容」に印を付ける
  var WANT = { "査定": "まず価格を知りたい", "相談": "相続した実家について相談したい" };
  document.querySelectorAll("[data-want]").forEach(function (a) {
    a.addEventListener("click", function () {
      var v = WANT[a.getAttribute("data-want")];
      if (!v) return;
      document.querySelectorAll('input[name="want[]"]').forEach(function (r) { if (r.value === v) r.checked = true; });
    });
  });

  // 連絡方法に合わせて、電話番号・メールアドレスの「必須／任意」を切り替える
  function syncNeed() {
    var c = document.querySelector('input[name="contact-way"]:checked');
    var way = c ? c.value : "";
    document.querySelectorAll("[data-need]").forEach(function (s) {
      var on = s.getAttribute("data-need") === way;
      s.textContent = on ? "必須" : "任意";
      s.classList.toggle("is-off", !on);
    });
  }
  document.querySelectorAll('input[name="contact-way"]').forEach(function (r) { r.addEventListener("change", syncNeed); });
  syncNeed();

  // 相談希望日は翌日以降
  var d = new Date(); d.setDate(d.getDate() + 1);
  var min = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  document.querySelectorAll('input[name="wish-date"]').forEach(function (i) { i.min = min; });

  // 送信完了：計測イベント＋（設定があれば）完了ページへ移動
  document.addEventListener("wpcf7mailsent", function (e) {
    var want = "";
    (e.detail && e.detail.inputs || []).forEach(function (i) { if (i.name === "want") want = i.value; });
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "nklt_form_submit", nklt_want: want });
    if (typeof window.gtag === "function") window.gtag("event", "generate_lead", { form: "nklt", want: want });
    if (window.NKLT && NKLT.thanksUrl) location.href = NKLT.thanksUrl;
  }, false);
})();
