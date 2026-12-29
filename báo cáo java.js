document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileMenu();
  initProjectFilter();
  initProjectModal();
  initContactForm();
  initBackToTop();
});

const projectsData = [
  {
    title: "Website Portfolio Cá nhân",
    problem: "Sinh viên ngành Công nghệ thông tin cần một trang web giới thiệu bản thân, năng lực chuyên môn và các dự án đã thực hiện theo bố cục rõ ràng, dễ tìm hiểu.",
    features: [
      "Thanh điều hướng cố định có liên kết đến các phần và thu gọn thành menu trên điện thoại.",
      "Chuyển đổi giao diện sáng/tối và lưu lựa chọn người dùng bằng localStorage.",
      "Lọc dự án theo nhóm và mở hộp thoại xem chi tiết từng dự án.",
      "Biểu mẫu liên hệ kiểm tra dữ liệu hợp lệ và hiển thị thông báo mô phỏng."
    ],
    contribution: "Tự lên bố cục 8 khu vực theo yêu cầu đề tài, viết mã nguồn HTML5, CSS3 và JavaScript thuần, tích hợp thông tin cá nhân và tài nguyên của bản thân.",
    challenges: "Đảm bảo thanh điều hướng cố định không che mất tiêu đề các khu vực khi cuộn tới và hỗ trợ đóng hộp thoại bằng phím Escape.",
    lessons: "Rèn luyện cách tổ chức mã JavaScript thành các hàm có nhiệm vụ rõ ràng, gắn sự kiện bằng addEventListener và tối ưu trải nghiệm trên nhiều kích thước màn hình."
  },
  {
    title: "Hệ thống Quản lý Sách Thư viện",
    problem: "Đồ án học phần Lập trình Hướng đối tượng: Quản lý danh sách sách giáo khoa và sách tham khảo, xử lý các quy tắc tính tiền theo từng loại sách.",
    features: [
      "Quản lý thông tin sách giáo khoa và sách tham khảo thông qua các lớp đối tượng.",
      "Đóng gói thuộc tính và kiểm tra tính hợp lệ của dữ liệu đầu vào.",
      "Tính tổng thành tiền cho từng nhóm sách và các giá trị thống kê cơ bản."
    ],
    contribution: "Xây dựng cấu trúc lớp kế thừa (lớp cha và các lớp sách chuyên biệt), cài đặt phương thức xử lý danh sách và kiểm thử các trường hợp nhập liệu.",
    challenges: "Xử lý các tình huống nhập dữ liệu sai định dạng hoặc luồng đọc dữ liệu liên tiếp dễ gây lỗi.",
    lessons: "Nắm vững hơn cách tổ chức mã hướng đối tượng, chia nhỏ phương thức và kiểm tra kỹ dữ liệu đầu vào trước khi xử lý."
  },
  {
    title: "Landing Page Quán Cà Phê Nghệ Thuật",
    problem: "Bài tập thực hành môn Thiết kế Web: Xây dựng trang giới thiệu không gian và thực đơn quán cà phê hiển thị gọn gàng trên cả điện thoại lẫn máy tính.",
    features: [
      "Bố cục trang cuộn dọc rõ ràng với các khu vực giới thiệu, danh mục và thông tin liên hệ.",
      "Sử dụng Flexbox và Grid để sắp xếp thẻ nội dung và căn chỉnh bố cục cân đối.",
      "Tương thích giao diện ở các độ rộng màn hình phổ biến như 390px, 768px và 1280px."
    ],
    contribution: "Thực hiện dựng cấu trúc HTML5, định dạng giao diện CSS3 và căn chỉnh hình ảnh minh họa tải từ máy để không bị méo.",
    challenges: "Giữ bố cục không bị tràn ngang và không che nội dung khi thu nhỏ màn hình về kích thước điện thoại.",
    lessons: "Hiểu rõ hơn cách phối hợp Flexbox và Grid cùng media query để thiết kế giao diện responsive mượt mà."
  }
];

function initThemeToggle() {
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const rootElement = document.documentElement;

  if (!themeToggleBtn || !themeIcon) return;

  const savedTheme = localStorage.getItem("tuanminh-portfolio-theme") || "light";
  applyTheme(savedTheme);

  themeToggleBtn.addEventListener("click", () => {
    const currentTheme = rootElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem("tuanminh-portfolio-theme", nextTheme);
  });

  function applyTheme(theme) {
    if (theme === "dark") {
      rootElement.setAttribute("data-theme", "dark");
      themeIcon.textContent = "☀️";
    } else {
      rootElement.removeAttribute("data-theme");
      themeIcon.textContent = "🌙";
    }
  }
}

