const company = {
  logo: "assets/logo.png",
  name: "Hoàng Anh Lâm",
  legalName: "Công ty TNHH Thương mại và Xây dựng",
  phone: "0915 361 371",
  phoneAlt: "0965 361 371",
  address: "113/48 Phan Chu Trinh - Phường 3 Bảo Lộc - Lâm Đồng",
  emails: ["lamlh.hal@gmail.com", "lamlh.dhd@gmail.com"]
};

const currentYear = new Date().getFullYear();

const navItems = [
  ["home", "Trang chủ"],
  ["about", "Giới thiệu"],
  ["services", "Dịch vụ"],
  ["contact", "Liên hệ"]
];

const services = [
  {
    title: "Kinh doanh - môi giới bất động sản",
    icon: '<path d="M6 25 24 10l18 15M12 23v18h24V23M18 41v-9h12v9M11 34c5 0 7-6 13-6s8 6 13 6" />'
  },
  {
    title: "Kinh doanh VLXD, trang trí nội thất gia đình",
    icon: '<path d="M6 16h12v10H6Zm12 0h12v10H18Zm12 0h12v10H30ZM12 26h12v10H12Zm12 0h12v10H24Z" />'
  },
  {
    title: "Kinh doanh thiết bị điện - điện tử",
    icon: '<path d="M17 4v18m14-18v18M12 22h24v6a12 12 0 0 1-24 0Zm12 18v4" />'
  },
  {
    title: "Thiết kế và xây dựng nhà ở",
    icon: '<path d="M6 22 24 7l18 15M11 20v22h26V20M18 42V29h12v13M31 15h9v23M31 23h5m-5 7h5" />'
  },
  {
    title: "Xây dựng công trình điện dân dụng",
    icon: '<path d="M24 4v40M10 44l14-40 14 40M13 34h22M16 25h16M19 16h10M8 44h32" />'
  },
  {
    title: "Sửa chữa bảo trì hệ thống điện dân dụng",
    icon: '<path d="m10 38 12-12M8 32l8 8M32 7l9 9-8 8-9-9Zm-8 20 7 7M35 31l6 6m-6 0 6-6M7 8l14 14" />'
  },
  {
    title: "Hợp đồng tham quan du lịch - đưa đón sân bay",
    icon: '<path d="M10 29h25l5 6H8l2-6Zm5 0 4-9h12l4 9M18 35v4m16-4v4M16 20l-8-4m24 4 8-4M20 15h8" />'
  }
];

const values = [
  {
    title: "Tư vấn tận tâm",
    text: "Lắng nghe nhu cầu, đưa giải pháp phù hợp",
    icon: '<path d="M18 24a8 8 0 1 0-8-8 8 8 0 0 0 8 8Zm12-2a7 7 0 1 0-5.4-11.5M4 42v-4a12 12 0 0 1 24 0v4m4 0v-3a10 10 0 0 0-8-9.8m8 .8a10 10 0 0 1 12 9.8V42" />'
  },
  {
    title: "Thi công gọn gàng",
    text: "Đúng tiến độ, đảm bảo chất lượng",
    icon: '<path d="M8 36h32M12 36V24a12 12 0 0 1 24 0v12M20 36V12m8 24V12m-4-6v6M6 42h36" />'
  },
  {
    title: "Chi phí hợp lý",
    text: "Báo giá minh bạch, không phát sinh",
    icon: '<path d="M24 44a20 20 0 1 0 0-40 20 20 0 0 0 0 40Zm0-30v20m7-14c0-3-2.8-5-7-5s-7 2-7 5 2.5 4.2 7 5 7 2 7 5-2.8 5-7 5-7-2-7-5" />'
  }
];

function svg(content, className = "") {
  return `<svg class="${className}" viewBox="0 0 48 48" aria-hidden="true">${content}</svg>`;
}

function navLinks(className = "") {
  return navItems
    .map(([id, label]) => `<a class="${id === "home" ? "active" : ""} ${className}" href="#${id}">${label}</a>`)
    .join("");
}

