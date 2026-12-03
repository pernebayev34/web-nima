// ================= Mavzu (dark / light) =================
      const root = document.documentElement;
      const themeToggle = document.getElementById("themeToggle");

      function applyTheme(theme) {
        root.setAttribute("data-theme", theme);
        try {
          localStorage.setItem("theme", theme);
        } catch {
          /* localStorage mavjud bo'lmasa, jim o'tamiz */
        }
      }

      // Saqlangan yoki tizim mavzusini qo'llash
      let savedTheme = null;
      try {
        savedTheme = localStorage.getItem("theme");
      } catch {
        savedTheme = null;
      }
      const systemDark =
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches;

      applyTheme(savedTheme || (systemDark ? "dark" : "light"));

      themeToggle.addEventListener("click", function () {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
      });

      // ================= Mobil menyu =================
      const menuToggle = document.getElementById("menuToggle");
      const navMenu = document.getElementById("navMenu");

      menuToggle.addEventListener("click", function () {
        const isOpen = navMenu.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });

      // Havola bosilganda mobil menyuni yopish
      navMenu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          navMenu.classList.remove("open");
          menuToggle.setAttribute("aria-expanded", "false");
        });
      });

      // ================= Scroll animatsiyasi =================
      const revealEls = document.querySelectorAll("[data-reveal]");
      if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.12 }
        );
        revealEls.forEach(function (el) {
          revealObserver.observe(el);
        });
      } else {
        revealEls.forEach(function (el) {
          el.classList.add("visible");
        });
      }

      // ================= Navigatsiyada faol bo'lim =================
      const navAnchors = Array.prototype.slice.call(
        document.querySelectorAll(".nav-links a")
      );
      const spySections = navAnchors
        .map(function (a) {
          return document.querySelector(a.getAttribute("href"));
        })
        .filter(Boolean);

      if ("IntersectionObserver" in window && spySections.length) {
        const spy = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                navAnchors.forEach(function (a) {
                  a.classList.toggle(
                    "active",
                    a.getAttribute("href") === "#" + entry.target.id
                  );
                });
              }
            });
          },
          { rootMargin: "-45% 0px -50% 0px" }
        );
        spySections.forEach(function (s) {
          spy.observe(s);
        });
      }

      // ================= Jonli muharrir =================
      const editor = document.getElementById("editor");
      const preview = document.getElementById("preview");

      // Tayyor misollar
      const examples = {
        basic: `<h1>Salom!</h1>\n<p>Bu mening birinchi sahifam.</p>\n<button>Meni bos</button>`,
        list: `<h2>Sevimli mevalar</h2>\n<ul>\n  <li>Olma</li>\n  <li>Banan</li>\n  <li>Uzum</li>\n</ul>`,
        style: `<h1 style="color:#2563eb">Rangli sarlavha</h1>\n<p style="background:#fef3c7;padding:12px;border-radius:8px">Bu matn sariq blokda.</p>`,
        image: `<h2>Rasm o'rni</h2>\n<div style="width:220px;height:130px;border-radius:14px;background:linear-gradient(135deg,#2563eb,#f59e0b)"></div>`,
      };

      // Iframe ichidagi asosiy ko'rinish (barcha namunalarga qo'shiladi)
      function buildPreview(code) {
        return (
          "<!doctype html><html><head><meta charset='utf-8'><style>" +
          "body{font-family:Arial,Helvetica,sans-serif;padding:16px;color:#0f172a;line-height:1.55}" +
          "h1,h2{color:#2563eb;margin:0 0 10px}" +
          "button{padding:9px 16px;border:0;border-radius:8px;background:#2563eb;color:#fff;cursor:pointer;font-size:14px}" +
          "button:hover{background:#1d4ed8}" +
          "ul{padding-left:20px}li{margin:4px 0}" +
          "</style></head><body>" +
          code +
          "</body></html>"
        );
      }

      function updatePreview() {
        preview.srcdoc = buildPreview(editor.value);
      }

      // Yozilganda kichik kechikish bilan yangilash (silliq ishlashi uchun)
      let typingTimer;
      editor.addEventListener("input", function () {
        clearTimeout(typingTimer);
        typingTimer = setTimeout(updatePreview, 120);
      });

      // Dastlabki kodni o'rnatish
      editor.value = examples.basic;
      updatePreview();

      // Misol tugmalari
      document.querySelectorAll("[data-example]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const key = btn.getAttribute("data-example");
          editor.value = examples[key];
          updatePreview();
          editor.focus();
        });
      });

      // ================= FAQ (bir vaqtda bitta ochiq) =================
      const faqItems = document.querySelectorAll(".faq-item");
      faqItems.forEach(function (item) {
        item.addEventListener("toggle", function () {
          if (item.open) {
            faqItems.forEach(function (other) {
              if (other !== item) other.open = false;
            });
          }
        });
      });

      // ================= Viktorina =================
      const quizForm = document.getElementById("quizForm");
      const quizResult = document.getElementById("quizResult");
      const quizReset = document.getElementById("quizReset");
      // Har bir savol uchun to'g'ri javob (0 dan boshlanadi)
      const answers = [0, 1, 2, 3, 0];

      quizForm.addEventListener("submit", function (event) {
        event.preventDefault();

        let score = 0;
        let answered = 0;

        answers.forEach(function (correct, index) {
          const qName = "q" + (index + 1);
          const options = quizForm.querySelectorAll(
            'input[name="' + qName + '"]'
          );

          // Oldingi belgilarni tozalash + to'g'ri javobni belgilash
          options.forEach(function (opt) {
            const label = opt.closest("label");
            label.classList.remove("correct", "wrong");
            if (Number(opt.value) === correct) {
              label.classList.add("correct");
            }
          });

          const chosen = quizForm.querySelector(
            'input[name="' + qName + '"]:checked'
          );

          if (chosen) {
            answered++;
            if (Number(chosen.value) === correct) {
              score++;
            } else {
              chosen.closest("label").classList.add("wrong");
            }
          }
        });

        const total = answers.length;
        let message;
        if (answered < total) {
          message = "Ba'zi savollarga javob bermadingiz. Yashil — to'g'ri, qizil — xato javob.";
        } else if (score === total) {
          message = "Ajoyib! Siz mavzuni mukammal tushungansiz.";
        } else if (score >= 3) {
          message = "Yaxshi natija! Yana bir bor ko'rib chiqsangiz, mukammal bo'ladi.";
        } else {
          message = "Boshlanish yaxshi! Sahifani yana o'qib chiqib, qayta urinib ko'ring.";
        }

        quizResult.innerHTML =
          "<strong>Natija: " +
          score +
          " / " +
          total +
          " to'g'ri javob</strong><p>" +
          message +
          "</p>";
        quizResult.classList.add("show");
        quizResult.scrollIntoView({ behavior: "smooth", block: "center" });
      });

      // Qayta urinish
      quizReset.addEventListener("click", function () {
        quizForm.reset();
        quizForm
          .querySelectorAll(".opt")
          .forEach(function (label) {
            label.classList.remove("correct", "wrong");
          });
        quizResult.classList.remove("show");
        quizResult.innerHTML = "";
      });

      // ================= Footer yili =================
      document.getElementById("year").textContent = new Date().getFullYear();
    