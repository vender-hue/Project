import Link from "next/link";

export default function NotFound() {
    return (
        <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
            <div className="animate-fade-in space-y-6">
                <h1 className="font-display text-9xl font-extrabold text-neutral-100">404</h1>
                <h2 className="font-display text-3xl font-bold text-neutral-900">ไม่พบหน้าที่คุณต้องการ</h2>
                <p className="mx-auto max-w-sm text-neutral-500">
                    ขออภัย เราไม่พบหน้าที่คุณกำลังค้นหา อาจถูกลบ เปลี่ยนชื่อ หรือไม่มีอยู่ตั้งแต่แรก
                </p>
                <div className="pt-4">
                    <Link
                        href="/"
                        className="btn-shine inline-flex items-center gap-2 rounded-full bg-neutral-900 px-8 py-3.5 text-sm font-semibold text-white shadow-xl shadow-neutral-900/20 transition-all hover:bg-neutral-800"
                    >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                        </svg>
                        กลับสู่หน้าหลัก
                    </Link>
                </div>
            </div>
        </div>
    );
}
