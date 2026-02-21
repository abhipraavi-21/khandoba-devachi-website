(() => {
  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* Preloader: hide on load or after 3s, then remove from layout */
  (function initPreloader() {
    var preloader = document.getElementById("preloader");
    if (!preloader) return;
    document.body.classList.add("preloader-active");
    var done = false;
    function hidePreloader() {
      if (done) return;
      done = true;
      preloader.classList.add("preloader--hide");
      preloader.addEventListener("transitionend", function onEnd() {
        preloader.removeEventListener("transitionend", onEnd);
        preloader.style.display = "none";
        document.body.classList.remove("preloader-active");
      }, { once: true });
    }
    window.addEventListener("load", hidePreloader);
    setTimeout(hidePreloader, 3000);
  })();

  const state = {
    lang: "mr",
  };

  const translations = {
    mr: {
      brand_name: "श्री खंडोबा देवाची",
      brand_tag: "भक्ती • श्रद्धा • परंपरा",
      lang_en: "EN",
      lang_mr: "मराठी",
      page_title_home: "श्री खंडोबा देवाची",
      page_title_about: "मंदिर परिचय - श्री खंडोबा देवाची",
      page_title_puja: "पूजा व सेवा - श्री खंडोबा देवाची",
      page_title_events: "उत्सव व विधी - श्री खंडोबा देवाची",
      page_title_gallery: "गॅलरी - श्री खंडोबा देवाची",
      page_title_contact: "संपर्क - श्री खंडोबा देवाची",

      nav_home: "मुख्यपृष्ठ",
      nav_about: "मंदिर परिचय",
      nav_puja: "पूजा व सेवा",
      nav_events: "उत्सव व विधी",
      nav_gallery: "गॅलरी",
      nav_contact: "संपर्क",

      home_hero_badge: "जेजुरी • श्री खंडोबा",
      home_hero_title: "श्री खंडोबा देवाची",
      home_hero_subtitle: "भक्ती, श्रद्धा आणि परंपरा",
      home_hero_desc:
        "पवित्र पूजा, धार्मिक उपक्रम व भक्तांसाठी मार्गदर्शन—विश्वासाने आणि आदराने.",
      cta_view_pujas: "पूजा पहा",
      cta_contact_temple: "मंदिर संपर्क",

      ui_close: "बंद करा",
      ui_open_menu: "मेनू उघडा",
      ui_close_menu: "मेनू बंद करा",
      ui_menu: "मेनू",
      ui_language: "भाषा",
      ui_nav_primary: "मुख्य नेव्हिगेशन",
      ui_nav_mobile: "मोबाईल नेव्हिगेशन",
      ui_back_to_top: "वर जा",
      ui_map_title: "जेजुरी मंदिर नकाशा",
      ui_banner: "बॅनर",

      home_trust_title: "भक्तांसाठी विश्वासार्ह सेवा",
      trust_1_title: "वैदिक परंपरेनुसार विधी",
      trust_1_desc: "शास्त्रानुसार पूजा पद्धती आणि शुद्धता.",
      trust_2_title: "अनुभवी पुजारी",
      trust_2_desc: "अनुभव आणि श्रद्धेने सेवा.",
      trust_3_title: "दैनंदिन व विशेष पूजा",
      trust_3_desc: "आपल्या गरजेनुसार पूजा व नैवेद्य.",

      booking_badge: "बुकिंग",
      booking_title: "पूजा बुकिंग",
      booking_desc: "पूजा निवडा आणि तुमची माहिती भरून बुकिंगसाठी पाठवा.",
      booking_name: "पूर्ण नाव",
      booking_mobile: "मोबाईल नंबर",
      booking_puja: "पूजा निवडा",
      booking_select_puja: "पूजा निवडा",
      booking_group_mandir: "मंदिर पूजा",
      booking_group_special: "विशेष",
      booking_group_regular: "नियमित",
      booking_date: "आवडीची तारीख",
      booking_message: "मेसेज",
      booking_submit: "बुक करा",
      view_photos: "फोटो पहा",
      view_book_now: "आता बुक करा",
      booking_note_title: "माहिती",
      booking_note_desc: "ही डेमो बुकिंग आहे. सबमिट केल्यानंतर आम्ही तुम्हाला संपर्क करू.",
      booking_success: "तुमची बुकिंग विनंती प्राप्त झाली. आम्ही लवकरच संपर्क करू.",
      booking_error: "कृपया नाव, मोबाईल आणि पूजा निवड योग्य प्रकारे भरा.",

      home_featured_title: "विशेष पूजा",
      home_featured_desc:
        "खालील पूजांपैकी योग्य पूजा निवडा आणि आम्हाला संपर्क करा.",

      about_card_1_title: "🔱 दर्शन",
      about_card_1_desc: "स्पष्ट मार्गदर्शन, पवित्र वेळ आणि परंपरागत मंदिर पद्धतींसह शांत दर्शनाचा अनुभव.",
      about_card_2_title: "🔱 पूजा",
      about_card_2_desc: "वंशपरंपरेने पुजारी करत असलेले प्राचीन शैव परंपरेनुसार खऱ्या पूजा विधी.",
      about_card_3_title: "🔱 विश्वास",
      about_card_3_desc: "अनेक पिढ्यांच्या सेवेने जपलेले वंश, ज्ञान आणि श्रद्धा यावर भक्तांचा विश्वास.",

      home_location_title: "पूजा लोकेशन",
      home_location_desc:
        "जेजुरी येथे विविध ठिकाणी पूजा सेवा उपलब्ध आहे.",
      loc_1: "श्री खंडोबा देवाची पहिली पायरी",
      loc_2: "नंदी चौक",
      loc_3: "आपले पुजारी",
      loc_4: "भक्त निवास",
      loc_5: "जेजुरी",

      footer_about_title: "श्री खंडोबा देवाची",
      footer_about_desc:
        "श्रद्धा, सेवा आणि परंपरेचा संगम—भक्तांसाठी शुद्ध पूजा व धार्मिक उपक्रम.",
      footer_quick: "Quick Links",
      footer_puja: "Puja Links",
      footer_address_title: "संपर्क माहिती",
      footer_address: "जेजुरी, पुणे, महाराष्ट्र (उदाहरण पत्ता).",
      footer_phone_title: "फोन",
      footer_phone: "+91 90000 00000",
      footer_copy: "© श्री खंडोबा देवाची. सर्व हक्क राखीव.",

      crumbs_home: "मुख्यपृष्ठ",

      about_title: "मंदिर परिचय",
      about_subtitle:
        "जेजुरीचे महत्त्व, श्री खंडोबांचे अध्यात्मिक स्थान आणि मंदिर परंपरा.",
      about_section_1_title: "इतिहास व परंपरा",
      about_section_1_desc:
        "जेजुरीचे मंदिर भक्तीचे केंद्र मानले जाते. येथे श्रद्धेने येणाऱ्या भक्तांना शांती, विश्वास आणि प्रेरणा मिळते.",
      about_section_2_title: "श्री खंडोबा—आराध्य दैवत",
      about_section_2_desc:
        "श्री खंडोबा देव भक्तांचे रक्षण करणारे आणि संकटमोचक मानले जातात. पूजा, नैवेद्य आणि उत्सवांमध्ये परंपरेचा सन्मान राखला जातो.",

      puja_title: "पूजा व सेवा",
      puja_subtitle:
        "मंदिरातील पूजा, विशेष धार्मिक उपक्रम आणि नियमित पूजा प्रकार.",
      puja_section_mandir: "मंदिरातील पूजा",
      puja_section_special: "विशेष धार्मिक उपक्रम",
      puja_section_regular: "नियमित पूजा प्रकार",
      puja_offerings_title: "पूजा अर्पण",
      puja_trikal_title: "त्रिकाळ पूजा (दिवसातून तीन वेळची पूजा)",
      puja_trikal_desc: "भूपाळी, धूपार आरती व शेज पूजेसह दिवसातील तीन वेळची पूजा.",
      puja_pakalani_title: "पाकळणी पूजा",
      puja_pakalani_desc: "शुद्ध विधीनुसार शांत मनाने केली जाणारी पूजा, मंगल कृपेसाठी.",
      puja_panchamrit_title: "पंचामृत पूजा",
      puja_panchamrit_desc: "दूध, दही, तूप, मध व साखरेच्या पंचामृताने अभिषेक.",
      puja_dahibhat_title: "दहीभात पूजा (दहीभात नैवेद्य)",
      puja_dahibhat_desc: "दहीभात नैवेद्य अर्पण करून आरोग्य व शांतीची प्रार्थना.",
      puja_vastra_alankar_title: "वस्त्र अलंकार पूजा (वस्त्र व अलंकार अर्पण)",
      puja_vastra_alankar_desc: "देवतेस वस्त्र व अलंकार अर्पण करून सन्मानपूर्वक पूजन.",
      puja_sankalp_title: "संकल्प पूजा",
      puja_sankalp_desc: "उपासनेपूर्वी संकल्प घेऊन कार्यसिद्धीसाठी देवास विनंती.",
      puja_tula_title: "नवसपूर्ती / तुला पूजा",
      puja_tula_desc: "नवसपूर्ती झाल्यावर कृतज्ञतेने तुला/नवस पूजन.",
      puja_martand12_title: "मार्तंड विजय ग्रंथातील बारा पूजा",
      puja_martand12_desc: "मार्तंड विजय ग्रंथानुसार क्रमाने केली जाणारी बारा पूजा.",
      puja_sahasranam_title: "सहस्रनाम पूजा (हजार नामांची उपासना)",
      puja_sahasranam_desc: "देवाच्या हजार नामांचे स्तोत्र पठण करून भक्तिभावाने पूजन.",
      puja_sthala_mahatmya_title: "स्थळ माहात्म्य स्वरूपकारी पूजा",
      puja_sthala_mahatmya_desc: "कडेपाथर, पंचलिंग, जेजुरीगड, जनाई माता व बनाई मंदिरांचे माहात्म्यपूजन; वस्त्र अर्पण.",
      puja_navdampatya_title: "नवदम्पत्य विवाह पूजा (नवविवाहित दांपत्य विधी)",
      puja_navdampatya_desc: "नवदम्पत्यासाठी मंगल आशीर्वाद, सौख्य व समृद्धीची प्रार्थना.",
      puja_batu_jawal_title: "बटू/जावळ पूजा (मुंडन संस्कार)",
      puja_batu_jawal_desc: "मुंडन संस्कारात शुद्धी, आरोग्य व दीर्घायुष्यासाठी प्रार्थना.",
      puja_location_title: "लोकेशन व नकाशा",
      puja_location_desc:
        "खालील नकाशावर जेजुरीचा संदर्भ पहा आणि मार्गदर्शनासाठी संपर्क करा.",

      events_title: "उत्सव व विधी",
      events_subtitle:
        "वर्षभरातील सण, उत्सव, आणि धार्मिक कार्यक्रमांची माहिती.",
      events_schedule_title: "उत्सव, यात्रा व उत्सवांचे वेळापत्रक",
      events_schedule_subtitle:
        "श्री खंडोबा देवाच्या प्रमुख वार्षिक व मासिक पवित्र उत्सवांचे आयोजन.",
      events_fest_somvati_title: "सोमवती यात्रा",
      events_fest_somvati_meta: "सोमवती (सोमवार)",
      events_fest_somvati_desc:
        "सोमवती यात्रेत मंदिरातील दर्शन व विधीपूर्वक पूजा करून भक्तिभावाने सहभाग घेतला जातो.",
      events_fest_somvati_badge: "भव्य यात्रा",
      events_fest_champashashti_title: "चंपाषष्ठी यात्रा",
      events_fest_champashashti_meta: "चंपाषष्ठी",
      events_fest_champashashti_desc:
        "चंपाषष्ठी यात्रेत पारंपरिक पूजन, भक्ती आणि दर्शन यांचे पवित्र पालन होते.",
      events_fest_champashashti_badge: "षष्ठी उत्सव",
      events_fest_paush_title: "पौष पौर्णिमा",
      events_fest_paush_meta: "पौष पौर्णिमा",
      events_fest_paush_desc:
        "पौष पौर्णिमेला नैवेद्य, प्रार्थना आणि देवदर्शनाने उत्सव साजरा होतो.",
      events_fest_paush_badge: "पौर्णिमा",
      events_fest_magh_title: "माघ (माही) यात्रा",
      events_fest_magh_meta: "माघ (माही)",
      events_fest_magh_desc:
        "माघ (माही) यात्रेत भक्त पारंपरिक विधी व दर्शनासाठी एकत्र येतात.",
      events_fest_magh_badge: "माही यात्रा",
      events_fest_chaitra_title: "चैत्र पौर्णिमा",
      events_fest_chaitra_meta: "चैत्र पौर्णिमा",
      events_fest_chaitra_desc:
        "चैत्र पौर्णिमेला मंदिरात विशेष पूजा, भक्ती आणि अर्पणाचे आयोजन होते.",
      events_fest_chaitra_badge: "पौर्णिमा",
      events_fest_ganpuja_title: "गण पूजा यात्रा (कडेपाथर)",
      events_fest_ganpuja_meta: "कडेपाथर",
      events_fest_ganpuja_desc:
        "कडेपाथर येथे गण पूजा यात्रेत विधीपूर्वक पूजन व दर्शन केले जाते.",
      events_fest_ganpuja_badge: "कडेपाथर",
      events_fest_vijayadashami_title: "विजयदशमी (मर्दानी दसरा)",
      events_fest_vijayadashami_meta: "विजयदशमी",
      events_fest_vijayadashami_desc:
        "विजयदशमीच्या मर्दानी दसऱ्यात परंपरेनुसार पूजा व उत्सव साजरा होतो.",
      events_fest_vijayadashami_badge: "मर्दानी दसरा",
      events_fest_mahashivratri_title: "महाशिवरात्रि (त्रिलोक दर्शन)",
      events_fest_mahashivratri_meta: "महाशिवरात्रि",
      events_fest_mahashivratri_desc:
        "महाशिवरात्रिला त्रिलोक दर्शनासह रात्रीचे पूजन, अभिषेक व जप केला जातो.",
      events_fest_mahashivratri_badge: "त्रिलोक दर्शन",
      events_fest_thorli_title: "ठोरली पाकळणी (देव दिवाळी)",
      events_fest_thorli_meta: "देव दिवाळी",
      events_fest_thorli_desc:
        "ठोरली पाकळणी (देव दिवाळी) दिव्यांच्या प्रकाशात भक्तिभावाने साजरी होते.",
      events_fest_thorli_badge: "देव दिवाळी",
      events_fest_jagar_title: "श्री खंडोबा देवा जागर",
      events_fest_jagar_meta: "जागर",
      events_fest_jagar_desc:
        "जागरात भजन-कीर्तन व प्रार्थनेतून अखंड स्मरण केले जाते.",
      events_fest_jagar_badge: "रात्रीचा जागर",
      events_fest_monthly_pakalani_title: "मासिक पाकळणी विधी",
      events_fest_monthly_pakalani_meta: "मासिक",
      events_fest_monthly_pakalani_desc:
        "मासिक पाकळणी विधीत नियमानुसार पूजन व नैवेद्य अर्पण केले जाते.",
      events_fest_monthly_pakalani_badge: "मासिक विधी",

      gallery_title: "गॅलरी",
      gallery_subtitle:
        "मंदिर, पूजा आणि उत्सवांचे क्षण—फोटोवर क्लिक करून पाहा.",

      gallery_admin_badge: "Admin Access",
      gallery_admin_title: "Gallery Admin",
      gallery_admin_note: "Only admin can upload images and videos.",
      gallery_admin_open: "अॅडमिन लॉगिन",
      gallery_admin_status: "लॉगिन झाले",
      gallery_admin_login_required: "कृपया आधी लॉगिन करा.",
      gallery_admin_delete: "हटवा",
      gallery_admin_storage_full: "ब्राउझर स्टोरेज पूर्ण झाले आहे. कृपया लहान फाईल वापरा.",
      gallery_admin_username: "Username",
      gallery_admin_password: "Password",
      gallery_admin_login: "Login",
      gallery_admin_logout: "Logout",
      gallery_admin_select: "Select images or videos",
      gallery_admin_hint: "Uploads appear instantly in the gallery below.",
      gallery_admin_success: "Login successful.",
      gallery_admin_error: "Incorrect username or password.",
      gallery_admin_added: "Added {count} file(s).",
      gallery_admin_reject: "Skipped {count} unsupported file(s).",
      gallery_admin_added_summary: "Added {added} file(s). Skipped {rejected} unsupported file(s).",
      gallery_admin_image_label: "Uploaded image",
      gallery_admin_video_label: "Uploaded video",
      gallery_admin_logged_notice: "You are logged in.",
      gallery_admin_lockout: "Too many failed attempts. Try again in {time}.",
      gallery_admin_retry_after: "Please wait {time} before trying again.",
      gallery_admin_session_expired: "Session expired. Please login again.",

      contact_title: "संपर्क",
      contact_subtitle:
        "पूजा बुकिंग, माहिती आणि मार्गदर्शनासाठी आम्हाला संदेश पाठवा.",
      contact_form_title: "Contact Form",
      contact_name: "पूर्ण नाव",
      contact_mobile: "मोबाईल नंबर",
      contact_email: "ईमेल",
      contact_message: "मेसेज",
      contact_submit: "पाठवा",
      contact_timings_title: "मंदिर वेळा",
      contact_timings_desc:
        "दररोज: सकाळी 6:00 ते रात्री 9:00 (उदाहरण वेळा).",
      form_success:
        "आपला संदेश प्राप्त झाला. आम्ही लवकरच संपर्क करू.",
      form_error:
        "कृपया सर्व आवश्यक माहिती योग्य प्रकारे भरा.",

      btn_whatsapp: "WhatsApp",
      btn_top: "Top",

      puja_panchamrut: "पंचामृत पूजा",
      puja_dahidudh: "दही दूध पूजा",
      puja_dryfruit: "ड्रायफूट पूजा",
      puja_dahibhat: "दहीभात पूजा",
      puja_sankalp: "संकल्प पूजा",
      puja_poshak: "पोशाख पूजा",
      puja_sahasranam: "सहस्त्रनाम पूजा",
      puja_annadan: "अन्नदान आणि महावस्त्रदान पूजा",
      puja_bhandar_khobre: "भंडार खोबरे उधळण",
      puja_fulanchi_arasa: "फुलांची आरास",
      puja_vidyut_roshanai: "विद्युत रोषणाई",
      puja_manatil_sankalp: "मनातील संकल्प पूजा",

      special_jagran: "जागरण",
      special_gondhal: "गोंधळ",
      special_langar: "देवाचा लंगर",
      special_kadi: "कडी महाप्रसाद",
      special_puranpoli: "पुरणपोळीचा नैवेद्य",
      special_monthly: "वर्षभरातील दरमहा नैवेद्य",

      regular_daily: "प्रतिदिन पूजा",
      regular_monthly: "दरमहा पूजा",
      regular_sixmonthly: "सहामास पूजा",
      regular_yearly: "प्रतिवर्षी पूजा",
      regular_specialday: "विशिष्ट दिनाची पूजा",

      puja_card_desc:
        "शुद्ध विधीनुसार, भक्तीभावाने व परंपरेनुसार पूजन सेवा.",

      gallery_card_1: "मंदिर दर्शन",
      gallery_card_2: "पूजा विधी",
      gallery_card_3: "उत्सव क्षण",
      gallery_card_4: "जेजुरी परिसर",
      gallery_card_5: "नैवेद्य",
      gallery_card_6: "भक्तीभाव",

      contact_address_title: "पत्ता",
      contact_address_desc: "जेजुरी, पुणे, महाराष्ट्र (उदाहरण पत्ता)",
      contact_phone_title: "मोबाईल",
      contact_phone_desc: "+91 90000 00000",
      contact_email_title: "ईमेल",
      contact_email_desc: "info@example.com",

      ticker_label: "आगामी कार्यक्रम:",
      ticker_1: "महा आरती – दररोज ७:३० वाजता",
      ticker_2: "अभिषेक बुकिंग सुरू",
      ticker_3: "माघ पौर्णिमा विशेष पूजा",
      ticker_4: "कीर्तन – रविवार ६ वाजता",
      ticker_5: "मंदिर दर्शन वेळ: सकाळ ६ – रात्री ९",
      ticker_6: "विशेष पूजा – बुकिंग सुरू",
      ticker_7: "मंदिर दर्शन वेळ: सकाळी ६ – रात्री ९",
      ticker_8: "महा आरती – दररोज ७:३० वाजता",
      ticker_9: "अभिषेक बुकिंग सुरू",
      ticker_10: "कीर्तन – रविवार ६ वाजता",

      schedule_title: "दैनिक मंदिर वेळापत्रक",
      schedule_col_activity: "कार्यक्रम",
      schedule_col_time: "वेळ",
      schedule_opens: "मंदिर उघडते:",
      schedule_opens_time: "५:०० वाजता सकाळी",
      schedule_closes: "मंदिर बंद होते:",
      schedule_closes_time: "९:०० वाजता रात्री",
      schedule_yatra_note: "यात्रेच्या काळात बंद होण्याची वेळ थोडी वाढवली जाते.",
      schedule_trikal_heading: "श्री खंडोबा देवाची त्रिकाळ (तीन वेळची) पूजा",
      schedule_bhupali: "भूपाळी पूजा",
      schedule_bhupali_time: "५:३० ते ६:३० सकाळी",
      schedule_dhupar: "धुपार आरती / मध्यान्ह पूजा",
      schedule_dhupar_time: "१२:१५ ते १:३० दुपारी",
      schedule_shej: "शेज पूजा",
      schedule_shej_time: "८:१५ ते ९:०० रात्री",
      schedule_darshan_heading: "दैनिक दर्शन वेळ – मुख्य गाभारा (गभारा)",
      schedule_morning: "सकाळ",
      schedule_morning_time: "६:३० ते ११:३० सकाळी",
      schedule_afternoon: "दुपार / संध्याकाळ",
      schedule_afternoon_time: "१:३० ते ८:०० दुपारी",
      schedule_umbara_heading: "आतील गाभारा प्रवेश (उंबरा) द्वारे दर्शन",
      schedule_umbara_text: "इतर वेळी उंबरा (आतील गाभारा प्रवेश) द्वारे दर्शन उपलब्ध आहे. शनिवार, रविवार, यात्रा कालावधी, सार्वजनिक सुट्ट्या आणि गर्दीच्या वेळी दर्शन फक्त उंबरा द्वारेच केले जाते.",
      schedule_pakalani: "मराठी चंद्र महिन्याच्या प्रतिपदेला (पहिला दिवस) पाकळाणी पूजा सकाळी ८:०० ते १:०० दुपारी केली जाते.",

      footer_address_line1: "श्री खंडोबा देवाची पहिली पायरी,",
      footer_address_line2: "नंदी चौक, घर क्र. ११३५,",
      footer_address_line3: "जेजुरी, तालुका: पुरंदर,",
      footer_address_line4: "जिल्हा: पुणे – ४१२ ३०३",
      footer_name: "श्री सदानंद बाळकृष्ण बारभाई",
      footer_contact_number: "संपर्क क्रमांक:",
      footer_whatsapp: "WhatsApp संपर्क:",
      footer_email_id: "ईमेल:",

      preloader_loading: "लोड होत आहे...",
      footer_quick: "द्रुत दुवे",
      contact_form_title: "संपर्क फॉर्म",

      about_pujari_p1: "मी <strong>गुरव पुजारी (शैव ब्राह्मण)</strong> आहे, आडनाव <strong>बारभाई</strong>. जेजुरी येथे आम्ही श्री खंडोबा देवाचे मुख्य पुजारी म्हणून सेवा करतो, मंदिराचे विधी आणि परंपरा भक्तीने आणि काळजीने पाळतो.",
      about_pujari_p2: "जेजुरी येथे मी आणि माझे <strong>बारभाई</strong> कुटुंब—<strong>बारभाई</strong>, <strong>सातभाई</strong>, <strong>दीधभाई</strong> आणि <strong>आगळवे</strong> वंश—अनेक पिढ्यांपासून <strong>वंशपरंपरेने</strong> पौरोहित्य करत आले आहे, परंपरागत रीतीरिवाज, विधी आणि वंशावलीचे पालन कठोरपणे करत.",
      about_pujari_p3: "अनेक पिढ्यांपासून आम्ही महाराष्ट्रभर येणाऱ्या भक्तांचे <strong>कुलधर्म</strong> आणि <strong>कुलाचार</strong> योग्य, आदरपूर्वक आणि पवित्र परंपरेप्रमाणे करत आहोत.",
      about_pujari_p4: "आमच्या कुटुंबाला मंदिर विधी, <strong>यात्रा</strong> उत्सव आणि जुन्या परंपरांचे पूर्ण ज्ञान वारसा मिळाले आहे. त्यामुळे श्री खंडोबा देवाला <strong>कुलदैवत</strong> मानणारे भक्त आपले धार्मिक विधी करण्यासाठी पूर्ण श्रद्धेने आमच्याकडे येतात आणि त्यांना खोल समाधान आणि आध्यात्मिक पूर्तता मिळते.",

      events_card_bhajan_title: "भजन",
      events_card_bhajan_desc: "Google/Pinterest संदर्भानुसार उत्सवाच्या फोटो जोडता येतात.",
      events_card_aarti_title: "आरती",
      events_card_aarti_desc: "आध्यात्मिक टोनसाठी एकसंध विभाग, टायपोग्राफी आणि अंतर.",
      events_card_seva_title: "सेवा",
      events_card_seva_desc: "WhatsApp फ्लोटिंग बटणाद्वारे त्वरित संपर्क.",
    },
    en: {
      brand_name: "Shri Khandoba Devachi",
      brand_tag: "Devotion • Trust • Tradition",
      lang_en: "EN",
      lang_mr: "Marathi",
      page_title_home: "Shri Khandoba Devachi",
      page_title_about: "About Temple - Shri Khandoba Devachi",
      page_title_puja: "Puja & Seva - Shri Khandoba Devachi",
      page_title_events: "Events & Rituals - Shri Khandoba Devachi",
      page_title_gallery: "Gallery - Shri Khandoba Devachi",
      page_title_contact: "Contact - Shri Khandoba Devachi",

      nav_home: "Home",
      nav_about: "About Temple",
      nav_puja: "Puja & Seva",
      nav_events: "Events & Rituals",
      nav_gallery: "Gallery",
      nav_contact: "Contact",

      home_hero_badge: "Jejuri • Shri Khandoba",
      home_hero_title: "Shri Khandoba Devachi",
      home_hero_subtitle: "Devotion, Faith & Tradition",
      home_hero_desc:
        "Sacred pujas, religious rituals, and guidance for devotees—delivered with purity and respect.",
      cta_view_pujas: "View Pujas",
      cta_contact_temple: "Contact Temple",

      ui_close: "Close",
      ui_open_menu: "Open menu",
      ui_close_menu: "Close menu",
      ui_menu: "Menu",
      ui_language: "Language",
      ui_nav_primary: "Primary navigation",
      ui_nav_mobile: "Mobile navigation",
      ui_back_to_top: "Back to top",
      ui_map_title: "Jejuri Temple Map",
      ui_banner: "Banner",

      home_trust_title: "Trusted Service for Devotees",
      trust_1_title: "Vedic Rituals",
      trust_1_desc: "Rituals performed with traditional discipline and purity.",
      trust_2_title: "Experienced Pujaris",
      trust_2_desc: "Service guided by experience and devotion.",
      trust_3_title: "Daily & Special Pujas",
      trust_3_desc: "Choose pujas that match your needs and occasions.",

      booking_badge: "Booking",
      booking_title: "Puja Booking",
      booking_desc: "Select a puja and submit your details for booking.",
      booking_name: "Full Name",
      booking_mobile: "Mobile Number",
      booking_puja: "Select Puja",
      booking_select_puja: "Select Puja",
      booking_group_mandir: "Mandir Puja",
      booking_group_special: "Special",
      booking_group_regular: "Regular",
      booking_date: "Preferred Date",
      booking_message: "Message",
      booking_submit: "Book Now",
      view_photos: "View Photos",
      view_book_now: "Book Now",
      booking_note_title: "Note",
      booking_note_desc: "This is a demo booking. After submit we will contact you.",
      booking_success: "Your booking request is received. We will contact you soon.",
      booking_error: "Please enter name, mobile and select a puja correctly.",

      home_featured_title: "Featured Pujas",
      home_featured_desc:
        "Pick a puja from the list below and reach out for booking and guidance.",

      about_card_1_title: "🔱 Darshan",
      about_card_1_desc: "Experience peaceful darshan with clear guidance, sacred timings, and traditional temple practices.",
      about_card_2_title: "🔱 Puja",
      about_card_2_desc: "Perform authentic puja rituals conducted by hereditary priests following ancient Shaiva traditions.",
      about_card_3_title: "🔱 Trust",
      about_card_3_desc: "Devotees trust our lineage, knowledge, and faith preserved through generations of service.",

      home_location_title: "Puja Locations",
      home_location_desc:
        "Puja services are available at multiple locations in Jejuri.",
      loc_1: "First Step of Shri Khandoba Devachi",
      loc_2: "Nandi Chowk",
      loc_3: "Our Pujari",
      loc_4: "Bhakta Niwas",
      loc_5: "Jejuri",

      footer_about_title: "Shri Khandoba Devachi",
      footer_about_desc:
        "A blend of devotion, service, and tradition—trusted pujas and religious rituals for devotees.",
      footer_quick: "Quick Links",
      footer_puja: "Puja Links",
      footer_address_title: "Contact Information",
      footer_address: "Jejuri, Pune, Maharashtra (Sample address).",
      footer_phone_title: "Phone",
      footer_phone: "+91 90000 00000",
      footer_copy: "© Shri Khandoba Devachi. All rights reserved.",

      crumbs_home: "Home",

      about_title: "About Temple",
      about_subtitle:
        "The significance of Jejuri, Shri Khandoba’s spiritual place, and temple tradition.",
      about_section_1_title: "History & Tradition",
      about_section_1_desc:
        "The Jejuri temple is considered a center of devotion. Devotees find peace, trust, and inspiration here.",
      about_section_2_title: "Shri Khandoba—Presiding Deity",
      about_section_2_desc:
        "Shri Khandoba is revered as a protector of devotees. Rituals, offerings, and festivals are performed with deep respect for tradition.",

      puja_title: "Puja & Seva",
      puja_subtitle:
        "Temple pujas, special religious programs, and regular puja types.",
      puja_section_mandir: "Temple Pujas",
      puja_section_special: "Special Religious Programs",
      puja_section_regular: "Regular Puja Types",
      puja_offerings_title: "Puja Offerings",
      puja_trikal_title: "Trikal Puja (Three-Time Daily Worship)",
      puja_trikal_desc:
        "Daily three-time worship including Bhupali, Dhupar Aarti, and Shej offerings with devotion.",
      puja_pakalani_title: "Pakalani Puja",
      puja_pakalani_desc:
        "Traditional rite performed with purity and calm, seeking the deity's steady blessings.",
      puja_panchamrit_title: "Panchamrit Puja",
      puja_panchamrit_desc:
        "Abhishekam with five sacred nectars, offered with mantra and reverent intent.",
      puja_dahibhat_title: "Dahibhat Puja (Curd Rice Offering)",
      puja_dahibhat_desc:
        "Curd-rice naivedya offered with humility, praying for nourishment and well-being.",
      puja_vastra_alankar_title: "Vastra Alankar Puja (Clothing and Ornament Offering)",
      puja_vastra_alankar_desc:
        "Clothing and ornaments are offered to honor the deity's divine form and grace.",
      puja_sankalp_title: "Sankalp Puja",
      puja_sankalp_desc:
        "Solemn resolve before worship, invoking guidance for the intended spiritual purpose.",
      puja_tula_title: "Vow Fulfillment / Tula Puja",
      puja_tula_desc:
        "Thanksgiving rite after vow fulfillment, performed with balance and heartfelt devotion.",
      puja_martand12_title: "Twelve Pujas from the Martand Vijay Grantha",
      puja_martand12_desc:
        "Sequence of twelve rites from the Martand Vijay Grantha, observed as prescribed.",
      puja_sahasranam_title: "Sahasranam Puja (Thousand Names Worship)",
      puja_sahasranam_desc:
        "Recitation of the thousand names, seeking blessings through sacred remembrance.",
      puja_sthala_mahatmya_title: "Sthala Mahatmya Swaroopkari Puja",
      puja_sthala_mahatmya_desc:
        "Honors Kadepathar, Panchaling, Jejurgad, Janai Mata, and Banai with Vastra Arpan.",
      puja_navdampatya_title: "Nav-Dampatya Vivah Puja (Newly Married Couple Ritual)",
      puja_navdampatya_desc:
        "Blessing ritual for newly married couples, praying for harmony, strength, and auspiciousness.",
      puja_batu_jawal_title: "Batu or Jawal Puja (Mundan / Tonsure Ceremony)",
      puja_batu_jawal_desc:
        "Mundan ceremony offered for purity, health, and protection in the child's life.",
      puja_location_title: "Location & Map",
      puja_location_desc:
        "Use the map below for Jejuri reference and contact us for guidance.",

      events_title: "Events & Rituals",
      events_subtitle:
        "Information on festivals, yearly events, and religious ceremonies.",
      events_schedule_title: "Festival, Yatra & Utsav Schedule",
      events_schedule_subtitle:
        "Major Annual and Monthly Sacred Celebrations of Shri Khandoba Deva",
      events_fest_somvati_title: "Somvati Yatra",
      events_fest_somvati_meta: "Somvati (Monday)",
      events_fest_somvati_desc:
        "Somvati Yatra is observed with sacred darshan and temple rituals, inviting devotees to gather in reverence.",
      events_fest_somvati_badge: "Grand Yatra",
      events_fest_champashashti_title: "Champashashti Yatra",
      events_fest_champashashti_meta: "Champa Shashti",
      events_fest_champashashti_desc:
        "Champashashti Yatra marks the sacred Shashti observance with traditional puja, bhakti, and darshan.",
      events_fest_champashashti_badge: "Shashti Utsav",
      events_fest_paush_title: "Paush Purnima",
      events_fest_paush_meta: "Paush Purnima",
      events_fest_paush_desc:
        "Paush Purnima is honored with devotional offerings and prayers to Shri Khandoba Deva.",
      events_fest_paush_badge: "Purnima",
      events_fest_magh_title: "Magh (Mahi) Yatra",
      events_fest_magh_meta: "Magh (Mahi)",
      events_fest_magh_desc:
        "Magh (Mahi) Yatra gathers devotees for customary worship and auspicious darshan at Jejuri.",
      events_fest_magh_badge: "Mahi Yatra",
      events_fest_chaitra_title: "Chaitra Purnima",
      events_fest_chaitra_meta: "Chaitra Purnima",
      events_fest_chaitra_desc:
        "Chaitra Purnima is celebrated with temple ceremonies, heartfelt devotion, and sacred offerings.",
      events_fest_chaitra_badge: "Purnima",
      events_fest_ganpuja_title: "Gan Puja Yatra (Kadepathar)",
      events_fest_ganpuja_meta: "Kadepathar",
      events_fest_ganpuja_desc:
        "Gan Puja Yatra at Kadepathar is performed with reverent rites and communal darshan.",
      events_fest_ganpuja_badge: "Kadepathar",
      events_fest_vijayadashami_title: "Vijayadashami (Mardani Dussehra)",
      events_fest_vijayadashami_meta: "Vijayadashami",
      events_fest_vijayadashami_desc:
        "Vijayadashami, the Mardani Dussehra, honors victory of dharma with traditional worship.",
      events_fest_vijayadashami_badge: "Mardani Dussehra",
      events_fest_mahashivratri_title: "Mahashivratri (Trilok Darshan)",
      events_fest_mahashivratri_meta: "Mahashivratri",
      events_fest_mahashivratri_desc:
        "Mahashivratri with Trilok Darshan is observed through night worship, abhishek, and prayers.",
      events_fest_mahashivratri_badge: "Trilok Darshan",
      events_fest_thorli_title: "Thorli Pakalani (Dev Diwali)",
      events_fest_thorli_meta: "Dev Diwali",
      events_fest_thorli_desc:
        "Thorli Pakalani, Dev Diwali, is celebrated with lamps, devotion, and special temple rituals.",
      events_fest_thorli_badge: "Dev Diwali",
      events_fest_jagar_title: "Shri Khandoba Deva Jagar",
      events_fest_jagar_meta: "Jagar",
      events_fest_jagar_desc:
        "Shri Khandoba Deva Jagar is a devotional vigil with singing, prayer, and remembrance.",
      events_fest_jagar_badge: "Night Celebration",
      events_fest_monthly_pakalani_title: "Monthly Pakalani Ritual",
      events_fest_monthly_pakalani_meta: "Monthly",
      events_fest_monthly_pakalani_desc:
        "Monthly Pakalani Ritual follows prescribed worship and offerings with regular devotion each month.",
      events_fest_monthly_pakalani_badge: "Monthly Ritual",

      gallery_title: "Gallery",
      gallery_subtitle:
        "Moments from the temple, pujas, and festivals—click any photo to view.",

      gallery_admin_badge: "Admin Access",
      gallery_admin_title: "Gallery Admin",
      gallery_admin_note: "Only admin can upload images and videos.",
      gallery_admin_open: "Admin Login",
      gallery_admin_status: "Admin logged in",
      gallery_admin_login_required: "Please login first.",
      gallery_admin_delete: "Delete",
      gallery_admin_storage_full: "Browser storage is full. Please use smaller files.",
      gallery_admin_username: "Username",
      gallery_admin_password: "Password",
      gallery_admin_login: "Login",
      gallery_admin_logout: "Logout",
      gallery_admin_select: "Select images or videos",
      gallery_admin_hint: "Uploads appear instantly in the gallery below.",
      gallery_admin_success: "Login successful.",
      gallery_admin_error: "Incorrect username or password.",
      gallery_admin_added: "Added {count} file(s).",
      gallery_admin_reject: "Skipped {count} unsupported file(s).",
      gallery_admin_added_summary: "Added {added} file(s). Skipped {rejected} unsupported file(s).",
      gallery_admin_image_label: "Uploaded image",
      gallery_admin_video_label: "Uploaded video",
      gallery_admin_logged_notice: "You are logged in.",
      gallery_admin_lockout: "Too many failed attempts. Try again in {time}.",
      gallery_admin_retry_after: "Please wait {time} before trying again.",
      gallery_admin_session_expired: "Session expired. Please login again.",

      contact_title: "Contact",
      contact_subtitle:
        "For puja booking, information, and guidance—send us a message.",
      contact_form_title: "Contact Form",
      contact_name: "Full Name",
      contact_mobile: "Mobile Number",
      contact_email: "Email",
      contact_message: "Message",
      contact_submit: "Send",
      contact_timings_title: "Temple Timings",
      contact_timings_desc:
        "Daily: 6:00 AM to 9:00 PM (sample timings).",
      form_success: "Message received. We will contact you soon.",
      form_error: "Please fill all required fields correctly.",

      btn_whatsapp: "WhatsApp",
      btn_top: "Top",

      puja_panchamrut: "Panchamrut Puja",
      puja_dahidudh: "Curd & Milk Puja",
      puja_dryfruit: "Dryfruit Puja",
      puja_dahibhat: "Curd Rice Puja",
      puja_sankalp: "Sankalp Puja",
      puja_poshak: "Poshak Puja",
      puja_sahasranam: "Sahasranam Puja",
      puja_annadan: "Annadan & Mahavastradan Puja",
      puja_bhandar_khobre: "Bhandar Khobre Uthalan",
      puja_fulanchi_arasa: "Fulanchi Arasa",
      puja_vidyut_roshanai: "Vidyut Roshanai",
      puja_manatil_sankalp: "Manatil Sankalp Puja",

      special_jagran: "Jagran",
      special_gondhal: "Gondhal",
      special_langar: "Deva Langar",
      special_kadi: "Kadi Mahaprasad",
      special_puranpoli: "Puranpoli Naivedya",
      special_monthly: "Monthly Naivedya (Year-round)",

      regular_daily: "Daily Puja",
      regular_monthly: "Monthly Puja",
      regular_sixmonthly: "Half-yearly Puja",
      regular_yearly: "Yearly Puja",
      regular_specialday: "Specific Day Puja",

      puja_card_desc:
        "Performed with purity, devotion, and respect for tradition.",

      gallery_card_1: "Temple Darshan",
      gallery_card_2: "Puja Ritual",
      gallery_card_3: "Festival Moments",
      gallery_card_4: "Jejuri Views",
      gallery_card_5: "Naivedya",
      gallery_card_6: "Devotion",

      contact_address_title: "Address",
      contact_address_desc: "Jejuri, Pune, Maharashtra (sample address)",
      contact_phone_title: "Mobile",
      contact_phone_desc: "+91 90000 00000",
      contact_email_title: "Email",
      contact_email_desc: "info@example.com",

      ticker_label: "UPCOMING EVENTS:",
      ticker_1: "Maha Aarti – 7:30 PM Daily",
      ticker_2: "Abhishek Booking Open",
      ticker_3: "Magh Purnima Special Puja",
      ticker_4: "Kirtan – Sunday 6 PM",
      ticker_5: "Temple Darshan Timings: 6 AM – 9 PM",
      ticker_6: "Special Puja – Booking Open",
      ticker_7: "Temple Darshan Timings: 6 AM – 9 PM",
      ticker_8: "Maha Aarti – 7:30 PM Daily",
      ticker_9: "Abhishek Booking Open",
      ticker_10: "Kirtan – Sunday 6 PM",

      schedule_title: "Daily Temple Schedule",
      schedule_col_activity: "Activity",
      schedule_col_time: "Time",
      schedule_opens: "Temple Opens:",
      schedule_opens_time: "5:00 AM",
      schedule_closes: "Temple Closes:",
      schedule_closes_time: "9:00 PM",
      schedule_yatra_note: "During the Yatra period, the closing time is extended slightly.",
      schedule_trikal_heading: "Shri Khandoba Deva's Trikāl (Three-Time) Pooja",
      schedule_bhupali: "Bhupali Pooja",
      schedule_bhupali_time: "5:30 AM to 6:30 AM",
      schedule_dhupar: "Dhupar Aarti / Midday Pooja",
      schedule_dhupar_time: "12:15 PM to 1:30 PM",
      schedule_shej: "Shej Pooja",
      schedule_shej_time: "8:15 PM to 9:00 PM",
      schedule_darshan_heading: "Daily Darshan Timings – Main Sanctum (Gabhara)",
      schedule_morning: "Morning",
      schedule_morning_time: "6:30 AM to 11:30 AM",
      schedule_afternoon: "Afternoon / Evening",
      schedule_afternoon_time: "1:30 PM to 8:00 PM",
      schedule_umbara_heading: "Darshan Through Inner Sanctum Threshold (Umbara)",
      schedule_umbara_text: "At other times, darshan is available through the inner sanctum entrance (Umbara). On Saturdays, Sundays, during Yatra periods, public holidays, and heavy crowd hours, darshan is conducted only through the inner sanctum threshold (Umbara).",
      schedule_pakalani: "On every Pratipada (first day) of the Marathi lunar month, Pakalani Pooja is performed from 8:00 AM to 1:00 PM.",

      footer_address_line1: "Shri Khandoba Devachi First Step,",
      footer_address_line2: "Nandi Chowk, House No. 1135,",
      footer_address_line3: "Jejuri, Taluka: Purandar,",
      footer_address_line4: "District: Pune – 412 303",
      footer_name: "Shri Sadanand Balkrishna Barbhai",
      footer_contact_number: "Contact Number:",
      footer_whatsapp: "WhatsApp Contact:",
      footer_email_id: "Email ID:",

      preloader_loading: "Loading...",

      about_pujari_p1: "I am a <strong>Gurav Priest (Shaiva Brahmin)</strong> with the surname <strong>Barbhai</strong>. In Jejuri, we serve as the main priests of Shri Khandoba Deva, upholding the temple's rituals and tradition with devotion and care.",
      about_pujari_p2: "In Jejuri, I and my <strong>Barbhai</strong> family—including the <strong>Barbhai</strong>, <strong>Satbhai</strong>, <strong>Didhbhai</strong>, and <strong>Aaglave</strong> lineages—have performed priestly duties <strong>hereditarily</strong> for generations. We follow traditional customs, rituals, and lineage-based practices with strict adherence, preserving the heritage passed down to us.",
      about_pujari_p3: "For generations, we have been conducting the <strong>Kuladharma</strong> and <strong>Kulachar</strong> of devotees from across Maharashtra. Every ritual is performed correctly, respectfully, and in accordance with sacred tradition, so that each devotee's religious obligations are fulfilled with authenticity and reverence.",
      about_pujari_p4: "Our family has inherited complete knowledge of temple rituals, <strong>Yatra</strong> festivals, and age-old customs, passed down through generations. Devotees who regard Shri Khandoba Deva as their <strong>Kuladevata</strong> approach us with full faith and confidence for their religious rites, and they continue to experience deep satisfaction and spiritual fulfillment.",

      events_card_bhajan_title: "Bhajan",
      events_card_bhajan_desc: "Add festival photos via Google/Pinterest references as needed.",
      events_card_aarti_title: "Aarti",
      events_card_aarti_desc: "Consistent sections, typography, and spacing for spiritual tone.",
      events_card_seva_title: "Seva",
      events_card_seva_desc: "Fast contact access via WhatsApp floating button.",
    },
  };

  function getTranslation(lang, key) {
    const t = translations[lang];
    const fallback = translations.en;
    if (t && typeof t[key] === "string") return t[key];
    if (fallback && typeof fallback[key] === "string") return fallback[key];
    return key;
  }

  function getPageTitleKey() {
    const page = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    const pageMap = {
      "": "page_title_home",
      "index.html": "page_title_home",
      "about.html": "page_title_about",
      "puja.html": "page_title_puja",
      "events.html": "page_title_events",
      "gallery.html": "page_title_gallery",
      "contact.html": "page_title_contact",
    };
    return pageMap[page] || "";
  }

  function applyLanguageUi(lang) {
    qsa(".lang-switch button[data-lang='en']").forEach((btn) => {
      btn.textContent = getTranslation(lang, "lang_en");
    });
    qsa(".lang-switch button[data-lang='mr']").forEach((btn) => {
      btn.textContent = getTranslation(lang, "lang_mr");
    });

    qsa(".nav[aria-label]").forEach((el) => {
      el.setAttribute("aria-label", getTranslation(lang, "ui_nav_primary"));
    });
    qsa(".mobile-nav[aria-label]").forEach((el) => {
      el.setAttribute("aria-label", getTranslation(lang, "ui_nav_mobile"));
    });
    qsa(".lang-switch[aria-label]").forEach((el) => {
      el.setAttribute("aria-label", getTranslation(lang, "ui_language"));
    });
    qsa(".mobile-panel[aria-label]").forEach((el) => {
      el.setAttribute("aria-label", getTranslation(lang, "ui_menu"));
    });
    qsa("[data-drawer-close][aria-label]").forEach((el) => {
      el.setAttribute("aria-label", getTranslation(lang, "ui_close_menu"));
    });
    qsa("[data-lightbox-close][aria-label], [data-admin-close][aria-label], [data-puja-modal-close][aria-label]").forEach((el) => {
      el.setAttribute("aria-label", getTranslation(lang, "ui_close"));
    });
    qsa("[data-scroll-top][aria-label]").forEach((el) => {
      el.setAttribute("aria-label", getTranslation(lang, "ui_back_to_top"));
    });
    qsa("[data-hero-slider][aria-label]").forEach((el) => {
      el.setAttribute("aria-label", getTranslation(lang, "ui_banner"));
    });
    qsa(".fab.wa-float[title]").forEach((el) => {
      el.setAttribute("title", getTranslation(lang, "btn_whatsapp"));
    });
    qsa(".fab.wa-float[aria-label]").forEach((el) => {
      el.setAttribute("aria-label", getTranslation(lang, "btn_whatsapp"));
    });
    qsa("iframe[title]").forEach((el) => {
      const src = String(el.getAttribute("src") || "").toLowerCase();
      if (src.includes("google.com/maps")) {
        el.setAttribute("title", getTranslation(lang, "ui_map_title"));
      }
    });

    const pageTitleKey = getPageTitleKey();
    if (pageTitleKey) {
      document.title = getTranslation(lang, pageTitleKey);
    }

    const hamburger = qs("[data-hamburger]");
    if (hamburger) {
      const expanded = hamburger.getAttribute("aria-expanded") === "true" || hamburger.classList.contains("open");
      hamburger.setAttribute("aria-label", getTranslation(lang, expanded ? "ui_close_menu" : "ui_open_menu"));
    }
  }

  function setLang(lang) {
    if (!translations[lang]) return;
    state.lang = lang;
    localStorage.setItem("skd_lang", lang);

    qsa("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      const value = getTranslation(lang, key);
      if (typeof value !== "string") return;
      if (el.hasAttribute("data-i18n-html")) {
        el.innerHTML = value;
      } else {
        el.textContent = value;
      }
    });

    qsa("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const value = getTranslation(lang, key);
      if (typeof value !== "string") return;
      el.setAttribute("placeholder", value);
    });

    qsa("[data-i18n-label]").forEach((el) => {
      const key = el.getAttribute("data-i18n-label");
      const value = getTranslation(lang, key);
      if (typeof value !== "string") return;
      el.setAttribute("label", value);
    });

    qsa("[data-i18n-title]").forEach((el) => {
      const key = el.getAttribute("data-i18n-title");
      const value = getTranslation(lang, key);
      if (typeof value !== "string") return;
      el.setAttribute("title", value);
    });

    qsa("[data-i18n-aria-label]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria-label");
      const value = getTranslation(lang, key);
      if (typeof value !== "string") return;
      el.setAttribute("aria-label", value);
    });

    qsa("[data-admin-delete]").forEach((btn) => {
      const text = getTranslation(lang, "gallery_admin_delete");
      btn.textContent = text;
      btn.setAttribute("aria-label", text);
    });

    applyLanguageUi(lang);

    qsa(".lang-switch button").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });

    document.documentElement.setAttribute("lang", lang === "mr" ? "mr" : "en");
  }

  function initLang() {
    const saved = localStorage.getItem("skd_lang");
    const initial = saved && translations[saved] ? saved : "mr";

    qsa(".lang-switch button").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.dataset.lang));
    });

    setLang(initial);
  }

  function initMobileMenu() {
    const hamburger = qs("[data-hamburger]");
    const drawer = qs("[data-mobile-drawer]");
    const closeEls = qsa("[data-drawer-close]");

    if (!hamburger || !drawer) return;

    function open() {
      drawer.classList.add("open");
      hamburger.classList.add("open");
      hamburger.setAttribute("aria-expanded", "true");
      hamburger.setAttribute("aria-label", getTranslation(state.lang, "ui_close_menu"));
      drawer.setAttribute("aria-hidden", "false");
      document.body.classList.add("nav-open");
    }

    function close() {
      drawer.classList.remove("open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
      hamburger.setAttribute("aria-label", getTranslation(state.lang, "ui_open_menu"));
      drawer.setAttribute("aria-hidden", "true");
      document.body.classList.remove("nav-open");
    }

    hamburger.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (drawer.classList.contains("open")) close();
      else open();
    });

    closeEls.forEach((el) => {
      el.addEventListener("click", (e) => {
        close();
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("open")) close();
    });
  }

  function initReveal() {
    const els = qsa(".reveal");
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((ent) => {
          if (ent.isIntersecting) ent.target.classList.add("visible");
        });
      },
      { threshold: 0.16 }
    );

    els.forEach((el) => io.observe(el));
  }

  function initGalleryReveal() {
    const grid = qs("[data-gallery]");
    if (!grid) return;
    const cards = qsa(".gallery-card", grid);
    if (!cards.length) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const staggerMs = 100;

    if (prefersReducedMotion) {
      cards.forEach((c) => c.classList.add("is-visible"));
      return;
    }

    cards.forEach((card, i) => {
      card.style.transitionDelay = i * staggerMs + "ms";
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((ent) => {
          if (ent.isIntersecting) {
            ent.target.classList.add("is-visible");
            ent.target.style.transitionDelay = "";
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    cards.forEach((card) => io.observe(card));
  }

  function initRipple() {
    qsa(".btn.ripple").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        btn.style.setProperty("--rx", `${x}px`);
        btn.style.setProperty("--ry", `${y}px`);
        btn.classList.remove("ripple-animate");
        void btn.offsetWidth;
        btn.classList.add("ripple-animate");
      });
    });
  }

  function initScrollTop() {
    const btn = qs("[data-scroll-top]");
    if (!btn) return;

    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    function update() {
      btn.style.display = window.scrollY > 500 ? "grid" : "none";
    }

    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function initLightbox() {
    const gallery = qs("[data-gallery]");
    if (!gallery) return;

    const modal = qs("[data-lightbox]");
    const img = qs("[data-lightbox-img]");
    const caption = qs("[data-lightbox-caption]");
    const close = qs("[data-lightbox-close]");

    if (!modal || !img) return;

    function open(src, text) {
      img.src = src;
      img.alt = text || "";
      if (caption) caption.textContent = text || "";
      modal.classList.add("open");
      document.body.style.overflow = "hidden";
    }

    function hide() {
      modal.classList.remove("open");
      document.body.style.overflow = "";
    }

    gallery.addEventListener("click", (e) => {
      if (e.target.closest("[data-admin-delete]")) return;
      const card = e.target.closest("[data-gallery-item]");
      if (!card || !gallery.contains(card)) return;
      const src = card.dataset.full;
      const text = card.dataset.caption;
      if (src) open(src, text);
    });

    modal.addEventListener("click", (e) => {
      if (e.target === modal) hide();
    });

    if (close) close.addEventListener("click", hide);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") hide();
    });
  }

  function initPujaPhotoModal() {
    const grid = qs("[data-puja-grid]");
    const modal = qs("[data-puja-modal]");
    if (!grid || !modal) return;

    if (grid.dataset.pujaModalBound === "1") return;
    grid.dataset.pujaModalBound = "1";

    const titleEl = qs("[data-puja-modal-title]", modal);
    const galleryEl = qs("[data-puja-modal-gallery]", modal);
    const bookNowEl = qs("[data-puja-book-now]", modal);
    const closeBtn = qs("[data-puja-modal-close]", modal);
    const overlay = qs("[data-puja-modal-overlay]", modal);

    if (!titleEl || !galleryEl || !bookNowEl) return;

    const pujaMap = {};

    function getCardById(id) {
      return qsa("[data-puja-id]", grid).find((card) => card.dataset.pujaId === id) || null;
    }

    function getCardTitle(card) {
      return qs(".puja-title", card)?.textContent.trim() || "Puja";
    }

    function getPujaData(pujaId) {
      if (!pujaId) return null;

      const card = getCardById(pujaId);
      const currentTitle = card ? getCardTitle(card) : pujaId;

      if (!pujaMap[pujaId]) {
        pujaMap[pujaId] = {
          title: currentTitle,
          photos: ["a", "b", "c", "d"].map(
            (suffix) => `https://picsum.photos/seed/${encodeURIComponent(pujaId)}${suffix}/800/600`
          ),
        };
      } else {
        pujaMap[pujaId].title = currentTitle;
      }

      return pujaMap[pujaId];
    }

    function setBookNowUrl(pujaTitle) {
      const message = `Hi 👋 I want to book ${pujaTitle} puja. Please share charges and available timings.`;
      bookNowEl.href = `https://wa.me/919999999999?text=${encodeURIComponent(message)}`;
    }

    function renderPhotos(pujaTitle, photos) {
      galleryEl.textContent = "";
      photos.slice(0, 4).forEach((src, idx) => {
        const img = document.createElement("img");
        img.src = src;
        img.alt = `${pujaTitle} photo ${idx + 1}`;
        img.loading = "lazy";
        img.decoding = "async";
        galleryEl.appendChild(img);
      });
    }

    function openModal(pujaId) {
      const data = getPujaData(pujaId);
      if (!data) return;

      titleEl.textContent = data.title;
      renderPhotos(data.title, data.photos);
      setBookNowUrl(data.title);

      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function closeModal() {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    grid.addEventListener("click", (e) => {
      const trigger = e.target.closest(".view-photos-btn");
      if (!trigger || !grid.contains(trigger)) return;

      const card = trigger.closest("[data-puja-id]");
      const pujaId = card?.dataset.pujaId;
      if (!pujaId) return;

      openModal(pujaId);
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (overlay) overlay.addEventListener("click", closeModal);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) {
        closeModal();
      }
    });
  }

  function initGalleryAdmin() {
    const gallery = qs("[data-gallery]");
    const modal = qs("[data-admin-modal]");
    const openBtn = qs("[data-admin-open]");
    const closeEls = qsa("[data-admin-close]");
    const statusEl = qs("[data-admin-status]");
    const loginForm = qs("[data-admin-login]");
    const loginMsg = qs("[data-admin-login-msg]");
    const adminPanel = qs("[data-admin-panel]");
    const fileInput = qs("[data-admin-files]");
    const uploadMsg = qs("[data-admin-upload-msg]");
    const logoutBtn = qs("[data-admin-logout]");

    if (!gallery || !modal || !openBtn || !loginForm || !adminPanel || !fileInput) return;

    // Credentials are stored as salted hashes to avoid plain-text values in source.
    // Current default is "admin" for both fields (change these hashes before production).
    const LOGIN_SALT = "skd_gallery_admin_v2";
    const ADMIN_USER_HASH = "96ee07d65e4037730d35fc256201b66ec878478a24ba1459cb186218935765e3";
    const ADMIN_PASS_HASH = "96ee07d65e4037730d35fc256201b66ec878478a24ba1459cb186218935765e3";
    const AUTH_KEY = "skd_gallery_admin";
    const AUTH_META_KEY = "skd_gallery_admin_meta_v2";
    const ATTEMPTS_KEY = "skd_gallery_admin_attempts_v2";
    const MAX_FAILED_ATTEMPTS = 5;
    const LOCKOUT_MS = 15 * 60 * 1000;
    const RETRY_DELAY_BASE_MS = 1200;
    const MAX_RETRY_DELAY_MS = 10 * 1000;
    const SESSION_MAX_AGE_MS = 30 * 60 * 1000;
    const SESSION_IDLE_TIMEOUT_MS = 10 * 60 * 1000;
    const SESSION_TOUCH_THROTTLE_MS = 15 * 1000;
    const SESSION_CHECK_INTERVAL_MS = 60 * 1000;
    const STORAGE_KEY = "skd_gallery_items_v1";
    const DELETED_BASE_KEY = "skd_gallery_deleted_base_v1";
    const IMAGE_AUTO_DELETE_DELAY_MS = 30 * 24 * 60 * 60 * 1000;
    let storedItems = [];
    let deletedBaseItemIds = new Set();
    const deleteTimers = new Map();
    let lastSessionTouchAt = 0;
    let sessionCheckTimer = null;

    function setMessage(el, text, ok) {
      if (!el) return;
      el.textContent = text || "";
      el.classList.remove("ok", "err");
      if (text) el.classList.add(ok ? "ok" : "err");
    }

    function formatTemplate(key, data) {
      let text = getTranslation(state.lang, key) || "";
      Object.keys(data).forEach((k) => {
        text = text.replace(`{${k}}`, String(data[k]));
      });
      return text;
    }

    function formatDuration(ms) {
      const totalSeconds = Math.max(1, Math.ceil(Number(ms || 0) / 1000));
      const minutes = Math.floor(totalSeconds / 60);
      const seconds = totalSeconds % 60;
      if (minutes && seconds) return `${minutes}m ${seconds}s`;
      if (minutes) return `${minutes}m`;
      return `${seconds}s`;
    }

    function constantTimeEqual(left, right) {
      const a = String(left || "");
      const b = String(right || "");
      if (a.length !== b.length) return false;
      let diff = 0;
      for (let i = 0; i < a.length; i += 1) {
        diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
      }
      return diff === 0;
    }

    async function sha256Hex(value) {
      const input = String(value || "");
      if (typeof crypto === "undefined" || !crypto.subtle || typeof TextEncoder === "undefined") {
        return hashString(input).padStart(64, "0").slice(0, 64);
      }
      const data = new TextEncoder().encode(input);
      const digest = await crypto.subtle.digest("SHA-256", data);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    }

    async function verifyCredentials(user, pass) {
      const [userHash, passHash] = await Promise.all([
        sha256Hex(`${LOGIN_SALT}:${user}`),
        sha256Hex(`${LOGIN_SALT}:${pass}`),
      ]);
      return constantTimeEqual(userHash, ADMIN_USER_HASH) && constantTimeEqual(passHash, ADMIN_PASS_HASH);
    }

    function loadAuthMeta() {
      try {
        const raw = localStorage.getItem(AUTH_META_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object") return null;
        return parsed;
      } catch (err) {
        return null;
      }
    }

    function saveAuthMeta(meta) {
      try {
        localStorage.setItem(AUTH_META_KEY, JSON.stringify(meta));
        return true;
      } catch (err) {
        return false;
      }
    }

    function loadAttemptState() {
      try {
        const raw = localStorage.getItem(ATTEMPTS_KEY);
        if (!raw) return { failedCount: 0, lockUntil: 0, retryUntil: 0 };
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object") return { failedCount: 0, lockUntil: 0, retryUntil: 0 };
        return {
          failedCount: Number(parsed.failedCount) || 0,
          lockUntil: Number(parsed.lockUntil) || 0,
          retryUntil: Number(parsed.retryUntil) || 0,
        };
      } catch (err) {
        return { failedCount: 0, lockUntil: 0, retryUntil: 0 };
      }
    }

    function saveAttemptState(value) {
      try {
        localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(value));
        return true;
      } catch (err) {
        return false;
      }
    }

    function clearAttemptState() {
      localStorage.removeItem(ATTEMPTS_KEY);
    }

    function getAuthStatus() {
      if (localStorage.getItem(AUTH_KEY) !== "1") {
        return { authed: false, reason: "none" };
      }
      const meta = loadAuthMeta();
      if (!meta) {
        localStorage.removeItem(AUTH_KEY);
        localStorage.removeItem(AUTH_META_KEY);
        return { authed: false, reason: "expired" };
      }
      const issuedAt = Date.parse(meta.issuedAt || "");
      const lastActiveAt = Date.parse(meta.lastActiveAt || "");
      const now = Date.now();
      const maxAgeExpired = !Number.isFinite(issuedAt) || now - issuedAt > SESSION_MAX_AGE_MS;
      const idleExpired = !Number.isFinite(lastActiveAt) || now - lastActiveAt > SESSION_IDLE_TIMEOUT_MS;
      if (maxAgeExpired || idleExpired) {
        localStorage.removeItem(AUTH_KEY);
        localStorage.removeItem(AUTH_META_KEY);
        return { authed: false, reason: "expired" };
      }
      return { authed: true, reason: "ok" };
    }

    function isAuthed() {
      return getAuthStatus().authed;
    }

    function setAuthed(value) {
      if (value) {
        const now = new Date().toISOString();
        localStorage.setItem(AUTH_KEY, "1");
        saveAuthMeta({ issuedAt: now, lastActiveAt: now });
        lastSessionTouchAt = Date.now();
      } else {
        localStorage.removeItem(AUTH_KEY);
        localStorage.removeItem(AUTH_META_KEY);
        lastSessionTouchAt = 0;
      }
    }

    function touchSession(force = false) {
      if (localStorage.getItem(AUTH_KEY) !== "1") return;
      const now = Date.now();
      if (!force && now - lastSessionTouchAt < SESSION_TOUCH_THROTTLE_MS) return;
      const meta = loadAuthMeta();
      if (!meta) return;
      meta.lastActiveAt = new Date(now).toISOString();
      if (saveAuthMeta(meta)) {
        lastSessionTouchAt = now;
      }
    }

    function getLoginBlockInfo() {
      const stateData = loadAttemptState();
      const now = Date.now();

      if (stateData.lockUntil > now) {
        return {
          blocked: true,
          message: formatTemplate("gallery_admin_lockout", { time: formatDuration(stateData.lockUntil - now) }),
        };
      }

      if (stateData.retryUntil > now) {
        return {
          blocked: true,
          message: formatTemplate("gallery_admin_retry_after", { time: formatDuration(stateData.retryUntil - now) }),
        };
      }

      if (stateData.lockUntil || stateData.retryUntil) {
        saveAttemptState({
          failedCount: Math.max(0, stateData.failedCount),
          lockUntil: 0,
          retryUntil: 0,
        });
      }

      return { blocked: false, message: "" };
    }

    function registerFailedAttempt() {
      const now = Date.now();
      const stateData = loadAttemptState();
      const failedCount = Math.max(0, stateData.failedCount) + 1;
      if (failedCount >= MAX_FAILED_ATTEMPTS) {
        saveAttemptState({
          failedCount: 0,
          lockUntil: now + LOCKOUT_MS,
          retryUntil: 0,
        });
        return;
      }
      saveAttemptState({
        failedCount,
        lockUntil: 0,
        retryUntil: now + Math.min(MAX_RETRY_DELAY_MS, RETRY_DELAY_BASE_MS * failedCount),
      });
    }

    function requireAuth() {
      const hadToken = localStorage.getItem(AUTH_KEY) === "1";
      const status = getAuthStatus();
      if (status.authed) {
        touchSession();
        return true;
      }
      if (hadToken && status.reason === "expired") {
        setMessage(loginMsg, getTranslation(state.lang, "gallery_admin_session_expired"), false);
      } else {
        setMessage(loginMsg, getTranslation(state.lang, "gallery_admin_login_required"), false);
      }
      render();
      return false;
    }

    function render() {
      const authStatus = getAuthStatus();
      const authed = authStatus.authed;
      document.body.classList.toggle("admin-auth", authed);
      loginForm.hidden = authed;
      adminPanel.hidden = !authed;
      if (statusEl) {
        statusEl.hidden = !authed;
        statusEl.textContent = authed ? getTranslation(state.lang, "gallery_admin_status") : "";
      }
      if (authed) setMessage(loginMsg, "", true);
      else setMessage(uploadMsg, "", true);
    }

    function loadStoredItems() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        return parsed.filter((item) => item && item.src && item.kind);
      } catch (err) {
        return [];
      }
    }

    function loadDeletedBaseIds() {
      try {
        const raw = localStorage.getItem(DELETED_BASE_KEY);
        if (!raw) return new Set();
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return new Set();
        return new Set(parsed.filter((id) => typeof id === "string" && id));
      } catch (err) {
        return new Set();
      }
    }

    function saveDeletedBaseIds() {
      try {
        localStorage.setItem(DELETED_BASE_KEY, JSON.stringify(Array.from(deletedBaseItemIds)));
        return true;
      } catch (err) {
        return false;
      }
    }

    function saveStoredItems(items) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        return true;
      } catch (err) {
        return false;
      }
    }

    function addStoredItem(item) {
      const next = storedItems.concat(item);
      if (!saveStoredItems(next)) return false;
      storedItems = next;
      return true;
    }

    function getImageDeleteAtIso(item) {
      const uploadedAtMs = Date.parse(String(item?.uploadedAt || item?.date || item?.createdAt || ""));
      const baseMs = Number.isFinite(uploadedAtMs) ? uploadedAtMs : Date.now();
      return new Date(baseMs + IMAGE_AUTO_DELETE_DELAY_MS).toISOString();
    }

    function removeStoredItem(id) {
      const hasItem = storedItems.some((item) => item.id === id);
      if (!hasItem) return false;
      const next = storedItems.filter((item) => item.id !== id);
      if (!saveStoredItems(next)) return false;
      storedItems = next;
      clearDeleteTimer(id);
      return true;
    }

    function clearDeleteTimer(id) {
      const timer = deleteTimers.get(id);
      if (!timer) return;
      clearTimeout(timer);
      deleteTimers.delete(id);
    }

    function removeGalleryCardById(id) {
      if (!id) return;
      const selector = `[data-admin-item-id="${id}"]`;
      qsa(selector, gallery).forEach((el) => el.remove());
    }

    function hashString(value) {
      const input = String(value || "");
      let hash = 0;
      for (let i = 0; i < input.length; i += 1) {
        hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
      }
      return hash.toString(36);
    }

    function createDeleteButton(itemId) {
      const del = document.createElement("button");
      del.type = "button";
      del.className = "gallery-card__delete";
      del.textContent = getTranslation(state.lang, "gallery_admin_delete");
      del.setAttribute("data-admin-delete", itemId);
      del.setAttribute("aria-label", getTranslation(state.lang, "gallery_admin_delete"));
      return del;
    }

    function ensureDeleteButton(card, itemId) {
      if (!card || !itemId || qs("[data-admin-delete]", card)) return;
      const media = qs(".gallery-card__media", card);
      if (!media) return;
      media.appendChild(createDeleteButton(itemId));
    }

    function getCardSource(card) {
      if (!card) return "";
      if (card.dataset.full) return card.dataset.full;
      const img = qs("img", card);
      if (img && img.getAttribute("src")) return img.getAttribute("src") || "";
      const video = qs("video", card);
      if (video && video.getAttribute("src")) return video.getAttribute("src") || "";
      return "";
    }

    function prepareBaseGalleryCards() {
      const cards = qsa(".gallery-card", gallery);
      cards.forEach((card, index) => {
        if (card.dataset.adminItem === "true") return;
        if (!card.dataset.adminItemId) {
          const source = getCardSource(card);
          const generatedId = `base_${hashString(`${index}|${source}`)}`;
          card.dataset.adminItemId = generatedId;
        }
        const id = card.dataset.adminItemId || "";
        if (!id) return;
        if (deletedBaseItemIds.has(id)) {
          card.remove();
          return;
        }
        ensureDeleteButton(card, id);
      });
    }

    function deleteAdminItemById(id) {
      if (!id) return false;
      if (removeStoredItem(id)) {
        removeGalleryCardById(id);
        return true;
      }
      const card = qs(`[data-admin-item-id="${id}"]`, gallery);
      if (!card) return false;
      deletedBaseItemIds.add(id);
      saveDeletedBaseIds();
      removeGalleryCardById(id);
      return true;
    }

    function scheduleDeleteTimer(item) {
      if (!item || !item.id || !item.deleteAt) return;
      const deleteAtMs = Date.parse(item.deleteAt);
      if (!Number.isFinite(deleteAtMs)) return;
      clearDeleteTimer(item.id);
      const wait = deleteAtMs - Date.now();
      if (wait <= 0) {
        deleteAdminItemById(item.id);
        return;
      }
      const timer = setTimeout(() => {
        deleteTimers.delete(item.id);
        deleteAdminItemById(item.id);
      }, wait);
      deleteTimers.set(item.id, timer);
    }

    function pruneExpiredItems() {
      const now = Date.now();
      const expiredIds = storedItems
        .filter((item) => item && item.id && item.deleteAt && Date.parse(item.deleteAt) <= now)
        .map((item) => item.id);
      if (!expiredIds.length) return;
      expiredIds.forEach((id) => {
        deleteAdminItemById(id);
      });
    }

    function readAsDataUrl(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error("read failed"));
        reader.readAsDataURL(file);
      });
    }

    function openModal() {
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function closeModal() {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    openBtn.addEventListener("click", () => {
      setMessage(loginMsg, "", true);
      setMessage(uploadMsg, "", true);
      const hadToken = localStorage.getItem(AUTH_KEY) === "1";
      const status = getAuthStatus();
      if (!status.authed && hadToken && status.reason === "expired") {
        setMessage(loginMsg, getTranslation(state.lang, "gallery_admin_session_expired"), false);
      } else if (!status.authed) {
        const block = getLoginBlockInfo();
        if (block.blocked) {
          setMessage(loginMsg, block.message, false);
        }
      }
      openModal();
    });

    closeEls.forEach((el) => {
      el.addEventListener("click", closeModal);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
    });

    function guessMediaKind(file) {
      const type = String(file.type || "").toLowerCase();
      if (type.startsWith("image/")) return "image";
      if (type.startsWith("video/")) return "video";
      const name = String(file.name || "").toLowerCase();
      if (/\.(png|jpe?g|gif|webp|bmp|svg|tiff?|avif)$/.test(name)) return "image";
      if (/\.(mp4|webm|ogg|mov|mkv|avi|m4v|3gp|wmv|flv)$/.test(name)) return "video";
      return "";
    }

    function formatDateLabel(dateValue) {
      const date = dateValue ? new Date(dateValue) : new Date();
      const locale = state.lang === "mr" ? "mr-IN" : "en-IN";
      return date.toLocaleDateString(locale, {
        year: "numeric",
        month: "short",
        day: "2-digit",
      });
    }

    function addMediaCard(kind, src, dateLabel, itemId) {
      const card = document.createElement("div");
      card.className = "gallery-item gallery-card is-visible";
      card.dataset.media = kind;
      if (itemId) {
        card.dataset.adminItemId = itemId;
        card.dataset.adminItem = "true";
      }

      const label = dateLabel || "";

      if (kind === "image") {
        card.setAttribute("data-gallery-item", "");
        card.dataset.full = src;
        card.dataset.caption = label || "";
      } else {
        card.classList.add("gallery-item--video");
      }

      const media = document.createElement("div");
      media.className = "gallery-card__media";

      if (kind === "image") {
        const img = document.createElement("img");
        img.className = "gallery-card__img";
        img.src = src;
        img.alt = label || "";
        img.loading = "lazy";
        media.appendChild(img);
      } else {
        const video = document.createElement("video");
        video.className = "gallery-card__video";
        video.src = src;
        video.controls = true;
        video.preload = "metadata";
        video.playsInline = true;
        media.appendChild(video);
      }

      if (itemId) {
        media.appendChild(createDeleteButton(itemId));
      }

      const body = document.createElement("div");
      body.className = "gallery-card__body";
      const title = document.createElement("span");
      title.className = "gallery-card__title cap";
      title.textContent = label || "";
      body.appendChild(title);

      card.appendChild(media);
      card.appendChild(body);

      gallery.prepend(card);
    }

    const loginSubmitBtn = qs("button[type='submit']", loginForm);
    let loginInProgress = false;

    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      if (loginInProgress) return;
      const block = getLoginBlockInfo();
      if (block.blocked) {
        setMessage(loginMsg, block.message, false);
        return;
      }

      const user = qs("[name='username']", loginForm)?.value.trim() || "";
      const pass = qs("[name='password']", loginForm)?.value || "";

      loginInProgress = true;
      if (loginSubmitBtn) loginSubmitBtn.disabled = true;

      try {
        const valid = await verifyCredentials(user, pass);
        if (valid) {
          clearAttemptState();
          setAuthed(true);
          setMessage(loginMsg, getTranslation(state.lang, "gallery_admin_success"), true);
          setMessage(uploadMsg, getTranslation(state.lang, "gallery_admin_logged_notice"), true);
          loginForm.reset();
          render();
          closeModal();
          return;
        }

        registerFailedAttempt();
        const nextBlock = getLoginBlockInfo();
        if (nextBlock.blocked) {
          setMessage(loginMsg, nextBlock.message, false);
        } else {
          setMessage(loginMsg, getTranslation(state.lang, "gallery_admin_error"), false);
        }
      } finally {
        loginInProgress = false;
        if (loginSubmitBtn) loginSubmitBtn.disabled = false;
      }
    });

    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        setAuthed(false);
        setMessage(uploadMsg, "", true);
        render();
        closeModal();
      });
    }

    gallery.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-admin-delete]");
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();

      if (!requireAuth()) {
        openModal();
        return;
      }

      const id = btn.getAttribute("data-admin-delete") || "";
      if (id) {
        deleteAdminItemById(id);
        touchSession(true);
      }
    });

    fileInput.addEventListener("change", async () => {
      if (!requireAuth()) {
        fileInput.value = "";
        openModal();
        return;
      }
      touchSession();
      const files = Array.from(fileInput.files || []);
      if (!files.length) return;

      let added = 0;
      let rejected = 0;
      let storageFailed = false;

      for (const file of files) {
        const kind = guessMediaKind(file);
        if (!kind) {
          rejected += 1;
          continue;
        }
        try {
          const dataUrl = await readAsDataUrl(file);
          const uploadedAt = new Date().toISOString();
          const dateLabel = formatDateLabel(uploadedAt);
          const item = {
            id: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2),
            kind,
            src: dataUrl,
            name: file.name || "",
            uploadedAt,
          };
          if (kind === "image") {
            item.deleteAt = getImageDeleteAtIso(item);
          }

          if (!addStoredItem(item)) {
            storageFailed = true;
            rejected += 1;
            continue;
          }

          addMediaCard(kind, dataUrl, dateLabel, item.id);
          if (kind === "image") {
            scheduleDeleteTimer(item);
          }
          added += 1;
        } catch (err) {
          rejected += 1;
        }
      }

      if (storageFailed && !added) {
        setMessage(uploadMsg, getTranslation(state.lang, "gallery_admin_storage_full"), false);
      } else if (added && rejected) {
        setMessage(
          uploadMsg,
          formatTemplate("gallery_admin_added_summary", { added, rejected }),
          true
        );
      } else if (added) {
        setMessage(uploadMsg, formatTemplate("gallery_admin_added", { count: added }), true);
      } else if (rejected) {
        setMessage(uploadMsg, formatTemplate("gallery_admin_reject", { count: rejected }), false);
      }

      touchSession(true);
      if (added > 0) closeModal();
      fileInput.value = "";
    });

    deletedBaseItemIds = loadDeletedBaseIds();
    prepareBaseGalleryCards();

    storedItems = loadStoredItems();
    let changed = false;
    storedItems = storedItems.map((item) => {
      if (!item.id) {
        item.id =
          typeof crypto !== "undefined" && crypto.randomUUID
            ? crypto.randomUUID()
            : String(Date.now()) + Math.random().toString(16).slice(2);
        changed = true;
      }
      if (item.kind === "image") {
        const expectedDeleteAt = getImageDeleteAtIso(item);
        const existingDeleteAtMs = Date.parse(String(item.deleteAt || ""));
        const expectedDeleteAtMs = Date.parse(expectedDeleteAt);
        if (!Number.isFinite(existingDeleteAtMs) || Math.abs(existingDeleteAtMs - expectedDeleteAtMs) > 1000) {
          item.deleteAt = expectedDeleteAt;
          changed = true;
        }
      }
      return item;
    });
    if (changed) saveStoredItems(storedItems);
    pruneExpiredItems();
    storedItems.forEach((item) => {
      const dateLabel = formatDateLabel(item.uploadedAt || item.date || item.createdAt);
      addMediaCard(item.kind, item.src, dateLabel, item.id);
      scheduleDeleteTimer(item);
    });

    const sessionActivityHandler = () => {
      if (isAuthed()) touchSession();
    };

    document.addEventListener("click", sessionActivityHandler, true);
    document.addEventListener("keydown", sessionActivityHandler, true);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState !== "visible") return;
      const hadToken = localStorage.getItem(AUTH_KEY) === "1";
      const status = getAuthStatus();
      if (!status.authed && hadToken) {
        setMessage(loginMsg, getTranslation(state.lang, "gallery_admin_session_expired"), false);
        setMessage(uploadMsg, "", true);
        render();
        return;
      }
      if (status.authed) touchSession(true);
    });

    sessionCheckTimer = window.setInterval(() => {
      const hadToken = localStorage.getItem(AUTH_KEY) === "1";
      const status = getAuthStatus();
      if (!status.authed && hadToken) {
        setMessage(loginMsg, getTranslation(state.lang, "gallery_admin_session_expired"), false);
        setMessage(uploadMsg, "", true);
        render();
      }
    }, SESSION_CHECK_INTERVAL_MS);

    window.addEventListener(
      "beforeunload",
      () => {
        if (!sessionCheckTimer) return;
        clearInterval(sessionCheckTimer);
        sessionCheckTimer = null;
      },
      { once: true }
    );

    render();
  }

  function isEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || "").trim());
  }

  function isPhone(v) {
    return /^[0-9+\s-]{8,16}$/.test(String(v || "").trim());
  }

  function initContactForm() {
    const form = qs("[data-contact-form]");
    const out = qs("[data-form-output]");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = qs("[name='name']", form)?.value || "";
      const mobile = qs("[name='mobile']", form)?.value || "";
      const email = qs("[name='email']", form)?.value || "";
      const message = qs("[name='message']", form)?.value || "";

      const ok =
        name.trim().length >= 2 &&
        isPhone(mobile) &&
        isEmail(email) &&
        message.trim().length >= 6;

      if (!out) return;

      out.classList.remove("ok", "err");

      if (!ok) {
        out.textContent = getTranslation(state.lang, "form_error");
        out.classList.add("err");
        return;
      }

      out.textContent = getTranslation(state.lang, "form_success");
      out.classList.add("ok");
      form.reset();
    });
  }

  function initBookingForm() {
    const form = qs("[data-booking-form]");
    const out = qs("[data-booking-output]");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = qs("[name='name']", form)?.value || "";
      const mobile = qs("[name='mobile']", form)?.value || "";
      const puja = qs("[name='puja']", form)?.value || "";
      const message = qs("[name='message']", form)?.value || "";
      void message;

      const ok = name.trim().length >= 2 && isPhone(mobile) && puja.trim().length > 0;

      if (!out) return;

      out.classList.remove("ok", "err");

      if (!ok) {
        out.textContent = getTranslation(state.lang, "booking_error");
        out.classList.add("err");
        return;
      }

      out.textContent = getTranslation(state.lang, "booking_success");
      out.classList.add("ok");
      form.reset();
    });
  }

  function markActiveNav() {
    const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    qsa("[data-nav-link]").forEach((a) => {
      const href = (a.getAttribute("href") || "").toLowerCase();
      a.classList.toggle("active", href === path);
    });
    qsa(".mobile-nav a").forEach((a) => {
      const href = (a.getAttribute("href") || "").toLowerCase();
      a.classList.toggle("active", href === path);
    });
  }

  function initHeroSlider() {
    const slider = qs("[data-hero-slider]");
    if (!slider) return;
    const hero = qs("[data-hero-pause]");
    const slides = qsa("[data-hero-slide]", slider);
    if (!slides.length) return;

    const total = slides.length;
    let index = 0;
    let intervalId = null;
    const intervalMs = 4500;

    function goTo(i) {
      index = (i + total) % total;
      slides.forEach((s, j) => {
        const active = j === index;
        s.classList.toggle("active", active);
        s.setAttribute("aria-hidden", String(!active));
      });
    }

    function next() {
      goTo(index + 1);
    }

    function startTimer() {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (intervalId) clearInterval(intervalId);
      intervalId = setInterval(next, intervalMs);
    }

    function stopTimer() {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
    }

    startTimer();
    if (hero) {
      hero.addEventListener("mouseenter", stopTimer);
      hero.addEventListener("mouseleave", startTimer);
    }

    let touchStartX = 0;
    slider.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    slider.addEventListener(
      "touchend",
      (e) => {
        const touchEndX = e.changedTouches[0].screenX;
        const delta = touchStartX - touchEndX;
        if (Math.abs(delta) > 50) {
          stopTimer();
          if (delta > 0) goTo(index + 1);
          else goTo(index - 1);
          startTimer();
        }
      },
      { passive: true }
    );
  }

  function initFooterReveal() {
    const footer = qs("[data-footer-reveal]");
    if (!footer) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((ent) => {
          if (ent.isIntersecting) ent.target.classList.add("visible");
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(footer);
  }

  function initPageFade() {
    document.body.classList.add("page-ready");
  }

  function bindSmoothNav() {
    // Do not intercept: let browser open .html links normally (fixes "running the file" / file://)
    // Links like href="about.html" work when opening index.html directly.
  }

  function initHeaderHeight() {
    const header = document.querySelector("header, .site-header, .header");
    if (!header) return;
    const isSticky =
      getComputedStyle(header).position === "fixed" ||
      getComputedStyle(header).position === "sticky";
    if (!isSticky) return;
    function setH() {
      document.documentElement.style.setProperty(
        "--header-h",
        header.getBoundingClientRect().height + "px"
      );
    }
    setH();
    window.addEventListener("resize", setH);
  }

  function init() {
    /* Show body first (inner pages use body.page-ready for opacity) so a later init error cannot leave a white screen */
    initPageFade();
    initLang();
    initHeaderHeight();
    initMobileMenu();
    initHeroSlider();
    initReveal();
    initGalleryReveal();
    initFooterReveal();
    initRipple();
    initScrollTop();
    initLightbox();
    initPujaPhotoModal();
    initGalleryAdmin();
    initContactForm();
    initBookingForm();
    markActiveNav();
    bindSmoothNav();
  }

  document.addEventListener("DOMContentLoaded", init);
})();

