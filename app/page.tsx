import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="mx-auto flex min-h-screen max-w-6xl items-center px-6 py-12">
        <div className="grid w-full items-center gap-12 md:grid-cols-2">

          {/* Content */}
          <section>
            <div className="mb-5 inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
              🛍️ Product Finder
            </div>

            <h1 className="text-4xl font-extrabold leading-tight text-slate-900 md:text-6xl">
              ค้นหาสินค้า
              <span className="block text-indigo-600">
                ได้ง่ายและรวดเร็ว
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              เว็บไซต์สำหรับค้นหา กรอง และเรียงลำดับสินค้า
              พร้อมระบบแบ่งหน้า โดยสามารถบันทึกตัวกรองไว้ใน
              Query String ของ URL ได้
            </p>

            {/* Button */}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1 hover:bg-indigo-700"
              >
                ดูรายการสินค้า →
              </Link>

              <a
                href="#features"
                className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                ดูรายละเอียด
              </a>
            </div>
          </section>

          {/* Preview Card */}
          <section className="relative">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-200">

              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Product Finder
                  </p>

                  <h2 className="text-2xl font-bold text-slate-900">
                    สินค้าแนะนำ
                  </h2>
                </div>

                <div className="rounded-xl bg-indigo-100 px-3 py-2 text-xl">
                  🛒
                </div>
              </div>

              {/* Product Preview */}
              <div className="space-y-3">

                <div className="rounded-2xl border border-slate-200 p-4 transition hover:border-indigo-300 hover:bg-indigo-50">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase text-indigo-600">
                        Office
                      </p>

                      <h3 className="mt-1 font-bold text-slate-800">
                        Standing Desk
                      </h3>
                    </div>

                    <p className="font-bold text-indigo-600">
                      12,900 ฿
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 p-4 transition hover:border-indigo-300 hover:bg-indigo-50">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase text-indigo-600">
                        Tech
                      </p>

                      <h3 className="mt-1 font-bold text-slate-800">
                        Mechanical Keyboard
                      </h3>
                    </div>

                    <p className="font-bold text-indigo-600">
                      3,490 ฿
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 p-4 transition hover:border-indigo-300 hover:bg-indigo-50">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase text-indigo-600">
                        Lifestyle
                      </p>

                      <h3 className="mt-1 font-bold text-slate-800">
                        Travel Tumbler
                      </h3>
                    </div>

                    <p className="font-bold text-indigo-600">
                      790 ฿
                    </p>
                  </div>
                </div>

              </div>

              {/* Bottom */}
              <Link
                href="/products"
                className="mt-5 block rounded-xl bg-slate-900 py-3 text-center font-semibold text-white transition hover:bg-indigo-700"
              >
                ดูสินค้าทั้งหมด
              </Link>
            </div>
          </section>

        </div>
      </div>

      {/* Features */}
      <section
        id="features"
        className="border-t border-slate-200 bg-white px-6 py-16"
      >
        <div className="mx-auto max-w-6xl">

          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-900">
              ฟีเจอร์ของ Product Finder
            </h2>

            <p className="mt-3 text-slate-500">
              ระบบค้นหาและจัดการรายการสินค้า
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">

            <div className="rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="text-3xl">🔎</div>

              <h3 className="mt-4 text-xl font-bold">
                ค้นหาสินค้า
              </h3>

              <p className="mt-2 text-slate-600">
                ค้นหาสินค้าจากชื่อสินค้าได้อย่างรวดเร็ว
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="text-3xl">🏷️</div>

              <h3 className="mt-4 text-xl font-bold">
                กรองและเรียงข้อมูล
              </h3>

              <p className="mt-2 text-slate-600">
                กรองตามหมวดหมู่และช่วงราคา
                พร้อมเรียงราคาหรือชื่อสินค้า
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="text-3xl">🔗</div>

              <h3 className="mt-4 text-xl font-bold">
                URL Query String
              </h3>

              <p className="mt-2 text-slate-600">
                ตัวกรองถูกเก็บไว้ใน URL
                ทำให้สามารถแชร์และรีเฟรชหน้าได้
              </p>
            </div>

          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <Link
              href="/products"
              className="inline-block rounded-xl bg-indigo-600 px-8 py-3 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1 hover:bg-indigo-700"
            >
              เริ่มค้นหาสินค้า →
            </Link>
          </div>

        </div>
      </section>
    </main>
  );
}