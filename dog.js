// 1. Mobile Navigation Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-nav-link');

mobileMenuBtn.addEventListener('click', () => {
  const isHidden = mobileMenu.classList.contains('hidden');
  mobileMenu.classList.toggle('hidden');
  mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

// 2. Campus Map Observation Data
const defaultPhotoSteak = "https://lh3.googleusercontent.com/aida/ALJJyrDbpMIn6LEdBFQbXG0zFzmErpx54KpyPUgs4_S1Ort4WUvjpELzXckmpM5I7oOMOT2wMbH9ZihaJcZHPcCVd-fGhp2pu-c5NGk3fNZrMjCk0pDGo8zfHnXmuFVulOupBf-dhNXZfYBtHcy6X_sWRBr6-14CvG9ycPF-xr4AeIfHuBUC6lcocz8Q-gsYghiNgq30mLQQ2aFRpPf6OTD3w0A3VMvfpSREg_B8I5i23iKpJ3oNZ-D2lP1RTo6nHoIm";
const defaultPhotoQiao = "https://lh3.googleusercontent.com/aida/ALJJyrCozw3qXDGhspg0lfO64f0TnQ_hGh-HvTD3jjTdEJE044Y6jirCol23YZEDnATfpvVMerRf2QmfCHUzKLpyfGFLWd48G4LnLlGfIs_wBun1WQmusE5tgOlnINZygxWoS_TRl3B3a3vxRfBrROszHsC2Qt-zl8KXyKPsu2AuwOXKkP8_c1J0nMk4soMZ2yetPnoramkPlXgE8AMuSbFHnIyzx5JH0mX17Alkbv5RlffauP9OdwMNVjFjZhCX9A";
const defaultPhotoBoth = "https://lh3.googleusercontent.com/aida/ALJJyrC2tnq9M8-EwJwxKqSLNFOFUtRSTzwMb9kHFLVgeRadudD5HVGfmtRr444PBzjJM5NSJbg41xCVmLZCXSinCjn2Qy5ouSA8euYUJZXUCo7Lwqt2mqyNbwevNhmKQjvFhr6I9aVy8D8Arf3ucI_1JbiJm6Z-Y8i37VY4vSbjycWBHxvH0_Zd66uuInuYbrbgNZBnexJhz18o1EJQq4ds3py668_Z8w9Jsi0f2m2Zw7xardQVYPHczEH3bAvGdCY";

const observationData = {
  "2026-12-06": [
    {
      id: "m1",
      dog: "steak",
      title: "浩然圖書館前廣場",
      time: "10:15",
      x: 735,
      y: 205,
      verified: true,
      weather: "晴朗微風 · 21°C",
      observer: "田野小隊",
      photo: defaultPhotoSteak,
      note: "早晨在浩然圖書館前階梯曬太陽，看著準備進館自習的同學搖尾巴。"
    },
    {
      id: "m2",
      dog: "steak",
      title: "女二舍餐廳外花圃",
      time: "12:00",
      x: 562,
      y: 200,
      verified: true,
      weather: "晴時多雲 · 23°C",
      observer: "交大觀察員",
      photo: defaultPhotoSteak,
      note: "午餐時間固定巡點，安靜趴在樹蔭下休息，完全不打擾用餐人潮。"
    },
    {
      id: "m3",
      dog: "steak",
      title: "水木書苑前階梯",
      time: "14:20",
      x: 333,
      y: 180,
      verified: true,
      weather: "晴朗微風 · 22°C",
      observer: "田野小隊",
      photo: defaultPhotoSteak,
      note: "跨過清交小徑後的第一站。牛排在書店門口蔭涼處趴臥約 25 分鐘，偶爾抬頭觀察進出書苑的學生。"
    },
    {
      id: "m4",
      dog: "qiaoqiao",
      title: "Snack 街木棧道旁",
      time: "09:10",
      x: 112,
      y: 175,
      verified: true,
      weather: "晨光微涼 · 19°C",
      observer: "清華小隊",
      photo: defaultPhotoQiao,
      note: "早八過後的寧靜時光，巧巧在樹影下伸了個大懶腰，隨後往湖畔方向移動。"
    },
    {
      id: "m5",
      dog: "qiaoqiao",
      title: "成功湖西側草坪",
      time: "15:15",
      x: 215,
      y: 268,
      verified: true,
      weather: "午後暖陽 · 22°C",
      observer: "田野小隊",
      photo: defaultPhotoBoth,
      note: "牛排與巧巧今日的會合點！兩隻校犬並肩躺在湖畔草地上享受午後陽光。"
    }
  ],
  "2026-12-05": [
    {
      id: "m6",
      dog: "steak",
      title: "清交小徑中段",
      time: "13:40",
      x: 436,
      y: 274,
      verified: false,
      weather: "多雲 · 20°C",
      observer: "路過研究生",
      photo: defaultPhotoSteak,
      note: "正不疾不徐地從交大往清大方向散步，沿途停下來嗅聞路邊落葉。"
    },
    {
      id: "m7",
      dog: "qiaoqiao",
      title: "蒙民偉樓前草地",
      time: "15:50",
      x: 165,
      y: 350,
      verified: true,
      weather: "微風 · 19°C",
      observer: "清華小隊",
      photo: defaultPhotoQiao,
      note: "社團活動時間，巧巧在草地邊緣安靜旁聽吉他社練唱。"
    }
  ],
  "2026-12-04": [
    {
      id: "m8",
      dog: "steak",
      title: "竹湖環湖步道",
      time: "11:10",
      x: 682,
      y: 342,
      verified: true,
      weather: "晴朗 · 21°C",
      observer: "交大觀察員",
      photo: defaultPhotoSteak,
      note: "沿著竹湖邊緣散步一圈，在涼亭旁小憩片刻。"
    },
    {
      id: "m9",
      dog: "qiaoqiao",
      title: "成功湖畔柳樹下",
      time: "14:05",
      x: 235,
      y: 252,
      verified: false,
      weather: "晴朗 · 22°C",
      observer: "材料系同學",
      photo: defaultPhotoQiao,
      note: "吹著湖風午睡中，睡姿非常放鬆。"
    }
  ]
};

let currentDogFilter = "both";
let currentDate = "2026-12-06";

const pathsLayer = document.getElementById("map-paths-layer");
const markersLayer = document.getElementById("map-markers-layer");
const dateSelect = document.getElementById("map-date-select");
const filterBtns = document.querySelectorAll(".map-filter-btn");

// Detail Card Elements
const detailPhoto = document.getElementById("detail-photo");
const detailVerificationBadge = document.getElementById("detail-verification-badge");
const detailVerificationText = document.getElementById("detail-verification-text");
const detailDogDot = document.getElementById("detail-dog-dot");
const detailDogName = document.getElementById("detail-dog-name");
const detailTitle = document.getElementById("detail-title");
const detailTime = document.getElementById("detail-time");
const detailNote = document.getElementById("detail-note");
const detailWeather = document.getElementById("detail-weather");
const detailObserver = document.getElementById("detail-observer");

function updateDetailCard(item) {
  detailPhoto.src = item.photo;
  detailPhoto.alt = `${item.title}的觀察紀錄照片`;
  detailTitle.textContent = item.title;
  detailTime.textContent = item.time;
  detailNote.textContent = item.note;
  detailWeather.textContent = item.weather;
  detailObserver.textContent = `紀錄者：${item.observer}`;

  if (item.dog === "steak") {
    detailDogDot.className = "w-2.5 h-2.5 rounded-full bg-steak-terracotta";
    detailDogName.className = "font-label text-label-sm text-light-secondary font-semibold";
    detailDogName.textContent = "牛排 Steak";
  } else if (item.dog === "qiaoqiao") {
    detailDogDot.className = "w-2.5 h-2.5 rounded-full bg-qiao-blue";
    detailDogName.className = "font-label text-label-sm text-light-tertiary font-semibold";
    detailDogName.textContent = "巧巧 Qiao Qiao";
  } else {
    detailDogDot.className = "w-2.5 h-2.5 rounded-full bg-light-primary";
    detailDogName.className = "font-label text-label-sm text-light-primary font-semibold";
    detailDogName.textContent = "牛排 & 巧巧";
  }

  if (item.verified) {
    detailVerificationBadge.className = "absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm shadow-sm";
    detailVerificationText.textContent = "實地驗證觀察";
  } else {
    detailVerificationBadge.className = "absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm shadow-sm";
    detailVerificationText.textContent = "社群目擊回報";
  }
}

function renderMap() {
  pathsLayer.innerHTML = "";
  markersLayer.innerHTML = "";

  const allItems = observationData[currentDate] || [];
  const filteredItems = allItems.filter(item => {
    if (currentDogFilter === "both") return true;
    return item.dog === currentDogFilter || item.dog === "both";
  });

  // Draw connecting paths per dog
  ["steak", "qiaoqiao"].forEach(dogKey => {
    if (currentDogFilter !== "both" && currentDogFilter !== dogKey) return;
    const dogPoints = allItems.filter(i => i.dog === dogKey || i.dog === "both");
    if (dogPoints.length > 1) {
      const d = dogPoints.map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x} ${pt.y}`).join(" ");
      const pathEl = document.createElementNS("http://www.w3.org/2000/svg", "path");
      pathEl.setAttribute("d", d);
      pathEl.setAttribute("fill", "none");
      pathEl.setAttribute("stroke", dogKey === "steak" ? "#5C7C8A" : "#C86D44");
      pathEl.setAttribute("stroke-width", "3.5");
      pathEl.setAttribute("stroke-linecap", "round");
      pathEl.setAttribute("stroke-linejoin", "round");
      pathEl.setAttribute("stroke-dasharray", "6 6");
      pathEl.setAttribute("opacity", "0.85");
      pathsLayer.appendChild(pathEl);
    }
  });

  // Draw markers
  filteredItems.forEach((item, index) => {
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.setAttribute("class", "map-marker-group");
    g.setAttribute("transform", `translate(${item.x}, ${item.y})`);
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "button");
    g.setAttribute("aria-label", `${item.title}，${item.time}`);

    const color = item.dog === "steak" ? "#5C7C8A" : (item.dog === "qiaoqiao" ? "#C86D44" : "#193323");

    const halo = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    halo.setAttribute("r", "16");
    halo.setAttribute("fill", color);
    halo.setAttribute("opacity", "0.18");
    g.appendChild(halo);

    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("r", "10");
    circle.setAttribute("fill", item.verified ? color : "#FFFFFF");
    circle.setAttribute("stroke", item.verified ? "#FFFFFF" : color);
    circle.setAttribute("stroke-width", "2.5");
    if (!item.verified) {
      circle.setAttribute("stroke-dasharray", "3 2");
    }
    g.appendChild(circle);

    const labelBg = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    const labelWidth = item.title.length * 12 + 16;
    labelBg.setAttribute("x", -labelWidth / 2);
    labelBg.setAttribute("y", 14);
    labelBg.setAttribute("width", labelWidth);
    labelBg.setAttribute("height", 20);
    labelBg.setAttribute("rx", 10);
    labelBg.setAttribute("fill", "#FFFFFF");
    labelBg.setAttribute("stroke", "#C2C8C1");
    labelBg.setAttribute("stroke-width", "1");
    g.appendChild(labelBg);

    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("y", 28);
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("fill", "#1C1C18");
    text.setAttribute("font-size", "11");
    text.setAttribute("font-weight", "600");
    text.textContent = item.title;
    g.appendChild(text);

    g.addEventListener("click", () => updateDetailCard(item));
    g.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        updateDetailCard(item);
      }
    });

    markersLayer.appendChild(g);

    if (index === 0) {
      updateDetailCard(item);
    }
  });
}

// Filter button events
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    currentDogFilter = btn.dataset.dogFilter;
    filterBtns.forEach(b => {
      const active = b === btn;
      b.setAttribute("aria-pressed", String(active));
      if (active) {
        b.classList.add("bg-light-primary", "text-light-on-primary");
        b.classList.remove("text-light-on-surface", "hover:bg-light-surface-container-high");
      } else {
        b.classList.remove("bg-light-primary", "text-light-on-primary");
        b.classList.add("text-light-on-surface", "hover:bg-light-surface-container-high");
      }
    });
    renderMap();
  });
});

// Date change event
dateSelect.addEventListener("change", (e) => {
  currentDate = e.target.value;
  renderMap();
});

// 3. Sighting Report Form Submission (使用 Web3Forms 穩定接收)
const WEB3FORMS_ACCESS_KEY = "fc72ad93-d4f6-4131-8031-3b32fb1cdd80"; // ◄ 換成你信箱收到的 Access Key
const IMGBB_API_KEY = "57a6bb7a2dc6d9de30d24fc31a4b7fae";               // ◄ 換成你的 ImgBB API Key

const sightingForm = document.getElementById("sighting-form");
const reportFeedback = document.getElementById("report-feedback");
const reportDatetimeInput = document.getElementById("report-datetime");
const reportPhotoInput = document.getElementById("report-photo");
const reportPhotoPreview = document.getElementById("report-photo-preview");

// 自動將「目擊日期與時間」預設為當下時間
function setDefaultDatetime() {
  if (!reportDatetimeInput) return;
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  reportDatetimeInput.value = now.toISOString().slice(0, 16);
}
setDefaultDatetime();

// 選擇照片時，即時顯示小縮圖預覽
if (reportPhotoInput && reportPhotoPreview) {
  reportPhotoInput.addEventListener("change", () => {
    const file = reportPhotoInput.files && reportPhotoInput.files[0];
    if (file) {
      reportPhotoPreview.src = URL.createObjectURL(file);
      reportPhotoPreview.classList.remove("hidden");
    } else {
      reportPhotoPreview.src = "";
      reportPhotoPreview.classList.add("hidden");
    }
  });
}

// 輔助函式：自動壓縮手機大尺寸照片並上傳至 ImgBB 免費圖床，回傳永久圖片網址
async function uploadPhotoToImgBB(file) {
  // 先用 Canvas 等比例縮小至最長邊 1200px，避免手機原圖太大上傳太久
  const compressedBlob = await new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;
        const maxSide = 1200;
        if (width > maxSide || height > maxSide) {
          if (width > height) {
            height = Math.round((height * maxSide) / width);
            width = maxSide;
          } else {
            width = Math.round((width * maxSide) / height);
            height = maxSide;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob((blob) => resolve(blob), "image/jpeg", 0.85);
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  });

  const imgFormData = new FormData();
  imgFormData.append("image", compressedBlob, "sighting.jpg");

  const res = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
    method: "POST",
    body: imgFormData
  });
  const data = await res.json();
  if (!data.success) {
    throw new Error("圖片上傳失敗：" + (data.error?.message || "未知錯誤"));
  }
  return data.data.url; // 回傳可直接開啟的圖片網址
}

sightingForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const submitBtn = sightingForm.querySelector('button[type="submit"]');
  const originalBtnHTML = submitBtn ? submitBtn.innerHTML : "";
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "傳送紀錄與照片中...";
  }

  const dogVal = document.getElementById("report-dog").value;
  const [locName, xStr, yStr] = document.getElementById("report-location").value.split("|");
  const rawDatetime = reportDatetimeInput.value;
  const formattedDatetime = rawDatetime.replace("T", " ").replace(/-/g, ".");
  const observerVal = document.getElementById("report-observer").value.trim() || "熱心同學";
  const noteVal = document.getElementById("report-note").value.trim();

  const dogNameMap = {
    steak: "牛排 Steak",
    qiaoqiao: "巧巧 Qhiao",
    both: "牛排與巧巧一起出現"
  };

  try {
    // 1. 若有選擇照片，先上傳到 ImgBB 取得圖片網址（不走 Web3Forms 付費附件通道）
    let uploadedPhotoUrl = "";
    if (reportPhotoInput && reportPhotoInput.files && reportPhotoInput.files[0]) {
      uploadedPhotoUrl = await uploadPhotoToImgBB(reportPhotoInput.files[0]);
    }

    // 2. 將文字與圖片網址透過 JSON 寄給 Web3Forms
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `【校犬目擊回報】${dogNameMap[dogVal] || dogVal} · ${locName} (${formattedDatetime})`,
        from_name: "交清最萌情侶觀察記",
        目擊對象: dogNameMap[dogVal] || dogVal,
        目擊地點: locName,
        目擊日期與時間: formattedDatetime,
        回報者暱稱: observerVal,
        現場觀察筆記: noteVal,
        目擊照片網址: uploadedPhotoUrl || "未附上照片"
      })
    });

    const result = await response.json();
    if (!result.success) {
      throw new Error(result.message || "表單傳送失敗");
    }

    // 3. 同步暫時更新到網頁地圖上
    const photoMap = {
      steak: defaultPhotoSteak,
      qiaoqiao: defaultPhotoQiao,
      both: defaultPhotoBoth
    };

    const newEntry = {
      id: "user-" + Date.now(),
      dog: dogVal,
      title: locName,
      time: formattedDatetime,
      x: Number(xStr) + (Math.floor(Math.random() * 16) - 8),
      y: Number(yStr) + (Math.floor(Math.random() * 16) - 8),
      verified: false,
      weather: "即時社群回報",
      observer: observerVal,
      photo: uploadedPhotoUrl || photoMap[dogVal],
      note: noteVal
    };

    observationData["2026-12-06"].push(newEntry);

    currentDate = "2026-12-06";
    dateSelect.value = "2026-12-06";
    renderMap();
    updateDetailCard(newEntry);

    reportFeedback.classList.remove("hidden");
    sightingForm.reset();
    setDefaultDatetime();
    if (reportPhotoPreview) {
      reportPhotoPreview.src = "";
      reportPhotoPreview.classList.add("hidden");
    }

    setTimeout(() => {
      document.getElementById("map").scrollIntoView({ behavior: "smooth" });
    }, 400);
  } catch (error) {
    console.error("傳送失敗：", error);
    alert("傳送失敗：" + error.message);
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHTML;
    }
  }
});

// Initial render
renderMap();


// 4. Hero Documentary Photo Auto-Slideshow
const heroSlides = [
  {
    src: "IMG_8353.jpg",
    alt: "要去清大體育館的路上遇到在路邊睡得很香的巧巧",
    caption: "要去清大體育館的路上遇到在路邊睡得很香的巧巧",
    date: "2026.02.28 · HTHU"
  },
  {
    src: "IMG_8352.jpg",
    alt: "在小吃部遇到正在巡邏的牛排，好可愛",
    caption: "在小吃部遇到正在巡邏的牛排，好可愛",
    date: "2026.09.08 · NTHU"
  },
  {
    src: "img_11301.jpg",
    alt: "牛排跟巧巧聞起來是什麼味道",
    caption: "lunarian_2_81 — 牛排跟巧巧聞起來是什麼味道🥺",
    date: "2026.11.30 · NTHU"
  },
  {
    src: "img_250203.jpg",
    alt: "來清大三年了朋友圈變了、感情散了、畢業了，牛排跟巧巧卻還是這樣如膠似漆",
    caption: "lin_7.12 — 牛排跟巧巧卻還是這樣如膠似漆，真羨慕啊！！",
    date: "2025.02.03 · NTHU"
  },
  {
    src: "img_0519.jpg",
    alt: "這個小可愛在小吃部旁邊鑿了一個洞",
    caption: "1_miso.o — 這個小可愛在小吃部旁邊鑿了一個洞",
    date: "2026.05.19 · NTHU"
  },
  {
    src: "img_1017.jpg",
    alt: "第一次捕捉到牛排和除了巧巧以外的其他狗互動",
    caption: "cbz3123 — 第一次捕捉到牛排和除了巧巧以外的其他狗互動",
    date: "2026.10.17 · NTHU"
  },
];

let currentSlideIndex = 0;
let slideInterval = null;

const heroCarousel = document.getElementById("hero-carousel");
const heroSlideImg = document.getElementById("hero-slide-img");
const heroSlideCaption = document.getElementById("hero-slide-caption");
const heroSlideDate = document.getElementById("hero-slide-date");
const heroDotsContainer = document.getElementById("hero-dots");
const heroPrevBtn = document.getElementById("hero-prev-btn");
const heroNextBtn = document.getElementById("hero-next-btn");

function renderHeroDots() {
  heroDotsContainer.innerHTML = "";
  heroSlides.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `切換至第 ${idx + 1} 張相片`);
    dot.className = idx === currentSlideIndex
      ? "w-5 h-1.5 rounded-full bg-white transition-all duration-300"
      : "w-1.5 h-1.5 rounded-full bg-white/60 hover:bg-white/90 transition-all duration-300";
    dot.addEventListener("click", () => {
      goToSlide(idx);
      resetSlideTimer();
    });
    heroDotsContainer.appendChild(dot);
  });
}

function goToSlide(index) {
  currentSlideIndex = (index + heroSlides.length) % heroSlides.length;
  const slide = heroSlides[currentSlideIndex];

  // 直接切換圖片與文字，不做透明淡出以免閃爍
  heroSlideImg.src = slide.src;
  heroSlideImg.alt = slide.alt;
  heroSlideCaption.textContent = slide.caption;
  heroSlideDate.textContent = slide.date;

  renderHeroDots();
}

function startSlideTimer() {
  // 每次啟動前，先強制清除任何殘留的舊計時器，避免兩個鬧鐘同時倒數！
  clearInterval(slideInterval);
  slideInterval = setInterval(() => {
    goToSlide(currentSlideIndex + 1);
  }, 4000); // 4000 毫秒 = 4 秒（想改秒數改這個數字即可，例如 5000 = 5 秒）
}

function resetSlideTimer() {
  startSlideTimer(); // 因為 startSlideTimer 內部已經有 clearInterval 了，直接呼叫即可
}

heroPrevBtn.addEventListener("click", () => {
  goToSlide(currentSlideIndex - 1);
  resetSlideTimer();
});

heroNextBtn.addEventListener("click", () => {
  goToSlide(currentSlideIndex + 1);
  resetSlideTimer();
});

// 滑鼠停在照片上時暫停自動播放，移開後繼續
heroCarousel.addEventListener("mouseenter", () => clearInterval(slideInterval));
heroCarousel.addEventListener("mouseleave", () => startSlideTimer());

// 預先載入所有輪播圖片，確保第一輪切換也零延遲
heroSlides.forEach((slide) => {
  const preloadImg = new Image();
  preloadImg.src = slide.src;
});

// 啟動輪播
renderHeroDots();
startSlideTimer();

// 5. Observation Archive Card Mini-Carousels
document.querySelectorAll(".archive-carousel").forEach((carousel) => {
  const photos = carousel.dataset.photos
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const imgEl = carousel.querySelector(".archive-slide-img");
  const prevBtn = carousel.querySelector(".archive-prev-btn");
  const nextBtn = carousel.querySelector(".archive-next-btn");
  const dotsContainer = carousel.querySelector(".archive-dots");

  // 若只有 1 張照片，隱藏切換按鈕與圓點
  if (photos.length <= 1) {
    prevBtn.classList.add("hidden");
    nextBtn.classList.add("hidden");
    dotsContainer.classList.add("hidden");
    return;
  }

  let idx = 0;
  let timer = null;

  function renderDots() {
    dotsContainer.innerHTML = "";
    photos.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `切換至第 ${i + 1} 張相片`);
      dot.className = i === idx
        ? "w-4 h-1.5 rounded-full bg-white transition-all duration-300"
        : "w-1.5 h-1.5 rounded-full bg-white/60 hover:bg-white/90 transition-all duration-300";
      dot.addEventListener("click", () => {
        showSlide(i);
        resetTimer();
      });
      dotsContainer.appendChild(dot);
    });
  }

  function showSlide(newIdx) {
    idx = (newIdx + photos.length) % photos.length;
    // 直接切換圖片，不做透明淡出以免閃爍
    imgEl.src = photos[idx];
    renderDots();
  }

  function startTimer() {
    timer = setInterval(() => showSlide(idx + 1), 3500);
  }

  function resetTimer() {
    clearInterval(timer);
    startTimer();
  }

  prevBtn.addEventListener("click", () => {
    showSlide(idx - 1);
    resetTimer();
  });

  nextBtn.addEventListener("click", () => {
    showSlide(idx + 1);
    resetTimer();
  });

  carousel.addEventListener("mouseenter", () => clearInterval(timer));
  carousel.addEventListener("mouseleave", () => startTimer());

  renderDots();
  startTimer();
});
