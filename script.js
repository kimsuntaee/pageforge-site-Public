/* 페이지포지 PageForge — 최소 스크립트
   1) 모바일 메뉴   2) 이메일 복사   3) 현재 섹션 표시   4) 헤더 그림자/연도
   스크립트가 없어도 페이지의 모든 내용과 링크는 그대로 동작합니다. */

(function () {
  "use strict";

  /* 1) 모바일 메뉴 -------------------------------------------------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    });

    // 메뉴에서 이동하면 닫는다
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "메뉴 열기");
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* 2) 이메일 복사 -------------------------------------------------- */
  var copyBtn = document.getElementById("copy-email");
  var status = document.getElementById("copy-status");

  function say(msg) {
    if (status) status.textContent = msg;
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var email = copyBtn.getAttribute("data-email") || "";
      var done = function () { say(email + " 을(를) 복사했습니다."); };
      var fail = function () { say("복사가 막혀 있습니다. 주소를 직접 선택해 주세요: " + email); };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done, function () {
          // 권한이 막힌 경우의 예비 방법
          try {
            var el = document.createElement("textarea");
            el.value = email;
            el.setAttribute("readonly", "");
            el.style.position = "fixed";
            el.style.opacity = "0";
            document.body.appendChild(el);
            el.select();
            var ok = document.execCommand("copy");
            document.body.removeChild(el);
            ok ? done() : fail();
          } catch (err) {
            fail();
          }
        });
      } else {
        fail();
      }
    });
  }

  /* 3) 지금 보고 있는 섹션 표시 ------------------------------------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var targets = links
    .map(function (a) {
      var el = document.querySelector(a.getAttribute("href"));
      return el ? { link: a, el: el } : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && targets.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var current = entry.target;
        links.forEach(function (a) {
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + current.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });

    targets.forEach(function (t) { io.observe(t.el); });
  }

  /* 4) 헤더 그림자 · 연도 ------------------------------------------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