function initMobileMenu() {
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (!menuToggle || !navMenu) return;

  const navLinks = navMenu.querySelectorAll(".nav-link");

  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

function initProjectFilter() {
  const filterButtons = document.querySelectorAll("[data-filter]");
  const projectCards = document.querySelectorAll("[data-category]");

  if (!filterButtons.length || !projectCards.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const selectedCategory = btn.getAttribute("data-filter");

      projectCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");
        if (selectedCategory === "all" || cardCategory === selectedCategory) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });
}

function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const closeBtn = document.getElementById("modal-close");
  const overlay = document.getElementById("modal-overlay");
  const detailButtons = document.querySelectorAll(".view-detail-btn");

  if (!modal || !modalTitle || !modalBody || !closeBtn || !overlay) return;

  detailButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = Number(btn.getAttribute("data-project-id"));
      const project = projectsData[index];
      if (!project) return;

      modalTitle.textContent = project.title;
      modalBody.innerHTML = `
        <h4>Bài toán cần giải quyết</h4>
        <p>${project.problem}</p>
        <h4>Các chức năng chính</h4>
        <ul>${project.features.map((item) => `<li>${item}</li>`).join("")}</ul>
        <h4>Đóng góp cá nhân</h4>
        <p>${project.contribution}</p>
        <h4>Khó khăn và cách xử lý</h4>
        <p>${project.challenges}</p>
        <h4>Kết quả và bài học rút ra</h4>
        <p>${project.lessons}</p>
      `;

      modal.hidden = false;
      closeBtn.focus();
    });
  });

  function closeModal() {
    modal.hidden = true;
  }

  closeBtn.addEventListener("click", closeModal);
  overlay.addEventListener("click", closeModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const fullnameInput = document.getElementById("fullname");
  const emailInput = document.getElementById("email");
  const subjectInput = document.getElementById("subject");
  const messageInput = document.getElementById("message");
  const feedbackBox = document.getElementById("form-feedback");

  if (!form || !fullnameInput || !emailInput || !subjectInput || !messageInput || !feedbackBox) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    feedbackBox.className = "form-feedback";
    feedbackBox.textContent = "";

    const isNameValid = validateFullname();
    const isEmailValid = validateEmail();
    const isSubjectValid = validateSubject();
    const isMessageValid = validateMessage();

    if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
      feedbackBox.textContent = "Dữ liệu đã nhập hợp lệ. Đây là biểu mẫu mô phỏng, thông tin chưa được gửi.";
      feedbackBox.classList.add("success");
      form.reset();
    }
  });

  function setError(input, errorId, message) {
    const errorElement = document.getElementById(errorId);
    if (message) {
      input.classList.add("invalid");
      if (errorElement) errorElement.textContent = message;
      return false;
    } else {
      input.classList.remove("invalid");
      if (errorElement) errorElement.textContent = "";
      return true;
    }
  }

  function validateFullname() {
    const val = fullnameInput.value.trim();
    if (!val) {
      return setError(fullnameInput, "error-fullname", "Vui lòng nhập họ tên, không chỉ chứa khoảng trắng.");
    }
    return setError(fullnameInput, "error-fullname", "");
  }

  function validateEmail() {
    const val = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!val) {
      return setError(emailInput, "error-email", "Vui lòng nhập địa chỉ email.");
    }
    if (!emailRegex.test(val)) {
      return setError(emailInput, "error-email", "Email chưa đúng định dạng cơ bản.");
    }
    return setError(emailInput, "error-email", "");
  }

  function validateSubject() {
    const val = subjectInput.value.trim();
    if (!val) {
      return setError(subjectInput, "error-subject", "Vui lòng nhập chủ đề.");
    }
    if (val.length < 5) {
      return setError(subjectInput, "error-subject", "Chủ đề phải có ít nhất 5 ký tự.");
    }
    return setError(subjectInput, "error-subject", "");
  }

  function validateMessage() {
    const val = messageInput.value.trim();
    if (!val) {
      return setError(messageInput, "error-message", "Vui lòng nhập nội dung tin nhắn.");
    }
    if (val.length < 20) {
      return setError(messageInput, "error-message", "Nội dung phải có ít nhất 20 ký tự.");
    }
    return setError(messageInput, "error-message", "");
  }
}

function initBackToTop() {
  const backToTopBtn = document.getElementById("back-to-top");
  if (!backToTopBtn) return;

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}