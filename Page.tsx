<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>قائمة الأجهزة الطبية 🏥</title>
  <style>
    body {
      font-family: "Tajawal", sans-serif;
      background-color: #f8f9fa;
      color: #222;
      text-align: right;
      direction: rtl;
      margin: 0;
      padding: 20px;
    }

    h1 {
      text-align: center;
      color: #2c3e50;
    }

    .device-list {
      max-width: 800px;
      margin: 30px auto;
      display: grid;
      gap: 20px;
    }

    .device {
      background: white;
      padding: 20px;
      border-radius: 12px;
      border: 1px solid #ddd;
      box-shadow: 0 2px 5px rgba(0,0,0,0.05);
      transition: all 0.2s ease-in-out;
    }

    .device:hover {
      transform: scale(1.01);
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    }

    .device h2 {
      margin: 0;
      font-size: 20px;
      color: #0077b6;
    }

    .device p {
      margin: 8px 0;
      line-height: 1.6;
    }

    footer {
      text-align: center;
      margin-top: 40px;
      color: #777;
      font-size: 14px;
    }

    .search-box {
      text-align: center;
      margin-top: 20px;
    }

    input {
      padding: 10px;
      width: 60%;
      max-width: 300px;
      border-radius: 8px;
      border: 1px solid #ccc;
      outline: none;
    }

    input:focus {
      border-color: #0077b6;
    }
  </style>
</head>
<body>

  <h1>قائمة الأجهزة الطبية 🏥</h1>

  <div class="search-box">
    <input type="text" id="search" placeholder="ابحث عن جهاز..." oninput="searchDevices()">
  </div>

  <div class="device-list" id="deviceList"></div>

  <footer>© 2025 نظام عرض الأجهزة الطبية</footer>

  <script>
    // قائمة الأجهزة
    const devices = [
      {
        id: 1,
        name: "جهاز تخطيط القلب (ECG)",
        category: "القلب والأوعية الدموية",
        description: "يُستخدم لتسجيل النشاط الكهربائي للقلب وتشخيص اضطرابات نبض القلب."
      },
      {
        id: 2,
        name: "جهاز الأشعة السينية (X-Ray)",
        category: "التصوير الطبي",
        description: "يُستخدم لتصوير العظام والصدر وأجزاء الجسم للكشف عن الكسور أو الالتهابات."
      },
      {
        id: 3,
        name: "جهاز الرنين المغناطيسي (MRI)",
        category: "التصوير الطبي المتقدم",
        description: "يعتمد على المجال المغناطيسي لتصوير الأنسجة الداخلية بدقة عالية بدون إشعاع."
      },
      {
        id: 4,
        name: "جهاز الموجات فوق الصوتية (Ultrasound)",
        category: "التصوير بالموجات الصوتية",
        description: "يُستخدم لتصوير الأعضاء الداخلية والأجنة أثناء الحمل باستخدام موجات صوتية آمنة."
      },
      {
        id: 5,
        name: "جهاز تخطيط الدماغ (EEG)",
        category: "الأعصاب",
        description: "يقيس النشاط الكهربائي للدماغ للكشف عن النوبات أو اضطرابات النوم."
      }
    ];

    // عرض الأجهزة
    function displayDevices(list) {
      const container = document.getElementById("deviceList");
      container.innerHTML = "";

      if (list.length === 0) {
        container.innerHTML = "<p>لا توجد أجهزة مطابقة لبحثك.</p>";
        return;
      }

      list.forEach(device => {
        const div = document.createElement("div");
        div.className = "device";
        div.innerHTML = `
          <h2>${device.name}</h2>
          <p><strong>الفئة:</strong> ${device.category}</p>
          <p>${device.description}</p>
        `;
        container.appendChild(div);
      });
    }

    // البحث
    function searchDevices() {
      const keyword = document.getElementById("search").value.trim().toLowerCase();
      const filtered = devices.filter(d =>
        d.name.toLowerCase().includes(keyword) ||
        d.category.toLowerCase().includes(keyword) ||
        d.description.toLowerCase().includes(keyword)
      );
      displayDevices(filtered);
    }

    // عرض الكل أول مرة
    displayDevices(devices);
  </script>
</body>
</html>
