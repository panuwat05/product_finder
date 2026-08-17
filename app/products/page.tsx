import Link from 'next/link'
import { products } from '@/data/products'
import { filterProducts } from '@/lib/filter-products'

const PAGE_SIZE = 4

type PageProps = {
  searchParams: Promise<{
    q?: string
    category?: string
    sort?: string
    minPrice?: string
    maxPrice?: string
    page?: string
  }>
}

export default async function ProductsPage({
  searchParams,
}: PageProps) {
  const params = await searchParams

  // -----------------------------
  // อ่าน Query String
  // -----------------------------

  const query = params.q ?? ''

  const category =
    params.category === 'office' ||
    params.category === 'tech' ||
    params.category === 'lifestyle'
      ? params.category
      : 'all'

  const sort =
    params.sort === 'price-asc' ||
    params.sort === 'price-desc'
      ? params.sort
      : 'name'

  // -----------------------------
  // แปลงราคาจาก Query String
  // -----------------------------

  const parsedMinPrice = Number(params.minPrice)
  const parsedMaxPrice = Number(params.maxPrice)

  const minPrice =
    params.minPrice !== undefined &&
    Number.isFinite(parsedMinPrice) &&
    parsedMinPrice >= 0
      ? parsedMinPrice
      : undefined

  const maxPrice =
    params.maxPrice !== undefined &&
    Number.isFinite(parsedMaxPrice) &&
    parsedMaxPrice >= 0
      ? parsedMaxPrice
      : undefined

  // -----------------------------
  // Filter สินค้า
  // -----------------------------

  const filtered = filterProducts(products, {
    query,
    category,
    sort,
    minPrice,
    maxPrice,
  })

  // -----------------------------
  // คำนวณจำนวนหน้า
  // -----------------------------

  const totalPages = Math.max(
    1,
    Math.ceil(filtered.length / PAGE_SIZE),
  )

  // -----------------------------
  // ตรวจสอบ Page
  // -----------------------------

  const requestedPage = Number(params.page ?? '1')

  const currentPage =
    Number.isInteger(requestedPage)
      ? Math.min(
          Math.max(requestedPage, 1),
          totalPages,
        )
      : 1

  // -----------------------------
  // ตัดสินค้าตามหน้า
  // -----------------------------

  const start = (currentPage - 1) * PAGE_SIZE

  const visibleProducts = filtered.slice(
    start,
    start + PAGE_SIZE,
  )

  // -----------------------------
  // สร้าง URL Pagination
  // -----------------------------

  function pageHref(page: number) {
    const nextParams = new URLSearchParams()

    if (query) {
      nextParams.set('q', query)
    }

    if (category !== 'all') {
      nextParams.set('category', category)
    }

    if (sort !== 'name') {
      nextParams.set('sort', sort)
    }

    if (minPrice !== undefined) {
      nextParams.set('minPrice', String(minPrice))
    }

    if (maxPrice !== undefined) {
      nextParams.set('maxPrice', String(maxPrice))
    }

    nextParams.set('page', String(page))

    return `/products?${nextParams.toString()}`
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-5 py-10">

        {/* =========================
            Back to Home
        ========================= */}

        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 font-medium text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700"
          >
            ← กลับหน้าหลัก
          </Link>
        </div>

        {/* =========================
            Header
        ========================= */}

        <header>
          <div className="inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
            🛍️ Product Finder
          </div>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
            ค้นหาสินค้า
          </h1>

          <p className="mt-2 text-slate-600">
            ค้นหา กรอง และเรียงลำดับสินค้าได้ง่าย ๆ
          </p>
        </header>

        {/* =========================
            Filter Form
        ========================= */}

        <form
          action="/products"
          method="get"
          className="mt-8 grid gap-4 rounded-2xl bg-slate-100 p-5 shadow-sm md:grid-cols-4"
        >

          {/* Search */}
          <label className="md:col-span-2">
            <span className="mb-1 block text-sm font-medium">
              คำค้นหา
            </span>

            <input
              type="search"
              name="q"
              defaultValue={query}
              placeholder="เช่น Desk"
              className="w-full rounded-lg border bg-white px-3 py-2"
            />
          </label>

          {/* Category */}
          <label>
            <span className="mb-1 block text-sm font-medium">
              หมวดหมู่
            </span>

            <select
              name="category"
              defaultValue={category}
              className="w-full rounded-lg border bg-white px-3 py-2"
            >
              <option value="all">
                ทั้งหมด
              </option>

              <option value="office">
                Office
              </option>

              <option value="tech">
                Tech
              </option>

              <option value="lifestyle">
                Lifestyle
              </option>
            </select>
          </label>

          {/* Sort */}
          <label>
            <span className="mb-1 block text-sm font-medium">
              เรียงตาม
            </span>

            <select
              name="sort"
              defaultValue={sort}
              className="w-full rounded-lg border bg-white px-3 py-2"
            >
              <option value="name">
                ชื่อ
              </option>

              <option value="price-asc">
                ราคาน้อยไปมาก
              </option>

              <option value="price-desc">
                ราคามากไปน้อย
              </option>
            </select>
          </label>

          {/* Min Price */}
          <label>
            <span className="mb-1 block text-sm font-medium">
              ราคาต่ำสุด
            </span>

            <input
              type="number"
              name="minPrice"
              min="0"
              defaultValue={minPrice ?? ''}
              placeholder="0"
              className="w-full rounded-lg border bg-white px-3 py-2"
            />
          </label>

          {/* Max Price */}
          <label>
            <span className="mb-1 block text-sm font-medium">
              ราคาสูงสุด
            </span>

            <input
              type="number"
              name="maxPrice"
              min="0"
              defaultValue={maxPrice ?? ''}
              placeholder="20000"
              className="w-full rounded-lg border bg-white px-3 py-2"
            />
          </label>

          {/* Buttons */}
          <div className="flex gap-3 md:col-span-4">

            <button
              type="submit"
              className="rounded-lg bg-indigo-700 px-5 py-2 font-medium text-white transition hover:bg-indigo-800"
            >
              🔍 ค้นหา
            </button>

            <Link
              href="/products"
              className="rounded-lg border bg-white px-5 py-2 font-medium transition hover:bg-slate-50"
            >
              ล้างตัวกรอง
            </Link>

          </div>
        </form>

        {/* =========================
            Status
        ========================= */}

        <div className="my-6 rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-3">
          <p
            role="status"
            className="text-sm font-medium text-indigo-700"
          >
            พบ {filtered.length} รายการ · หน้า {currentPage}{' '}
            จาก {totalPages}
          </p>
        </div>

        {/* =========================
            Product List
        ========================= */}

        {visibleProducts.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed bg-white p-12 text-center">
            <div className="text-5xl">
              🔍
            </div>

            <h2 className="mt-4 text-xl font-semibold">
              ไม่พบสินค้า
            </h2>

            <p className="mt-2 text-slate-600">
              ลองเปลี่ยนคำค้นหา หมวดหมู่ หรือช่วงราคา
            </p>
          </div>
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {visibleProducts.map((product) => (
              <li
                key={product.id}
                className="rounded-2xl border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg"
              >

                <p className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold uppercase text-indigo-700">
                  {product.category}
                </p>

                <h2 className="mt-4 text-lg font-bold text-slate-800">
                  {product.name}
                </h2>

                <p className="mt-4 text-2xl font-extrabold text-indigo-600">
                  {product.price.toLocaleString('th-TH')} บาท
                </p>

              </li>
            ))}

          </ul>
        )}

        {/* =========================
            Pagination
        ========================= */}

        <nav
          aria-label="Pagination"
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >

          {/* Previous */}

          {currentPage > 1 ? (
            <Link
              href={pageHref(currentPage - 1)}
              className="rounded-lg border bg-white px-4 py-2 font-medium transition hover:bg-indigo-50 hover:text-indigo-700"
            >
              ← Previous
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className="cursor-not-allowed rounded-lg border bg-slate-100 px-4 py-2 text-slate-400"
            >
              ← Previous
            </span>
          )}

          {/* Page Number */}

          {Array.from(
            { length: totalPages },
            (_, index) => index + 1,
          ).map((page) => (
            <Link
              key={page}
              href={pageHref(page)}
              aria-current={
                page === currentPage
                  ? 'page'
                  : undefined
              }
              className="rounded-lg border bg-white px-4 py-2 font-medium transition hover:bg-indigo-50 hover:text-indigo-700 aria-[current=page]:border-indigo-700 aria-[current=page]:bg-indigo-700 aria-[current=page]:text-white"
            >
              {page}
            </Link>
          ))}

          {/* Next */}

          {currentPage < totalPages ? (
            <Link
              href={pageHref(currentPage + 1)}
              className="rounded-lg border bg-white px-4 py-2 font-medium transition hover:bg-indigo-50 hover:text-indigo-700"
            >
              Next →
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className="cursor-not-allowed rounded-lg border bg-slate-100 px-4 py-2 text-slate-400"
            >
              Next →
            </span>
          )}

        </nav>

      </div>
    </main>
  )
}