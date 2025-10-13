'use client'

type Device = {
  id: number
  name: string
  category: string
  description: string
}

const devices: Device[] = [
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
]

export default function HomePage() {
  return (
    <main className="p-8 max-w-3xl mx-auto text-right">
      <h1 className="text-3xl font-bold mb-6 text-center">
        قائمة الأجهزة الطبية 🏥
      </h1>

      <div className="grid gap-4">
        {devices.map(device => (
          <div
            key={device.id}
            className="p-4 border rounded-xl shadow bg-white hover:shadow-md transition"
          >
            <h2 className="text-xl font-semibold">{device.name}</h2>
            <p className="text-gray-600">{device.category}</p>
            <p className="mt-2 text-gray-800">{device.description}</p>
          </div>
        ))}
      </div>

      <footer className="text-center text-gray-500 mt-10">
        <p>© 2025 نظام عرض الأجهزة الطبية</p>
      </footer>
    </main>
  )
}
