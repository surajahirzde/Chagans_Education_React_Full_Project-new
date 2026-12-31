import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import React, { createContext, useState, useEffect, useCallback, useContext, useRef } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { Link, useNavigate, useSearchParams, useLocation } from "react-router-dom";
const records = /* @__PURE__ */ JSON.parse('[{"name":"Indian Institute of Technology Delhi","city":"New Delhi","group":"IIT","url":"https://home.iitd.ac.in/","image":"/assets/institutes/home-iitd-ac.webp","source":"https://home.iitd.ac.in/images/gallery/gallery-1.jpg","id":"campus-iitd"},{"name":"Indian Institute of Technology Madras","city":"Chennai","group":"IIT","url":"https://www.iitm.ac.in/","image":"/assets/institutes/www-iitm-ac.webp","source":"https://www.iitm.ac.in/sites/default/files/styles/image_m7/public/instigram/202006/9635020772_Library%20inside%20%282%29.jpeg","id":"campus-iitm"},{"name":"Indian Institute of Technology Kanpur","city":"Kanpur","group":"IIT","url":"https://www.iitk.ac.in/","academicUrl":"https://www.iitk.ac.in/academics-at-iit-kanpur","image":"/assets/institutes/www-iitk-ac.webp","source":"https://www.iitk.ac.in/data/media/landing_pages/iitk-building-overlay.jpg","id":"campus-iitk"},{"name":"Indian Institute of Technology Roorkee","city":"Roorkee","group":"IIT","url":"https://iitr.ac.in/","academicUrl":"https://iitr.ac.in/Academics/Admission.html","image":"/assets/institutes/iitr-ac.webp","source":"https://iitr.ac.in/assets/56f4da26ed956730309fa1488611ee0f13b0ac95ebb1bc9b5d210e31ff70e79c_SRECampus1.png","id":"campus-iitr"},{"name":"Indian Institute of Technology Guwahati","city":"Guwahati","group":"IIT","url":"https://www.iitg.ac.in/","image":"/assets/institutes/www-iitg-ac.webp","source":"https://www.iitg.ac.in/storage/gallery/1/1205088503.jpg","id":"campus-iitg"},{"name":"Indian Institute of Technology Hyderabad","city":"Hyderabad","group":"IIT","url":"https://www.iith.ac.in/","academicUrl":"https://www.iith.ac.in/academics/","image":"/assets/institutes/www-iith-ac.webp","source":"https://www.iith.ac.in/assets/images/campus/library.jpg","id":"campus-iith"},{"name":"Indian Institute of Technology Indore","city":"Indore","group":"IIT","url":"https://www.iiti.ac.in/","academicUrl":"https://www.iiti.ac.in/academics","image":"/assets/institutes/www-iiti-ac.webp","source":"https://iiti.ac.in/images/Podbuilding.png","id":"campus-iiti"},{"name":"Indian Institute of Technology Patna","city":"Patna","group":"IIT","url":"https://www.iitp.ac.in/","academicUrl":"https://www.iitp.ac.in/admissions","image":"/assets/institutes/www-iitp-ac.webp","source":"https://www.iitp.ac.in/images/hostel-1.jpg","id":"campus-iitp"},{"name":"Indian Institute of Technology Bhubaneswar","city":"Bhubaneswar","group":"IIT","url":"https://www.iitbbs.ac.in/","image":"/assets/institutes/www-iitbbs-ac.webp","source":"https://www.iitbbs.ac.in/wp-content/uploads/2025/03/IITBBS-Building.png","id":"campus-iitbbs"},{"name":"Indian Institute of Technology Ropar","city":"Ropar","group":"IIT","url":"https://www.iitrpr.ac.in/","image":"/assets/institutes/www-iitrpr-ac.webp","source":"https://www.iitrpr.ac.in/img/banner/home2.jpg","id":"campus-iitrpr"},{"name":"Indian Institute of Technology Jodhpur","city":"Jodhpur","group":"IIT","url":"https://iitj.ac.in/","academicUrl":"https://iitj.ac.in/m/Index/main-programs?lg=en","image":"/assets/institutes/iitj-ac.webp","source":"https://iitj.ac.in/PageImages/Department/10-2025/Indian-Institute-of-Technology-Jodhpur-638960593564614482.jpg","id":"campus-iitj"},{"name":"Indian Institute of Technology Mandi","city":"Mandi","group":"IIT","url":"https://www.iitmandi.ac.in/","image":"/assets/institutes/www-iitmandi-ac.webp","source":"https://iitmandi.ac.in/images/slider/2slider2.jpg","id":"campus-iitmandi"},{"name":"Indian Institute of Technology (BHU) Varanasi","city":"Varanasi","group":"IIT","url":"https://www.iitbhu.ac.in/","image":"/assets/institutes/31.jpg","source":"https://www.iitbhu.ac.in/sites/default/files/iitbhu/images/other/campus_01.jpg","id":"campus-iitbhu"},{"name":"Indian Institute of Technology (Indian School of Mines) Dhanbad","city":"Dhanbad","group":"IIT","url":"https://www.iitism.ac.in/","academicUrl":"https://academics.iitism.ac.in/","image":"/assets/institutes/www-iitism-ac.webp","source":"https://www.iitism.ac.in/images/memory_lane/P040_01_New_Entrance_Gate.jpg","id":"campus-iitism"},{"name":"Indian Institute of Technology Tirupati","city":"Tirupati","group":"IIT","url":"https://iittp.ac.in/","image":"/assets/institutes/iittp-ac.webp","source":"https://files.iittp.ac.in/pics/slider/MainGate.png","id":"campus-iittp"},{"name":"Indian Institute of Technology Palakkad","city":"Palakkad","group":"IIT","url":"https://iitpkd.ac.in/","image":"/assets/institutes/iitpkd-ac.webp","source":"https://iitpkd.ac.in/sites/default/files/styles/width_scale/public/2018-06/1webtopview.jpg","id":"campus-iitpkd"},{"name":"Indian Institute of Technology Bhilai","city":"Bhilai","group":"IIT","url":"https://www.iitbhilai.ac.in/","academicUrl":"https://www.iitbhilai.ac.in/index.php?pid=nav_academic","image":"/assets/institutes/www-iitbhilai-ac.webp","source":"https://www.iitbhilai.ac.in/index.php?pid=img_campus03","id":"campus-iitbhilai"},{"name":"Indian Institute of Technology Goa","city":"Goa","group":"IIT","url":"https://www.iitgoa.ac.in/","image":"/assets/institutes/34.jpg","source":"https://iitgoa.ac.in/wp-content/uploads/Academic-block.jpg","id":"campus-iitgoa"},{"name":"Indian Institute of Technology Jammu","city":"Jammu","group":"IIT","url":"https://iitjammu.ac.in/","image":"/assets/institutes/iitjammu-ac.webp","source":"https://iitjammu.ac.in/images/campus_banner.jpg","id":"campus-iitjammu"},{"name":"Indian Institute of Technology Dharwad","city":"Dharwad","group":"IIT","url":"https://www.iitdh.ac.in/","academicUrl":"https://www.iitdh.ac.in/programs","image":"/assets/institutes/www-iitdh-ac.webp","source":"https://www.iitdh.ac.in/sites/default/files/2024-09/banner-02.jpg","id":"campus-iitdh"},{"name":"Indian Institute of Management Ahmedabad","city":"Ahmedabad","group":"IIM","url":"https://www.iima.ac.in/","academicUrl":"https://www.iima.ac.in/academics","image":"/assets/institutes/www-iima-ac.webp","source":"https://www.iima.ac.in/sites/default/files/2022-10/Administrative%20Buildings_1.jpg","id":"campus-iima"},{"name":"Indian Institute of Management Calcutta","city":"Kolkata","group":"IIM","url":"https://www.iimcal.ac.in/","academicUrl":"https://www.iimcal.ac.in/admissions","image":"/assets/institutes/www-iimcal-ac.webp","source":"https://www.iimcal.ac.in/sites/default/files/infrastructure/infra_auditorium.png","id":"campus-iimcal"},{"name":"Indian Institute of Management Lucknow","city":"Lucknow","group":"IIM","url":"https://www.iiml.ac.in/","image":"/assets/institutes/www-iiml-ac.webp","source":"https://www.iiml.ac.in/themes/awesome_zymphonies_theme/images/internal-banner.jpg","id":"campus-iiml"},{"name":"Indian Institute of Management Kozhikode","city":"Kozhikode","group":"IIM","url":"https://iimk.ac.in/","academicUrl":"https://iimk.ac.in/academic-programmes","image":"/assets/institutes/iimk-ac.webp","source":"https://iimk.ac.in/images/inner-banner2.jpg","id":"campus-iimk"},{"name":"Indian Institute of Management Indore","city":"Indore","group":"IIM","url":"https://iimidr.ac.in/","image":"/assets/institutes/1.jpg","source":"https://iimidr.ac.in/wp-content/uploads/2021/01/main-building.jpg","academicUrl":"https://iimidr.ac.in/programmes/","id":"campus-iimidr"},{"name":"Indian Institute of Management Raipur","city":"Raipur","group":"IIM","url":"https://www.iimraipur.ac.in/","image":"/assets/institutes/www-iimraipur-ac.webp","source":"https://iimraipur.ac.in/wp-content/uploads/2025/09/IIMR-1.jpg","id":"campus-iimraipur"},{"name":"Indian Institute of Management Ranchi","city":"Ranchi","group":"IIM","url":"https://iimranchi.ac.in/","academicUrl":"https://iimranchi.ac.in/admissions/","image":"/assets/institutes/iimranchi-ac.webp","source":"https://iimranchi.ac.in/media/2026/01/Mind-Lab-scaled.webp","id":"campus-iimranchi"},{"name":"Indian Institute of Management Rohtak","city":"Rohtak","group":"IIM","url":"https://www.iimrohtak.ac.in/","image":"/assets/institutes/12.jpg","source":"https://www.iimrohtak.ac.in/assets/images/campus_copy.jpg","id":"campus-iimrohtak"},{"name":"Indian Institute of Management Tiruchirappalli","city":"Tiruchirappalli","group":"IIM","url":"https://www.iimtrichy.ac.in/","image":"/assets/institutes/www-iimtrichy-ac.webp","source":"https://www.iimtrichy.ac.in/themes/iimt_custom_theme/video/home-video-poster-2.webp","id":"campus-iimtrichy"},{"name":"Indian Institute of Management Udaipur","city":"Udaipur","group":"IIM","url":"https://www.iimu.ac.in/","image":"/assets/institutes/28.jpg","source":"https://www.iimu.ac.in/wp-content/uploads/2025/05/IIMU-Campus-Image-01-Medium.jpeg","academicUrl":"https://admissions.iimu.ac.in/","id":"campus-iimu"},{"name":"Indian Institute of Management Kashipur","city":"Kashipur","group":"IIM","url":"https://www.iimkashipur.ac.in/","image":"/assets/institutes/www-iimkashipur-ac.webp","source":"https://www.iimkashipur.ac.in/gallery/multipimage/1752836327.jpg","id":"campus-iimkashipur"},{"name":"Indian Institute of Management Visakhapatnam","city":"Visakhapatnam","group":"IIM","url":"https://www.iimv.ac.in/","image":"/assets/institutes/www-iimv-ac.webp","source":"https://www.iimv.ac.in/images/hostel.jpg","id":"campus-iimv"},{"name":"Indian Institute of Management Jammu","city":"Jammu","group":"IIM","url":"https://www.iimj.ac.in/","image":"/assets/institutes/www-iimj-ac.webp","source":"https://www.iimj.ac.in/themes/awesome_zymphonies_theme/images/inner-bg.jpg","id":"campus-iimj"},{"name":"Indian Institute of Management Sirmaur","city":"Sirmaur","group":"IIM","url":"https://www.iimsirmaur.ac.in/","image":"/assets/institutes/www-iimsirmaur-ac.webp","source":"https://www.iimsirmaur.ac.in/sites/default/files/page/Photo1583497661_3.jpg","id":"campus-iimsirmaur"},{"name":"Indian Institute of Management Bodh Gaya","city":"Bodh Gaya","group":"IIM","url":"https://iimbg.ac.in/","image":"/assets/institutes/iimbg-ac.webp","source":"https://iimbg.ac.in/wp-content/uploads/2026/12/iimbg-campus.jpg","id":"campus-iimbg"},{"name":"Indian Institute of Management Sambalpur","city":"Sambalpur","group":"IIM","url":"https://www.iimsambalpur.ac.in/","image":"/assets/institutes/13.jpg","source":"https://iimsambalpur.ac.in/assets/images/campus-admin.jpg","id":"campus-iimsambalpur"},{"name":"Indian Institute of Management Amritsar","city":"Amritsar","group":"IIM","url":"https://www.iimamritsar.ac.in/","image":"/assets/institutes/www-iimamritsar-ac.webp","source":"https://www.iimamritsar.ac.in/storage/files/academic-block-1_1.jpg","id":"campus-iimamritsar"},{"name":"National Institute of Technology Tiruchirappalli","city":"Tiruchirappalli","group":"NIT","url":"https://www.nitt.edu/","image":"/assets/institutes/www-nitt.webp","source":"https://www.nitt.edu/about/Admin-Block-1.JPG","id":"campus-nitt"},{"name":"National Institute of Technology Karnataka, Surathkal","city":"Surathkal","group":"NIT","url":"https://www.nitk.ac.in/","image":"/assets/institutes/www-nitk-ac.webp","source":"https://www.nitk.ac.in/design-system/campus-images/beach1.jpg","id":"campus-nitk"},{"name":"National Institute of Technology Rourkela","city":"Rourkela","group":"NIT","url":"https://www.nitrkl.ac.in/","image":"/assets/institutes/www-nitrkl-ac.webp","source":"https://www.nitrkl.ac.in/assets/images/about-banner.jpg","id":"campus-nitrkl"},{"name":"National Institute of Technology Warangal","city":"Warangal","group":"NIT","url":"https://nitw.ac.in/","image":"/assets/institutes/nitw-ac.webp","source":"https://nitw.ac.in/media/media_library/files/nitw.jpg","id":"campus-nitw"},{"name":"National Institute of Technology Calicut","city":"Kozhikode","group":"NIT","url":"https://nitc.ac.in/","image":"/assets/institutes/nitc-ac.webp","source":"https://nitc.ac.in/xc-assets/images/header/header-institution.webp","id":"campus-nitc"},{"name":"Motilal Nehru National Institute of Technology Allahabad","city":"Prayagraj","group":"NIT","url":"https://www.mnnit.ac.in/","image":"/assets/institutes/www-mnnit-ac.webp","source":"https://www.mnnit.ac.in/wp-content/uploads/2026/12/slider_3.jpeg","id":"campus-mnnit"},{"name":"Malaviya National Institute of Technology Jaipur","city":"Jaipur","group":"NIT","url":"https://www.mnit.ac.in/","academicUrl":"https://www.mnit.ac.in/students/admissions.php","image":"/assets/institutes/www-mnit-ac.webp","source":"https://www.mnit.ac.in/Images/landingPage_Slider/pratapsthal.jpeg","id":"campus-mnit"},{"name":"Maulana Azad National Institute of Technology Bhopal","city":"Bhopal","group":"NIT","url":"https://www.manit.ac.in/","academicUrl":"https://www.manit.ac.in/content/ug-program","image":"/assets/institutes/www-manit-ac.webp","source":"https://www.manit.ac.in/sites/default/files/styles/photo/public/Campus_0.png","id":"campus-manit"},{"name":"Dr B R Ambedkar National Institute of Technology Jalandhar","city":"Jalandhar","group":"NIT","url":"https://www.nitj.ac.in/","image":"/assets/institutes/www-nitj-ac.webp","source":"https://www.nitj.ac.in/public/assets/images/nitj3.jpg","id":"campus-nitj"},{"name":"National Institute of Technology Patna","city":"Patna","group":"NIT","url":"https://www.nitp.ac.in/","image":"/assets/institutes/42.jpg","source":"https://www.nitp.ac.in/MainBuilding.jpg","id":"campus-nitp"},{"name":"National Institute of Technology Silchar","city":"Silchar","group":"NIT","url":"https://www.nits.ac.in/","image":"/assets/institutes/45.jpg","source":"https://www.nits.ac.in/storage/Campuslife_image/Campuslife_686f5881716ee.jpg","id":"campus-nits"},{"name":"National Institute of Technology Raipur","city":"Raipur","group":"NIT","url":"https://www.nitrr.ac.in/","academicUrl":"https://www.nitrr.ac.in/admission.php","image":"/assets/institutes/www-nitrr-ac.webp","source":"https://www.nitrr.ac.in/img/1.jpg","id":"campus-nitrr"},{"name":"National Institute of Technology Jamshedpur","city":"Jamshedpur","group":"NIT","url":"https://www.nitjsr.ac.in/","image":"/assets/institutes/www-nitjsr-ac.webp","source":"https://www.nitjsr.ac.in/static/media/newbuilding.3a89d36aa7a3dbeb1f9f.jpg","id":"campus-nitjsr"},{"name":"National Institute of Technology Hamirpur","city":"Hamirpur","group":"NIT","url":"https://nith.ac.in/","image":"/assets/institutes/nith-ac.webp","source":"https://nith.ac.in/uploads/banners/15865089413716.jpg","id":"campus-nith"},{"name":"Sardar Vallabhbhai National Institute of Technology Surat","city":"Surat","group":"NIT","url":"https://www.svnit.ac.in/","academicUrl":"https://www.svnit.ac.in/web/admission.php","image":"/assets/institutes/www-svnit-ac.webp","source":"https://www.svnit.ac.in/web/photogallery/sports/IMG_20180310_093230.jpg","id":"campus-svnit"},{"name":"Visvesvaraya National Institute of Technology Nagpur","city":"Nagpur","group":"NIT","url":"https://vnit.ac.in/","image":"/assets/institutes/vnit-ac.webp","source":"https://vnit.ac.in/vnit.jpg","id":"campus-vnit"},{"name":"National Institute of Technology Agartala","city":"Agartala","group":"NIT","url":"https://www.nita.ac.in/","image":"/assets/institutes/38.jpg","source":"https://www.nita.ac.in/images/Life-on-Campus.jpg","id":"campus-nita"},{"name":"National Institute of Technology Delhi","city":"Delhi","group":"NIT","url":"https://www.nitdelhi.ac.in/","academicUrl":"https://www.nitdelhi.ac.in/academics/services/admissions","image":"/assets/institutes/www-nitdelhi-ac.webp","source":"https://nitdelhi.ac.in/nit_front_gate.png","id":"campus-nitdelhi"},{"name":"All India Institute of Medical Sciences, New Delhi","city":"New Delhi","group":"Medical","url":"https://www.aiims.edu/","image":"/assets/institutes/www-aiims.webp","source":"https://www.aiims.edu/images/layerslider/genius/rslide1.jpg","id":"campus-aiims"},{"name":"Banaras Hindu University","city":"Varanasi","group":"University","url":"https://www.bhu.ac.in/","image":"/assets/institutes/www-bhu-ac.webp","source":"https://www.bhu.ac.in/scripts/SitesBhu/images/test-header-image-3.jpg","id":"campus-bhu"},{"name":"International Institute of Information Technology Hyderabad","city":"Hyderabad","group":"IIIT","url":"https://www.iiit.ac.in/","image":"/assets/institutes/www-iiit-ac.webp","source":"https://www.iiit.ac.in/wp-content/uploads/2022/07/Campus-2.jpg","academicUrl":"https://www.iiit.ac.in/academic-programmes/","id":"campus-iiit"},{"name":"International Institute of Information Technology Bangalore","city":"Bengaluru","group":"IIIT","url":"https://www.iiitb.ac.in/","academicUrl":"https://www.iiitb.ac.in/programmes","image":"/assets/institutes/www-iiitb-ac.webp","source":"https://www.iiitb.ac.in/includefiles/banners/iiitb-bangalore3.jpg","id":"campus-iiitb"},{"name":"Indraprastha Institute of Information Technology Delhi","city":"New Delhi","group":"IIIT","url":"https://www.iiitd.ac.in/","academicUrl":"https://www.iiitd.ac.in/admission","image":"/assets/institutes/www-iiitd-ac.webp","source":"https://iiitd.ac.in/gallery/assets/img/Institute/institute18-1.jpg","id":"campus-iiitd"},{"name":"Indian Institute of Science","city":"Bengaluru","group":"Science","url":"https://www.iisc.ac.in/","academicUrl":"https://www.iisc.ac.in/academics/","image":"/assets/institutes/www-iisc-ac.webp","source":"https://www.iisc.ac.in/wp-content/uploads/2017/10/admissions-300x105.jpg","id":"campus-iisc"},{"name":"Indian Institute of Science Education and Research Pune","city":"Pune","group":"Science","url":"https://www.iiserpune.ac.in/","academicUrl":"https://www.iiserpune.ac.in/education","image":"/assets/institutes/www-iiserpune-ac.webp","source":"https://www.iiserpune.ac.in/storage/home-gallery-items/1123/99a9d6fc-1374-4a9d-aa5a-648eebce8689.jpg","id":"campus-iiserpune"},{"name":"Indian Institute of Science Education and Research Thiruvananthapuram","city":"Thiruvananthapuram","group":"Science","url":"https://www.iisertvm.ac.in/","academicUrl":"https://academics.iisertvm.ac.in","image":"/assets/institutes/www-iisertvm-ac.webp","source":"https://www.iisertvm.ac.in/assets/images/school-center-cards/che-card.jpg","id":"campus-iisertvm"},{"name":"J.C. Bose University of Science and Technology, YMCA","city":"Faridabad","group":"University","url":"https://www.jcboseust.ac.in/","image":"/assets/institutes/www-jcboseust-ac.webp","source":"https://www.jcboseust.ac.in/assets/slider/Picture4.jpg","id":"campus-jcboseust"},{"name":"Jawaharlal Nehru University","city":"New Delhi","group":"University","url":"https://www.jnu.ac.in/","image":"/assets/institutes/www-jnu-ac.webp","source":"https://www.jnu.ac.in/sites/default/files/inline-images/campuse.jpg","id":"campus-jnu"},{"name":"National Law School of India University","city":"Bengaluru","group":"Law","url":"https://www.nls.ac.in/","academicUrl":"https://www.nls.ac.in/programmes/","image":"/assets/institutes/www-nls-ac.webp","source":"https://www.nls.ac.in/wp-content/uploads/2022/12/DSC_0001-1536x1017-1-1024x678.jpg","id":"campus-nls"},{"name":"National Law University, Jodhpur","city":"Jodhpur","group":"Law","url":"https://www.nlujodhpur.ac.in/","image":"/assets/institutes/www-nlujodhpur-ac.webp","source":"https://nlujodhpur.ac.in/public/front/slider/nlu_slider_1796965873.png","id":"campus-nlujodhpur"},{"name":"Birla Institute of Technology and Science, Pilani","city":"Pilani","group":"University","url":"https://www.bits-pilani.ac.in/","image":"/assets/institutes/www-bits-pilani-ac.webp","source":"https://www.bits-pilani.ac.in/wp-content/uploads/hostel-25.jpg","id":"campus-bits-pilani"}]');
const brand = "Chagan's Education";
const slug = (x) => String(x || "").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const compact = (x) => String(x || "").toLowerCase().replace(/[^a-z0-9]/g, "");
const decoded = (x) => {
  try {
    return decodeURIComponent(x);
  } catch {
    return x;
  }
};
const cityAliases = {
  allahabad: "prayagraj",
  bangalore: "bengaluru",
  gurgaon: "gurugram"
};
const categoryAliases = {
  it: "computer",
  hotel: "hotel-management",
  computers: "computer",
  medical: "medical",
  engineering: "engineering"
};
const courseAliases = {
  btechbe: "btech",
  bebtech: "btech",
  be: "btech",
  mbapgdm: "mba",
  bballb: "bballb",
  bpharma: "bpharm",
  mpharma: "mpharm",
  mph: "mph",
  bscmsc: "bsc-msc",
  btechmtech: "btech-mtech"
};
const findCity = (data, key2) => {
  const s = cityAliases[slug(key2)] || slug(key2);
  return data.cities.find((x) => x.id === s);
};
const findCategory = (data, key2) => {
  const s = categoryAliases[slug(key2)] || slug(key2);
  return data.categories.find((x) => x.id === s);
};
const findCourse = (data, key2) => {
  const s = courseAliases[compact(key2)] || compact(key2);
  return data.courses.find(
    (x) => compact(x.id) === compact(s) || compact(x.name) === compact(s)
  );
};
const portalPages = [
  ["dashboard", "Overview"],
  ["my-college", "My applications"],
  ["enquiry", "Enquiries"],
  ["update", "Update profile"],
  ["change-password", "Change password"],
  ["popular-college", "Popular & saved colleges"],
  ["news-letter", "Newsletter"],
  ["payments", "Demo receipts"],
  ["learning", "My learning"],
  ["scholarships", "Scholarship requests"],
  ["logout", "Sign out"]
];
const adminPages = [
  ["overview", "Overview"],
  ["applications", "Applications"],
  ["inquiries", "Enquiries"],
  ["students", "Students"],
  ["colleges", "Colleges"],
  ["courses", "Courses"],
  ["scholarships", "Scholarships"],
  ["reports", "Reports"],
  ["payments", "Demo receipts"],
  ["newsletters", "Newsletter"]
];
const staticPages = {
  "/": [
    "home",
    "Find your future",
    "Discover colleges, compare programmes and plan your next step."
  ],
  "/college": [
    "directory",
    "Explore colleges",
    "Explore college collections, courses, cities and application options."
  ],
  "/colleges": [
    "listing",
    "Find colleges",
    "Find official institute websites by name, group or location."
  ],
  "/cities": [
    "cities",
    "Explore cities",
    "Explore institutions across India."
  ],
  "/course": [
    "courses",
    "Explore courses",
    "Browse subject areas and degree programmes."
  ],
  "/courses": [
    "courses",
    "Explore courses",
    "Browse subject areas and degree programmes."
  ],
  "/exam": [
    "exams",
    "Entrance exams",
    "Plan your entrance examination journey."
  ],
  "/exams": [
    "exams",
    "Entrance exams",
    "Plan your entrance examination journey."
  ],
  "/scholarship": [
    "scholarships",
    "Scholarships",
    "Explore fictional examples of education funding."
  ],
  "/scholarships": [
    "scholarships",
    "Scholarships",
    "Explore fictional examples of education funding."
  ],
  "/blogs": [
    "blogs",
    "Insights & guides",
    "Read original student resources and career guidance."
  ],
  "/blog": [
    "blogs",
    "Insights & guides",
    "Read original student resources and career guidance."
  ],
  "/videos": [
    "videos",
    "Video guides",
    "Watch original silent walkthroughs of the demo platform."
  ],
  "/online-courses": [
    "learning",
    "Online programmes",
    "Explore online, dual and free learning pathways."
  ],
  "/dual-degree": [
    "learning",
    "Dual degree pathways",
    "Explore additional learning options."
  ],
  "/free-courses": [
    "learning",
    "Free learning",
    "Explore sample self-paced introductions."
  ],
  "/ai": [
    "advisor",
    "Smart college advisor",
    "Get transparent rule-based college recommendations."
  ],
  "/advisor": [
    "advisor",
    "Smart college advisor",
    "Get transparent rule-based college recommendations."
  ],
  "/common-application-form": [
    "apply",
    "Common Application Form",
    "Select up to five colleges and choose a programme at each."
  ],
  "/apply": [
    "apply",
    "Common Application Form",
    "Select up to five colleges and choose a programme at each."
  ],
  "/admission": [
    "apply",
    "Admission enquiry",
    "Submit a local demo admission enquiry."
  ],
  "/direct-admission": [
    "apply",
    "Direct admission",
    "Create a demo admission application and simulated receipt."
  ],
  "/caf-details": [
    "lookup",
    "Track application",
    "Look up a demo application using its reference and email."
  ],
  "/compare": [
    "compare",
    "Compare colleges",
    "Compare up to three institutions by location, academic resources and estimated costs."
  ],
  "/contact": [
    "contact",
    "Contact & counselling",
    "Send a local demo question to the admissions team."
  ],
  "/about": [
    "about",
    "About Chagan’s Education",
    "Learn about the original demo platform."
  ],
  "/help": [
    "help",
    "Help centre",
    "Find answers and support for using the platform."
  ],
  "/report": [
    "report",
    "Report a problem",
    "Report a demo issue to the support team."
  ],
  "/privacy-policy": [
    "policy",
    "Privacy policy",
    "Understand local demo data and privacy."
  ],
  "/privacy": [
    "policy",
    "Privacy policy",
    "Understand local demo data and privacy."
  ],
  "/terms-and-conditions": [
    "policy",
    "Terms & conditions",
    "Demo usage terms and limitations."
  ],
  "/refund-policy": [
    "policy",
    "Refund policy",
    "No money is charged by this demonstration."
  ],
  "/copyright": [
    "policy",
    "Copyright",
    "Original assets and content information."
  ],
  "/image-credits": [
    "policy",
    "Image credits",
    "Information about generated and original site assets."
  ],
  "/sitemap": [
    "sitemap",
    "Sitemap",
    "Explore all public pages and directory URLs."
  ],
  "/login": [
    "login",
    "Sign in",
    "Sign in to the student or administrator portal."
  ],
  "/register": [
    "register",
    "Create an account",
    "Create a test student account."
  ],
  "/forgot-password": [
    "forgot",
    "Account recovery",
    "Request local demo support for account recovery."
  ],
  "/user-dashboard": [
    "portal",
    "Student dashboard",
    "Manage your demo education journey."
  ],
  "/dashboard": [
    "portal",
    "Student dashboard",
    "Manage your demo education journey."
  ],
  "/admin": [
    "admin",
    "Administrator dashboard",
    "Manage demo catalogue and admission records."
  ]
};
function resolveRoute(path, data) {
  const p = path.replace(/\/+$/, "") || "/", parts = p.split("/").filter(Boolean).map(decoded), [a, b, d, e] = parts;
  const make = (kind, title, description, extra = {}) => ({
    kind,
    title,
    description,
    path: p,
    status: 200,
    ...extra
  });
  if (a === "institute" && parts.length === 2) {
    const institute = records.find((x) => x.id === b);
    if (institute) return make("institute", institute.name, "Explore " + institute.name + ", official resources and campus location.", { institute });
  }
  if (a === "destination" && parts.length === 2) {
    const city = records.find((x) => slug(x.city) === b)?.city;
    if (city) return make("destination", "Study in " + city, "Compare institutions and plan a campus visit in " + city + ".", { city });
  }
  if (staticPages[p]) {
    let [kind, title, description] = staticPages[p];
    return make(
      kind,
      title,
      description,
      kind === "portal" ? { tab: "dashboard", private: true } : kind === "admin" ? { tab: "overview", private: true } : ["login", "register", "forgot"].includes(kind) ? { private: true } : {}
    );
  }
  if (a === "college-search-by-location" && parts.length === 2) {
    const city = findCity(data, b);
    if (city)
      return make("city", "Colleges in " + city.name, city.description, {
        city
      });
  }
  if (a === "college" && parts.length === 2) {
    const city = findCity(data, b), course = findCourse(data, b), category = findCategory(data, b);
    if (city)
      return make("city", "Colleges in " + city.name, city.description, {
        city
      });
    if (course)
      return make(
        "listing",
        "Explore institutions for " + course.name,
        course.description,
        { preset: { course: course.id } }
      );
    if (category)
      return make(
        "listing",
        category.name + " institutions",
        category.description,
        { preset: { category: category.id } }
      );
  }
  if (["college-info", "college-details", "colleges"].includes(a) && parts.length >= 2 && parts.length <= 3) {
    let college = data.colleges.find((x) => x.id === slug(b));
    if (college && (!d || [
      "overview",
      "courses",
      "gallery",
      "reviews",
      "faqs",
      "admission",
      "brochure",
      "placements"
    ].includes(d)))
      return make(
        "college",
        college.name + (d ? " — " + d : ""),
        college.description,
        { college, tab: d || "overview" }
      );
  }
  if (a === "course" && parts.length === 2) {
    const category = findCategory(data, b);
    if (category)
      return make(
        "category",
        category.name + " courses",
        category.description,
        { category }
      );
    const course = findCourse(data, b);
    if (course)
      return make("course", course.name, course.description, { course });
  }
  if (a === "course" && parts.length === 3 || a === "courses" && parts.length === 2) {
    let course = findCourse(data, a === "course" ? d : b);
    if (course && (a === "courses" || findCategory(data, b)?.id === course.category))
      return make(
        "course",
        course.name + " — " + course.stream,
        course.description,
        { course }
      );
  }
  if (["exam", "exams"].includes(a) && parts.length === 2) {
    const exam = data.exams.find((x) => x.id === slug(b));
    if (exam)
      return make("exam", exam.name + " — exam guide", exam.description, {
        exam
      });
  }
  if (["scholarship", "scholarships"].includes(a) && parts.length >= 2 && parts.length <= 3) {
    let scholarship = data.scholarships.find((x) => x.id === slug(b));
    if (scholarship && (!d || d === "apply"))
      return make(
        d ? "scholarship-apply" : "scholarship",
        scholarship.name,
        scholarship.description,
        { scholarship }
      );
  }
  if (["blog", "blogs"].includes(a) && parts.length === 2) {
    let article = data.articles.find((x) => x.id === slug(b));
    if (article)
      return make("article", article.title, article.intro, { article });
  }
  if (a === "videos" && parts.length === 2) {
    let video = data.videos.find((x) => x.id === slug(b));
    if (video) return make("video", video.title, video.description, { video });
  }
  if (a === "learning" && parts.length >= 2 && parts.length <= 4) {
    let learning = data.learning.find((x) => x.id === slug(b));
    if (learning && (!d || d === "lesson" && Number.isInteger(Number(e)) && Number(e) >= 0 && Number(e) < learning.lessons.length))
      return make(
        d ? "lesson" : "learning-detail",
        learning.name,
        learning.description,
        { learning, lesson: d ? Number(e) : null }
      );
  }
  if (["admission", "direct-admission"].includes(a) && parts.length === 2) {
    let college = data.colleges.find((x) => x.id === slug(b));
    if (college)
      return make(
        "apply",
        a === "admission" ? "Admission enquiry" : "Direct admission",
        college.description,
        { college }
      );
  }
  if (a === "caf-details" && parts.length === 2)
    return make(
      "lookup",
      "Application " + b,
      "Track a local demo application.",
      { reference: b, private: true }
    );
  if (a === "user-dashboard" && parts.length === 2 && portalPages.some((x) => x[0] === b))
    return make(
      "portal",
      portalPages.find((x) => x[0] === b)[1],
      "Manage your demo student account.",
      { tab: b, private: true }
    );
  if (a === "admin" && parts.length >= 2 && parts.length <= 3 && adminPages.some((x) => x[0] === b) && (!d || ["colleges", "courses"].includes(b)))
    return make(
      "admin",
      adminPages.find((x) => x[0] === b)[1],
      "Manage local demo records.",
      { tab: b, edit: d, private: true }
    );
  return {
    kind: "not-found",
    title: "Page not found",
    description: "The requested page does not exist.",
    path: p,
    status: 404,
    private: true
  };
}
function allPublicPaths(data) {
  return [
    .../* @__PURE__ */ new Set([
      ...Object.entries(staticPages).filter(
        ([p, [type]]) => !["admin", "portal", "login", "register", "forgot"].includes(type)
      ).map(([p]) => p),
      ...records.flatMap((x) => ["/institute/" + x.id, "/destination/" + slug(x.city)]),
      ...data.cities.map((x) => "/college-search-by-location/" + x.id),
      ...data.categories.flatMap((x) => [
        "/course/" + x.id,
        "/college/" + x.id
      ]),
      ...data.courses.flatMap((x) => [
        "/courses/" + x.id,
        "/college/" + x.id,
        "/course/" + x.category + "/" + x.id
      ]),
      ...data.colleges.flatMap((x) => [
        "/college-info/" + x.id,
        "/admission/" + x.id,
        "/direct-admission/" + x.id,
        ...[
          "courses",
          "gallery",
          "reviews",
          "faqs",
          "admission",
          "brochure",
          "placements"
        ].map((t) => "/college-info/" + x.id + "/" + t)
      ]),
      ...data.exams.map((x) => "/exam/" + x.id),
      ...data.scholarships.flatMap((x) => [
        "/scholarship/" + x.id,
        "/scholarship/" + x.id + "/apply"
      ]),
      ...data.articles.map((x) => "/blogs/" + x.id),
      ...data.videos.map((x) => "/videos/" + x.id),
      ...data.learning.flatMap((x) => [
        "/learning/" + x.id,
        ...x.lessons.map((_, i) => "/learning/" + x.id + "/lesson/" + i)
      ])
    ])
  ];
}
async function request(path, body) {
  const options = body === void 0 ? {} : {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  };
  const res = await fetch(path, { ...options, credentials: "same-origin" });
  let data;
  try {
    data = await res.json();
  } catch {
    throw Error("Unexpected server response. Please retry.");
  }
  if (!res.ok || !data.ok)
    throw Object.assign(Error(data.message || "Something went wrong."), {
      status: res.status
    });
  return data;
}
const money = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");
const date = (x) => x ? new Date(x).toISOString().slice(0, 10) : "—";
const fields$1 = (form) => Object.fromEntries(new FormData(form));
const key = "chagans-student-profiles";
function profiles() {
  const rows = JSON.parse(localStorage.getItem(key) || "[]");
  return Array.isArray(rows) ? rows : [];
}
function rememberedName(phone) {
  if (!/^\d{10}$/.test(phone)) return "";
  try {
    const name = profiles().find((row) => row?.phone === phone)?.name;
    return typeof name === "string" ? name : "";
  } catch {
    return "";
  }
}
function rememberStudent(user) {
  if (user?.role !== "student" || !user.phone) return;
  try {
    const { id, name, phone } = user;
    const rows = profiles().filter((row) => row?.id !== id && row?.phone !== phone);
    localStorage.setItem(key, JSON.stringify([...rows, { id, name, phone }]));
  } catch {
  }
}
const C = createContext();
function DataProvider({ initial, children }) {
  const [catalog, setCatalog] = useState(initial?.catalog || null), [user, setUser] = useState(initial?.user || null), [saved, setSaved] = useState(initial?.saved || []), [compared, setCompared] = useState([]), [shortlist, setShortlist] = useState([]), [toast, setToast] = useState("");
  useEffect(() => rememberStudent(user), [user]);
  useEffect(() => {
    if (!catalog)
      request("/api/catalog").then((r) => setCatalog(r.catalog)).catch(() => setToast("Unable to load catalogue."));
    request("/api/me").then((r) => {
      setUser(r.user);
      setSaved(r.saved || []);
    }).catch(() => {
    });
    try {
      setCompared(
        JSON.parse(localStorage.getItem("chagans-compare") || "[]").slice(0, 3)
      );
    } catch {
    }
  }, []);
  useEffect(() => {
    try {
      const ids = JSON.parse(localStorage.getItem("campus-comparison") || "[]");
      if (Array.isArray(ids)) setShortlist([...new Set(ids.filter((id) => typeof id === "string"))].slice(0, 3));
    } catch {
    }
  }, []);
  function chooseInstitutes(ids) {
    const next = [...new Set(ids.filter(Boolean))].slice(0, 3);
    setShortlist(next);
    try {
      localStorage.setItem("campus-comparison", JSON.stringify(next));
    } catch {
    }
  }
  const notify = useCallback((text) => {
    setToast(text);
  }, []);
  useEffect(() => {
    if (!toast) return;
    const k = setTimeout(() => setToast(""), 4e3);
    return () => clearTimeout(k);
  }, [toast]);
  function compare(id) {
    setCompared((old) => {
      let next = old.includes(id) ? old.filter((x) => x !== id) : old.length >= 3 ? old : [...old, id];
      try {
        localStorage.setItem("chagans-compare", JSON.stringify(next));
      } catch {
      }
      return next;
    });
  }
  function setComparison(ids) {
    setCompared(ids);
    try {
      localStorage.setItem("chagans-compare", JSON.stringify(ids));
    } catch {
    }
  }
  async function save(id) {
    try {
      const r = await request("/api/save", { college: id });
      setSaved(
        (old) => r.saved ? [.../* @__PURE__ */ new Set([...old, id])] : old.filter((x) => x !== id)
      );
      notify(r.message);
    } catch (e) {
      notify(e.message);
      throw e;
    }
  }
  async function refreshCatalog() {
    const r = await request("/api/catalog");
    setCatalog(r.catalog);
  }
  return /* @__PURE__ */ jsxs(
    C.Provider,
    {
      value: {
        catalog,
        user,
        setUser,
        saved,
        setSaved,
        shortlist,
        chooseInstitutes,
        compared,
        compare,
        setComparison,
        save,
        notify,
        refreshCatalog
      },
      children: [
        children,
        toast && /* @__PURE__ */ jsxs("div", { className: "toast", role: "status", children: [
          toast,
          /* @__PURE__ */ jsx("button", { onClick: () => setToast(""), "aria-label": "Dismiss", children: "×" })
        ] })
      ]
    }
  );
}
const useData = () => useContext(C);
const Btn = ({ to, children, variant = "", ...props }) => to ? /* @__PURE__ */ jsx(Link, { className: "btn " + variant, to, ...props, children }) : /* @__PURE__ */ jsx("button", { className: "btn " + variant, ...props, children });
function Breadcrumb({ items = [] }) {
  return /* @__PURE__ */ jsxs("nav", { className: "breadcrumb", "aria-label": "Breadcrumb", children: [
    /* @__PURE__ */ jsx(Link, { to: "/", children: "Home" }),
    items.map(([label, to], i) => /* @__PURE__ */ jsxs(React.Fragment, { children: [
      /* @__PURE__ */ jsx("span", { children: "/" }),
      to ? /* @__PURE__ */ jsx(Link, { to, children: label }) : /* @__PURE__ */ jsx("span", { children: label })
    ] }, i))
  ] });
}
function Intro({ tag, title, description, crumbs, children }) {
  return /* @__PURE__ */ jsx("section", { className: "page-intro", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
    /* @__PURE__ */ jsx(Breadcrumb, { items: crumbs || [[title]] }),
    tag && /* @__PURE__ */ jsx("span", { className: "eyebrow", children: tag }),
    /* @__PURE__ */ jsx("h1", { children: title }),
    /* @__PURE__ */ jsx("p", { children: description }),
    children && /* @__PURE__ */ jsx("div", { className: "intro-actions", children })
  ] }) });
}
function SectionTitle({ tag, title, description, action }) {
  return /* @__PURE__ */ jsxs("div", { className: "section-head", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      tag && /* @__PURE__ */ jsx("span", { className: "eyebrow", children: tag }),
      /* @__PURE__ */ jsx("h2", { children: title }),
      description && /* @__PURE__ */ jsx("p", { children: description })
    ] }),
    action
  ] });
}
function Empty({
  title = "No results found",
  description = "Try changing the filters or exploring more options.",
  to = "/colleges"
}) {
  return /* @__PURE__ */ jsxs("div", { className: "empty", children: [
    /* @__PURE__ */ jsx("span", { children: "⌕" }),
    /* @__PURE__ */ jsx("h2", { children: title }),
    /* @__PURE__ */ jsx("p", { children: description }),
    /* @__PURE__ */ jsx(Btn, { to, variant: "secondary", children: "Explore options →" })
  ] });
}
function CollegeCard({ college: c }) {
  const photo = c.verifiedCampusPhotos?.[0];
  const { catalog, user, saved, save, compared, compare, notify } = useData();
  const navigate = useNavigate();
  const fee = Math.min(...c.courses.map((x) => x.fee));
  const isSaved = saved.includes(c.id), isCompared = compared.includes(c.id);
  return /* @__PURE__ */ jsxs("article", { className: "college-card", children: [
    /* @__PURE__ */ jsxs("div", { className: "college-banner", style: { "--college-color": c.color }, children: [
      photo ? /* @__PURE__ */ jsx("img", { src: photo, width: "840", height: "420", loading: "lazy", alt: c.name + " campus" }) : /* @__PURE__ */ jsxs("div", { className: "campus-placeholder", children: [
        /* @__PURE__ */ jsx("strong", { "aria-hidden": "true", children: c.name.split(" ").slice(0, 2).map((word) => word[0]).join("") }),
        /* @__PURE__ */ jsx("span", { children: "Campus photo unavailable" })
      ] }),
      /* @__PURE__ */ jsxs("span", { className: "college-type", children: [
        c.type === "government" ? "Government" : "Private",
        " · ",
        c.mode
      ] }),
      /* @__PURE__ */ jsx(
        "button",
        {
          className: "save-icon " + (isSaved ? "saved" : ""),
          "aria-label": (isSaved ? "Remove " : "Save ") + c.name,
          "aria-pressed": isSaved,
          onClick: async () => {
            if (!user) {
              notify("Sign in to save colleges.");
              navigate("/login");
              return;
            }
            try {
              await save(c.id);
            } catch {
            }
          },
          children: isSaved ? "♥" : "♡"
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "college-body", children: [
      /* @__PURE__ */ jsxs("span", { className: "card-location", children: [
        "⌖ ",
        c.city,
        ", ",
        c.state
      ] }),
      /* @__PURE__ */ jsx("h3", { children: /* @__PURE__ */ jsx(Link, { to: "/college-info/" + c.id, children: c.name }) }),
      /* @__PURE__ */ jsxs("div", { className: "rating", children: [
        "★ ",
        c.rating.toFixed(1),
        " ",
        /* @__PURE__ */ jsx("span", { className: "muted", children: "· Sample rating" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "chips", children: [
        c.courses.slice(0, 3).map((x) => /* @__PURE__ */ jsx("span", { children: catalog.courses.find((z) => z.id === x.id)?.name || x.id }, x.id)),
        c.courses.length > 3 && /* @__PURE__ */ jsxs("span", { children: [
          "+",
          c.courses.length - 3
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "fee", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { children: "Annual fee from" }),
          /* @__PURE__ */ jsx("strong", { children: money(fee) })
        ] }),
        /* @__PURE__ */ jsxs("label", { className: "compare-check", children: [
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "checkbox",
              checked: isCompared,
              onChange: () => {
                if (!isCompared && compared.length >= 3) {
                  notify("Compare up to three colleges.");
                  return;
                }
                compare(c.id);
              }
            }
          ),
          " ",
          "Compare"
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "card-actions", children: [
        /* @__PURE__ */ jsx(Btn, { to: "/college-info/" + c.id, variant: "secondary", children: "View profile" }),
        /* @__PURE__ */ jsx(Btn, { to: "/admission/" + c.id, children: "Apply now →" })
      ] })
    ] })
  ] });
}
function CollegeGrid({ rows }) {
  return rows.length ? /* @__PURE__ */ jsx("div", { className: "college-grid", children: rows.map((c) => /* @__PURE__ */ jsx(CollegeCard, { college: c }, c.id)) }) : /* @__PURE__ */ jsx(Empty, {});
}
function CategoryCard({ category: c }) {
  const { catalog } = useData();
  const count = catalog.courses.filter((x) => x.category === c.id).length;
  return /* @__PURE__ */ jsxs(Link, { className: "subject-card", to: "/course/" + c.id, children: [
    /* @__PURE__ */ jsx("img", { src: "/assets/subjects/" + c.id + ".jpg", alt: "", loading: "lazy", width: "720", height: "480" }),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h3", { children: c.name }),
      /* @__PURE__ */ jsxs("p", { children: [
        count,
        " ",
        count === 1 ? "programme" : "programmes"
      ] })
    ] }),
    /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "↗" })
  ] });
}
function CourseCard({ course: c }) {
  const photo = "/assets/degrees/" + c.id + ".jpg";
  return /* @__PURE__ */ jsxs("article", { className: "panel course-card", children: [
    /* @__PURE__ */ jsxs("div", { className: "degree-cover", children: [
      /* @__PURE__ */ jsx("img", { src: photo, loading: "lazy", alt: "", onError: (event) => {
        const image = event.currentTarget;
        if (image.getAttribute("src") === photo) image.src = "/assets/subjects/" + c.category + ".jpg";
      } }),
      /* @__PURE__ */ jsxs("div", { className: "chips", children: [
        /* @__PURE__ */ jsx("span", { children: c.level }),
        /* @__PURE__ */ jsxs("span", { children: [
          c.duration,
          " ",
          Number(c.duration) === 1 ? "year" : "years"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("h3", { children: c.name }),
    /* @__PURE__ */ jsx("p", { className: "muted", children: c.stream }),
    /* @__PURE__ */ jsx("p", { children: c.description }),
    /* @__PURE__ */ jsxs("div", { className: "card-actions", children: [
      /* @__PURE__ */ jsx(Btn, { to: "/courses/" + c.id, variant: "secondary", children: "Course guide" }),
      /* @__PURE__ */ jsx(Btn, { to: "/college/" + c.id, children: "Find colleges →" })
    ] })
  ] });
}
function ArticleCard({ article: a, index = 0 }) {
  return /* @__PURE__ */ jsxs("article", { className: "article-card", children: [
    /* @__PURE__ */ jsxs("div", { className: "article-art tint-" + index % 5, children: [
      /* @__PURE__ */ jsx("span", { className: "article-icon", children: "✳" }),
      /* @__PURE__ */ jsx("span", { children: a.category })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "article-body", children: [
      /* @__PURE__ */ jsx("span", { className: "eyebrow", children: a.read }),
      /* @__PURE__ */ jsx("h3", { children: /* @__PURE__ */ jsx(Link, { to: "/blogs/" + a.id, children: a.title }) }),
      /* @__PURE__ */ jsx("p", { children: a.intro }),
      /* @__PURE__ */ jsx(Link, { className: "text-link", to: "/blogs/" + a.id, children: "Read article →" })
    ] })
  ] });
}
function FAQ({ items }) {
  return /* @__PURE__ */ jsx("div", { className: "faq-list", children: items.map(([q, a]) => /* @__PURE__ */ jsxs("details", { children: [
    /* @__PURE__ */ jsx("summary", { children: q }),
    /* @__PURE__ */ jsx("p", { children: a })
  ] }, q)) });
}
function useForm() {
  const [busy, setBusy] = useState(false), [message, setMessage] = useState(""), [error, setError] = useState(false);
  async function submit(path, data) {
    setBusy(true);
    setMessage("");
    setError(false);
    try {
      const r = await request(path, data);
      setMessage(r.message || "Saved.");
      return r;
    } catch (e) {
      setMessage(e.message);
      setError(true);
      return null;
    } finally {
      setBusy(false);
    }
  }
  return { busy, message, error, submit, setMessage };
}
function FormMessage({ state }) {
  return state.message ? /* @__PURE__ */ jsx(
    "div",
    {
      className: "form-message " + (state.error ? "error" : ""),
      role: "status",
      children: state.message
    }
  ) : null;
}
function ContactFields({ user, phone = true }) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("div", { className: "form-row", children: [
      /* @__PURE__ */ jsxs("label", { children: [
        "Full name",
        /* @__PURE__ */ jsx(
          "input",
          {
            name: "name",
            defaultValue: user?.name || "",
            placeholder: "Test name",
            required: true,
            minLength: "2",
            maxLength: "100"
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("label", { children: [
        "Email",
        /* @__PURE__ */ jsx(
          "input",
          {
            name: "email",
            type: "email",
            defaultValue: user?.email || "",
            placeholder: "you@example.test",
            required: true
          }
        )
      ] })
    ] }),
    phone && /* @__PURE__ */ jsxs("label", { children: [
      "Mobile number",
      /* @__PURE__ */ jsx(
        "input",
        {
          name: "phone",
          type: "tel",
          defaultValue: user?.phone || "",
          required: true,
          placeholder: "Test phone number"
        }
      )
    ] })
  ] });
}
function Consent() {
  return /* @__PURE__ */ jsxs("label", { className: "check-line", children: [
    /* @__PURE__ */ jsx("input", { type: "checkbox", name: "consent", required: true }),
    " I understand this is a fictional demo and no real data, payment or college admission will be sent."
  ] });
}
const institutes = records;
const destinations = [...new Set(records.map((x) => x.city))].sort().map((name) => ({
  photo: records.find((x) => x.city === name).image,
  name,
  id: name.toLowerCase().replaceAll(" ", "-"),
  count: records.filter((x) => x.city === name).length
}));
const groups = [...new Set(records.map((x) => x.group))];
const highlights = ["42", "28", "31", "1", "45", "13"].map(
  (id) => records.find((x) => x.image === "/assets/institutes/" + id + ".jpg")
);
const fields = {
  engineering: ["IIT", "NIT", "IIIT"],
  management: ["IIM"],
  law: ["Law"],
  computer: ["IIIT", "IIT", "NIT"],
  medical: ["Medical"],
  science: ["Science", "IIT"],
  biotechnology: ["Science", "IIT"],
  finance: ["IIM"],
  nursing: ["Medical"]
};
function InstituteGrid({ rows = highlights }) {
  return /* @__PURE__ */ jsx("div", { className: "college-grid", children: rows.map((x) => /* @__PURE__ */ jsxs("article", { className: "college-card institute", children: [
    x.image && /* @__PURE__ */ jsx(Link, { to: "/institute/" + x.id, className: "college-banner", children: /* @__PURE__ */ jsx("img", { loading: "lazy", width: "840", height: "420", src: x.image, alt: x.name + " — official photograph" }) }),
    /* @__PURE__ */ jsxs("div", { className: "college-body", children: [
      /* @__PURE__ */ jsxs("span", { className: "eyebrow", children: [
        x.group,
        " · ",
        x.city
      ] }),
      /* @__PURE__ */ jsx("h3", { children: /* @__PURE__ */ jsx(Link, { to: "/institute/" + x.id, children: x.name }) }),
      /* @__PURE__ */ jsxs("a", { className: "text-link", href: x.url, target: "_blank", rel: "noopener noreferrer", children: [
        new URL(x.url).hostname.replace(/^www\./, ""),
        " ↗"
      ] }),
      /* @__PURE__ */ jsx(CampusActions, { item: x })
    ] })
  ] }, x.url)) });
}
function OfficialListing({ route }) {
  const { catalog, shortlist } = useData();
  const [params, setParams] = useSearchParams();
  const course = catalog.courses.find((x) => x.id === route.preset?.course);
  const subject = course?.category || route.preset?.category;
  const query = params.get("q") || "";
  const city = params.get("city") ?? route.city?.id ?? "";
  const group = params.get("group") || "";
  const search = query.trim().toLowerCase();
  const courseMatches = search.length >= 2 ? catalog.courses.filter(
    (x) => [x.name, x.stream].some((v) => v.toLowerCase().replaceAll(".", "").includes(search.replaceAll(".", "")))
  ).slice(0, 6) : [];
  const matches = [...records].sort((a, b) => Number(!!b.image) - Number(!!a.image)).filter((x) => {
    const text = [x.group, x.name, x.city, x.url].join(" ").toLowerCase();
    return (!city || x.city.toLowerCase().replaceAll(" ", "-") === city) && (!group || group === x.group) && (!subject || !fields[subject] || fields[subject].includes(x.group)) && query.toLowerCase().trim().split(/\s+/).every((word) => groups.some((g) => g.toLowerCase() === word) ? x.group.toLowerCase() === word : text.includes(word));
  });
  function update(key2, value) {
    const next = new URLSearchParams(params);
    next.set(key2, value);
    setParams(next, { replace: true });
  }
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Intro,
      {
        title: subject && fields[subject] ? "Institutes to explore for " + (course?.name || catalog.categories.find((x) => x.id === subject)?.name) : "Find colleges",
        description: (subject && !fields[subject] ? "Showing all groups because programme availability is unconfirmed. " : subject ? "These are starting points for your search. Programme availability is unconfirmed. " : "") + "Check programmes, fees and admission dates on each institution’s official website."
      }
    ),
    /* @__PURE__ */ jsxs("section", { className: "wrap section", children: [
      /* @__PURE__ */ jsxs("div", { className: "institute-filters", children: [
        /* @__PURE__ */ jsx("input", { "aria-label": "Institute search", placeholder: "Institute name or keyword", value: query, onChange: (e) => update("q", e.target.value) }),
        /* @__PURE__ */ jsxs("select", { "aria-label": "Location", value: city, onChange: (e) => update("city", e.target.value), children: [
          /* @__PURE__ */ jsx("option", { value: "", children: "All locations" }),
          destinations.map((x) => /* @__PURE__ */ jsx("option", { value: x.id, children: x.name }, x.id))
        ] }),
        /* @__PURE__ */ jsxs("select", { "aria-label": "Institute group", value: group, onChange: (e) => update("group", e.target.value), children: [
          /* @__PURE__ */ jsx("option", { value: "", children: "All groups" }),
          groups.map((g) => /* @__PURE__ */ jsx("option", { children: g }, g))
        ] }),
        /* @__PURE__ */ jsx(Link, { className: "btn secondary", to: "/colleges", children: "Reset" })
      ] }),
      courseMatches.length > 0 && /* @__PURE__ */ jsxs("div", { className: "course-suggestions", children: [
        /* @__PURE__ */ jsx("strong", { children: "Matching course guides" }),
        courseMatches.map((x) => /* @__PURE__ */ jsxs(Link, { to: "/courses/" + x.id, children: [
          x.name,
          " →"
        ] }, x.id))
      ] }),
      /* @__PURE__ */ jsxs("p", { "aria-live": "polite", children: [
        matches.length,
        " ",
        matches.length === 1 ? "institution" : "institutions"
      ] }),
      shortlist.length > 0 && /* @__PURE__ */ jsx("div", { className: "compare-strip", children: /* @__PURE__ */ jsxs(Link, { to: "/compare", children: [
        "Compare selected (",
        shortlist.length,
        "/3) →"
      ] }) }),
      !matches.length && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "No matching colleges" }),
        /* @__PURE__ */ jsx("p", { children: "Try another city or search by a shorter name." }),
        /* @__PURE__ */ jsx(Btn, { to: "/colleges", children: "Show all colleges" })
      ] }),
      /* @__PURE__ */ jsx(InstituteGrid, { rows: matches }),
      /* @__PURE__ */ jsx("p", { className: "section", children: /* @__PURE__ */ jsx(Link, { className: "text-link", to: "/colleges?demo=1", children: "Try filters and comparison with fictional demo records →" }) })
    ] })
  ] });
}
function CampusActions({ item, detail = false }) {
  const { saved, save, user, shortlist, chooseInstitutes } = useData();
  const [busy, setBusy] = useState(false);
  const selected = shortlist.includes(item.id);
  const bookmarked = saved.includes(item.id);
  return /* @__PURE__ */ jsxs("div", { className: "campus-tools", children: [
    /* @__PURE__ */ jsx(Btn, { variant: "small", to: detail ? "/compare" : "/institute/" + item.id, children: detail ? "Compare (" + shortlist.length + ")" : "View profile" }),
    user ? /* @__PURE__ */ jsx(
      "button",
      {
        className: "text-link",
        disabled: busy,
        "aria-pressed": bookmarked,
        onClick: async () => {
          setBusy(true);
          try {
            await save(item.id);
          } catch {
          } finally {
            setBusy(false);
          }
        },
        children: bookmarked ? "Saved ✓" : "Save"
      }
    ) : /* @__PURE__ */ jsx(Link, { className: "text-link", to: "/login", title: "Sign in to save colleges", children: "Sign in to save" }),
    !selected && shortlist.length >= 3 ? /* @__PURE__ */ jsx(Link, { to: "/compare", children: "Edit comparison" }) : /* @__PURE__ */ jsxs("label", { children: [
      /* @__PURE__ */ jsx("input", { type: "checkbox", checked: selected, onChange: () => chooseInstitutes(
        selected ? shortlist.filter((id) => id !== item.id) : [...shortlist, item.id]
      ) }),
      " Compare"
    ] })
  ] });
}
function Resources({ item }) {
  const map = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(item.name + " " + item.city + " India");
  return /* @__PURE__ */ jsxs("div", { className: "resource-list", children: [
    /* @__PURE__ */ jsx("a", { href: item.url, target: "_blank", rel: "noreferrer", children: "Official website ↗" }),
    item.academicUrl && /* @__PURE__ */ jsxs("a", { href: item.academicUrl, target: "_blank", rel: "noreferrer", children: [
      /admission/i.test(item.academicUrl) ? "Admissions" : "Academics",
      " ↗"
    ] }),
    /* @__PURE__ */ jsx("a", { href: map, target: "_blank", rel: "noreferrer", children: "Find on Google Maps ↗" }),
    /* @__PURE__ */ jsxs(Link, { to: "/destination/" + slug(item.city), children: [
      "Study in ",
      item.city,
      " →"
    ] })
  ] });
}
function Campus({ route: { institute: item } }) {
  const related = records.filter((x) => x.id !== item.id && (x.group === item.group || x.city === item.city)).sort((a, b) => Number(b.city === item.city) - Number(a.city === item.city)).slice(0, 3);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Intro,
      {
        title: item.name,
        tag: item.group + " · " + item.city,
        crumbs: [["Colleges", "/colleges"], [item.city, "/destination/" + slug(item.city)], [item.name]],
        children: /* @__PURE__ */ jsx(CampusActions, { item, detail: true })
      }
    ),
    /* @__PURE__ */ jsxs("section", { className: "wrap section detail-layout", children: [
      /* @__PURE__ */ jsxs("div", { className: "detail-main", children: [
        /* @__PURE__ */ jsxs("a", { href: item.source, className: "campus-cover", target: "_blank", rel: "noreferrer", children: [
          /* @__PURE__ */ jsx("img", { src: item.image, alt: item.name }),
          /* @__PURE__ */ jsx("span", { children: "Photo source ↗" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Before you apply" }),
          /* @__PURE__ */ jsxs("p", { children: [
            "Open the official website for ",
            item.name,
            ". Find the prospectus for your entry year and check that it names the campus you want."
          ] }),
          /* @__PURE__ */ jsxs("ol", { className: "planning-steps", children: [
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("strong", { children: "Choose a programme." }),
              " Check required subjects, qualifying marks and any entrance test or portfolio requirements."
            ] }),
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("strong", { children: "Check each deadline." }),
              " Note the exam registration, institute application and counselling dates separately."
            ] }),
            /* @__PURE__ */ jsxs("li", { children: [
              /* @__PURE__ */ jsx("strong", { children: "Calculate the full cost." }),
              " Include tuition, deposit, housing and travel. Check which charges are refundable."
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "campus-tools", children: [
            /* @__PURE__ */ jsx(Btn, { to: "/course", children: "Course guides" }),
            /* @__PURE__ */ jsx(Btn, { to: "/exam", variant: "secondary", children: "Entrance exams" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("aside", { className: "panel sticky-panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "Campus links" }),
        /* @__PURE__ */ jsx(Resources, { item }),
        /* @__PURE__ */ jsx("p", { children: "Submit applications and payments only through the institution’s official channels." }),
        /* @__PURE__ */ jsx(Link, { className: "text-link", to: "/scholarship", children: "Explore funding →" })
      ] })
    ] }),
    related.length > 0 && /* @__PURE__ */ jsxs("section", { className: "wrap section", children: [
      /* @__PURE__ */ jsx(SectionTitle, { title: "Other institutions to explore" }),
      /* @__PURE__ */ jsx(InstituteGrid, { rows: related })
    ] })
  ] });
}
function Destination({ route }) {
  const rows = records.filter((x) => x.city === route.city);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Intro,
      {
        title: route.title,
        crumbs: [["Locations", "/cities"], [route.city]],
        description: rows.length + (rows.length === 1 ? " institution" : " institutions") + " in this directory. Open a profile for the official website and directions."
      }
    ),
    /* @__PURE__ */ jsxs("section", { className: "wrap section", children: [
      /* @__PURE__ */ jsx(InstituteGrid, { rows }),
      /* @__PURE__ */ jsxs("div", { className: "panel visit-panel", children: [
        /* @__PURE__ */ jsxs("h2", { children: [
          "Planning a visit to ",
          route.city,
          "?"
        ] }),
        /* @__PURE__ */ jsx("p", { children: "Confirm the campus entrance and visitor hours before booking travel. Ask about hostel availability, then compare the commute from nearby accommodation during class hours." }),
        /* @__PURE__ */ jsxs("div", { className: "campus-tools", children: [
          /* @__PURE__ */ jsx(Btn, { to: "/compare", children: "Compare costs" }),
          /* @__PURE__ */ jsx(Btn, { to: "/cities", variant: "secondary", children: "Other locations" })
        ] })
      ] })
    ] })
  ] });
}
function CostEstimate({ item }) {
  const [tuition, setTuition] = useState("");
  const [living, setLiving] = useState("");
  const valid = [tuition, living].every((v) => v !== "" && Number(v) >= 0 && Number.isFinite(Number(v) * 12));
  return /* @__PURE__ */ jsxs("div", { className: "cost-estimate", children: [
    /* @__PURE__ */ jsxs("label", { children: [
      "Annual tuition (₹)",
      /* @__PURE__ */ jsx("input", { type: "number", min: "0", value: tuition, onChange: (e) => setTuition(e.target.value) })
    ] }),
    /* @__PURE__ */ jsxs("label", { children: [
      "Monthly living costs (₹)",
      /* @__PURE__ */ jsx("input", { type: "number", min: "0", value: living, onChange: (e) => setLiving(e.target.value) })
    ] }),
    /* @__PURE__ */ jsx("output", { "aria-label": "Estimated yearly cost at " + item.name, children: valid ? money(+tuition + 12 * living) + " / year" : "Enter both amounts" })
  ] });
}
function CampusCompare() {
  const { shortlist, chooseInstitutes, saved } = useData();
  const rows = shortlist.map((id) => records.find((x) => x.id === id)).filter(Boolean);
  const options = records.filter((x) => !shortlist.includes(x.id)).sort((a, b) => Number(saved.includes(b.id)) - Number(saved.includes(a.id)) || a.name.localeCompare(b.name));
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Intro, { title: "Compare colleges", description: "Choose up to three institutions. Enter your own estimates to compare tuition and 12 months of living costs. Amounts stay on this page." }),
    /* @__PURE__ */ jsxs("section", { className: "wrap section", children: [
      /* @__PURE__ */ jsxs("div", { className: "institute-filters", children: [
        rows.length < 3 && /* @__PURE__ */ jsxs("select", { "aria-label": "Add institution", value: "", onChange: (e) => chooseInstitutes([...shortlist, e.target.value]), children: [
          /* @__PURE__ */ jsx("option", { value: "", children: "Add an institution" }),
          options.map((x) => /* @__PURE__ */ jsxs("option", { value: x.id, children: [
            saved.includes(x.id) ? "★ " : "",
            x.name
          ] }, x.id))
        ] }),
        /* @__PURE__ */ jsx(Btn, { to: "/colleges", variant: "secondary", children: "Browse directory" }),
        !!rows.length && /* @__PURE__ */ jsx("button", { className: "text-link", onClick: () => chooseInstitutes([]), children: "Clear all" })
      ] }),
      !rows.length && /* @__PURE__ */ jsx(SectionTitle, { title: "Start with a featured institution", description: "Tick Compare on a card or add an institution above." }),
      !rows.length ? /* @__PURE__ */ jsx(InstituteGrid, {}) : /* @__PURE__ */ jsx("div", { className: "college-grid cost-grid", children: rows.map((x) => /* @__PURE__ */ jsxs("article", { className: "college-card", children: [
        /* @__PURE__ */ jsx("img", { className: "comparison-img", src: x.image, alt: "" }),
        /* @__PURE__ */ jsxs("div", { className: "college-body", children: [
          /* @__PURE__ */ jsxs("span", { className: "eyebrow", children: [
            x.group,
            " · ",
            x.city
          ] }),
          /* @__PURE__ */ jsx("h3", { children: /* @__PURE__ */ jsx(Link, { to: "/institute/" + x.id, children: x.name }) }),
          /* @__PURE__ */ jsx(CostEstimate, { item: x }),
          /* @__PURE__ */ jsx(Resources, { item: x }),
          /* @__PURE__ */ jsx("button", { className: "text-link", onClick: () => chooseInstitutes(shortlist.filter((id) => id !== x.id)), children: "Remove from comparison" })
        ] })
      ] }, x.id)) })
    ] })
  ] });
}
function DirectoryAdvisor() {
  const { catalog } = useData();
  const [params, setParams] = useSearchParams();
  const subject = params.get("subject") || "";
  const level = params.get("level") || "";
  const place = params.get("place") || "";
  const tracks = catalog.courses.filter((x) => (!subject || x.category === subject) && (!level || x.level === level));
  const candidates = records.filter((x) => (!subject || !fields[subject] || fields[subject].includes(x.group)) && (!place || slug(x.city) === place));
  function select(field, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(field, value);
    else next.delete(field);
    if (field === "subject") next.delete("level");
    setParams(next, { replace: true });
  }
  const levels = [...new Set(catalog.courses.filter((x) => !subject || x.category === subject).map((x) => x.level))];
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Intro,
      {
        title: "Smart college advisor",
        tag: "Study planner",
        description: "Choose a subject to see degree guides. Narrow your campus search by location, then compare your shortlist."
      }
    ),
    /* @__PURE__ */ jsxs("section", { className: "wrap section", children: [
      /* @__PURE__ */ jsxs("div", { className: "panel advisor-options", children: [
        /* @__PURE__ */ jsxs("div", { className: "institute-filters", children: [
          /* @__PURE__ */ jsxs("label", { children: [
            "Subject",
            /* @__PURE__ */ jsxs("select", { value: subject, onChange: (e) => select("subject", e.target.value), children: [
              /* @__PURE__ */ jsx("option", { value: "", children: "All subjects" }),
              catalog.categories.map((x) => /* @__PURE__ */ jsx("option", { value: x.id, children: x.name }, x.id))
            ] })
          ] }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Degree level",
            /* @__PURE__ */ jsxs("select", { value: level, onChange: (e) => select("level", e.target.value), children: [
              /* @__PURE__ */ jsx("option", { value: "", children: "All levels" }),
              levels.map((x) => /* @__PURE__ */ jsx("option", { children: x }, x))
            ] })
          ] }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Preferred location",
            /* @__PURE__ */ jsxs("select", { value: place, onChange: (e) => select("place", e.target.value), children: [
              /* @__PURE__ */ jsx("option", { value: "", children: "All locations" }),
              destinations.map((x) => /* @__PURE__ */ jsx("option", { value: x.id, children: x.name }, x.id))
            ] })
          ] }),
          /* @__PURE__ */ jsx("button", { className: "text-link", onClick: () => setParams({}), children: "Clear filters" })
        ] }),
        /* @__PURE__ */ jsxs("h3", { children: [
          tracks.length,
          " degree guides"
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "course-suggestions", children: [
          tracks.slice(0, 10).map((x) => /* @__PURE__ */ jsxs(Link, { to: "/courses/" + x.id, children: [
            x.name,
            " →"
          ] }, x.id)),
          tracks.length > 10 && /* @__PURE__ */ jsx(Link, { to: "/course", children: "All subjects →" })
        ] })
      ] }),
      /* @__PURE__ */ jsx(
        SectionTitle,
        {
          title: "Campuses to research",
          action: /* @__PURE__ */ jsx(Btn, { to: "/compare", children: "Compare costs" }),
          description: fields[subject] ? "Showing related institute groups by location. Confirm the exact degree and entry requirements on each official website." : "Showing the location directory. The level and subject filters apply to the degree guides above."
        }
      ),
      candidates.length ? /* @__PURE__ */ jsx(InstituteGrid, { rows: candidates.slice(0, 6) }) : /* @__PURE__ */ jsxs("div", { className: "notice", children: [
        "No matching campus in this directory. ",
        /* @__PURE__ */ jsx("button", { className: "text-link", onClick: () => select("place", ""), children: "Search all locations" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "campus-tools", children: [
        /* @__PURE__ */ jsx(Btn, { to: (fields[subject] ? "/college/" + subject : "/colleges") + (place ? "?city=" + place : ""), children: "Browse directory" }),
        /* @__PURE__ */ jsx(Link, { className: "text-link", to: "/ai?demo=1", children: "Practise with sample fees and fictional profiles →" })
      ] })
    ] })
  ] });
}
const Brand = () => /* @__PURE__ */ jsxs(Link, { className: "brand", to: "/", "aria-label": "Chagan's Education home", children: [
  /* @__PURE__ */ jsxs("span", { className: "brandmark", children: [
    "C",
    /* @__PURE__ */ jsx("span", { children: "✦" })
  ] }),
  /* @__PURE__ */ jsxs("span", { className: "brandtext", children: [
    "Chagan's",
    /* @__PURE__ */ jsx("span", { children: "EDUCATION" })
  ] })
] });
function Header() {
  const { catalog, user } = useData();
  const [open, setOpen] = useState(false), [menu, setMenu] = useState("");
  const loc = useLocation();
  useEffect(() => {
    setOpen(false);
    setMenu("");
  }, [loc.pathname, loc.search]);
  const nav = [
    ["/college", "Colleges"],
    ["/course", "Courses"],
    ["/cities", "Explore cities"],
    ["/exam", "Exams"],
    ["/scholarship", "Scholarships"]
  ];
  return /* @__PURE__ */ jsxs("header", { className: "header", children: [
    /* @__PURE__ */ jsx("div", { className: "topbar", children: /* @__PURE__ */ jsxs("div", { className: "wrap top-inner", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("span", { className: "small-dot" }),
        " Education discovery & counselling"
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx(Link, { to: "/ai", children: "✦ Smart advisor" }),
        /* @__PURE__ */ jsx(Link, { to: "/common-application-form", children: "Common application" }),
        /* @__PURE__ */ jsx(Link, { to: "/contact", children: "Contact us" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "wrap nav", children: [
      /* @__PURE__ */ jsx(Brand, {}),
      user && /* @__PURE__ */ jsx(Link, { className: "mobile-account account-name", to: user.role === "admin" ? "/admin" : "/user-dashboard/dashboard", children: user.name }),
      /* @__PURE__ */ jsx(
        "button",
        {
          className: "mobile-toggle",
          "aria-expanded": open,
          "aria-label": "Toggle navigation",
          onClick: () => setOpen(!open),
          children: open ? "×" : "☰"
        }
      ),
      /* @__PURE__ */ jsxs(
        "nav",
        {
          className: "navlinks " + (open ? "open" : ""),
          "aria-label": "Primary",
          children: [
            nav.map(([to, label]) => /* @__PURE__ */ jsx(
              Link,
              {
                className: loc.pathname === to ? "active" : "",
                to,
                children: label
              },
              to
            )),
            /* @__PURE__ */ jsxs("div", { className: "menu-wrap", children: [
              /* @__PURE__ */ jsxs(
                "button",
                {
                  className: "nav-menu-button",
                  "aria-expanded": menu === "courses",
                  onClick: () => setMenu(menu === "courses" ? "" : "courses"),
                  children: [
                    "All subjects ",
                    /* @__PURE__ */ jsx("span", { children: "⌄" })
                  ]
                }
              ),
              menu === "courses" && /* @__PURE__ */ jsxs("div", { className: "mega-menu", children: [
                /* @__PURE__ */ jsx("h3", { children: "Explore subject areas" }),
                /* @__PURE__ */ jsx("div", { className: "mega-grid", children: catalog.categories.map((x) => /* @__PURE__ */ jsxs(Link, { to: "/course/" + x.id, children: [
                  x.name,
                  /* @__PURE__ */ jsx("span", { children: "↗" })
                ] }, x.id)) }),
                /* @__PURE__ */ jsx(Link, { className: "text-link", to: "/course", children: "All course guides →" })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "menu-wrap", children: [
              /* @__PURE__ */ jsx(
                "button",
                {
                  className: "nav-menu-button",
                  "aria-expanded": menu === "more",
                  onClick: () => setMenu(menu === "more" ? "" : "more"),
                  children: "More ⌄"
                }
              ),
              menu === "more" && /* @__PURE__ */ jsx("div", { className: "more-menu", children: [
                ["/online-courses", "Online programmes"],
                ["/dual-degree", "Dual degree"],
                ["/free-courses", "Free courses"],
                ["/blogs", "Blogs"],
                ["/videos", "Videos"],
                ["/help", "Help centre"],
                ["/about", "About us"],
                ["/direct-admission", "Direct admission"],
                ["/report", "Report an issue"],
                ["/sitemap", "Sitemap"]
              ].map(([to, n]) => /* @__PURE__ */ jsx(Link, { to, children: n }, to)) })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "navactions " + (open ? "open" : ""), children: [
        /* @__PURE__ */ jsx(Link, { className: "icon-link", to: "/compare", title: "Compare colleges", children: "⇄" }),
        user ? /* @__PURE__ */ jsxs(
          Link,
          {
            className: "btn secondary small",
            to: user.role === "admin" ? "/admin" : "/user-dashboard/dashboard",
            children: [
              user.avatar && /* @__PURE__ */ jsx("img", { className: "nav-photo", src: user.avatar, alt: "" }),
              /* @__PURE__ */ jsx("span", { className: "account-name", title: user.name, children: user.name })
            ]
          }
        ) : /* @__PURE__ */ jsx(Link, { className: "text-link", to: "/login", children: "Sign in" }),
        /* @__PURE__ */ jsxs(Link, { className: "btn small", to: "/common-application-form", children: [
          "Practice form ",
          /* @__PURE__ */ jsx("span", { children: "→" })
        ] })
      ] })
    ] })
  ] });
}
function Footer() {
  const [msg, setMsg] = useState(""), [busy, setBusy] = useState(false);
  const { catalog } = useData();
  async function form(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const r = await request("/api/newsletter", {
        email: new FormData(e.target).get("email")
      });
      setMsg(r.message);
      e.target.reset();
    } catch (err) {
      setMsg(err.message);
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("section", { className: "footer-cta", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("span", { className: "eyebrow light", children: "Make your next move" }),
        /* @__PURE__ */ jsx("h2", { children: "Education begins with a good choice." }),
        /* @__PURE__ */ jsx("p", { children: "Get clarity on programmes, colleges and admission steps." })
      ] }),
      /* @__PURE__ */ jsx(Link, { className: "btn white", to: "/ai", children: "Find my options →" })
    ] }) }),
    /* @__PURE__ */ jsxs("footer", { children: [
      /* @__PURE__ */ jsxs("div", { className: "wrap footer-grid", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx(Brand, {}),
          /* @__PURE__ */ jsx("p", { children: "Explore, compare and plan your next educational step with confidence." }),
          /* @__PURE__ */ jsx("p", { className: "sample-note", children: "Visit institute websites to apply. Practice forms and payments stay in this demo." })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { children: "Discover" }),
          [
            ["/college", "Top universities"],
            ["/colleges", "All colleges"],
            ["/course", "Course guides"],
            ["/cities", "Explore cities"],
            ["/exam", "Entrance exams"],
            ["/online-courses", "Online courses"],
            ["/free-courses", "Free learning"]
          ].map(([to, n]) => /* @__PURE__ */ jsx(Link, { to, children: n }, to))
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { children: "Admissions" }),
          [
            ["/common-application-form", "Common application"],
            ["/direct-admission", "Direct admission"],
            ["/caf-details", "Track application"],
            ["/scholarship", "Scholarships"],
            ["/compare", "Compare colleges"],
            ["/ai", "Smart advisor"],
            ["/register", "Create account"]
          ].map(([to, n]) => /* @__PURE__ */ jsx(Link, { to, children: n }, to))
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { children: "Support" }),
          [
            ["/about", "About us"],
            ["/contact", "Contact us"],
            ["/blogs", "Blog"],
            ["/videos", "Videos"],
            ["/help", "Help centre"],
            ["/report", "Report a problem"],
            ["/sitemap", "Sitemap"]
          ].map(([to, n]) => /* @__PURE__ */ jsx(Link, { to, children: n }, to))
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { children: "Get student updates" }),
          /* @__PURE__ */ jsx("p", { children: "Manage your newsletter preference. No emails are sent." }),
          /* @__PURE__ */ jsxs("form", { className: "newsletter", onSubmit: form, children: [
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "email",
                name: "email",
                "aria-label": "Email for newsletter",
                placeholder: "Email address",
                required: true
              }
            ),
            /* @__PURE__ */ jsx("button", { className: "btn", disabled: busy, children: "Join" }),
            msg && /* @__PURE__ */ jsx("p", { className: "form-message", role: "status", children: msg })
          ] }),
          /* @__PURE__ */ jsxs("p", { children: [
            /* @__PURE__ */ jsx(Link, { to: "/help", children: "Help centre" }),
            " · ",
            /* @__PURE__ */ jsx(Link, { to: "/report", children: "Report a problem" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "wrap footer-popular", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { children: "Popular programmes" }),
          /* @__PURE__ */ jsx("div", { className: "footer-tags", children: catalog.courses.slice(0, 12).map((c) => /* @__PURE__ */ jsx(Link, { to: "/courses/" + c.id, children: c.name }, c.id)) })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { children: "Explore locations" }),
          /* @__PURE__ */ jsx("div", { className: "footer-tags", children: destinations.slice(0, 10).map((c) => /* @__PURE__ */ jsx(Link, { to: "/destination/" + c.id, children: c.name }, c.id)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "wrap footer-bottom", children: [
        /* @__PURE__ */ jsxs("span", { children: [
          "© ",
          (/* @__PURE__ */ new Date()).getFullYear(),
          " Chagan's Education · Local demo"
        ] }),
        /* @__PURE__ */ jsx("div", { children: [
          ["/privacy-policy", "Privacy"],
          ["/terms-and-conditions", "Terms"],
          ["/refund-policy", "Refunds"],
          ["/copyright", "Copyright"],
          ["/image-credits", "Image credits"]
        ].map(([to, n]) => /* @__PURE__ */ jsx(Link, { to, children: n }, to)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs(Link, { className: "floating-help", to: "/contact", children: [
      /* @__PURE__ */ jsx("span", { children: "✦" }),
      " Need help?"
    ] })
  ] });
}
function Layout({ children }) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("a", { className: "skip-link", href: "#main", children: "Skip to content" }),
    /* @__PURE__ */ jsx(Header, {}),
    /* @__PURE__ */ jsx("main", { id: "main", children }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
function Home() {
  const { catalog: c } = useData(), navigate = useNavigate(), [q, setQ] = useState(""), [city, setCity] = useState("");
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("section", { className: "hero", children: /* @__PURE__ */ jsxs("div", { className: "wrap hero-grid", children: [
      /* @__PURE__ */ jsxs("div", { className: "hero-copy", children: [
        /* @__PURE__ */ jsxs("span", { className: "eyebrow hero-eyebrow", children: [
          /* @__PURE__ */ jsx("span", { children: "✦" }),
          " YOUR EDUCATION, YOUR WAY"
        ] }),
        /* @__PURE__ */ jsxs("h1", { children: [
          "Find the right college.",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("em", { children: "Build your future." })
        ] }),
        /* @__PURE__ */ jsx("p", { children: "Discover programmes, compare colleges and navigate admissions with a little more clarity." }),
        /* @__PURE__ */ jsxs(
          "form",
          {
            className: "hero-search",
            onSubmit: (e) => {
              e.preventDefault();
              navigate("/colleges?" + new URLSearchParams({ q, city }));
            },
            children: [
              /* @__PURE__ */ jsxs("label", { className: "search-input", children: [
                /* @__PURE__ */ jsx("span", { children: "⌕" }),
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    "aria-label": "Search institutions",
                    value: q,
                    onChange: (e) => setQ(e.target.value),
                    placeholder: "College, course or city"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs(
                "select",
                {
                  "aria-label": "Location",
                  value: city,
                  onChange: (e) => setCity(e.target.value),
                  children: [
                    /* @__PURE__ */ jsx("option", { value: "", children: "All cities" }),
                    destinations.map((x) => /* @__PURE__ */ jsx("option", { value: x.id, children: x.name }, x.id))
                  ]
                }
              ),
              /* @__PURE__ */ jsx("button", { className: "btn", children: "Search →" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "hero-links", children: [
          /* @__PURE__ */ jsx("span", { children: "Popular:" }),
          ["btech", "mba", "bca", "bba"].map((id) => /* @__PURE__ */ jsx(Link, { to: "/college/" + id, children: c.courses.find((x) => x.id === id)?.name }, id))
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "hero-trust", children: [
          /* @__PURE__ */ jsx("span", { children: "✓ Explore for free" }),
          /* @__PURE__ */ jsx("span", { children: "✓ Compare side by side" }),
          /* @__PURE__ */ jsx("span", { children: "✓ Get guidance" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "hero-visual", children: [
        /* @__PURE__ */ jsx(
          "img",
          {
            className: "hero-image",
            src: "/assets/hero.webp",
            alt: "Students enjoying an open campus"
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "hero-float", children: [
          /* @__PURE__ */ jsx("span", { className: "hero-float-icon", children: "↗" }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("strong", { children: "Make informed choices" }),
            /* @__PURE__ */ jsx("p", { children: "One step closer to your goals." })
          ] })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "wrap home-stats", children: [
      [institutes.length, "Institutions"],
      [c.courses.length, "Degree programmes"],
      [destinations.length, "Locations"],
      [c.categories.length, "Study areas"]
    ].map(([n, t]) => /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("strong", { children: n }),
      /* @__PURE__ */ jsx("span", { children: t })
    ] }, t)) }),
    /* @__PURE__ */ jsxs("section", { className: "section wrap", children: [
      /* @__PURE__ */ jsx(
        SectionTitle,
        {
          tag: "Discover your interests",
          title: "What would you like to study?",
          description: "Explore degree pathways by subject.",
          action: /* @__PURE__ */ jsx(Btn, { to: "/course", variant: "secondary", children: "All courses →" })
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "category-grid", children: c.categories.slice(0, 12).map((x, i) => /* @__PURE__ */ jsx(CategoryCard, { category: x, index: i }, x.id)) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "section section-tint", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsx(
        SectionTitle,
        {
          tag: "Find your fit",
          title: "Explore featured institutions",
          description: "Explore campuses and visit each institution?s official website.",
          action: /* @__PURE__ */ jsx(Btn, { to: "/colleges", variant: "secondary", children: "View all colleges →" })
        }
      ),
      /* @__PURE__ */ jsx(InstituteGrid, {})
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "section wrap", children: [
      /* @__PURE__ */ jsx(
        SectionTitle,
        {
          tag: "Find colleges near you",
          title: "Choose your study destination",
          action: /* @__PURE__ */ jsx(Btn, { to: "/cities", variant: "secondary", children: "All cities →" })
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "city-grid", children: destinations.slice(0, 12).map((x, i) => /* @__PURE__ */ jsxs(
        Link,
        {
          className: "city-card",
          to: "/destination/" + x.id,
          children: [
            /* @__PURE__ */ jsx("img", { className: "city-photo", loading: "lazy", src: x.photo, alt: "" }),
            /* @__PURE__ */ jsx("h3", { children: x.name }),
            /* @__PURE__ */ jsxs("p", { children: [
              x.count,
              " ",
              x.count === 1 ? "institution" : "institutions"
            ] }),
            /* @__PURE__ */ jsx("span", { className: "text-link", children: "Explore →" })
          ]
        },
        x.id
      )) })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "wrap section advisor-banner", children: [
      /* @__PURE__ */ jsxs("div", { className: "advisor-copy", children: [
        /* @__PURE__ */ jsx("span", { className: "eyebrow", children: "A smarter start" }),
        /* @__PURE__ */ jsx("h2", { children: "Not sure where to begin?" }),
        /* @__PURE__ */ jsx("p", { children: "Choose a subject, degree level and location. Get a list of guides and campuses to research together." }),
        /* @__PURE__ */ jsx(Btn, { to: "/ai", children: "Try the smart advisor →" })
      ] }),
      /* @__PURE__ */ jsx(
        "img",
        {
          src: "/assets/campus.webp",
          alt: "Modern university campus",
          loading: "lazy"
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "section wrap", children: [
      /* @__PURE__ */ jsx(
        SectionTitle,
        {
          title: "Your next steps",
          description: "Tools for every stage of the education journey."
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "feature-grid", children: [
        [
          "/common-application-form",
          "One application, multiple options",
          "Choose up to five sample colleges in one form.",
          "▤"
        ],
        [
          "/compare",
          "Compare with confidence",
          "Compare campus locations, official links and your estimated costs.",
          "⇄"
        ],
        [
          "/scholarship",
          "Explore funding options",
          "Discover illustrative scholarship opportunities.",
          "✦"
        ],
        [
          "/online-courses",
          "Study on your terms",
          "Explore online programmes and free learning.",
          "⌘"
        ]
      ].map(([to, t, p, i]) => /* @__PURE__ */ jsxs(Link, { className: "panel feature-card", to, children: [
        /* @__PURE__ */ jsx("span", { className: "category-icon tint-1", children: i }),
        /* @__PURE__ */ jsx("h3", { children: t }),
        /* @__PURE__ */ jsx("p", { children: p }),
        /* @__PURE__ */ jsx("span", { className: "text-link", children: "Explore →" })
      ] }, to)) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "section section-tint", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsx(
        SectionTitle,
        {
          title: "Guidance for your journey",
          description: "Practical tips for planning your education.",
          action: /* @__PURE__ */ jsx(Btn, { to: "/blogs", variant: "secondary", children: "All articles →" })
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "article-grid", children: c.articles.slice(0, 3).map((a, i) => /* @__PURE__ */ jsx(ArticleCard, { article: a, index: i }, a.id)) })
    ] }) })
  ] });
}
const examGuides = {
  "jee-main": ["btech barch", "Separate your target paper from the others before choosing practice material. For engineering, track maths, physics and chemistry mistakes separately."],
  "jee-advanced": ["btech btech-mtech", "Check the qualifying route and attempt limits for your entry year. Practise multi-step problems and review the marking instructions before each mock.", "https://jeeadv.ac.in/"],
  "cuet-ug": ["ba bsc bcom", "Make a table of universities and the subjects each degree requires. Check your subject combination before submitting the form."],
  "bitsat": ["btech bpharm", "Explore first-degree admission at BITS Pilani. Check subject requirements and practise short timed sets alongside longer science problems.", "https://admissions.bits-pilani.ac.in/"],
  cat: ["mba", "Start with a diagnostic test. Track accuracy for reading comprehension, data interpretation, logical reasoning and quantitative problems."],
  mat: ["mba", "Before booking a test, check which business schools accept the score. Practise reading charts and making decisions under time limits.", "https://www.aima.in/content/testing-and-assessment/mat/mat"],
  cmat: ["mba", "Check participating management institutes and their separate application windows. Add short revision sessions for business and entrepreneurship topics.", "https://cmat.nta.nic.in/"],
  clat: ["bballb llm", "Choose the undergraduate or postgraduate guide first. For passage practice, underline the rule, identify the facts and explain why each alternative fails."],
  "neet-ug": ["mbbs bds", "Use the latest syllabus as a revision tracker. After each practice paper, separate recall errors from calculation and time-management errors."],
  "nift-entrance": ["bdes mdes", "Choose your target design programme before checking the selection stages. Practise visual observation, composition and explaining your design decisions."],
  gate: ["mtech phd", "Match your proposed paper code to the departments you want to apply to. Check accepted codes before you begin subject-specific revision.", "https://gate2027.iitm.ac.in/"],
  npat: ["bba bcom", "Review the NMIMS programme and campus choices before registration. Compare the mathematics requirements for each option.", "https://nmims.edu/npat/"]
};
function StudyLinks({ exam, course }) {
  const { catalog } = useData();
  const options = exam ? catalog.courses.filter((x) => examGuides[exam.id]?.[0].split(" ").includes(x.id)) : catalog.exams.filter((x) => examGuides[x.id]?.[0].split(" ").includes(course.id));
  const alternatives = course ? catalog.courses.filter((x) => x.category === course.category && x.id !== course.id).slice(0, 4) : [];
  return /* @__PURE__ */ jsxs("div", { className: "resource-list", children: [
    options.length > 0 && /* @__PURE__ */ jsx("h3", { children: exam ? "Related degrees" : "Exam guides to review" }),
    options.map((x) => /* @__PURE__ */ jsxs(Link, { to: (exam ? "/courses/" : "/exam/") + x.id, children: [
      x.name,
      " →"
    ] }, x.id)),
    !!alternatives.length && /* @__PURE__ */ jsx("h3", { children: "Related programmes" }),
    alternatives.map((x) => /* @__PURE__ */ jsxs(Link, { to: "/courses/" + x.id, children: [
      x.name,
      " · ",
      x.level,
      " →"
    ] }, x.id)),
    /* @__PURE__ */ jsx(Link, { to: "/compare", children: "Plan your budget →" }),
    /* @__PURE__ */ jsx(Link, { to: "/scholarships", children: "Explore funding →" })
  ] });
}
function Checklist({ id, items }) {
  const { user } = useData();
  const key2 = "study-plan:" + (user?.id || "guest") + ":" + id;
  const [checked, setChecked] = useState([]);
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(key2) || "[]");
      setChecked(items.filter((item) => Array.isArray(stored) && stored.includes(item)));
    } catch {
      setChecked([]);
    }
  }, [key2, items]);
  function change(next) {
    setChecked(next);
    try {
      localStorage.setItem(key2, JSON.stringify(next));
    } catch {
    }
  }
  return /* @__PURE__ */ jsxs("div", { className: "study-plan", children: [
    /* @__PURE__ */ jsx("progress", { "aria-label": "Checklist progress", max: items.length || 1, value: checked.length }),
    /* @__PURE__ */ jsxs("p", { "aria-live": "polite", children: [
      checked.length,
      " of ",
      items.length,
      " complete · This browser"
    ] }),
    items.map((item) => /* @__PURE__ */ jsxs("label", { children: [
      /* @__PURE__ */ jsx(
        "input",
        {
          type: "checkbox",
          checked: checked.includes(item),
          onChange: () => change(checked.includes(item) ? checked.filter((x) => x !== item) : [...checked, item])
        }
      ),
      item
    ] }, item)),
    checked.length > 0 && /* @__PURE__ */ jsx("button", { className: "text-link", onClick: () => change([]), children: "Reset checklist" })
  ] });
}
function Directory() {
  const { catalog: c } = useData();
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs(
      Intro,
      {
        title: "Explore colleges",
        description: "Explore Indian institutions by location and field of study.",
        children: [
          /* @__PURE__ */ jsx(Btn, { to: "/colleges", children: "Browse all colleges →" }),
          /* @__PURE__ */ jsx(Btn, { to: "/compare", variant: "secondary", children: "Compare colleges" })
        ]
      }
    ),
    /* @__PURE__ */ jsxs("section", { className: "wrap section", children: [
      /* @__PURE__ */ jsx(SectionTitle, { title: "Explore by subject" }),
      /* @__PURE__ */ jsx("div", { className: "category-grid", children: c.categories.map((x) => /* @__PURE__ */ jsxs(Link, { className: "category-card", to: "/college/" + x.id, children: [
        /* @__PURE__ */ jsx("img", { src: "/assets/subjects/" + x.id + ".jpg", width: "108", height: "108", loading: "lazy", alt: "" }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { children: x.name }),
          /* @__PURE__ */ jsxs("p", { children: [
            "Find colleges ",
            /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "→" })
          ] })
        ] })
      ] }, x.id)) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "section section-tint", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsx(SectionTitle, { title: "Popular programmes" }),
      /* @__PURE__ */ jsx("div", { className: "tag-grid", children: c.courses.map((x) => /* @__PURE__ */ jsxs(Link, { to: "/college/" + x.id, children: [
        x.name,
        " →"
      ] }, x.id)) })
    ] }) }),
    /* @__PURE__ */ jsx(Cities, { inline: true }),
    /* @__PURE__ */ jsxs("section", { className: "wrap section", children: [
      /* @__PURE__ */ jsx(SectionTitle, { title: "Featured colleges" }),
      /* @__PURE__ */ jsx(InstituteGrid, {})
    ] })
  ] });
}
function Cities({ inline = false }) {
  const { catalog: c } = useData();
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    !inline && /* @__PURE__ */ jsx(
      Intro,
      {
        title: "Explore colleges by location",
        description: "Browse locations in the institution directory."
      }
    ),
    /* @__PURE__ */ jsxs("section", { className: "section wrap", children: [
      /* @__PURE__ */ jsx(SectionTitle, { title: "Cities across India" }),
      /* @__PURE__ */ jsx("div", { className: "city-grid", children: destinations.map((x, i) => /* @__PURE__ */ jsxs(
        Link,
        {
          className: "city-card",
          to: "/destination/" + x.id,
          children: [
            /* @__PURE__ */ jsx("img", { className: "city-photo", loading: "lazy", src: x.photo, alt: "" }),
            /* @__PURE__ */ jsx("h3", { children: x.name }),
            /* @__PURE__ */ jsxs("p", { children: [
              x.count,
              " ",
              x.count === 1 ? "institution" : "institutions"
            ] }),
            /* @__PURE__ */ jsx("span", { className: "text-link", children: "Explore →" })
          ]
        },
        x.id
      )) })
    ] })
  ] });
}
const filters = [
  ["q", "Search", "search"],
  ["city", "Location"],
  ["category", "Subject"],
  ["course", "Programme"],
  ["type", "Institution type"],
  ["mode", "Study mode"],
  ["level", "Degree level"],
  ["duration", "Duration"],
  ["max", "Maximum annual fee"],
  ["sort", "Sort by"]
];
function Listing({ route }) {
  const [params] = useSearchParams();
  return params.get("demo") === "1" ? /* @__PURE__ */ jsx(DemoListing, { route }) : /* @__PURE__ */ jsx(OfficialListing, { route });
}
function DemoListing({ route }) {
  const { catalog: c, compared } = useData();
  const [params, setParams] = useSearchParams(), [limit, setLimit] = useState(12);
  let p = {
    ...Object.fromEntries(params),
    ...route.preset,
    ...route.city ? { city: route.city.id } : {}
  };
  const options = {
    city: c.cities.map((x) => [x.id, x.name]),
    category: c.categories.map((x) => [x.id, x.name]),
    course: c.courses.filter((x) => !p.category || x.category === p.category).map((x) => [x.id, x.name]),
    type: [
      ["private", "Private"],
      ["government", "Government"]
    ],
    mode: [
      ["Regular", "Regular"],
      ["Online", "Online"]
    ],
    level: [
      ["UG", "Undergraduate"],
      ["PG", "Postgraduate"],
      ["Diploma", "Diploma"],
      ["Doctorate", "Doctorate"]
    ],
    duration: [
      ["1", "1 year"],
      ["2", "2 years"],
      ["3", "3 years"],
      ["4", "4 years"],
      ["5", "5 years"]
    ],
    max: [
      ["50000", "₹50,000"],
      ["100000", "₹1 lakh"],
      ["200000", "₹2 lakh"],
      ["500000", "₹5 lakh"],
      ["1000000", "₹10 lakh"]
    ],
    sort: [
      ["rating", "Highest sample rating"],
      ["fee-asc", "Fee: low to high"],
      ["fee-desc", "Fee: high to low"],
      ["name", "Name A–Z"]
    ]
  };
  function update(k, v) {
    const next = new URLSearchParams(params);
    v ? next.set(k, v) : next.delete(k);
    if (k === "category") next.delete("course");
    setLimit(12);
    setParams(next, { replace: true });
  }
  let rows = c.colleges.filter((x) => {
    const city = c.cities.find((z) => z.name === x.city);
    const courses = x.courses.map((y) => ({
      ...y,
      details: c.courses.find((z) => z.id === y.id)
    }));
    const query = (p.q || "").toLowerCase().trim();
    return (!p.city || p.city === city?.id) && (!p.type || p.type === x.type) && (!p.mode || p.mode === x.mode) && (!query || [
      x.name,
      x.city,
      x.state,
      ...courses.flatMap((z) => [z.details?.name, z.details?.stream])
    ].join(" ").toLowerCase().includes(query)) && courses.some(
      (y) => (!p.course || y.id === p.course) && (!p.category || y.details?.category === p.category) && (!p.level || y.details?.level === p.level) && (!p.duration || y.details?.duration === Number(p.duration)) && (!p.max || y.fee <= Number(p.max))
    );
  });
  const low = (x) => Math.min(...x.courses.map((y) => y.fee));
  rows.sort(
    (a, b) => p.sort === "fee-asc" ? low(a) - low(b) : p.sort === "fee-desc" ? low(b) - low(a) : p.sort === "name" ? a.name.localeCompare(b.name) : b.rating - a.rating
  );
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs(
      Intro,
      {
        title: "Demo colleges",
        description: "These fictional profiles are for testing filters and comparisons.",
        crumbs: [["Colleges", "/college"], [route.title]],
        children: [
          route.city && /* @__PURE__ */ jsx(Btn, { to: "/cities", variant: "secondary", children: "Change location" }),
          /* @__PURE__ */ jsxs(Btn, { to: "/compare?demo=1", variant: "secondary", children: [
            "Compare (",
            compared.length,
            ")"
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxs("section", { className: "wrap discovery-layout section", children: [
      /* @__PURE__ */ jsxs("aside", { className: "filter-panel panel", children: [
        /* @__PURE__ */ jsxs("div", { className: "filter-heading", children: [
          /* @__PURE__ */ jsx("h2", { children: "Filters" }),
          /* @__PURE__ */ jsx(
            "button",
            {
              className: "text-link",
              onClick: () => {
                setParams({ demo: "1" });
                setLimit(12);
              },
              children: "Reset"
            }
          )
        ] }),
        filters.map(([k, label, type]) => /* @__PURE__ */ jsxs("label", { children: [
          label,
          type ? /* @__PURE__ */ jsx(
            "input",
            {
              type: "search",
              value: p[k] || "",
              placeholder: "College or course",
              onChange: (e) => update(k, e.target.value)
            }
          ) : /* @__PURE__ */ jsxs(
            "select",
            {
              value: p[k] || "",
              disabled: Boolean(
                route.preset?.[k] || route.city && k === "city"
              ),
              onChange: (e) => update(k, e.target.value),
              children: [
                /* @__PURE__ */ jsx("option", { value: "", children: k === "sort" ? "Recommended" : "All" }),
                (options[k] || []).map(([v, t]) => /* @__PURE__ */ jsx("option", { value: v, children: t }, v))
              ]
            }
          )
        ] }, k))
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "results", children: [
        /* @__PURE__ */ jsxs("div", { className: "result-heading", children: [
          /* @__PURE__ */ jsxs("h2", { children: [
            rows.length,
            " colleges found"
          ] }),
          /* @__PURE__ */ jsx("span", { children: "Illustrative catalogue" })
        ] }),
        /* @__PURE__ */ jsx(CollegeGrid, { rows: rows.slice(0, limit) }),
        rows.length > limit && /* @__PURE__ */ jsx("div", { className: "center", children: /* @__PURE__ */ jsxs(Btn, { onClick: () => setLimit(limit + 12), variant: "secondary", children: [
          "Load more (",
          rows.length - limit,
          " remaining)"
        ] }) }),
        compared.length > 0 && /* @__PURE__ */ jsxs("div", { className: "compare-bar", children: [
          /* @__PURE__ */ jsxs("span", { children: [
            compared.length,
            " selected for comparison"
          ] }),
          /* @__PURE__ */ jsx(Btn, { to: "/compare?demo=1", children: "Compare now →" })
        ] })
      ] })
    ] })
  ] });
}
const tabs = [
  ["overview", "Overview"],
  ["courses", "Courses & fees"],
  ["placements", "Career support"],
  ["gallery", "Gallery"],
  ["reviews", "Reviews"],
  ["faqs", "FAQs"],
  ["admission", "Admission"],
  ["brochure", "Brochure"]
];
function CollegeProfile({ route }) {
  const { catalog, user, saved, save, compared, compare } = useData(), c = route.college, photos = c.verifiedCampusPhotos || [], t = route.tab, base = "/college-info/" + c.id, [reviews, setReviews] = useState([]), f = useForm();
  useEffect(() => {
    if (t === "reviews")
      request("/api/reviews?college=" + encodeURIComponent(c.id)).then((r) => setReviews(r.reviews)).catch(() => {
      });
  }, [t, c.id]);
  const fees = c.courses.map((x) => x.fee), courseName = (id) => catalog.courses.find((x) => x.id === id)?.name || id;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("section", { className: "profile-hero", children: /* @__PURE__ */ jsxs("div", { className: "wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "breadcrumb", children: [
        /* @__PURE__ */ jsx(Link, { to: "/", children: "Home" }),
        " / ",
        /* @__PURE__ */ jsx(Link, { to: "/college", children: "Colleges" }),
        " /",
        " ",
        /* @__PURE__ */ jsx(
          Link,
          {
            to: "/college-search-by-location/" + catalog.cities.find((x) => x.name === c.city)?.id,
            children: c.city
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "profile-main", children: [
        /* @__PURE__ */ jsx("div", { className: "profile-symbol", style: { background: c.color }, children: c.name.split(" ").slice(0, 2).map((x) => x[0]).join("") }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("span", { className: "eyebrow", children: [
            "Fictional institution · ",
            c.type
          ] }),
          /* @__PURE__ */ jsx("h1", { children: c.name }),
          /* @__PURE__ */ jsxs("p", { children: [
            "⌖ ",
            c.city,
            ", ",
            c.state,
            " · ★ ",
            c.rating.toFixed(1),
            " sample rating · Established ",
            c.established
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "chips", children: [
            /* @__PURE__ */ jsx("span", { children: c.mode }),
            /* @__PURE__ */ jsxs("span", { children: [
              c.courses.length,
              " programmes"
            ] }),
            /* @__PURE__ */ jsx("span", { children: "Demo catalogue" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "profile-actions", children: [
          /* @__PURE__ */ jsx(Btn, { to: "/admission/" + c.id, children: "Apply now →" }),
          /* @__PURE__ */ jsx(Btn, { to: base + "/brochure", variant: "secondary", children: "View brochure" })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("nav", { className: "tab-strip", "aria-label": "College sections", children: /* @__PURE__ */ jsx("div", { className: "wrap", children: tabs.map(([id, label]) => /* @__PURE__ */ jsx(
      Link,
      {
        className: t === id ? "active" : "",
        to: base + (id === "overview" ? "" : "/" + id),
        children: label
      },
      id
    )) }) }),
    /* @__PURE__ */ jsxs("section", { className: "wrap section detail-layout", children: [
      /* @__PURE__ */ jsxs("div", { className: "detail-main", children: [
        t === "overview" && /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsxs("div", { className: "panel", children: [
            /* @__PURE__ */ jsx("h2", { children: "About this institution" }),
            /* @__PURE__ */ jsx("p", { children: c.description }),
            /* @__PURE__ */ jsxs("div", { className: "stats-grid", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("strong", { children: c.established }),
                /* @__PURE__ */ jsx("span", { children: "Established" })
              ] }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("strong", { children: money(Math.min(...fees)) }),
                /* @__PURE__ */ jsx("span", { children: "Annual fee from" })
              ] }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("strong", { children: c.courses.length }),
                /* @__PURE__ */ jsx("span", { children: "Programmes" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "panel", children: [
            /* @__PURE__ */ jsx("h2", { children: "Study programmes" }),
            /* @__PURE__ */ jsx("div", { className: "tag-grid", children: c.courses.map((x) => /* @__PURE__ */ jsxs(Link, { to: "/courses/" + x.id, children: [
              courseName(x.id),
              " →"
            ] }, x.id)) }),
            /* @__PURE__ */ jsx(Btn, { to: base + "/courses", variant: "secondary", children: "View courses & fees" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "panel", children: [
            /* @__PURE__ */ jsx("h2", { children: "Campus facilities" }),
            /* @__PURE__ */ jsx("div", { className: "tag-grid", children: c.facilities.map((x) => /* @__PURE__ */ jsxs("span", { children: [
              "✓ ",
              x
            ] }, x)) }),
            photos.length > 0 && /* @__PURE__ */ jsx("img", { className: "detail-image", src: photos[0], alt: c.name + " campus" })
          ] })
        ] }),
        t === "courses" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Courses and annual fee estimates" }),
          /* @__PURE__ */ jsx("p", { children: "All amounts and seats are illustrative, not official college data." }),
          /* @__PURE__ */ jsx("div", { className: "table-wrap", children: /* @__PURE__ */ jsxs("table", { children: [
            /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsx("th", { children: "Programme" }),
              /* @__PURE__ */ jsx("th", { children: "Annual fee" }),
              /* @__PURE__ */ jsx("th", { children: "Seats" }),
              /* @__PURE__ */ jsx("th", { children: "Admission" })
            ] }) }),
            /* @__PURE__ */ jsx("tbody", { children: c.courses.map((x) => /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx(Link, { className: "text-link", to: "/courses/" + x.id, children: courseName(x.id) }) }),
              /* @__PURE__ */ jsx("td", { children: money(x.fee) }),
              /* @__PURE__ */ jsx("td", { children: x.seats }),
              /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx(Link, { to: "/admission/" + c.id + "?course=" + x.id, children: "Apply →" }) })
            ] }, x.id)) })
          ] }) })
        ] }),
        t === "placements" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Career development" }),
          /* @__PURE__ */ jsx("p", { children: "Use these questions to assess real placement support. No salaries, job offers or employers are represented by this demo." }),
          /* @__PURE__ */ jsx(
            FAQ,
            {
              items: [
                "Internships and projects",
                "Career counselling",
                "Alumni support",
                "Recruitment transparency"
              ].map((x) => [
                x,
                "Ask the actual institution for current, verifiable details and student outcomes before making a decision."
              ])
            }
          )
        ] }),
        t === "gallery" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Campus gallery" }),
          !photos.length && /* @__PURE__ */ jsx("p", { children: "No verified campus photos are available for this profile." }),
          /* @__PURE__ */ jsx("div", { className: "gallery-grid", children: photos.map((x, i) => /* @__PURE__ */ jsx("a", { href: x, target: "_blank", rel: "noreferrer", children: /* @__PURE__ */ jsx("img", { src: x, alt: c.name + " campus " + (i + 1) }) }, x)) })
        ] }),
        t === "reviews" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Student reviews" }),
          /* @__PURE__ */ jsx("p", { children: "Only reviews submitted to this local demo appear below." }),
          reviews.length ? reviews.map((r, i) => /* @__PURE__ */ jsxs("article", { className: "review", children: [
            /* @__PURE__ */ jsx("strong", { children: r.name }),
            /* @__PURE__ */ jsx("span", { className: "rating", children: "★".repeat(r.rating) }),
            /* @__PURE__ */ jsx("p", { children: r.comment }),
            /* @__PURE__ */ jsx("small", { children: date(r.created) })
          ] }, i)) : /* @__PURE__ */ jsx("p", { className: "notice", children: "No demo reviews yet." }),
          user ? /* @__PURE__ */ jsxs(
            "form",
            {
              onSubmit: async (e) => {
                e.preventDefault();
                const form = e.target, r = await f.submit("/api/reviews", {
                  ...fields$1(form),
                  college: c.id
                });
                if (r) {
                  form.reset();
                  request("/api/reviews?college=" + c.id).then(
                    (r2) => setReviews(r2.reviews)
                  );
                }
              },
              children: [
                /* @__PURE__ */ jsx("h3", { children: "Write a demo review" }),
                /* @__PURE__ */ jsxs("label", { children: [
                  "Rating",
                  /* @__PURE__ */ jsx("select", { name: "rating", required: true, children: [5, 4, 3, 2, 1].map((x) => /* @__PURE__ */ jsx("option", { children: x }, x)) })
                ] }),
                /* @__PURE__ */ jsxs("label", { children: [
                  "Review",
                  /* @__PURE__ */ jsx(
                    "textarea",
                    {
                      required: true,
                      minLength: "10",
                      maxLength: "500",
                      name: "comment"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsx(Btn, { disabled: f.busy, children: "Submit review" }),
                /* @__PURE__ */ jsx(FormMessage, { state: f })
              ]
            }
          ) : /* @__PURE__ */ jsx(Btn, { to: "/login", children: "Sign in to review" })
        ] }),
        t === "faqs" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Frequently asked questions" }),
          /* @__PURE__ */ jsx(
            FAQ,
            {
              items: [
                [
                  "How do I apply?",
                  "Use the admission enquiry or common application form to create a local demo record."
                ],
                [
                  "Are the fees official?",
                  "No. All fees and institution details are illustrative."
                ],
                [
                  "Can I compare this college?",
                  "Select Compare on the profile or listing, then open the comparison page."
                ],
                [
                  "Is admission guaranteed?",
                  "No. No real college application is sent."
                ]
              ]
            }
          )
        ] }),
        t === "admission" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Admission process" }),
          /* @__PURE__ */ jsxs("ol", { className: "steps", children: [
            /* @__PURE__ */ jsx("li", { children: "Review programmes and eligibility." }),
            /* @__PURE__ */ jsx("li", { children: "Select a programme and enter test details." }),
            /* @__PURE__ */ jsx("li", { children: "Submit and track your reference." })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "intro-actions", children: [
            /* @__PURE__ */ jsx(Btn, { to: "/admission/" + c.id, children: "Admission enquiry" }),
            /* @__PURE__ */ jsx(Btn, { to: "/direct-admission/" + c.id, variant: "secondary", children: "Direct admission" })
          ] })
        ] }),
        t === "brochure" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsxs("h2", { children: [
            c.name,
            " — sample brochure"
          ] }),
          /* @__PURE__ */ jsx("p", { children: c.description }),
          photos.length > 0 && /* @__PURE__ */ jsx("img", { className: "detail-image", src: photos[0], alt: c.name + " campus" }),
          /* @__PURE__ */ jsxs("p", { children: [
            c.city,
            ", ",
            c.state,
            " · ",
            c.mode
          ] }),
          /* @__PURE__ */ jsx("ul", { children: c.courses.map((x) => /* @__PURE__ */ jsxs("li", { children: [
            courseName(x.id),
            " — ",
            money(x.fee),
            " / year"
          ] }, x.id)) }),
          /* @__PURE__ */ jsxs("div", { className: "intro-actions", children: [
            /* @__PURE__ */ jsx("a", { href: "/brochure/" + c.id, className: "btn", download: true, children: "Download brochure" }),
            /* @__PURE__ */ jsx(Btn, { variant: "secondary", onClick: () => window.print(), children: "Print / save PDF" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("aside", { children: /* @__PURE__ */ jsxs("div", { className: "panel sticky-panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "Plan your next step" }),
        /* @__PURE__ */ jsxs("p", { children: [
          "Annual fee from ",
          /* @__PURE__ */ jsx("strong", { children: money(Math.min(...fees)) })
        ] }),
        /* @__PURE__ */ jsx(Btn, { to: "/admission/" + c.id, children: "Apply now →" }),
        /* @__PURE__ */ jsx(Btn, { to: "/common-application-form", variant: "secondary", children: "Common application" }),
        /* @__PURE__ */ jsx(
          Btn,
          {
            variant: "secondary",
            to: user ? void 0 : "/login",
            onClick: user ? () => save(c.id).catch(() => {
            }) : void 0,
            children: saved.includes(c.id) ? "♥ Remove from saved" : "♡ Save college"
          }
        ),
        /* @__PURE__ */ jsx(Btn, { variant: "secondary", onClick: () => compare(c.id), children: compared.includes(c.id) ? "✓ Remove from compare" : "⇄ Add to compare" }),
        /* @__PURE__ */ jsx(Link, { className: "text-link", to: "/compare?demo=1", children: "Open comparison →" }),
        /* @__PURE__ */ jsx("p", { className: "sample-note", children: "All institution information is fictional." })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "wrap section", children: [
      /* @__PURE__ */ jsx(SectionTitle, { title: "More institutions to explore" }),
      /* @__PURE__ */ jsx(
        CollegeGrid,
        {
          rows: catalog.colleges.filter((x) => x.id !== c.id && x.city === c.city).slice(0, 3)
        }
      )
    ] })
  ] });
}
function Courses({ route }) {
  const { catalog: c } = useData();
  let cat = route.category;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Intro,
      {
        title: route.title,
        description: route.description,
        crumbs: cat ? [["Courses", "/course"], [cat.name]] : void 0
      }
    ),
    /* @__PURE__ */ jsxs("section", { className: "wrap section", children: [
      !cat && /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(SectionTitle, { title: "Subject areas" }),
        /* @__PURE__ */ jsx("div", { className: "category-grid", children: c.categories.map((x) => /* @__PURE__ */ jsx(CategoryCard, { category: x }, x.id)) })
      ] }),
      /* @__PURE__ */ jsx(
        SectionTitle,
        {
          title: cat ? cat.name + " programmes" : "All degree programmes"
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "course-grid", children: c.courses.filter((x) => !cat || x.category === cat.id).map((x) => /* @__PURE__ */ jsx(CourseCard, { course: x }, x.id)) })
    ] })
  ] });
}
function CourseDetail({ route }) {
  const { catalog: c } = useData(), p = route.course;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Intro,
      {
        title: p.name,
        tag: p.stream + " · " + p.level,
        description: p.description,
        crumbs: [
          ["Courses", "/course"],
          [p.stream, "/course/" + p.category],
          [p.name]
        ],
        children: /* @__PURE__ */ jsx(Btn, { to: "/college/" + p.id, children: "Find colleges →" })
      }
    ),
    /* @__PURE__ */ jsxs("section", { className: "wrap section detail-layout", children: [
      /* @__PURE__ */ jsxs("div", { className: "detail-main", children: [
        /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("img", { className: "guide-cover", alt: "", src: "/assets/degrees/" + p.id + ".jpg" }),
          /* @__PURE__ */ jsx("h2", { children: "Programme overview" }),
          /* @__PURE__ */ jsxs("div", { className: "stats-grid", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsxs("strong", { children: [
                p.duration,
                " years"
              ] }),
              /* @__PURE__ */ jsx("span", { children: "Typical duration (sample)" })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("strong", { children: p.level }),
              /* @__PURE__ */ jsx("span", { children: "Study level" })
            ] })
          ] }),
          /* @__PURE__ */ jsx("p", { children: p.description }),
          /* @__PURE__ */ jsx("h3", { children: "Eligibility" }),
          /* @__PURE__ */ jsxs("p", { children: [
            p.eligibility,
            ". Verify requirements with the actual institution."
          ] }),
          /* @__PURE__ */ jsx("h3", { children: "Entrance examinations" }),
          /* @__PURE__ */ jsx("p", { children: p.exam }),
          /* @__PURE__ */ jsx(Btn, { to: "/exam", variant: "secondary", children: "Browse exam guides" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "How to choose a programme" }),
          /* @__PURE__ */ jsx(
            FAQ,
            {
              items: [
                [
                  "What should I check?",
                  "Curriculum, recognition, eligibility, full cost and student support."
                ],
                [
                  "How can I find colleges?",
                  "Use Find colleges to explore institutions and check their official websites."
                ]
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxs("aside", { className: "panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "Explore options" }),
        /* @__PURE__ */ jsx(StudyLinks, { course: p }),
        /* @__PURE__ */ jsx(Btn, { to: "/college/" + p.id, children: "Find colleges" }),
        /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsxs(Link, { to: "/course/" + p.category, children: [
          "More ",
          p.stream,
          " programmes →"
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "wrap section", children: /* @__PURE__ */ jsx(SectionTitle, { title: "Explore institutions for " + p.name, description: "Confirm programme availability on each official website.", action: /* @__PURE__ */ jsx(Btn, { to: "/college/" + p.id, children: "Browse institutions" }) }) })
  ] });
}
function Compare() {
  const [params] = useSearchParams();
  return params.get("demo") === "1" ? /* @__PURE__ */ jsx(DemoCompare, {}) : /* @__PURE__ */ jsx(CampusCompare, {});
}
function DemoCompare() {
  const { catalog: c, compared, setComparison } = useData(), rows = compared.map((id) => c.colleges.find((x) => x.id === id)).filter(Boolean);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Intro,
      {
        title: "Compare colleges",
        description: "Select up to three sample institutions. Compare tuition, programmes and study options side by side."
      }
    ),
    /* @__PURE__ */ jsxs("section", { className: "wrap section", children: [
      /* @__PURE__ */ jsxs("div", { className: "panel compare-select", children: [
        /* @__PURE__ */ jsx("h2", { children: "Choose your colleges" }),
        /* @__PURE__ */ jsx("div", { className: "form-row", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxs("label", { children: [
          "College ",
          i + 1,
          /* @__PURE__ */ jsxs(
            "select",
            {
              value: compared[i] || "",
              onChange: (e) => {
                let a = [...compared];
                if (e.target.value) a[i] = e.target.value;
                else a.splice(i, 1);
                setComparison(a.filter(Boolean));
              },
              children: [
                /* @__PURE__ */ jsx("option", { value: "", children: "Select a college" }),
                c.colleges.filter(
                  (x) => !compared.includes(x.id) || compared[i] === x.id
                ).map((x) => /* @__PURE__ */ jsx("option", { value: x.id, children: x.name }, x.id))
              ]
            }
          )
        ] }, i)) })
      ] }),
      rows.length ? /* @__PURE__ */ jsx("div", { className: "panel table-wrap", children: /* @__PURE__ */ jsxs("table", { className: "compare-table", children: [
        /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx("th", { children: "Details" }),
          rows.map((x) => /* @__PURE__ */ jsx("th", { children: /* @__PURE__ */ jsx(Link, { to: "/college-info/" + x.id, children: x.name }) }, x.id))
        ] }) }),
        /* @__PURE__ */ jsxs("tbody", { children: [
          [
            ["Location", (x) => x.city],
            ["Type", (x) => x.type],
            ["Study mode", (x) => x.mode],
            [
              "Starting fee",
              (x) => money(Math.min(...x.courses.map((y) => y.fee)))
            ],
            ["Illustrative rating", (x) => x.rating],
            [
              "Programmes",
              (x) => x.courses.map((y) => c.courses.find((z) => z.id === y.id)?.name).join(", ")
            ],
            ["Facilities", (x) => x.facilities.join(", ")]
          ].map(([l, fn]) => /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("th", { children: l }),
            rows.map((x) => /* @__PURE__ */ jsx("td", { children: fn(x) }, x.id))
          ] }, l)),
          /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("th", { children: "Next step" }),
            rows.map((x) => /* @__PURE__ */ jsx("td", { children: /* @__PURE__ */ jsx(Btn, { to: "/admission/" + x.id, children: "Apply" }) }, x.id))
          ] })
        ] })
      ] }) }) : /* @__PURE__ */ jsx(
        Empty,
        {
          title: "Select colleges to compare",
          description: "Choose above or add colleges from search results."
        }
      )
    ] })
  ] });
}
function Exams({ route }) {
  const { catalog: c } = useData(), e = route.exam, guide = examGuides[e?.id];
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Intro, { title: route.title, description: guide?.[1] || route.description, crumbs: e ? [["Exams", "/exam"], [e.name]] : void 0 }),
    /* @__PURE__ */ jsx("section", { className: "wrap section", children: e ? /* @__PURE__ */ jsxs("div", { className: "detail-layout", children: [
      /* @__PURE__ */ jsxs("div", { className: "panel", children: [
        /* @__PURE__ */ jsx("img", { className: "guide-cover", alt: "", src: "/assets/guides/" + e.id + ".jpg" }),
        /* @__PURE__ */ jsxs("h2", { children: [
          "Plan for ",
          e.name
        ] }),
        /* @__PURE__ */ jsx("h3", { children: "Eligibility" }),
        /* @__PURE__ */ jsx("p", { children: e.eligibility }),
        /* @__PURE__ */ jsx("h3", { children: "Exam pattern" }),
        /* @__PURE__ */ jsx("p", { children: e.pattern }),
        /* @__PURE__ */ jsx("h3", { children: "Preparation checklist" }),
        /* @__PURE__ */ jsx(Checklist, { id: e.id, items: e.preparation }),
        /* @__PURE__ */ jsx("a", { className: "btn", href: guide?.[2] || e.site, target: "_blank", rel: "noreferrer", children: "Official exam website ↗" })
      ] }),
      /* @__PURE__ */ jsxs("aside", { className: "panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "Next steps" }),
        /* @__PURE__ */ jsx(StudyLinks, { exam: e }),
        /* @__PURE__ */ jsx(Btn, { to: "/exam", variant: "secondary", children: "Browse other exams" }),
        /* @__PURE__ */ jsx("p", { children: "Check official dates and requirements before applying." })
      ] })
    ] }) : /* @__PURE__ */ jsx("div", { className: "guide-grid exams", children: c.exams.map((x) => /* @__PURE__ */ jsxs("article", { className: "guide-card", children: [
      /* @__PURE__ */ jsxs("div", { className: "guide-photo", children: [
        /* @__PURE__ */ jsx("img", { src: "/assets/guides/" + x.id + ".jpg", width: "960", height: "540", loading: "lazy", alt: "" }),
        /* @__PURE__ */ jsx("span", { children: x.stream })
      ] }),
      /* @__PURE__ */ jsx("h3", { children: x.name }),
      /* @__PURE__ */ jsx("p", { children: x.description }),
      /* @__PURE__ */ jsx(Btn, { to: "/exam/" + x.id, children: "Exam guide →" })
    ] }, x.id)) }) })
  ] });
}
const lessons = {
  "online-bba": [
    "A campus café can sell out and still lose money. Start by separating sales revenue from operating costs.",
    "Contribution per cup equals the selling price minus the cost of ingredients and packaging. It pays fixed costs first.",
    "A cup sells for ₹50 and costs ₹30 to make. Work out how many cups cover a daily stall rent of ₹600.",
    "What remains after selling 40 cups, assuming no other costs?",
    "Each cup contributes ₹20. Thirty cover rent. Forty contribute ₹800, leaving ₹200 after rent."
  ],
  "online-bca": [
    "A library search accepts a title, checks the catalogue and returns matching books. These are the input, processing and output stages.",
    "Normalising text means converting different representations to a common form. Trim extra spaces and compare both titles in lowercase.",
    "Write pseudocode to find the title River in a list containing RIVER, Riverbank and The River.",
    "Which titles match if you use equality instead of a substring search?",
    "Only RIVER matches after normalisation. The other two contain extra characters."
  ],
  "online-mba": [
    "A delivery team receives more orders than it can ship. Map each stage before deciding where to add staff.",
    "The bottleneck is the stage with the lowest capacity. It limits total output when every order passes through it.",
    "Picking handles 60 orders per hour, packing 35 and dispatch 50. Sketch the queue after one hour at full demand.",
    "If packing capacity rises to 55, which stage limits output?",
    "Dispatch becomes the constraint at 50 orders per hour. Improving picking alone would have left the original limit unchanged."
  ],
  "online-mca": [
    "Design a database for students who enrol in several courses. Each course can also have several students.",
    "A junction table stores one row per student and course pair. The two IDs together can identify a unique enrolment.",
    "Create sample rows for A and B studying maths, with B also taking computing. Count students per course.",
    "What prevents the same student from enrolling in the same course twice in one term?",
    "Use a unique constraint on student ID, course ID and term. A later term can then have a separate record."
  ],
  "online-mcom": [
    "A business can make a credit sale today and collect the cash next month. Keep the two events separate in your records.",
    "An unpaid invoice creates a receivable. Collecting payment increases cash and reduces that receivable.",
    "Record a ₹9,000 credit sale and a later payment of ₹4,000. Draw columns for cash received and amount outstanding.",
    "Does the payment create another sale?",
    "No. It settles part of the original invoice. The remaining receivable is ₹5,000."
  ],
  "online-msc": [
    "A useful research question specifies what changes and what you will measure. Consider the effect of light on a solar panel.",
    "Control variables help isolate an effect. Keep panel angle, temperature and measurement time consistent when varying light.",
    "Plan three repeated readings at each light level. Make a table with units and space for the mean.",
    "Why keep the original readings after calculating the mean?",
    "The raw values show variation and unusual readings that the mean can conceal."
  ],
  "online-ma-english": [
    "Read this line twice. The station clock swallowed the last minute of summer. Notice the difference between the event and the mood.",
    "Personification gives a nonhuman object a human action. The verb swallowed makes time feel active and irreversible.",
    "Rewrite the sentence from the perspective of someone eager to leave. Change the verb and one sensory detail.",
    "How would replacing swallowed with released change the tone?",
    "Released suggests freedom or relief. A convincing interpretation connects the chosen word to the speaker’s situation."
  ],
  "online-ma-journalism": [
    "Imagine a new bus service connecting campus to the station. Identify the people affected before writing your lead.",
    "Separate a confirmed fact from a prediction. A timetable can establish departures, but a shorter commute needs evidence.",
    "Draft a 30-word lead with a start date, route and attribution. List two questions for commuters.",
    "Can a single interview establish that every commuter saves time?",
    "No. Attribute the experience to that person and seek journey data across different times of day."
  ],
  "online-msw": [
    "A student centre wants to improve access to evening study spaces. Start by listening to commuters and resident students separately.",
    "A needs assessment distinguishes a barrier from a proposed solution. Late closing hours may help some students while transport remains a barrier for others.",
    "Write three open questions about study routines that do not ask for names or addresses.",
    "How could you include students who cannot attend an evening meeting?",
    "Offer daytime sessions and an anonymous written option. Compare which groups each method reaches."
  ],
  "dual-digital-marketing": [
    "Follow a learner from seeing an open-day invitation to registering. Treat each step as a measurable event.",
    "Click-through rate divides clicks by impressions. Registration conversion divides registrations by visitors.",
    "A campaign produces 2,000 impressions, 100 visits and 20 registrations. Calculate both rates assuming one visit per click.",
    "Which denominator measures the landing page’s performance?",
    "Use 100 visitors. Registration conversion is 20%, while the invitation click-through rate is 5%."
  ],
  "dual-finance": [
    "Build a cash schedule for a student club. A promised sponsorship and money already in the bank affect different dates.",
    "Closing cash equals opening cash plus receipts minus payments. Carry each closing balance into the next period.",
    "Start with ₹3,000. Pay ₹2,400 this week and collect ₹2,000 next week. Make two weekly rows.",
    "Can the club pay an extra ₹800 this week from available cash?",
    "Only ₹600 remains this week. The receipt next week arrives too late to cover the ₹200 gap."
  ],
  "dual-computing": [
    "A timetable app needs a clear rule for overlapping classes. Agree on whether one class may begin exactly when another ends.",
    "With end times excluded, intervals overlap when each starts before the other ends.",
    "Test 9–10 against 10–11, 9:30–10:30 and 8–12. Write the expected result before coding.",
    "Which pair tests the exact boundary?",
    "9–10 and 10–11 touch without overlap. The other two intervals both overlap the original class."
  ],
  "free-ai": [
    "A classifier routes support messages to admissions or technical support. Its output is a prediction that can be checked against labelled examples.",
    "Keep evaluation examples separate from training examples. Otherwise the apparent score may reflect memorisation.",
    "Label ten fictional enquiries and predict which are ambiguous. Write a rule for forwarding uncertain messages to a person.",
    "Why might 90% accuracy still be unhelpful?",
    "If nine out of ten messages are about admissions, always guessing admissions scores 90% and misses every technical issue."
  ],
  "free-hospitality": [
    "A visitor arrives before a reserved room is ready. The first task is to acknowledge the delay and confirm what they need.",
    "A useful handover records the request, the person responsible and the time of the next update.",
    "Write a short response offering a waiting area and a specific update time without promising an unconfirmed room.",
    "What should the next shift know?",
    "Record what was offered, what the visitor accepted and who will follow up. Leave out unrelated personal details."
  ],
  "free-marketing": [
    "Two groups can value the same product differently. A commuter might choose a course for timing while a beginner values guided practice.",
    "A positioning statement names an audience, a need and a benefit supported by evidence.",
    "Write separate invitations to an evening workshop for commuters and beginners. Keep the actual workshop details identical.",
    "Which promise is easier to verify, flexible learning or live sessions at 7 pm?",
    "The specific session time can be checked against a schedule. Explain flexibility through concrete options."
  ],
  "free-gst": [
    "Read a practice invoice by identifying the quantity, unit price, taxable value and tax amount.",
    "For a calculation exercise, multiply the taxable value by the supplied percentage. Use the rate given in the exercise.",
    "Use a fictional 10% rate on three items priced at ₹200 each. Show the subtotal and tax separately.",
    "What total should appear on the practice invoice?",
    "The subtotal is ₹600, the example tax is ₹60 and the total is ₹660. This exercise does not specify the applicable rate for any product."
  ],
  "free-excel": [
    "Set up a sheet with one row per expense and columns for date, category and amount. Keep numbers separate from currency labels.",
    "SUM adds a range. SUMIF adds only the values whose corresponding category matches your criterion.",
    "Enter Travel, Books and Travel in B2:B4 and 120, 500 and 80 in C2:C4. Try =SUMIF(B2:B4, B2, C2:C4).",
    "What should the formula return, and how can you check it?",
    "The two travel amounts total 200. Filter the category column to Travel and compare the visible rows."
  ]
};
function Blogs({ route }) {
  const { catalog: c } = useData(), a = route.article, [q, setQ] = useState(""), [cat, setCat] = useState("");
  const rows = c.articles.filter(
    (x) => (!cat || x.category === cat) && (x.title + " " + x.intro).toLowerCase().includes(q.toLowerCase())
  );
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Intro,
      {
        title: route.title,
        description: route.description,
        crumbs: a ? [["Blog", "/blogs"], [a.title]] : void 0
      }
    ),
    /* @__PURE__ */ jsx("section", { className: "wrap section", children: a ? /* @__PURE__ */ jsxs("div", { className: "detail-layout", children: [
      /* @__PURE__ */ jsxs("article", { className: "panel article-detail", children: [
        /* @__PURE__ */ jsxs("span", { className: "eyebrow", children: [
          a.category,
          " · ",
          a.read
        ] }),
        a.sections.map(([h, p]) => /* @__PURE__ */ jsxs("section", { children: [
          /* @__PURE__ */ jsx("h2", { children: h }),
          /* @__PURE__ */ jsx("p", { children: p })
        ] }, h)),
        /* @__PURE__ */ jsx(Btn, { to: "/blogs", variant: "secondary", children: "More articles" })
      ] }),
      /* @__PURE__ */ jsxs("aside", { className: "panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "Related guides" }),
        /* @__PURE__ */ jsxs("div", { className: "resource-list", children: [
          /* @__PURE__ */ jsx(Link, { to: "/course", children: "Explore degree guides" }),
          /* @__PURE__ */ jsx(Link, { to: "/exam", children: "Plan an entrance exam" }),
          /* @__PURE__ */ jsx(Link, { to: "/compare", children: "Compare colleges" })
        ] }),
        c.articles.filter((x) => x.id !== a.id).sort((x, y) => Number(y.category === a.category) - Number(x.category === a.category)).slice(0, 4).map((x) => /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsxs(Link, { className: "text-link", to: "/blogs/" + x.id, children: [
          x.title,
          " →"
        ] }) }, x.id))
      ] })
    ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsxs("div", { className: "form-row toolbar", children: [
        /* @__PURE__ */ jsxs("label", { children: [
          "Search articles",
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "search",
              value: q,
              onChange: (e) => setQ(e.target.value),
              placeholder: "Search guidance"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("label", { children: [
          "Category",
          /* @__PURE__ */ jsxs("select", { value: cat, onChange: (e) => setCat(e.target.value), children: [
            /* @__PURE__ */ jsx("option", { value: "", children: "All categories" }),
            [...new Set(c.articles.map((x) => x.category))].map((x) => /* @__PURE__ */ jsx("option", { children: x }, x))
          ] })
        ] })
      ] }),
      rows.length ? /* @__PURE__ */ jsx("div", { className: "article-grid", children: rows.map((x, i) => /* @__PURE__ */ jsx(ArticleCard, { article: x, index: i }, x.id)) }) : /* @__PURE__ */ jsx(Empty, { to: "/blogs" })
    ] }) })
  ] });
}
function Videos({ route }) {
  const { catalog: c } = useData(), v = route.video, [playing, setPlaying] = useState(null);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Intro, { title: route.title, description: route.description }),
    /* @__PURE__ */ jsx("section", { className: "wrap section", children: v ? /* @__PURE__ */ jsxs("div", { className: "detail-layout", children: [
      /* @__PURE__ */ jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ jsx(
          "video",
          {
            controls: true,
            playsInline: true,
            preload: "metadata",
            poster: "/assets/covers/" + v.id + ".jpg",
            src: "/assets/videos/" + v.id + ".mp4",
            "aria-label": v.title
          }
        ),
        /* @__PURE__ */ jsx("h2", { children: "Key takeaways" }),
        /* @__PURE__ */ jsx("ol", { className: "steps", children: v.steps.map((x) => /* @__PURE__ */ jsx("li", { children: x }, x)) })
      ] }),
      /* @__PURE__ */ jsxs("aside", { className: "panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "Try it yourself" }),
        /* @__PURE__ */ jsx("div", { className: "resource-list", children: /* @__PURE__ */ jsx(Link, { to: v.id === "compare-colleges" ? "/compare" : v.id === "application-guide" ? "/blogs/admission-checklist" : "/colleges", children: "Open the matching tool →" }) }),
        /* @__PURE__ */ jsx("h2", { children: "Other video guides" }),
        c.videos.filter((x) => x.id !== v.id).map((x) => /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsxs(Link, { to: "/videos/" + x.id, children: [
          x.title,
          " →"
        ] }) }, x.id))
      ] })
    ] }) : /* @__PURE__ */ jsx("div", { className: "article-grid", children: c.videos.map((x) => /* @__PURE__ */ jsxs("article", { className: "article-card", children: [
      /* @__PURE__ */ jsx("div", { className: "video-preview", children: playing === x.id ? /* @__PURE__ */ jsx(
        "video",
        {
          controls: true,
          playsInline: true,
          autoPlay: true,
          "aria-label": x.title,
          src: "/assets/videos/" + x.id + ".mp4",
          onEnded: () => setPlaying(null)
        }
      ) : /* @__PURE__ */ jsxs("button", { type: "button", onClick: () => setPlaying(x.id), "aria-label": "Play " + x.title, children: [
        /* @__PURE__ */ jsx("img", { src: "/assets/covers/" + x.id + ".jpg", alt: "", width: "960", height: "540" }),
        /* @__PURE__ */ jsx("span", { className: "preview-play", "aria-hidden": "true", children: "▶" }),
        /* @__PURE__ */ jsx("span", { className: "preview-time", children: "0:15" })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "article-body", children: [
        /* @__PURE__ */ jsx("h3", { children: x.title }),
        /* @__PURE__ */ jsx("p", { children: x.description }),
        /* @__PURE__ */ jsx(Btn, { to: "/videos/" + x.id, variant: "secondary", children: "View guide →" })
      ] })
    ] }, x.id)) }) })
  ] });
}
function Learning({ route }) {
  const { catalog: c, user, notify } = useData(), l = route.learning, i = route.lesson, material = lessons[l?.id], [completed, setCompleted] = useState([]), f = useForm();
  useEffect(() => {
    if (!l || !user) return;
    let active = true;
    request("/api/portal").then((data) => {
      if (active) setCompleted(data.learning.find((row) => row.course === l.id)?.completed || []);
    }).catch(() => notify("Unable to load lesson progress."));
    return () => {
      active = false;
    };
  }, [l, user, notify]);
  const kind = route.path === "/dual-degree" ? "dual" : route.path === "/free-courses" ? "free" : "online";
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Intro, { title: route.title, description: route.description }),
    /* @__PURE__ */ jsx("section", { className: "wrap section", children: l ? /* @__PURE__ */ jsxs("div", { className: "detail-layout", children: [
      /* @__PURE__ */ jsxs("div", { className: "panel", children: [
        i !== null ? /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsxs("span", { className: "eyebrow", children: [
            "Lesson ",
            i + 1,
            " of ",
            l.lessons.length
          ] }),
          /* @__PURE__ */ jsx("h2", { children: l.lessons[i] }),
          /* @__PURE__ */ jsx("p", { children: material?.[i] || l.description }),
          i === 3 && material && /* @__PURE__ */ jsxs("details", { className: "notice", children: [
            /* @__PURE__ */ jsx("summary", { children: "Check your answer" }),
            /* @__PURE__ */ jsx("p", { children: material[4] })
          ] }),
          i > 0 && /* @__PURE__ */ jsx(Link, { className: "text-link", to: "/learning/" + l.id + "/lesson/" + (i - 1), children: "← Previous lesson" }),
          /* @__PURE__ */ jsxs("div", { className: "intro-actions", children: [
            user ? /* @__PURE__ */ jsx(
              Btn,
              {
                disabled: f.busy || completed.includes(i),
                onClick: async () => {
                  const result = await f.submit("/api/learning", { id: l.id, lesson: i });
                  if (result) setCompleted(result.completed);
                },
                children: completed.includes(i) ? "Completed" : "Mark complete"
              }
            ) : /* @__PURE__ */ jsx(Btn, { to: "/login", children: "Sign in to save progress" }),
            i + 1 < l.lessons.length && /* @__PURE__ */ jsx(
              Btn,
              {
                to: "/learning/" + l.id + "/lesson/" + (i + 1),
                variant: "secondary",
                children: "Next lesson →"
              }
            ),
            /* @__PURE__ */ jsx(FormMessage, { state: f })
          ] })
        ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("h2", { children: "Learning pathway" }),
          /* @__PURE__ */ jsxs("p", { children: [
            l.description,
            " · ",
            l.duration
          ] }),
          /* @__PURE__ */ jsx("p", { children: "This is an illustrative introductory module, not an accredited course." }),
          /* @__PURE__ */ jsx(Btn, { to: "/learning/" + l.id + "/lesson/0", children: "Start learning →" })
        ] }),
        /* @__PURE__ */ jsx("h3", { children: "Lessons" }),
        /* @__PURE__ */ jsx("div", { className: "lesson-list", children: l.lessons.map((x, k) => /* @__PURE__ */ jsxs(Link, { to: "/learning/" + l.id + "/lesson/" + k, children: [
          /* @__PURE__ */ jsxs("span", { children: [
            k + 1,
            ". ",
            x,
            " ",
            completed.includes(k) && " (complete)"
          ] }),
          " ",
          "→"
        ] }, k)) })
      ] }),
      /* @__PURE__ */ jsxs("aside", { className: "panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "Your progress" }),
        user ? /* @__PURE__ */ jsxs("div", { className: "study-plan", children: [
          /* @__PURE__ */ jsx("progress", { value: completed.length, max: l.lessons.length, "aria-label": "Lessons completed" }),
          /* @__PURE__ */ jsxs("p", { children: [
            completed.length,
            " of ",
            l.lessons.length,
            " complete"
          ] }),
          completed.length === l.lessons.length && /* @__PURE__ */ jsx(Link, { to: "/free-courses", children: "Explore another pathway" })
        ] }) : /* @__PURE__ */ jsx("p", { children: "Sign in to keep track of completed lessons." }),
        /* @__PURE__ */ jsx(Btn, { to: "/user-dashboard/learning", variant: "secondary", children: "My learning" })
      ] })
    ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("div", { className: "tab-strip", children: /* @__PURE__ */ jsx("div", { children: [
        ["/online-courses", "Online"],
        ["/dual-degree", "Dual degree"],
        ["/free-courses", "Free courses"]
      ].map(([to, t]) => /* @__PURE__ */ jsx(
        Link,
        {
          className: route.path === to ? "active" : "",
          to,
          children: t
        },
        to
      )) }) }),
      /* @__PURE__ */ jsx("div", { className: "guide-grid learning-cards", children: c.learning.filter((x) => x.kind === kind).map((x) => /* @__PURE__ */ jsxs("article", { className: "guide-card", children: [
        /* @__PURE__ */ jsxs(Link, { className: "guide-photo", to: "/learning/" + x.id, "aria-label": "Explore " + x.name, children: [
          /* @__PURE__ */ jsx("img", { loading: "lazy", src: "/assets/covers/" + x.id + ".jpg", alt: "", width: "960", height: "540" }),
          /* @__PURE__ */ jsx("span", { children: x.kind === "dual" ? "Dual degree" : x.kind })
        ] }),
        /* @__PURE__ */ jsx("h3", { children: x.name }),
        /* @__PURE__ */ jsx("p", { children: x.description }),
        /* @__PURE__ */ jsxs("p", { className: "muted", children: [
          x.lessons.length,
          " introductory lessons"
        ] }),
        /* @__PURE__ */ jsx(Btn, { to: "/learning/" + x.id, children: "Explore pathway →" })
      ] }, x.id)) })
    ] }) })
  ] });
}
function ContactForm({ route, topic, endpoint = "/api/inquiries" }) {
  const { user } = useData(), f = useForm();
  return /* @__PURE__ */ jsxs(
    "form",
    {
      className: "panel form-panel",
      onSubmit: async (e) => {
        e.preventDefault();
        const form = e.target, r = await f.submit(endpoint, {
          ...fields$1(form),
          consent: true,
          topic: topic || fields$1(form).topic
        });
        if (r) form.reset();
      },
      children: [
        /* @__PURE__ */ jsx("h2", { children: route.kind === "report" ? "Report details" : "Send a demo request" }),
        /* @__PURE__ */ jsx(ContactFields, { user }),
        !topic && /* @__PURE__ */ jsxs("label", { children: [
          "Topic",
          /* @__PURE__ */ jsxs("select", { required: true, name: "topic", children: [
            /* @__PURE__ */ jsx("option", { value: "", children: "Choose a topic" }),
            [
              "Admissions",
              "Course guidance",
              "College information",
              "Account support",
              "Technical issue",
              "Other"
            ].map((x) => /* @__PURE__ */ jsx("option", { children: x }, x))
          ] })
        ] }),
        /* @__PURE__ */ jsxs("label", { children: [
          "Message",
          /* @__PURE__ */ jsx(
            "textarea",
            {
              name: "message",
              minLength: "10",
              maxLength: "1200",
              required: true,
              placeholder: "Tell us what you need help with."
            }
          )
        ] }),
        /* @__PURE__ */ jsx(Consent, {}),
        /* @__PURE__ */ jsx(Btn, { disabled: f.busy, children: f.busy ? "Saving…" : "Submit request →" }),
        /* @__PURE__ */ jsx(FormMessage, { state: f })
      ]
    }
  );
}
function Scholarships({ route }) {
  const { catalog: c } = useData(), s = route.scholarship;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Intro,
      {
        title: route.title,
        description: route.description,
        tag: "Illustrative funding options"
      }
    ),
    /* @__PURE__ */ jsxs("section", { className: "wrap section", children: [
      /* @__PURE__ */ jsxs("div", { className: "panel funding-links", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { children: "National Scholarship Portal" }),
          /* @__PURE__ */ jsx("p", { children: "Check available schemes, student registration and renewal on the government portal. The grants below are practice examples." })
        ] }),
        /* @__PURE__ */ jsx("a", { className: "btn", href: "https://scholarships.gov.in/Students", target: "_blank", rel: "noreferrer", children: "Visit official portal &nearr;" })
      ] }),
      s ? /* @__PURE__ */ jsxs("div", { className: "detail-layout", children: [
        /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("img", { className: "guide-cover", alt: "", src: "/assets/guides/" + s.id + ".jpg" }),
          /* @__PURE__ */ jsx("h2", { children: s.name }),
          /* @__PURE__ */ jsx("p", { children: s.description }),
          /* @__PURE__ */ jsx("h3", { children: "Sample award" }),
          /* @__PURE__ */ jsx("p", { children: s.amount }),
          /* @__PURE__ */ jsx("h3", { children: "Eligibility" }),
          /* @__PURE__ */ jsx("p", { children: s.eligibility }),
          /* @__PURE__ */ jsx("h3", { children: "Suggested documents" }),
          /* @__PURE__ */ jsx(Checklist, { id: s.id, items: s.documents }),
          route.kind !== "scholarship-apply" && /* @__PURE__ */ jsx(Btn, { to: "/scholarship/" + s.id + "/apply", children: "Request details →" })
        ] }),
        route.kind === "scholarship-apply" ? /* @__PURE__ */ jsx(
          ContactForm,
          {
            route,
            topic: s.name,
            endpoint: "/api/scholarship-apply"
          }
        ) : /* @__PURE__ */ jsxs("aside", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Before applying" }),
          /* @__PURE__ */ jsx("p", { children: "No grants are offered through this local demo. Verify actual eligibility and funding from official sources." }),
          /* @__PURE__ */ jsx(Btn, { to: "/scholarship", variant: "secondary", children: "All scholarships" })
        ] })
      ] }) : /* @__PURE__ */ jsx("div", { className: "guide-grid scholarships", children: c.scholarships.map((x) => /* @__PURE__ */ jsxs("article", { className: "guide-card", children: [
        /* @__PURE__ */ jsxs("div", { className: "guide-photo", children: [
          /* @__PURE__ */ jsx("img", { src: "/assets/guides/" + x.id + ".jpg", width: "960", height: "540", loading: "lazy", alt: "" }),
          /* @__PURE__ */ jsx("span", { children: "Sample grant" })
        ] }),
        /* @__PURE__ */ jsx("h3", { children: x.name }),
        /* @__PURE__ */ jsx("strong", { children: x.amount }),
        /* @__PURE__ */ jsx("p", { children: x.description }),
        /* @__PURE__ */ jsx(Btn, { to: "/scholarship/" + x.id, children: "View details →" })
      ] }, x.id)) })
    ] })
  ] });
}
const helpFaq = [
  [
    "How do I find a college?",
    "Open Colleges, choose a city or programme, and adjust search filters."
  ],
  [
    "Can I submit applications to multiple colleges?",
    "Yes. The common application form stores up to five demo college choices."
  ],
  [
    "How can I track a request?",
    "Use Track application with the reference and email, or sign in to your dashboard."
  ],
  [
    "Are the institutions and fees real?",
    "The directory links to real institutions. Practice applications and sample fees are fictional. Confirm fees on the official website."
  ],
  [
    "Will my money be charged?",
    "No. Direct admission uses a simulated local receipt only."
  ],
  [
    "How do I update my account?",
    "Open the student dashboard and select Update profile or Change password."
  ]
];
const policies = {
  "/privacy-policy": [
    [
      "Local data",
      "Account details, application and enquiry records are stored in a local JSON database on the server. Passwords are salted and hashed. Do not use real personal data in this demo."
    ],
    [
      "Sessions",
      "A local HTTP-only cookie records authentication. This browser remembers student names and mobile numbers for sign-in, plus comparisons and checklist progress. Clear site data to remove these local details."
    ],
    [
      "External services",
      "No analytics, email delivery or external payment system is configured."
    ]
  ],
  "/terms-and-conditions": [
    [
      "Demo use",
      "The catalogue and records are for development and demonstration only. Nothing here constitutes an actual admission offer or accredited course."
    ],
    [
      "Verification",
      "Check actual institution websites before making educational decisions."
    ],
    [
      "Deployment",
      "Configure secure hosting, privacy and support systems before production use."
    ]
  ],
  "/refund-policy": [
    [
      "No charges",
      "The direct admission flow generates a simulated receipt only; no real funds are collected."
    ],
    [
      "Support",
      "Questions about a demo receipt can be sent through the contact form."
    ]
  ],
  "/copyright": [
    [
      "Original content",
      "The interface, articles, fictional catalogue and brand treatment are original to this project. External exam links are provided for reference."
    ]
  ],
  "/image-credits": [
    [
      "Image sources",
      "Institution profiles link to their original photographs on institute websites. Course and guide photos from Unsplash illustrate subjects. Demo imagery does not identify specific campuses."
    ]
  ]
};
function Info({ route }) {
  const { catalog: c } = useData(), [q, setQ] = useState("");
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Intro, { title: route.title, description: route.description }),
    /* @__PURE__ */ jsx("section", { className: "wrap section", children: ["contact", "report", "forgot"].includes(route.kind) ? /* @__PURE__ */ jsxs("div", { className: "detail-layout", children: [
      /* @__PURE__ */ jsx(
        ContactForm,
        {
          route,
          topic: route.kind === "report" ? "Technical problem" : route.kind === "forgot" ? "Account recovery" : void 0,
          endpoint: route.kind === "report" ? "/api/reports" : "/api/inquiries"
        }
      ),
      /* @__PURE__ */ jsxs("aside", { className: "panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "Support information" }),
        /* @__PURE__ */ jsxs("div", { className: "resource-list", children: [
          /* @__PURE__ */ jsx(Link, { to: "/user-dashboard/update", children: "Edit your profile" }),
          /* @__PURE__ */ jsx(Link, { to: "/user-dashboard/change-password", children: "Change password" }),
          /* @__PURE__ */ jsx(Link, { to: "/user-dashboard/enquiry", children: "My enquiries" })
        ] }),
        /* @__PURE__ */ jsx("p", { children: "Requests are saved in the local admin panel. No message is sent externally." }),
        /* @__PURE__ */ jsx(Btn, { to: "/help", variant: "secondary", children: "Help centre" })
      ] })
    ] }) : route.kind === "about" ? /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsxs("div", { className: "about-grid", children: [
        /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("span", { className: "eyebrow", children: "Our purpose" }),
          /* @__PURE__ */ jsx("h2", { children: "Make education discovery easier." }),
          /* @__PURE__ */ jsx("p", { children: "Chagan's Education is an original education-discovery demonstration. Explore programmes, compare institutions, learn about admission paths and discover tools that support informed decisions." }),
          /* @__PURE__ */ jsx(Btn, { to: "/college", children: "Explore colleges →" })
        ] }),
        /* @__PURE__ */ jsx(
          "img",
          {
            src: "/assets/campus.webp",
            alt: "Illustrative university campus"
          }
        )
      ] }),
      /* @__PURE__ */ jsx("div", { className: "feature-grid", children: [
        ["Explore", "Find programmes and cities."],
        ["Compare", "Evaluate options side by side."],
        ["Plan", "Keep track of applications."],
        ["Learn", "Explore guidance and resources."]
      ].map(([t, p]) => /* @__PURE__ */ jsxs("div", { className: "panel", children: [
        /* @__PURE__ */ jsx("h3", { children: t }),
        /* @__PURE__ */ jsx("p", { children: p })
      ] }, t)) })
    ] }) : route.kind === "help" ? /* @__PURE__ */ jsxs("div", { className: "detail-layout", children: [
      /* @__PURE__ */ jsxs("div", { className: "panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "Frequently asked questions" }),
        /* @__PURE__ */ jsx(FAQ, { items: helpFaq })
      ] }),
      /* @__PURE__ */ jsxs("aside", { className: "panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "Need more help?" }),
        /* @__PURE__ */ jsx(Btn, { to: "/contact", children: "Contact support" }),
        /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Link, { to: "/report", children: "Report a problem →" }) })
      ] })
    ] }) : route.kind === "sitemap" ? /* @__PURE__ */ jsxs("div", { className: "panel", children: [
      /* @__PURE__ */ jsxs("label", { children: [
        "Find a page",
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "search",
            value: q,
            onChange: (e) => setQ(e.target.value),
            placeholder: "Search all public routes"
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("p", { children: [
        allPublicPaths(c).length,
        " catalogued public URLs"
      ] }),
      /* @__PURE__ */ jsx("div", { className: "sitemap-grid", children: allPublicPaths(c).filter(
        (x) => (x + " " + resolveRoute(x, c).title).toLowerCase().includes(q.toLowerCase())
      ).map((x) => /* @__PURE__ */ jsxs(Link, { to: x, children: [
        resolveRoute(x, c).title,
        /* @__PURE__ */ jsx("small", { children: x })
      ] }, x)) })
    ] }) : /* @__PURE__ */ jsxs("article", { className: "panel policy", children: [
      (policies[route.path] || policies["/privacy-policy"]).map(
        ([h, p]) => /* @__PURE__ */ jsxs("section", { children: [
          /* @__PURE__ */ jsx("h2", { children: h }),
          /* @__PURE__ */ jsx("p", { children: p })
        ] }, h)
      ),
      /* @__PURE__ */ jsx(Btn, { to: "/contact", variant: "secondary", children: "Contact support" })
    ] }) })
  ] });
}
function Apply({ route }) {
  const { catalog: c, user } = useData(), [params] = useSearchParams(), kind = route.path.startsWith("/direct-admission") ? "direct" : route.path.startsWith("/admission") ? "enquiry" : "common", max = kind === "common" ? 5 : 1, f = useForm(), [choices, setChoices] = useState([
    { college: route.college?.id || "", course: params.get("course") || "" }
  ]), [receipt, setReceipt] = useState(null);
  function change(i, k, v) {
    setChoices(
      (old) => old.map(
        (x, j) => j === i ? { ...x, [k]: v, ...k === "college" ? { course: "" } : {} } : x
      )
    );
  }
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Intro, { title: route.title, description: route.description }),
    /* @__PURE__ */ jsxs("section", { className: "wrap section detail-layout", children: [
      /* @__PURE__ */ jsx("div", { children: receipt ? /* @__PURE__ */ jsxs("div", { className: "panel success-panel", children: [
        /* @__PURE__ */ jsx("span", { className: "success-icon", children: "✓" }),
        /* @__PURE__ */ jsx("h2", { children: "Application submitted" }),
        /* @__PURE__ */ jsx("p", { children: "Saved locally. Keep this reference:" }),
        /* @__PURE__ */ jsx("strong", { className: "reference", children: receipt.reference }),
        receipt.payment && /* @__PURE__ */ jsxs("p", { children: [
          "Demo receipt ",
          receipt.payment.reference,
          " ·",
          " ",
          money(receipt.payment.amount),
          " · No money charged"
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "intro-actions", children: [
          /* @__PURE__ */ jsx(Btn, { to: "/caf-details/" + receipt.reference, children: "Track application →" }),
          /* @__PURE__ */ jsx(Btn, { to: "/college", variant: "secondary", children: "Explore colleges" })
        ] })
      ] }) : /* @__PURE__ */ jsxs(
        "form",
        {
          className: "panel form-panel",
          onSubmit: async (e) => {
            e.preventDefault();
            const values = fields$1(e.target);
            let r = await f.submit("/api/applications", {
              ...values,
              consent: true,
              kind,
              choices,
              simulatePayment: kind === "direct" && values.simulatePayment === "on"
            });
            if (r) setReceipt(r);
          },
          children: [
            /* @__PURE__ */ jsx("h2", { children: "Your details" }),
            /* @__PURE__ */ jsx(ContactFields, { user }),
            /* @__PURE__ */ jsx("h2", { children: kind === "common" ? "Choose up to five colleges" : "Choose an institution" }),
            choices.map((x, i) => /* @__PURE__ */ jsxs("div", { className: "choice-row", children: [
              /* @__PURE__ */ jsxs("div", { className: "form-row", children: [
                /* @__PURE__ */ jsxs("label", { children: [
                  "College ",
                  i + 1,
                  /* @__PURE__ */ jsxs(
                    "select",
                    {
                      value: x.college,
                      onChange: (e) => change(i, "college", e.target.value),
                      required: true,
                      children: [
                        /* @__PURE__ */ jsx("option", { value: "", children: "Choose college" }),
                        c.colleges.filter(
                          (y) => !choices.some(
                            (z, j) => j !== i && z.college === y.id
                          )
                        ).map((y) => /* @__PURE__ */ jsxs("option", { value: y.id, children: [
                          y.name,
                          " — ",
                          y.city
                        ] }, y.id))
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxs("label", { children: [
                  "Programme",
                  /* @__PURE__ */ jsxs(
                    "select",
                    {
                      value: x.course,
                      onChange: (e) => change(i, "course", e.target.value),
                      required: true,
                      disabled: !x.college,
                      children: [
                        /* @__PURE__ */ jsx("option", { value: "", children: "Choose programme" }),
                        (c.colleges.find((y) => y.id === x.college)?.courses || []).map((y) => /* @__PURE__ */ jsxs("option", { value: y.id, children: [
                          c.courses.find((z) => z.id === y.id)?.name,
                          " —",
                          " ",
                          money(y.fee)
                        ] }, y.id))
                      ]
                    }
                  )
                ] })
              ] }),
              i > 0 && /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  className: "text-link",
                  onClick: () => setChoices((a) => a.filter((_, j) => i !== j)),
                  children: "Remove college"
                }
              )
            ] }, i)),
            choices.length < max && /* @__PURE__ */ jsx(
              Btn,
              {
                type: "button",
                variant: "secondary",
                onClick: () => setChoices((a) => [...a, { college: "", course: "" }]),
                children: "+ Add another college"
              }
            ),
            kind === "direct" && /* @__PURE__ */ jsxs("label", { className: "check-line", children: [
              /* @__PURE__ */ jsx("input", { name: "simulatePayment", type: "checkbox" }),
              " Generate simulated ₹500 receipt — no actual payment"
            ] }),
            /* @__PURE__ */ jsx(Consent, {}),
            /* @__PURE__ */ jsx(Btn, { disabled: f.busy, children: f.busy ? "Submitting…" : "Submit application →" }),
            /* @__PURE__ */ jsx(FormMessage, { state: f })
          ]
        }
      ) }),
      /* @__PURE__ */ jsxs("aside", { className: "panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "How it works" }),
        /* @__PURE__ */ jsxs("ol", { className: "steps", children: [
          /* @__PURE__ */ jsx("li", { children: "Enter test contact details." }),
          /* @__PURE__ */ jsx("li", { children: "Select college and programme." }),
          /* @__PURE__ */ jsx("li", { children: "Submit and save the reference." }),
          /* @__PURE__ */ jsx("li", { children: "Track progress from the portal." })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "notice", children: "No real admissions or payments. Use fictional information only." }),
        /* @__PURE__ */ jsx(Link, { className: "text-link", to: "/caf-details", children: "Track existing application →" })
      ] })
    ] })
  ] });
}
function ApplicationView({ app }) {
  const { catalog: c } = useData();
  return /* @__PURE__ */ jsxs("div", { className: "panel", children: [
    /* @__PURE__ */ jsx("span", { className: "status-pill", children: app.status }),
    /* @__PURE__ */ jsx("h2", { children: app.reference }),
    /* @__PURE__ */ jsxs("p", { children: [
      app.kind,
      " · ",
      date(app.created)
    ] }),
    /* @__PURE__ */ jsx("h3", { children: "Selected programmes" }),
    /* @__PURE__ */ jsx("ul", { children: app.choices.map((x) => /* @__PURE__ */ jsxs("li", { children: [
      c.colleges.find((y) => y.id === x.college)?.name || x.college,
      " —",
      " ",
      c.courses.find((y) => y.id === x.course)?.name || x.course
    ] }, x.college)) }),
    /* @__PURE__ */ jsx("h3", { children: "Status history" }),
    /* @__PURE__ */ jsx("ol", { className: "steps", children: app.history.map((x, i) => /* @__PURE__ */ jsxs("li", { children: [
      x.status,
      " · ",
      date(x.date)
    ] }, i)) }),
    app.payment && /* @__PURE__ */ jsxs("p", { children: [
      "Simulated receipt: ",
      app.payment
    ] })
  ] });
}
function Lookup({ route }) {
  const { user } = useData(), f = useForm(), [app, setApp] = useState(null);
  useEffect(() => {
    if (user && route.reference)
      request("/api/application?ref=" + route.reference).then((r) => setApp(r.application)).catch(() => {
      });
  }, [user, route.reference]);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Intro, { title: route.title, description: route.description }),
    /* @__PURE__ */ jsxs("section", { className: "wrap section detail-layout", children: [
      /* @__PURE__ */ jsxs(
        "form",
        {
          className: "panel form-panel",
          onSubmit: async (e) => {
            e.preventDefault();
            const r = await f.submit("/api/lookup", fields$1(e.target));
            if (r) setApp(r.application);
            else setApp(null);
          },
          children: [
            /* @__PURE__ */ jsx("h2", { children: "Find your application" }),
            /* @__PURE__ */ jsxs("label", { children: [
              "Reference",
              /* @__PURE__ */ jsx(
                "input",
                {
                  name: "reference",
                  defaultValue: route.reference || "",
                  required: true,
                  placeholder: "CE-XXXXXXXX"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("label", { children: [
              "Email",
              /* @__PURE__ */ jsx(
                "input",
                {
                  name: "email",
                  defaultValue: user?.email || "",
                  type: "email",
                  required: true
                }
              )
            ] }),
            /* @__PURE__ */ jsx(Btn, { disabled: f.busy, children: "Track application" }),
            /* @__PURE__ */ jsx(FormMessage, { state: f })
          ]
        }
      ),
      app ? /* @__PURE__ */ jsx(ApplicationView, { app }) : /* @__PURE__ */ jsxs("aside", { className: "panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "Where is the reference?" }),
        /* @__PURE__ */ jsx("p", { children: "Your reference appears after application submission. No external email is sent." }),
        /* @__PURE__ */ jsx(Btn, { to: "/user-dashboard/my-college", variant: "secondary", children: "My applications" })
      ] })
    ] })
  ] });
}
function Auth({ route }) {
  const { setUser, setSaved } = useData(), nav = useNavigate(), f = useForm(), register = route.kind === "register", createdPhone = useLocation().state?.createdPhone, [phone, setPhone] = useState(register ? "" : createdPhone || ""), [emailLogin, setEmailLogin] = useState(false), [verified, setVerified] = useState(null);
  const ready = register || emailLogin || phone.length === 10;
  const name = !register && !emailLogin ? rememberedName(phone) : "";
  useEffect(() => {
    if (!verified) return;
    const timer = setTimeout(() => nav(verified.redirect, { replace: true }), 950);
    return () => clearTimeout(timer);
  }, [verified, nav]);
  return /* @__PURE__ */ jsx("section", { className: "auth-section", children: /* @__PURE__ */ jsxs("div", { className: "wrap auth-grid", children: [
    /* @__PURE__ */ jsxs("div", { className: "auth-image", children: [
      /* @__PURE__ */ jsx("img", { src: "/assets/campus.webp", alt: "Illustrative campus" }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h2", { children: "Your education journey starts here." }),
        /* @__PURE__ */ jsx("p", { children: "Discover, compare and keep track of your next steps." })
      ] })
    ] }),
    /* @__PURE__ */ jsx(
      "form",
      {
        className: "panel auth-form",
        onSubmit: async (e) => {
          e.preventDefault();
          if (!ready || f.busy || verified) return;
          const { confirm, ...values } = fields$1(e.currentTarget);
          if (register && values.password !== confirm) {
            f.setMessage("Passwords do not match.");
            return;
          }
          const r = await f.submit(
            register ? "/api/register" : "/api/login",
            { ...values, consent: register }
          );
          if (r && register) {
            rememberStudent(r.profile);
            setUser(null);
            setSaved([]);
            nav("/login", { replace: true, state: { createdPhone: r.profile.phone } });
            return;
          }
          if (r) {
            setUser(r.user);
            setSaved([]);
            request("/api/me").then((x) => setSaved(x.saved || [])).catch(() => {
            });
            setVerified(r);
          }
        },
        children: verified ? /* @__PURE__ */ jsxs("div", { className: "auth-verified", role: "status", children: [
          /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "✓" }),
          /* @__PURE__ */ jsx("h2", { children: "Password verified" }),
          /* @__PURE__ */ jsxs("p", { children: [
            "Welcome, ",
            verified.user.name
          ] })
        ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("span", { className: "eyebrow", children: "CHAGAN'S EDUCATION" }),
          /* @__PURE__ */ jsx("h1", { children: register ? "Create an account" : createdPhone ? "Sign in" : "Welcome back" }),
          /* @__PURE__ */ jsx("p", { children: register ? "Your name and mobile number will be remembered on this browser." : createdPhone && !emailLogin && phone === createdPhone ? "Account created. Enter your password to sign in." : emailLogin ? "Sign in with your registered email." : "Enter your registered mobile number." }),
          register && /* @__PURE__ */ jsxs("label", { children: [
            "Full name",
            /* @__PURE__ */ jsx("input", { name: "name", required: true, minLength: "2" })
          ] }),
          (register || emailLogin) && /* @__PURE__ */ jsxs("label", { children: [
            "Email address",
            /* @__PURE__ */ jsx("input", { type: "email", name: "email", required: true, autoComplete: register ? "email" : "username" })
          ] }),
          !emailLogin && /* @__PURE__ */ jsxs("label", { children: [
            "Mobile number",
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "tel",
                name: "phone",
                inputMode: "numeric",
                required: true,
                pattern: "[0-9]{10}",
                title: "Enter your 10-digit mobile number",
                placeholder: "10-digit mobile number",
                autoComplete: register ? "tel-national" : "username",
                readOnly: f.busy,
                value: phone,
                onChange: (e) => {
                  const digits = e.target.value.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
                  setPhone(digits);
                  f.setMessage("");
                }
              }
            )
          ] }),
          name && /* @__PURE__ */ jsxs("div", { className: "auth-welcome", role: "status", children: [
            "Welcome, ",
            /* @__PURE__ */ jsx("strong", { children: name })
          ] }),
          ready && /* @__PURE__ */ jsxs("label", { children: [
            "Password ",
            register && "(minimum 6 characters)",
            /* @__PURE__ */ jsx(
              "input",
              {
                name: "password",
                type: "password",
                minLength: 6,
                maxLength: 128,
                required: true,
                autoComplete: register ? "new-password" : "current-password"
              }
            )
          ] }, register ? "signup" : emailLogin ? "email" : phone),
          register && /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsxs("label", { children: [
              "Confirm password",
              /* @__PURE__ */ jsx("input", { name: "confirm", type: "password", autoComplete: "new-password", required: true, minLength: 6, maxLength: 128 })
            ] }),
            /* @__PURE__ */ jsx(Consent, {})
          ] }),
          /* @__PURE__ */ jsxs(Btn, { disabled: f.busy || !ready, children: [
            f.busy ? "Please wait..." : register ? "Create account" : "Sign in",
            " →"
          ] }),
          /* @__PURE__ */ jsx(FormMessage, { state: f }),
          !register && /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "text-link",
              disabled: f.busy,
              onClick: () => {
                setEmailLogin(!emailLogin);
                f.setMessage("");
              },
              children: emailLogin ? "Use mobile number" : "Use email instead"
            }
          ),
          register ? /* @__PURE__ */ jsxs("p", { children: [
            "Already registered? ",
            /* @__PURE__ */ jsx(Link, { to: "/login", children: "Sign in" })
          ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx(Link, { className: "text-link", to: "/forgot-password", children: "Forgot password?" }),
            /* @__PURE__ */ jsxs("p", { children: [
              "New here? ",
              /* @__PURE__ */ jsx(Link, { to: "/register", children: "Create account" })
            ] })
          ] })
        ] })
      }
    )
  ] }) });
}
function Advisor() {
  const [params] = useSearchParams();
  return params.get("demo") === "1" ? /* @__PURE__ */ jsx(DemoAdvisor, {}) : /* @__PURE__ */ jsx(DirectoryAdvisor, {});
}
function DemoAdvisor() {
  const { catalog: c } = useData(), f = useForm(), [step, setStep] = useState(0), [v, setV] = useState({
    level: "",
    category: "",
    city: "",
    mode: "",
    max: ""
  }), [rows, setRows] = useState(null);
  const change = (k, x) => setV((a) => ({ ...a, [k]: x }));
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Intro,
      {
        tag: "Guided discovery",
        title: "Smart college advisor",
        description: "Get transparent, rule-based recommendations from the fictional catalogue."
      }
    ),
    /* @__PURE__ */ jsxs("section", { className: "wrap section detail-layout", children: [
      /* @__PURE__ */ jsxs("div", { className: "panel form-panel", children: [
        /* @__PURE__ */ jsx("div", { className: "progress-track", children: /* @__PURE__ */ jsx("div", { style: { width: (step + 1) / 3 * 100 + "%" } }) }),
        /* @__PURE__ */ jsxs("span", { className: "eyebrow", children: [
          "Step ",
          step + 1,
          " of 3"
        ] }),
        step === 0 ? /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("h2", { children: "What would you like to study?" }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Study level",
            /* @__PURE__ */ jsxs(
              "select",
              {
                value: v.level,
                onChange: (e) => change("level", e.target.value),
                children: [
                  /* @__PURE__ */ jsx("option", { value: "", children: "Any level" }),
                  ["UG", "PG", "Diploma", "Doctorate"].map((x) => /* @__PURE__ */ jsx("option", { children: x }, x))
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Subject",
            /* @__PURE__ */ jsxs(
              "select",
              {
                value: v.category,
                onChange: (e) => change("category", e.target.value),
                children: [
                  /* @__PURE__ */ jsx("option", { value: "", children: "Any subject" }),
                  c.categories.map((x) => /* @__PURE__ */ jsx("option", { value: x.id, children: x.name }, x.id))
                ]
              }
            )
          ] })
        ] }) : step === 1 ? /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("h2", { children: "Where would you like to study?" }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Preferred city",
            /* @__PURE__ */ jsxs(
              "select",
              {
                value: v.city,
                onChange: (e) => change("city", e.target.value),
                children: [
                  /* @__PURE__ */ jsx("option", { value: "", children: "Any city" }),
                  c.cities.map((x) => /* @__PURE__ */ jsx("option", { value: x.id, children: x.name }, x.id))
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Study mode",
            /* @__PURE__ */ jsxs(
              "select",
              {
                value: v.mode,
                onChange: (e) => change("mode", e.target.value),
                children: [
                  /* @__PURE__ */ jsx("option", { value: "", children: "Any mode" }),
                  /* @__PURE__ */ jsx("option", { children: "Regular" }),
                  /* @__PURE__ */ jsx("option", { children: "Online" })
                ]
              }
            )
          ] })
        ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("h2", { children: "What is your annual budget?" }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Maximum fees (₹)",
            /* @__PURE__ */ jsxs(
              "select",
              {
                value: v.max,
                onChange: (e) => change("max", e.target.value),
                children: [
                  /* @__PURE__ */ jsx("option", { value: "", children: "Any budget" }),
                  [5e4, 1e5, 2e5, 5e5, 1e6].map((x) => /* @__PURE__ */ jsx("option", { value: x, children: money(x) }, x))
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsx("p", { children: "Recommendations match your selected preferences and sample fees; they are not admission predictions." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "intro-actions", children: [
          step > 0 && /* @__PURE__ */ jsx(Btn, { variant: "secondary", onClick: () => setStep(step - 1), children: "Back" }),
          step < 2 ? /* @__PURE__ */ jsx(Btn, { onClick: () => setStep(step + 1), children: "Continue →" }) : /* @__PURE__ */ jsx(
            Btn,
            {
              disabled: f.busy,
              onClick: async () => {
                let r = await f.submit("/api/advisor", v);
                if (r) setRows(r.matches);
              },
              children: "Find matches →"
            }
          )
        ] }),
        /* @__PURE__ */ jsx(FormMessage, { state: f })
      ] }),
      /* @__PURE__ */ jsxs("aside", { className: "panel", children: [
        /* @__PURE__ */ jsx("h2", { children: "How matches are selected" }),
        /* @__PURE__ */ jsx("p", { children: "The advisor filters by study level, subject, city, mode and fee. It then orders matching programme options by illustrative rating and fees." }),
        /* @__PURE__ */ jsx(Btn, { to: "/colleges", variant: "secondary", children: "Search independently" })
      ] })
    ] }),
    rows && /* @__PURE__ */ jsxs("section", { className: "wrap section", children: [
      /* @__PURE__ */ jsxs("h2", { children: [
        rows.length,
        " matching programme options"
      ] }),
      rows.length ? /* @__PURE__ */ jsx("div", { className: "course-grid", children: rows.map((x, i) => /* @__PURE__ */ jsxs("div", { className: "panel", children: [
        /* @__PURE__ */ jsx("h3", { children: /* @__PURE__ */ jsx(Link, { to: "/college-info/" + x.id, children: x.college }) }),
        /* @__PURE__ */ jsxs("p", { children: [
          x.course,
          " · ",
          x.city
        ] }),
        /* @__PURE__ */ jsx("strong", { children: money(x.fee) }),
        /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Btn, { to: "/admission/" + x.id + "?course=" + x.courseId, children: "Apply →" }) })
      ] }, i)) }) : /* @__PURE__ */ jsx(
        Empty,
        {
          title: "No exact matches",
          description: "Go back and broaden your preferences."
        }
      )
    ] })
  ] });
}
async function preparePhoto(file) {
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 8 * 1024 * 1024)
    throw Error("Choose a PNG, JPG or WebP image up to 8 MB.");
  const image = await createImageBitmap(file).catch(() => null);
  if (!image) throw Error("Unable to read this photo. Choose another image.");
  try {
    const canvas = document.createElement("canvas");
    const size = Math.min(image.width, image.height);
    canvas.width = canvas.height = Math.min(384, size);
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(
      image,
      (image.width - size) / 2,
      (image.height - size) / 2,
      size,
      size,
      0,
      0,
      canvas.width,
      canvas.height
    );
    return canvas.toDataURL("image/jpeg", 0.86);
  } finally {
    image.close();
  }
}
function details(user) {
  const { name, phone, city, avatar } = user;
  return { name, phone: phone || "", city: city || "", avatar: avatar || "" };
}
function ProfileEditor() {
  const { user, setUser, catalog } = useData();
  const [draft, setDraft] = useState(() => details(user));
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const picker = useRef(null);
  const form = useForm();
  const changed = Object.keys(draft).some((key2) => draft[key2] !== (user[key2] || ""));
  const busy = processing || form.busy;
  function update(key2, value) {
    form.setMessage("");
    setError("");
    setDraft((old) => ({ ...old, [key2]: value }));
  }
  async function selectPhoto(event) {
    const file = event.target.files[0];
    event.target.value = "";
    if (!file) return;
    setProcessing(true);
    form.setMessage("");
    try {
      update("avatar", await preparePhoto(file));
    } catch (e) {
      setError(e.message);
    } finally {
      setProcessing(false);
    }
  }
  async function submit(event) {
    event.preventDefault();
    if (!changed || busy) return;
    setError("");
    const result = await form.submit("/api/profile", draft);
    if (result) {
      setUser(result.user);
      setDraft(details(result.user));
    }
  }
  return /* @__PURE__ */ jsxs("form", { className: "panel profile-editor", onSubmit: submit, children: [
    /* @__PURE__ */ jsx("h2", { children: "Edit profile" }),
    /* @__PURE__ */ jsxs("fieldset", { disabled: busy, children: [
      /* @__PURE__ */ jsxs("div", { className: "profile-photo", children: [
        /* @__PURE__ */ jsx("div", { className: "avatar-preview", children: draft.avatar ? /* @__PURE__ */ jsx("img", { src: draft.avatar, alt: "Profile preview" }) : (draft.name.trim()[0] || user.name[0]).toUpperCase() }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("input", { hidden: true, ref: picker, type: "file", accept: "image/jpeg,image/png,image/webp", onChange: selectPhoto, "aria-label": "Choose profile photo" }),
          /* @__PURE__ */ jsx(Btn, { type: "button", variant: "secondary small", onClick: () => picker.current.click(), children: processing ? "Preparing..." : draft.avatar ? "Change photo" : "Upload photo" }),
          draft.avatar && /* @__PURE__ */ jsx("button", { type: "button", className: "text-link", onClick: () => update("avatar", ""), children: "Remove" }),
          /* @__PURE__ */ jsx("p", { children: "JPG, PNG or WebP up to 8 MB. Photos are cropped to a square." })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "profile-fields", children: [
        /* @__PURE__ */ jsxs("label", { children: [
          "Full name",
          /* @__PURE__ */ jsx("input", { name: "name", autoComplete: "name", value: draft.name, required: true, minLength: 2, maxLength: 100, onChange: (e) => update("name", e.target.value) })
        ] }),
        /* @__PURE__ */ jsxs("label", { children: [
          "Email address",
          /* @__PURE__ */ jsx("input", { type: "email", readOnly: true, value: user.email })
        ] }),
        /* @__PURE__ */ jsxs("label", { children: [
          "Mobile number",
          /* @__PURE__ */ jsx("input", { name: "phone", type: "tel", autoComplete: "tel-national", inputMode: "numeric", pattern: "[0-9]{10}", title: "Enter a 10-digit mobile number", value: draft.phone, required: true, onChange: (e) => update("phone", e.target.value.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "")) }),
          /* @__PURE__ */ jsx("small", { children: "Use this number to sign in after saving." })
        ] }),
        /* @__PURE__ */ jsxs("label", { children: [
          "City",
          /* @__PURE__ */ jsx("input", { name: "city", autoComplete: "address-level2", list: "profile-cities", value: draft.city, maxLength: 80, onChange: (e) => update("city", e.target.value), placeholder: "Choose or type your city" }),
          /* @__PURE__ */ jsx("datalist", { id: "profile-cities", children: catalog.cities.map((city) => /* @__PURE__ */ jsx("option", { value: city.name }, city.id)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "profile-actions", children: [
        /* @__PURE__ */ jsx(Btn, { disabled: !changed || busy, children: form.busy ? "Saving..." : "Save changes" }),
        /* @__PURE__ */ jsx(Btn, { type: "button", variant: "secondary", disabled: !changed && !error, onClick: () => {
          setDraft(details(user));
          setError("");
          form.setMessage("");
        }, children: "Cancel" }),
        changed && !busy && /* @__PURE__ */ jsx("small", { children: "Unsaved changes" })
      ] })
    ] }),
    error && /* @__PURE__ */ jsx("p", { role: "alert", className: "form-message error", children: error }),
    /* @__PURE__ */ jsx("div", { "aria-live": "polite", children: /* @__PURE__ */ jsx(FormMessage, { state: form }) })
  ] });
}
function useLoad(path, enabled) {
  const [data, setData] = useState(null), [error, setError] = useState("");
  function refresh() {
    if (enabled)
      request(path).then((x) => {
        setData(x);
        setError("");
      }).catch((e) => setError(e.message));
  }
  useEffect(() => {
    refresh();
  }, [path, enabled]);
  return { data, error, refresh };
}
function Records({ rows, columns, empty = "No records yet." }) {
  return rows?.length ? /* @__PURE__ */ jsx("div", { className: "table-wrap", children: /* @__PURE__ */ jsxs("table", { children: [
    /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", { children: columns.map(([h]) => /* @__PURE__ */ jsx("th", { children: h }, h)) }) }),
    /* @__PURE__ */ jsx("tbody", { children: rows.map((r, i) => /* @__PURE__ */ jsx("tr", { children: columns.map(([h, f]) => /* @__PURE__ */ jsx("td", { children: typeof f === "function" ? f(r) : r[f] || "—" }, h)) }, r.id || r.reference || r.email || i)) })
  ] }) }) : /* @__PURE__ */ jsx("p", { className: "notice", children: empty });
}
const basic = [
  ["Reference", "reference"],
  ["Topic", "topic"],
  ["Status", (r) => /* @__PURE__ */ jsx("span", { className: "status-pill", children: r.status })],
  ["Created", (r) => date(r.created)]
];
function AccountGate({ admin }) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Intro,
      {
        title: admin ? "Administrator access" : "Student dashboard",
        description: "Sign in to access your private demo workspace."
      }
    ),
    /* @__PURE__ */ jsx("section", { className: "wrap section", children: /* @__PURE__ */ jsxs("div", { className: "panel", children: [
      /* @__PURE__ */ jsx("h2", { children: "Sign in required" }),
      /* @__PURE__ */ jsx(Btn, { to: "/login", children: "Sign in →" }),
      /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Link, { to: "/register", children: "Create a student account" }) })
    ] }) })
  ] });
}
function NavPortal({ admin, tab, children }) {
  return /* @__PURE__ */ jsxs("section", { className: "wrap section portal-layout", children: [
    /* @__PURE__ */ jsxs("aside", { className: "portal-sidebar", children: [
      /* @__PURE__ */ jsx("div", { className: "sidebar-title", children: admin ? "ADMIN WORKSPACE" : "STUDENT WORKSPACE" }),
      (admin ? adminPages : portalPages).map(([id, t]) => /* @__PURE__ */ jsxs(
        Link,
        {
          className: tab === id ? "active" : "",
          to: (admin ? "/admin/" : "/user-dashboard/") + id,
          children: [
            t,
            /* @__PURE__ */ jsx("span", { children: "›" })
          ]
        },
        id
      )),
      admin && /* @__PURE__ */ jsxs(Link, { to: "/user-dashboard/logout", children: [
        "Sign out ",
        /* @__PURE__ */ jsx("span", { children: "›" })
      ] }),
      /* @__PURE__ */ jsxs(Link, { to: "/contact", children: [
        "Support ",
        /* @__PURE__ */ jsx("span", { children: "›" })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "portal-content", children })
  ] });
}
function Portal({ route }) {
  const { catalog: c, user, setUser, setSaved, saved } = useData(), nav = useNavigate(), f = useForm(), s = useLoad("/api/portal", Boolean(user)), d = s.data, t = route.tab;
  if (!user) return /* @__PURE__ */ jsx(AccountGate, {});
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Intro,
      {
        tag: "Student workspace",
        title: route.title,
        description: "Welcome, " + user.name + ". Manage your education journey."
      }
    ),
    /* @__PURE__ */ jsxs(NavPortal, { tab: t, children: [
      s.error && /* @__PURE__ */ jsx("p", { className: "notice", children: s.error }),
      !d && t !== "logout" ? /* @__PURE__ */ jsx("p", { children: "Loading your workspace…" }) : /* @__PURE__ */ jsxs(Fragment, { children: [
        t === "dashboard" && /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("div", { className: "stats-grid panel", children: [
            [d.applications.length, "Applications", "my-college"],
            [saved.length, "Saved colleges", "popular-college"],
            [d.inquiries.length, "Enquiries", "enquiry"],
            [d.learning.length, "Learning pathways", "learning"]
          ].map(([n, label, tab]) => /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsxs(Link, { to: "/user-dashboard/" + tab, children: [
            /* @__PURE__ */ jsx("strong", { children: n }),
            /* @__PURE__ */ jsxs("span", { children: [
              label,
              " →"
            ] })
          ] }) }, tab)) }),
          /* @__PURE__ */ jsxs("div", { className: "panel", children: [
            /* @__PURE__ */ jsx("h2", { children: "Recent applications" }),
            /* @__PURE__ */ jsx(
              Records,
              {
                rows: d.applications.slice(0, 5),
                columns: [
                  [
                    "Reference",
                    (r) => /* @__PURE__ */ jsx(Link, { to: "/caf-details/" + r.reference, children: r.reference })
                  ],
                  ["Type", "kind"],
                  ["Status", "status"]
                ]
              }
            ),
            /* @__PURE__ */ jsx(Btn, { to: "/common-application-form", children: "New application" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "panel", children: [
            /* @__PURE__ */ jsx("h2", { children: "Discover your options" }),
            /* @__PURE__ */ jsx(Btn, { to: "/colleges", variant: "secondary", children: "Browse colleges" })
          ] })
        ] }),
        t === "my-college" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "My applications" }),
          /* @__PURE__ */ jsx(
            Records,
            {
              rows: d.applications,
              columns: [
                [
                  "Reference",
                  (r) => /* @__PURE__ */ jsx(
                    Link,
                    {
                      className: "text-link",
                      to: "/caf-details/" + r.reference,
                      children: r.reference
                    }
                  )
                ],
                ["Type", "kind"],
                ["Status", "status"],
                ["Date", (r) => date(r.created)]
              ]
            }
          ),
          /* @__PURE__ */ jsx(Btn, { to: "/common-application-form", children: "Create application" })
        ] }),
        t === "enquiry" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Enquiries" }),
          /* @__PURE__ */ jsx(Records, { rows: d.inquiries, columns: basic }),
          /* @__PURE__ */ jsx(Btn, { to: "/contact", children: "New enquiry" })
        ] }),
        t === "update" && /* @__PURE__ */ jsx(ProfileEditor, {}, user.id),
        t === "change-password" && /* @__PURE__ */ jsxs(
          "form",
          {
            className: "panel form-panel",
            onSubmit: async (e) => {
              e.preventDefault();
              let form = e.target;
              if (await f.submit("/api/change-password", fields$1(form)))
                form.reset();
            },
            children: [
              /* @__PURE__ */ jsx("h2", { children: "Change password" }),
              /* @__PURE__ */ jsxs("label", { children: [
                "Current password",
                /* @__PURE__ */ jsx("input", { name: "current", type: "password", required: true })
              ] }),
              /* @__PURE__ */ jsxs("label", { children: [
                "New password",
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    name: "password",
                    type: "password",
                    minLength: "6",
                    maxLength: "128",
                    required: true
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs("label", { children: [
                "Confirm new password",
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    name: "confirm",
                    type: "password",
                    minLength: "6",
                    maxLength: "128",
                    required: true
                  }
                )
              ] }),
              /* @__PURE__ */ jsx(Btn, { disabled: f.busy, children: "Update password" }),
              /* @__PURE__ */ jsx(FormMessage, { state: f })
            ]
          }
        ),
        t === "popular-college" && /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("h2", { children: "Saved colleges" }),
          saved.length === 0 && /* @__PURE__ */ jsx("p", { children: "Save an institution from the directory to return to it here." }),
          /* @__PURE__ */ jsx(InstituteGrid, { rows: institutes.filter((x) => saved.includes(x.id)) }),
          c.colleges.some((x) => saved.includes(x.id)) && /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx("h3", { children: "Saved demo profiles" }),
            /* @__PURE__ */ jsx(CollegeGrid, { rows: c.colleges.filter((x) => saved.includes(x.id)) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "campus-tools", children: [
            /* @__PURE__ */ jsx(Btn, { to: "/compare", children: "Compare colleges" }),
            /* @__PURE__ */ jsx(Btn, { variant: "secondary", to: "/colleges", children: "Browse directory" })
          ] })
        ] }),
        t === "news-letter" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Newsletter preferences" }),
          /* @__PURE__ */ jsxs("p", { children: [
            "Status: ",
            d.newsletter ? "Subscribed" : "Not subscribed"
          ] }),
          /* @__PURE__ */ jsx(
            Btn,
            {
              disabled: f.busy,
              onClick: async () => {
                if (await f.submit(
                  d.newsletter ? "/api/newsletter-unsubscribe" : "/api/newsletter",
                  { email: user.email }
                ))
                  s.refresh();
              },
              children: d.newsletter ? "Unsubscribe" : "Subscribe"
            }
          ),
          /* @__PURE__ */ jsx(FormMessage, { state: f })
        ] }),
        t === "payments" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Simulated receipts" }),
          /* @__PURE__ */ jsx(
            Records,
            {
              rows: d.payments,
              columns: [
                ["Receipt", "reference"],
                ["Application", "application"],
                ["Amount", (r) => money(r.amount)],
                ["Status", "status"],
                ["Created", (r) => date(r.created)]
              ]
            }
          )
        ] }),
        t === "learning" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "My learning" }),
          /* @__PURE__ */ jsx(
            Records,
            {
              rows: d.learning,
              columns: [
                [
                  "Pathway",
                  (r) => /* @__PURE__ */ jsx(Link, { to: "/learning/" + r.course, children: c.learning.find((x) => x.id === r.course)?.name || r.course })
                ],
                ["Progress", (r) => {
                  const course = c.learning.find((x) => x.id === r.course);
                  if (!course) return r.completed.length;
                  const next = course.lessons.findIndex((_, i) => !r.completed.includes(i));
                  return next === -1 ? "Completed" : /* @__PURE__ */ jsxs(Link, { className: "text-link", to: "/learning/" + r.course + "/lesson/" + next, children: [
                    "Resume lesson ",
                    next + 1,
                    " →"
                  ] });
                }]
              ]
            }
          ),
          /* @__PURE__ */ jsx(Btn, { to: "/free-courses", children: "Explore learning" })
        ] }),
        t === "scholarships" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Scholarship requests" }),
          /* @__PURE__ */ jsx(Records, { rows: d.scholarships, columns: basic }),
          /* @__PURE__ */ jsx(Btn, { to: "/scholarship", children: "Explore scholarships" })
        ] }),
        t === "logout" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Sign out of your account?" }),
          /* @__PURE__ */ jsx(
            Btn,
            {
              disabled: f.busy,
              onClick: async () => {
                if (await f.submit("/api/logout", {})) {
                  setUser(null);
                  setSaved([]);
                  nav("/");
                }
              },
              children: "Sign out"
            }
          ),
          /* @__PURE__ */ jsx(FormMessage, { state: f })
        ] })
      ] })
    ] })
  ] });
}
function Admin({ route }) {
  const { catalog: c, user, refreshCatalog } = useData(), s = useLoad("/api/admin", user?.role === "admin"), d = s.data, t = route.tab, f = useForm(), nav = useNavigate();
  if (user?.role !== "admin") return /* @__PURE__ */ jsx(AccountGate, { admin: true });
  const editable = [
    "applications",
    "inquiries",
    "reports",
    "scholarships"
  ].includes(t);
  const status = (r) => /* @__PURE__ */ jsx(
    "select",
    {
      "aria-label": "Update status " + r.reference,
      value: r.status,
      onChange: async (e) => {
        if (await f.submit("/api/admin/status", {
          collection: t,
          id: r.id,
          status: e.target.value
        }))
          s.refresh();
      },
      children: (t === "applications" ? [
        "Submitted",
        "Under review",
        "Counselling scheduled",
        "Offer received",
        "Closed"
      ] : ["New", "In progress", "Resolved"]).map((x) => /* @__PURE__ */ jsx("option", { children: x }, x))
    }
  );
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Intro,
      {
        tag: "Administrator workspace",
        title: route.title,
        description: "Manage local records, moderation and educational catalogue content."
      }
    ),
    /* @__PURE__ */ jsxs(NavPortal, { admin: true, tab: t, children: [
      s.error && /* @__PURE__ */ jsx("p", { className: "notice", children: s.error }),
      !d ? /* @__PURE__ */ jsx("p", { children: "Loading administration records…" }) : /* @__PURE__ */ jsxs(Fragment, { children: [
        t === "overview" && /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx("div", { className: "stats-grid panel", children: [
            [
              "Students",
              d.users.filter((x) => x.role === "student").length
            ],
            ["Applications", d.applications.length],
            ["Enquiries", d.inquiries.length],
            ["Colleges", d.catalog.colleges.length]
          ].map(([l, n]) => /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("strong", { children: n }),
            /* @__PURE__ */ jsx("span", { children: l })
          ] }, l)) }),
          /* @__PURE__ */ jsxs("div", { className: "panel", children: [
            /* @__PURE__ */ jsx("h2", { children: "Manage your platform" }),
            /* @__PURE__ */ jsx("div", { className: "tag-grid", children: adminPages.slice(1).map(([k, l]) => /* @__PURE__ */ jsxs(Link, { to: "/admin/" + k, children: [
              l,
              " →"
            ] }, k)) })
          ] })
        ] }),
        editable && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: route.title }),
          /* @__PURE__ */ jsx(
            Records,
            {
              rows: d[t],
              columns: [
                ["Reference", "reference"],
                ["Name", "name"],
                ["Email", "email"],
                [
                  t === "applications" ? "Type" : "Topic",
                  t === "applications" ? "kind" : "topic"
                ],
                ...t === "applications" ? [] : [["Message", "message"]],
                ["Status", status],
                ["Created", (r) => date(r.created)]
              ]
            }
          ),
          /* @__PURE__ */ jsx(FormMessage, { state: f })
        ] }),
        t === "students" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Registered accounts" }),
          /* @__PURE__ */ jsx(
            Records,
            {
              rows: d.users,
              columns: [
                ["Name", "name"],
                ["Email", "email"],
                ["Role", "role"],
                ["Joined", (r) => date(r.created)]
              ]
            }
          )
        ] }),
        t === "payments" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Demo receipts" }),
          /* @__PURE__ */ jsx(
            Records,
            {
              rows: d.payments,
              columns: [
                ["Reference", "reference"],
                ["Application", "application"],
                ["Amount", (r) => money(r.amount)],
                ["Status", "status"]
              ]
            }
          )
        ] }),
        t === "newsletters" && /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsx("h2", { children: "Newsletter subscriptions" }),
          /* @__PURE__ */ jsx(
            Records,
            {
              rows: d.newsletters,
              columns: [
                ["Email", "email"],
                ["Created", (r) => date(r.created)]
              ]
            }
          )
        ] }),
        ["colleges", "courses"].includes(t) && (route.edit ? /* @__PURE__ */ jsx(
          CatalogForm,
          {
            kind: t,
            id: route.edit,
            catalog: c,
            state: f,
            done: async () => {
              await refreshCatalog();
              s.refresh();
              nav("/admin/" + t);
            }
          },
          t + "/" + route.edit
        ) : /* @__PURE__ */ jsxs("div", { className: "panel", children: [
          /* @__PURE__ */ jsxs("div", { className: "section-head", children: [
            /* @__PURE__ */ jsx("h2", { children: route.title }),
            /* @__PURE__ */ jsx(Btn, { to: "/admin/" + t + "/new", children: "+ Add new" })
          ] }),
          /* @__PURE__ */ jsx(
            Records,
            {
              rows: d.catalog[t],
              columns: [
                ["Name", "name"],
                ["ID", "id"],
                [
                  t === "colleges" ? "City" : "Subject",
                  t === "colleges" ? "city" : "stream"
                ],
                [
                  "Edit",
                  (r) => /* @__PURE__ */ jsx(
                    Link,
                    {
                      className: "text-link",
                      to: "/admin/" + t + "/" + r.id,
                      children: "Edit →"
                    }
                  )
                ]
              ]
            }
          )
        ] }))
      ] })
    ] })
  ] });
}
function CatalogForm({ kind, id, catalog: c, state: f, done }) {
  let r = id === "new" ? null : c[kind].find((x) => x.id === id), college = kind === "colleges";
  if (id !== "new" && !r)
    return /* @__PURE__ */ jsx(Empty, { title: "Record not found", to: "/admin/" + kind });
  return /* @__PURE__ */ jsxs(
    "form",
    {
      className: "panel form-panel",
      onSubmit: async (e) => {
        e.preventDefault();
        if (await f.submit("/api/admin/catalog", {
          ...fields$1(e.target),
          kind,
          id: r?.id || ""
        }))
          done();
      },
      children: [
        /* @__PURE__ */ jsxs("h2", { children: [
          r ? "Edit" : "Add",
          " ",
          college ? "college" : "course"
        ] }),
        /* @__PURE__ */ jsxs("label", { children: [
          "Name",
          /* @__PURE__ */ jsx("input", { name: "name", required: true, defaultValue: r?.name || "" })
        ] }),
        college ? /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsxs("label", { children: [
            "City",
            /* @__PURE__ */ jsxs(
              "select",
              {
                name: "city",
                defaultValue: c.cities.find((x) => x.name === r?.city)?.id || "",
                required: true,
                children: [
                  /* @__PURE__ */ jsx("option", { value: "", children: "Choose city" }),
                  c.cities.map((x) => /* @__PURE__ */ jsx("option", { value: x.id, children: x.name }, x.id))
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Type",
            /* @__PURE__ */ jsxs("select", { name: "type", defaultValue: r?.type || "private", children: [
              /* @__PURE__ */ jsx("option", { children: "private" }),
              /* @__PURE__ */ jsx("option", { children: "government" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Mode",
            /* @__PURE__ */ jsxs("select", { name: "mode", defaultValue: r?.mode || "Regular", children: [
              /* @__PURE__ */ jsx("option", { children: "Regular" }),
              /* @__PURE__ */ jsx("option", { children: "Online" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Programme IDs (comma separated)",
            /* @__PURE__ */ jsx(
              "input",
              {
                required: true,
                name: "programmes",
                defaultValue: r?.courses?.map((x) => x.id).join(",") || "",
                list: "programme-ids"
              }
            ),
            /* @__PURE__ */ jsx("datalist", { id: "programme-ids", children: c.courses.map((x) => /* @__PURE__ */ jsx("option", { value: x.id, children: x.name }, x.id)) })
          ] }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Annual fee for selected programmes",
            /* @__PURE__ */ jsx(
              "input",
              {
                name: "fee",
                type: "number",
                min: "0",
                required: true,
                defaultValue: r?.courses?.[0]?.fee || ""
              }
            )
          ] })
        ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsxs("label", { children: [
            "Subject",
            /* @__PURE__ */ jsxs("select", { name: "category", defaultValue: r?.category || "", required: true, children: [
              /* @__PURE__ */ jsx("option", { value: "", children: "Choose subject" }),
              c.categories.map((x) => /* @__PURE__ */ jsx("option", { value: x.id, children: x.name }, x.id))
            ] })
          ] }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Level",
            /* @__PURE__ */ jsx("select", { name: "level", defaultValue: r?.level || "UG", children: [
              "UG",
              "PG",
              "Diploma",
              "Doctorate",
              "Certificate",
              "Integrated"
            ].map((x) => /* @__PURE__ */ jsx("option", { children: x }, x)) })
          ] }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Duration (years)",
            /* @__PURE__ */ jsx(
              "input",
              {
                name: "duration",
                type: "number",
                min: ".25",
                max: "10",
                step: ".25",
                required: true,
                defaultValue: r?.duration || 3
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Eligibility",
            /* @__PURE__ */ jsx("input", { name: "eligibility", defaultValue: r?.eligibility || "" })
          ] }),
          /* @__PURE__ */ jsxs("label", { children: [
            "Entrance exam",
            /* @__PURE__ */ jsx("input", { name: "exam", defaultValue: r?.exam || "" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("label", { children: [
          "Description",
          /* @__PURE__ */ jsx(
            "textarea",
            {
              name: "description",
              defaultValue: r?.description || "",
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsx(Btn, { disabled: f.busy, children: "Save record" }),
        /* @__PURE__ */ jsx(FormMessage, { state: f }),
        /* @__PURE__ */ jsx(Link, { to: "/admin/" + kind, children: "Cancel" })
      ]
    }
  );
}
const mapping = {
  home: Home,
  institute: Campus,
  destination: Destination,
  directory: Directory,
  cities: Cities,
  listing: Listing,
  city: Listing,
  college: CollegeProfile,
  courses: Courses,
  category: Courses,
  course: CourseDetail,
  compare: Compare,
  exams: Exams,
  exam: Exams,
  blogs: Blogs,
  article: Blogs,
  videos: Videos,
  video: Videos,
  learning: Learning,
  "learning-detail": Learning,
  lesson: Learning,
  scholarships: Scholarships,
  scholarship: Scholarships,
  "scholarship-apply": Scholarships,
  apply: Apply,
  lookup: Lookup,
  login: Auth,
  register: Auth,
  advisor: Advisor,
  portal: Portal,
  admin: Admin,
  about: Info,
  help: Info,
  contact: Info,
  report: Info,
  forgot: Info,
  policy: Info,
  sitemap: Info
};
function Content() {
  const { catalog } = useData(), loc = useLocation(), route = catalog ? resolveRoute(loc.pathname, catalog) : null;
  useEffect(() => {
    if (!route) return;
    document.title = route.title + " | " + brand;
    document.querySelector('meta[name="description"]')?.setAttribute("content", route.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", location.origin + loc.pathname);
    window.scrollTo(0, 0);
  }, [loc.pathname, route?.title]);
  if (!catalog)
    return /* @__PURE__ */ jsx("main", { className: "loading", children: /* @__PURE__ */ jsx("h1", { children: "Loading Chagan's Education…" }) });
  const Page = mapping[route.kind];
  return /* @__PURE__ */ jsx(Layout, { children: Page ? /* @__PURE__ */ jsx(Page, { route }, route.path) : /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Intro,
      {
        title: "Page not found",
        description: "The page you are looking for is not available."
      }
    ),
    /* @__PURE__ */ jsx("section", { className: "wrap section", children: /* @__PURE__ */ jsx(Btn, { to: "/", children: "Back to home →" }) })
  ] }) });
}
function App({ initial }) {
  return /* @__PURE__ */ jsx(DataProvider, { initial, children: /* @__PURE__ */ jsx(Content, {}) });
}
function render(url, initial) {
  return renderToString(
    /* @__PURE__ */ jsx(StaticRouter, { location: url, children: /* @__PURE__ */ jsx(App, { initial }) })
  );
}
export {
  adminPages,
  allPublicPaths,
  portalPages,
  render,
  resolveRoute
};
