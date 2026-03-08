document.addEventListener("DOMContentLoaded", function () {
    // التأكد من تحميل محتوى الصفحة قبل تنفيذ أي كود

    /* ===== البحث ===== */
    const searchInput = document.getElementById('globalSearch');
    // الحصول على عنصر حقل البحث من الصفحة

    if (searchInput) {
        // إضافة حدث عند الضغط على أي مفتاح داخل حقل البحث
        searchInput.addEventListener('keyup', (e) => {
            if (e.key === 'Enter') {
                // إذا ضغط المستخدم على Enter، نفذ الدالة search
                search();
            }
        });
    }

    function search() {
        // دالة البحث

        const query = searchInput.value.toLowerCase().trim();
        // أخذ نص البحث وتحويله لأحرف صغيرة وإزالة الفراغات الزائدة

        if (!query) return; 
        // إذا كان حقل البحث فارغ، لا نفعل شيئاً

        const searchMap = [
            // مصفوفة تحتوي على الكلمات المفتاحية وروابط الصفحات المرتبطة بها
            { keywords: ['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','نشاط','تمشية','لعب'], link: 'j.html' },
            { keywords: ['خدمات','الخدمات','dogtopia','camp bow wow'], link: 'services.html' },
            { keywords: ['من نحن','عن الشركة','about'], link: 'gallery.html' },
            { keywords: ['حجز','booking','احجز'], link: 'online-booking.html' },
            { keywords: ['آراء','تقييم','عملاء'], link: 'reviews.html' },
            { keywords: ['معرض','صور','فيديو'], link: 'gallery1.html' }
        ];

        let found = false; 
        // علم لتحديد ما إذا تم العثور على تطابق

        for (const item of searchMap) {
            for (const word of item.keywords) {
                if (query.includes(word.toLowerCase())) {
                    // إذا كان النص يحتوي على أي كلمة مفتاحية
                    window.location.href = item.link;
                    // إعادة التوجيه للصفحة المناسبة
                    found = true;
                    break;
                }
            }
            if (found) break; // إذا تم العثور على تطابق، نخرج من الحلقة
        }

        if (!found) {
            alert('لم يتم العثور على صفحة مطابقة للبحث.');
            // رسالة في حال عدم وجود نتيجة
        }
    }

    /* ===== فتح لوحة الوصول ===== */
    window.toggleAccessibility = function() {
        const panel = document.getElementById("accessibilityPanel");
        // الحصول على عنصر لوحة الوصول

        if (panel.style.display === "flex") {
            panel.style.display = "none"; 
            // إخفاء اللوحة إذا كانت مفتوحة
        } else {
            panel.style.display = "flex";
            // عرض اللوحة إذا كانت مخفية
        }
    };

    /* ===== تكبير وتصغير الخط ===== */
    let fontSize = 16; // حجم الخط الابتدائي بالبيكسل

    window.increaseFont = function() {
        fontSize += 2; 
        document.body.style.fontSize = fontSize + "px";
        // زيادة حجم الخط بمقدار 2 بيكسل
    };

    window.decreaseFont = function() {
        fontSize -= 2;
        if (fontSize < 12) fontSize = 12; 
        // الحد الأدنى لحجم الخط 12px
        document.body.style.fontSize = fontSize + "px";
    };

    /* ===== قارئ الشاشة ===== */
    let speech;

    window.readContent = function() {
        window.speechSynthesis.cancel();
        // إيقاف أي قراءة حالية

        const text = document.body.innerText;
        // أخذ كل نصوص الصفحة

        speech = new SpeechSynthesisUtterance(text);
        speech.lang = "ar-SA"; // ضبط اللغة العربية السعودية
        speech.rate = 1;       // سرعة القراءة
        speech.pitch = 1;      // درجة الصوت

        function setVoice() {
            const voices = speechSynthesis.getVoices();
            // الحصول على قائمة الأصوات المتاحة

            const arabicVoice = voices.find(v => v.lang.startsWith("ar"));
            // اختيار أول صوت عربي متاح

            if (arabicVoice) {
                speech.voice = arabicVoice;
            }

            window.speechSynthesis.speak(speech);
            // بدء القراءة
        }

        setVoice();
        // تشغيل الدالة فوراً

        /* إذا لم تكن الأصوات محملة بعد */
        speechSynthesis.onvoiceschanged = setVoice;
        // إعادة ضبط الصوت عند تحميله
    };

    /* ===== إيقاف القراءة ===== */
    window.stopReading = function() {
        window.speechSynthesis.cancel();
        // إيقاف قارئ الشاشة فوراً
    };

});