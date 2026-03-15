"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useProducts } from "@/context/ProductContext";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { useWishlist } from "@/context/WishlistContext";
import { useRecentlyViewed } from "@/context/RecentlyViewedContext";
import ProductGrid from "@/components/ProductGrid";
import SizeGuideModal from "@/components/SizeGuideModal";
import ReviewModal from "@/components/ReviewModal";

const sizes = ["XS", "S", "M", "L", "XL"];

interface Review {
    id: string;
    name: string;
    date: string;
    title: string;
    text: string;
    rating: number;
}

const defaultReviews: Review[] = [
    { id: "1", name: "คุณวิภา", date: "2 วันที่แล้ว", title: "สวยตรงปก เนื้อผ้าดีมาก", text: "ประทับใจมากค่ะ สินค้าตรงตามรูปทุกอย่าง เนื้อผ้าใส่สบายเกินราคา จัดส่งก็ไวมาก เดี๋ยวจะสั่งสีอื่นเพิ่มแน่นอนค่ะ", rating: 5 },
    { id: "2", name: "Pornchai T.", date: "1 สัปดาห์ที่แล้ว", title: "ใส่พอดีเป๊ะ โคตรเท่", text: "ไซส์ M พอดีตัวมากครับ ซักแล้วสีไม่ตก ไม่ย้วย ถือว่าคุ้มค่ากับราคาเลย", rating: 5 }
];

