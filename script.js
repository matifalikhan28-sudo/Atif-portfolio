// Smooth scroll for menu links
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener("click", function (e) {
    var target = document.querySelector(link.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Copy email button
var copyBtn = document.getElementById("copybtn");
if (copyBtn) {
  copyBtn.addEventListener("click", function () {
    var email = "matifalikhan28@gmail.com";
    var btn = this;
    function done() {
      btn.textContent = "\u2713 Copied!";
      setTimeout(function () { btn.textContent = "\uD83D\uDCCB Copy Email"; }, 2000);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(done, function () { prompt("Copy email:", email); });
    } else {
      prompt("Copy email:", email);
    }
  });
}