function renderApp() {
  document.querySelector("#app").innerHTML = `
    <header class="site-header">
      <a class="brand" href="#home" aria-label="${company.name}">
        <img src="${company.logo}" alt="Logo ${company.name}" />
        <span>
          <small>${company.legalName}</small>
          <strong>${company.name}</strong>
        </span>
      </a>

      <button class="menu-toggle" type="button" aria-label="Mở menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>

      <nav class="main-nav" aria-label="Điều hướng chính">
        ${navLinks("nav-link")}
      </nav>

      <a class="hotline" href="tel:0915361371">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7A2 2 0 0 1 22 16.9Z" />
        </svg>
        ${company.phone}
      </a>
    </header>

    <main id="home">
      <section class="hero reveal">
        <div class="hero-copy">
          <div class="hero-copy-inner">
            <h1>Giải pháp xây dựng và thương mại cho gia đình và công trình dân dụng</h1>
            <p>
              Doanh nghiệp trẻ tại Bảo Lộc - Lâm Đồng, chúng tôi mang đến giải pháp thực tế, thi công gọn gàng, chi phí hợp lý, đồng hành cùng khách hàng từ ý tưởng đến hoàn thiện.
            </p>
            <div class="hero-actions">
              <a class="btn primary" href="#services">Xem dịch vụ <span aria-hidden="true">→</span></a>
              <a class="btn secondary" href="#contact">Liên hệ tư vấn <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </div>
        <div class="hero-media" aria-hidden="true">
          <img src="assets/hero-house.jpg" alt="" />
        </div>
      </section>

      <section id="about" class="about section reveal">
        <div class="about-media">
          <img src="assets/director.jpg" alt="Giám đốc Lê Hồng Lâm tại văn phòng" />
        </div>
        <div class="about-copy">
          <h2>Về chúng tôi</h2>
          <p>
            Công ty TNHH Thương mại và Xây dựng Hoàng Anh Lâm là doanh nghiệp mới khởi nghiệp tại Bảo Lộc - Lâm Đồng, hoạt động trong lĩnh vực xây dựng và thương mại, phục vụ gia đình, công trình dân dụng.
          </p>
          <p>
            Chúng tôi đặt chữ Tín và sự Tận tâm lên hàng đầu, luôn lắng nghe và đưa ra giải pháp phù hợp với nhu cầu và ngân sách của khách hàng.
          </p>
          <p class="signature"><strong>Lê Hồng Lâm</strong><span>Giám Đốc</span></p>
          <div class="values">
            ${values.map((value) => `
              <article>
                ${svg(value.icon)}
                <span><strong>${value.title}</strong><small>${value.text}</small></span>
              </article>
            `).join("")}
          </div>
        </div>
      </section>

      <section id="services" class="services section reveal">
        <h2>Dịch vụ của chúng tôi</h2>
        <div class="service-grid">
          ${services.map((service, index) => `
            <article class="service-card" style="--delay: ${index * 70}ms">
              ${svg(service.icon)}
              <h3>${service.title}</h3>
            </article>
          `).join("")}
        </div>
      </section>

      <section class="why reveal">
        <div class="why-copy">
          <h2>Vì sao chọn chúng tôi?</h2>
          <ul>
            <li>Doanh nghiệp trẻ, nhiệt huyết, làm việc với tinh thần trách nhiệm cao.</li>
            <li>Hiểu khách hàng địa phương, hỗ trợ nhanh chóng tại Bảo Lộc - Lâm Đồng.</li>
            <li>Giải pháp thực tế, thi công gọn gàng, tối ưu chi phí.</li>
            <li>Đồng hành từ tư vấn, triển khai đến bàn giao và hỗ trợ sau dịch vụ.</li>
          </ul>
        </div>
        <img src="assets/planning.jpg" alt="Bản vẽ công trình và thiết bị thi công" />
      </section>

    </main>

    <footer id="contact" class="site-footer reveal">
      <div class="footer-top">
        <div class="footer-company">
          <div class="footer-brand">
            <img src="${company.logo}" alt="" />
            <span>
              <small>${company.legalName}</small>
              <strong>${company.name}</strong>
            </span>
          </div>
          <p>Đồng hành cùng gia đình và công trình dân dụng tại Bảo Lộc - Lâm Đồng với giải pháp thực tế, rõ chi phí và thi công gọn gàng.</p>
        </div>

      </div>

      <div class="footer-contact">
        <h2>Liên hệ với chúng tôi</h2>
        <div class="footer-contact-grid">
          <article>
            ${svg('<path d="M40 20c0 12-16 24-16 24S8 32 8 20a16 16 0 1 1 32 0Z" /><circle cx="24" cy="20" r="5" />')}
            <span><strong>Địa chỉ</strong>${company.address}</span>
          </article>
          <article>
            ${svg('<path d="M42 33v6a4 4 0 0 1-4.4 4A36 36 0 0 1 5 10.4 4 4 0 0 1 9 6h6a4 4 0 0 1 4 3.4c.3 2 .7 3.9 1.4 5.7a4 4 0 0 1-.9 4.2L17 21.8A29 29 0 0 0 26.2 31l2.5-2.5a4 4 0 0 1 4.2-.9c1.8.7 3.7 1.1 5.7 1.4A4 4 0 0 1 42 33Z" />')}
            <span><strong>Điện thoại</strong><a href="tel:0915361371">${company.phone}</a> - <a href="tel:0965361371">${company.phoneAlt}</a></span>
          </article>
          <article>
            ${svg('<path d="M6 12h36v24H6Zm0 0 18 15 18-15" />')}
            <span><strong>Email</strong>${company.emails.map((email) => `<a href="mailto:${email}">${email}</a>`).join("")}</span>
          </article>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© ${currentYear} ${company.legalName} ${company.name}</span>
        <span>Website giới thiệu doanh nghiệp</span>
      </div>
    </footer>
  `;
}

function setupNavigation() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  const links = [...document.querySelectorAll(".main-nav a")];
  const sections = navItems.map(([id]) => document.getElementById(id)).filter(Boolean);

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  const setActive = () => {
    header.classList.toggle("scrolled", window.scrollY > 8);

    const current = sections.reduce((active, section) => {
      const rect = section.getBoundingClientRect();
      return rect.top <= 150 ? section.id : active;
    }, "home");

    links.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  };

  setActive();
  window.addEventListener("scroll", setActive, { passive: true });
}

function setupRevealTransitions() {
  const revealItems = document.querySelectorAll(".reveal, .service-card, .footer-contact article");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

renderApp();
setupNavigation();
setupRevealTransitions();