export default function ProductDetailPage() {
    const params = useParams();
    const { getProduct, products } = useProducts();
    const { addItem } = useCart();
    const { showToast } = useToast();
    const { isInWishlist, toggleItem } = useWishlist();
    const { items: recentItems, addRecentlyViewed } = useRecentlyViewed();
    const [selectedSize, setSelectedSize] = useState("M");
    const [imageLoaded, setImageLoaded] = useState(false);
    const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
    const [reviewModalOpen, setReviewModalOpen] = useState(false);
    const [reviews, setReviews] = useState<Review[]>([]);

    const product = getProduct(Number(params.id));

    React.useEffect(() => {
        if (product) {
            addRecentlyViewed(product);

            // Load reviews for this product
            const savedReviews = localStorage.getItem(`velura_reviews_${product.id}`);
            if (savedReviews) {
                setReviews(JSON.parse(savedReviews));
            } else {
                setReviews(defaultReviews);
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [product?.id]);

    const handleAddReview = (rating: number, title: string, text: string) => {
        if (!product) return;

        const newReview: Review = {
            id: Date.now().toString(),
            name: "คุณ (ผู้ใช้งานปัจจุบัน)",
            date: "เพิ่งตอนนี้",
            title,
            text,
            rating,
        };

        const updatedReviews = [newReview, ...reviews];
        setReviews(updatedReviews);
        localStorage.setItem(`velura_reviews_${product.id}`, JSON.stringify(updatedReviews));
    };

    if (!product) {
        return (
            <div className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-4">
                <div className="text-center">
                    <h1 className="font-display text-2xl font-bold text-neutral-900">ไม่พบสินค้า</h1>
                    <p className="mt-2 text-neutral-500">สินค้านี้ไม่มีอยู่หรือถูกลบไปแล้ว</p>
                    <Link href="/shop" className="mt-6 inline-flex rounded-full bg-neutral-900 px-6 py-3 text-sm font-semibold text-white hover:bg-neutral-800">
                        กลับไปหน้าสินค้า
                    </Link>
                </div>
            </div>
        );
    }

    const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

    const handleAddToCart = () => {
        addItem(product, selectedSize);
        showToast(`เพิ่ม ${product.name} (${selectedSize}) ลงตะกร้าแล้ว`);
    };

    return (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav className="mb-8 flex items-center gap-2 text-sm text-neutral-400">
                <Link href="/" className="hover:text-neutral-600">หน้าแรก</Link>
                <span>/</span>
                <Link href="/shop" className="hover:text-neutral-600">สินค้า</Link>
                <span>/</span>
                <span className="text-neutral-700">{product.name}</span>
            </nav>

            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
                {/* Image */}
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-neutral-100">
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className={`object-cover transition-opacity duration-500 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
                        onLoad={() => setImageLoaded(true)}
                    />
                </div>

                {/* Details */}
                <div className="flex flex-col justify-center">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-500">
                        {product.category}
                    </p>
                    <div className="mt-2 flex items-start justify-between gap-4">
                        <h1 className="font-display text-3xl font-bold text-neutral-900 sm:text-4xl">
                            {product.name}
                        </h1>
                        <button
                            onClick={() => {
                                toggleItem(product);
                                showToast(isInWishlist(product.id) ? "นำออกจากรายการโปรดแล้ว" : "เพิ่มลงรายการโปรดแล้ว 💖");
                            }}
                            className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-neutral-200 text-neutral-400 transition-all hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500"
                        >
                            <svg className="h-6 w-6" fill={isInWishlist(product.id) ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={isInWishlist(product.id) ? 0 : 1.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                            </svg>
                        </button>
                    </div>
                    <div className="mt-4 flex items-center gap-4">
                        <p className="text-2xl font-semibold text-neutral-900">
                            ฿{product.price.toLocaleString("th-TH", { minimumFractionDigits: 2 })}
                        </p>
                        <div className="flex items-center gap-1 text-sm text-amber-400">
                            <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                            <span className="ml-1 text-neutral-500">({reviews.length} รีวิว)</span>
                        </div>
                    </div>
                    <p className="mt-6 leading-relaxed text-neutral-600">
                        {product.description}
                    </p>

                    {/* Size Selector */}
                    <div className="mt-8">
                        <div className="mb-3 flex items-center justify-between">
                            <p className="text-sm font-medium text-neutral-700">
                                ไซส์: <span className="font-semibold">{selectedSize}</span>
                            </p>
                            <button
                                onClick={() => setSizeGuideOpen(true)}
                                className="text-xs font-medium text-brand-600 underline underline-offset-4 hover:text-brand-700"
                            >
                                คู่มือไซส์
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {sizes.map((size) => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`flex h-12 w-12 items-center justify-center rounded-lg border text-sm font-medium transition-all ${selectedSize === size
                                        ? "border-neutral-900 bg-neutral-900 text-white"
                                        : "border-neutral-200 text-neutral-700 hover:border-neutral-400"
                                        }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Add to Cart */}
                    <button
                        onClick={handleAddToCart}
                        className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-neutral-900 py-4 text-sm font-semibold text-white transition-all hover:bg-neutral-800 hover:shadow-lg active:scale-[0.98]"
                    >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                            />
                        </svg>
                        เพิ่มลงตะกร้า
                    </button>

                    {/* Features */}
                    <div className="mt-8 grid grid-cols-2 gap-4">
                        {[
                            { icon: "🚚", text: "ส่งฟรีเมื่อซื้อครบ ฿5,000" },
                            { icon: "↩️", text: "เปลี่ยน/คืนภายใน 30 วัน" },
                            { icon: "🌿", text: "วัสดุที่ยั่งยืน" },
                            { icon: "✨", text: "คุณภาพพรีเมียม" },
                        ].map((f) => (
                            <div key={f.text} className="flex items-center gap-2 text-sm text-neutral-500">
                                <span>{f.icon}</span>
                                {f.text}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Reviews Section */}
            <section className="mt-24 border-t border-neutral-100 pt-16">
                <div className="mb-10 flex items-end justify-between">
                    <div>
                        <h2 className="font-display text-2xl font-bold text-neutral-900">รีวิวจากลูกค้า</h2>
                        <div className="mt-2 flex items-center gap-2">
                            <span className="text-3xl font-bold text-neutral-900">
                                {reviews.length > 0 ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1) : "0.0"}
                            </span>
                            <div className="flex text-amber-400">★★★★★</div>
                            <span className="text-sm text-neutral-500">จาก {reviews.length} รีวิว</span>
                        </div>
                    </div>
                    <button
                        onClick={() => setReviewModalOpen(true)}
                        className="btn-shine hidden rounded-full border border-neutral-900 px-6 py-2.5 text-sm font-semibold text-neutral-900 hover:bg-neutral-900 hover:text-white sm:block transition-all"
                    >
                        เขียนรีวิว
                    </button>
                </div>

                <div className="grid gap-8 sm:grid-cols-2">
                    {reviews.length > 0 ? reviews.map((review) => (
                        <div key={review.id} className="rounded-2xl bg-neutral-50 p-6 animate-fade-in">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-1 text-amber-400 text-sm">
                                    {Array.from({ length: review.rating }).map((_, j) => (
                                        <span key={j}>★</span>
                                    ))}
                                    {Array.from({ length: 5 - review.rating }).map((_, j) => (
                                        <span key={`empty-${j}`} className="text-neutral-200">★</span>
                                    ))}
                                </div>
                                <span className="text-xs text-neutral-400">{review.date}</span>
                            </div>
                            <h4 className="mt-3 font-semibold text-neutral-900">{review.title}</h4>
                            <p className="mt-2 text-sm leading-relaxed text-neutral-600">{review.text}</p>
                            <div className="mt-4 flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-200 text-xs font-bold text-neutral-500">
                                    {review.name.charAt(0)}
                                </div>
                                <span className="text-xs font-medium text-neutral-900">{review.name}</span>
                                <span className="text-[10px] text-brand-600 font-semibold bg-brand-50 px-2 py-0.5 rounded-full ml-auto">Verified Buyer</span>
                            </div>
                        </div>
                    )) : (
                        <div className="col-span-2 py-12 text-center text-neutral-500">
                            ยังไม่มีรีวิวสำหรับสินค้านี้ เป็นคนแรกที่รีวิวสิ!
                        </div>
                    )}
                </div>
                <div className="mt-8 text-center sm:hidden">
                    <button
                        onClick={() => setReviewModalOpen(true)}
                        className="w-full rounded-full border border-neutral-900 px-6 py-3 text-sm font-semibold text-neutral-900 hover:bg-neutral-900 hover:text-white transition-all"
                    >
                        เขียนรีวิว
                    </button>
                </div>
            </section>

            {/* Related Products */}
            {related.length > 0 && (
                <section className="mt-24">
                    <h2 className="mb-8 font-display text-2xl font-bold text-neutral-900">สินค้าที่คุณอาจชอบ</h2>
                    <ProductGrid products={related} />
                </section>
            )}

            {/* Recently Viewed */}
            {recentItems.length > 1 && (
                <section className="mt-24 border-t border-neutral-100 pt-16">
                    <h2 className="mb-8 font-display text-2xl font-bold text-neutral-900">สินค้าที่คุณเพิ่งเข้าชม</h2>
                    <ProductGrid products={recentItems.filter(p => p.id !== product.id).slice(0, 4)} />
                </section>
            )}

            <SizeGuideModal isOpen={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
            <ReviewModal isOpen={reviewModalOpen} onClose={() => setReviewModalOpen(false)} onSubmit={handleAddReview} />
        </div>
    );
}
