document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.getElementById("menuToggle");
    
    // دعم قراءة القائمة تلقائياً سواء كان معرّفها mobileMenu أو sideMenu
    const mobileMenu = document.getElementById("mobileMenu") || document.getElementById("sideMenu");
    let menuOverlay = document.getElementById("menuOverlay");

    // [حصانة برمجية] في حال عدم وجود عنصر التظليل بالـ HTML، يتم إنشاؤه تلقائياً برمجياً لتجنب أي خطأ
    if (!menuOverlay) {
        menuOverlay = document.createElement("div");
        menuOverlay.id = "menuOverlay";
        menuOverlay.className = "menu-backdrop";
        document.body.appendChild(menuOverlay);
    }

    const mainNav = document.getElementById("mainNav");

    // دالة فتح القائمة
    function openMenu() {
        document.body.classList.add("menu-open");
        if (menuToggle) {
            const icon = menuToggle.querySelector("i");
            if (icon) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");
            }
        }
    }

    // دالة إغلاق القائمة
    function closeMenu() {
        document.body.classList.remove("menu-open");
        if (menuToggle) {
            const icon = menuToggle.querySelector("i");
            if (icon) {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }
        }
    }

    // 1. تشغيل وإغلاق القائمة عند الضغط على زر الهامبرغر
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener("click", (e) => {
            e.stopPropagation(); // منع تداخل كليكات الإغلاق التلقائي
            if (document.body.classList.contains("menu-open")) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        // 2. إغلاق القائمة عند الضغط على طبقة التظليل الخلفية (الخلفية المعتمة)
        if (menuOverlay) {
            menuOverlay.addEventListener("click", closeMenu);
        }

        // 3. إغلاق القائمة تلقائياً عند الضغط على أي رابط بداخلها لتسهيل القفز السلس للقسم المختار
        const mobileLinks = mobileMenu.querySelectorAll("a");
        mobileLinks.forEach(link => {
            link.addEventListener("click", closeMenu);
        });
    }

    // 4. تأثير شريط الملاحة الرئيسي عند نزول الصفحة (تغيير الخلفية)
    if (mainNav) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 40) {
                mainNav.classList.add("scrolled");
            } else {
                mainNav.classList.remove("scrolled");
            }
        });
    }

    // 5. إغلاق القائمة تلقائياً وإعادة الموقع لوضعه الطبيعي عند تكبير شاشة المتصفح لأكثر من 1150 بكسل
    window.addEventListener("resize", () => {
        if (window.innerWidth > 1150) {
            if (document.body.classList.contains("menu-open")) {
                closeMenu();
            }
        }
    });
});
