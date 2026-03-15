# บทที่ 1 ถึง 5: สรุปรายละเอียดโครงงานแบบเจาะลึกทั้งหมด (Comprehensive Thesis Report)
**ระบบแพลตฟอร์มอีคอมเมิร์ซสินค้าแฟชั่น (VELURA Luxury E-Commerce Platform)**

เอกสารฉบับนี้ถูกรวบรวมขึ้นมาเพื่อให้เป็นข้อมูลสำหรับจัดทำรูปเล่มปริญญานิพนธ์ หรือโครงงานสัมมนาเชิงวิชาการ (Senior Project Report) โดยครอบคลุมตั้งแต่ภาพรวมของระบบ ทฤษฎี สถาปัตยกรรม การวิเคราะห์โค้ด โครงสร้างข้อมูล การทดสอบ และแนวทางการต่อยอดอย่างละเอียดที่สุด

---

## 1. บทนำ (Introduction)

### 1.1 ที่มาและความสำคัญของโครงงาน
ในปัจจุบัน ตลาดการค้าขายออนไลน์ (E-Commerce) มีการแข่งขันกันสูงมาก ไม่ใช่เพียงแค่เรื่องของราคาหรือคุณภาพสินค้า แต่รวมถึง **"ประสบการณ์ผู้ใช้งาน (User Experience - UX)"** ที่เป็นปัจจัยสำคัญในการตัดสินใจซื้อ แบรนด์แฟชั่นระดับไฮเอนด์ (Luxury Brands) มักจะต้องการเว็บไซต์ที่มีความลื่นไหล การออกแบบที่หรูหรา และตอบสนองต่อทุกอุปกรณ์ (Responsive Design) อย่างไร้ที่ติ 

โครงงาน **VELURA E-Commerce** จึงถูกพัฒนาขึ้นมาเพื่อสร้าง "ต้นแบบ (Prototype)" แพลตฟอร์มร้านค้าแฟชั่นออนไลน์ ที่ดึงจุดแข็งของเทคโนโลยีเว็บแอปพลิเคชันสมัยใหม่ (Modern Web Stack) โดยใช้ React.js ควบคู่กับ Next.js 14 ที่รองรับ Server-Side Rendering (SSR) เป็นแกนหลักในการขับเคลื่อน เพื่อแสดงผลหน้าเว็บด้วยความเร็วสูงสุด และมีอัตราการตอบสนองเทียบเท่า Native Application

### 1.2 วัตถุประสงค์
1. เพื่อพัฒนาระบบอีคอมเมิร์ซเชิงพาณิชย์ที่มีความสมบูรณ์แบบทางด้าน Front-end
2. เพื่อประยุกต์ใช้แนวคิด React Context API ในการจัดการสถานะข้อมูล (State Management) แทนการเรียก API พร่ำเพรื่อ (Client-Side Optimizations)
3. เพื่อสร้างผลงานต้นแบบที่สามารถนำไปผูกกับระบบฐานข้อมูลเชิงสัมพันธ์ (Relational Database) แบบ RESTful API ในอนาคตได้ทันที

### 1.3 ขอบเขตของระบบ (System Scope)
ระบบถูกแบ่งการทำงานออกเป็น 2 มุมมองหลัก ดังนี้:
**ก. ส่วนของผู้ใช้งานทั่วไป (Customer Portal)**
- ลงทะเบียน, เข้าสู่ระบบ, และดูข้อมูลโปรไฟล์ (ระดับ Client-Side / Mock)
- ดูรายการสินค้าทั้งหมด, กรองสินค้าตามหมวดหมู่ (Category Filter)
- ดูรายละเอียดสินค้า, เลือกขนาดสินค้า (Size Variation)
- ดูแคตตาล็อกแม็กกาซีนเปิดตัวคอลเลกชันใหม่ (Lookbook Fashion Collection)
- จัดการตะกร้าสินค้า (Add, Reduce, Remove) และ สรุปยอดสั่งซื้อ (Checkout Simulation)
- ระบบ Wishlist (สินค้าที่ถูกใจ) และ Recently Viewed (ประวัติการเข้าชมล่าสุดจัดเก็บ 10 รายการ)
- ระบบรีวิวสินค้าและให้คะแนน (Dynamic Rating & Reviews)
- สลับภาษาบนหน้าเว็บ (Localization: Thai/English) เรียลไทม์

**ข. ส่วนของผู้ดูแลระบบ (Admin Portal) [ส่วนรวบยอด]**
- หน้าระบบเพิ่มสินค้าใหม่จำลองแบบง่าย (Admin Product Creation - พื้นฐาน)

---

## 2. ทฤษฎีและเทคโนโลยีที่เกี่ยวข้อง (Technologies & Frameworks)

1. **Next.js 14 (App Router):** แพลตฟอร์ม React Framework สำหรับระดับ Production จุดเด่นของ App Router คือการสลับใช้ระหว่าง Server Components (SC) และ Client Components (CC) หากไม่ระบุ `'use client'` ระบบจะ Compile โค้ดในฝั่ง Server สิ่งนี้เพิ่มความปลอดภัย คืนค่า HTML ให้ Browser ทันที และทำให้ SEO ได้ผลสูงสุด
2. **React 18 & Context API:** การจัดการ State ระดับกว้าง แทนที่ตะกร้าสินค้า ข้อมูลผู้ใช้ และสลับภาษา จะต้องถูกพาสลงไปเป็น Props ทุก Component ระบบจัดการแยกศูนย์กลางข้อมูลสร้างเป็น Provider ห่อหุ้ม `layout.tsx` ของทั้งแอป ทำให้เรียกใช้งานได้อิสระจากแพกเกจ Hooks
3. **Tailwind CSS:** กรอบงาน (Framework) ช่วยจัดเขียน CSS ในระดับ Utility Class (เน้นคลาสย่อยๆ มาประกอบกัน) เพิ่มความรวดเร็วในการพัฒนา และสามารถปรับแต่ง Design System ได้ง่าย 
4. **Framer Motion:** ไลบรารีสำหรับสร้างภาพเคลื่อนไหวทางคณิตศาสตร์แบบฟิสิกส์ (Spring animations/Transitions) ก่อให้เกิด Micro-interaction ที่งดงาม เช่น ปุ่มเด้งเวลาคลิก, สไลด์ Mini Cart, ระบบ 3D Card Hover
5. **TypeScript:** รัดกุมข้อมูลตั้งแต่ระดับเขียนโค้ด ทำให้ IDE รู้จักชนิดข้อมูลและโครงสร้างของ Object ล่วงหน้า เช่น `Product`, `CartItem`, `Review` ลดบั๊กขณะ Runtime

---

## 3. สถาปัตยกรรมระดับสูงและการออกแบบ (High-level Architecture & Design)

### 3.1 Data Flow Diagram (DFD Level 0) - ภาพรวมกระแสข้อมูล
แผนภาพด้านล่างแสดงการมีปฏิสัมพันธ์ของผู้ใช้และเว็บ (Browser) โดยไม่มี Web Server สมบูรณ์ แต่ใช้ระบบ Local Storage ทำหน้าที่ประหนึ่ง Database (Mock DB) 

```mermaid
graph TD
    User((User / Customer))
    WebApp[VELURA Web Application]
    LocalDB[(Browser LocalStorage \n/ JSON File)]
    Payment[Payment Gateway Simulation]

    User -- "View Shop / Details" --> WebApp
    User -- "Add to Cart / Modify Quantity" --> WebApp
    WebApp -- "Update Display Models" --> User
    
    WebApp -- "Read Products Init" --> LocalDB
    WebApp -- "Persist Cart / Auth / Reviews" --> LocalDB
    LocalDB -- "Hydrate Context State" --> WebApp

    User -- "Submit Checkout" --> WebApp
    WebApp -- "Send Request" --> Payment
    Payment -- "Return Success/Error" --> WebApp
    WebApp -- "Display Receipt" --> User
```

### 3.2 สถาปัตยกรรมโครงสร้างการทำงานภาพรวม (Architecture Pattern)
โปรเจกต์นี้ใช้ **Client-side State Management Flow**:
1. ผู้ใช้ (User) กดโหลดเว็บ (`/`) โค้ด HTML, CSS เริ่มต้นจะถูกพ่นมาจาก **Next.js Server**  (SSR)
2. เมื่อโครงหน้า (DOM) ทำงานสมบูรณ์ฝั่งเบราว์เซอร์ **React Context** (เช่น `AuthContext`, `CartContext`) จะรีบไปอ่านค่าที่เคยบันทึกไว้ใน `localStorage`
3. ค่าที่อ่านได้ (เรียกว่ากระบวนการ *Hydration*) จะถูกส่งต่อให้ Component ทุกตัวภายในระบบ รู้ว่าตนเองมีสถานะอย่างไร เช่น CartIcon จำนวนเปลี่ยนเป็น `2` ทันทีที่อ่านเจอตะกร้าเก่าค้างอยู่ 

---

## 4. โครงสร้างไฟล์เชิงลึกและการบริหารจัดการโค้ด (Source Code Analysis)

โครงสร้างโฟลเดอร์ใน `velura-fashion` ได้แบ่งหน้าที่ออกอย่างชัดเจน แยกส่วนธุรกิจ (Business Logic) ออกจากส่วนแสดงผล (View Layer) ดังนี้:

### 4.1 ชั้นข้อมูลและสถานะกลาง (State Management / Context Layer)
แอปพลิเคชันบริหารจัดการ State ควบคู่กับ Storage ในรูปแบบ Hooks Custom Provider:
- `AuthContext.tsx`: เก็บสถานะผู้ใช้ `currentUser` มีฟังก์ชันจำลอง `login`, `register`, `logout` ค่า User ผูกใน `localStorage.setItem('velura_auth')` 
- `CartContext.tsx`: หัวใจของการจำลอง E-commerce จัดเก็บ `items[]` (สินค้าในตะกร้า) และตัวแปร `isMiniCartOpen` รองรับการเพิ่ม ลบ แก้ไขจำนวน มีระบบหลีกเลี่ยงสินค้าซ้ำซ้อนโดยเปรียบเทียบ `product_id` + `size`
- `ProductContext.tsx`: เรียกข้อมูลจาก `data/products.json` มีตัวแปร `products` จ่ายแจกให้ทุกๆ ลิงก์ และมีฟังก์ชันค้นหาสินค้า
- `LanguageContext.tsx`: เก็บตัวแปร `language: 'th' | 'en'` ผูกคู่กับ Object `dictionary` ภายในทำฟังก์ชัน `t(key, defaultVal)` สำหรับค้นรับ Key string มาแปลกลับไป
- `RecentlyViewedContext.tsx`: ตรวจจับ (Listen) เมื่อเข้าสูตหน้ารายละเอียด และผลักสินค้านั้นเข้า Array คิวแรก เก็บสูงสุด 10 รายการแบบ FIFO (First-in-first-out)

### 4.2 ชั้นส่วนแสดงผลย่อย (Views / Components Layer)
เน้นการสร้างโมดูลที่นำไปใช้ซ้ำ (Reusable Components) ตามหลักการ Component-Driven Development:
- **Layouts (`Header.tsx` & `Footer.tsx`):** แสดงบนสุดและล่างสุด ผูกกับ Global Hooks มีระบบ Responsive เมนู (Hamburger Menu ฝั่ง Mobile) ติดตั้ง Language Toggle 
- **Product Card (`ProductCard.tsx`):** คลัง Component ใหญ่สุดที่ถูกใช้บ่อย มีเอฟเฟกต์ 3D Tilt ตอน Hover, รูปแบบการ์ดสวยงาม, กด "ดูด่วน (Quick View)" เรียก Modal ได้
- **Modals (`SizeGuideModal.tsx`, `SearchModal.tsx`, `ReviewModal.tsx`):** ป๊อปอัปแบบ Absolute Positon แสดงทับหน้าจอ มีอนิเมชันตอนเปิด ปิด และรองรับการรับค่า Input
- **Animations (`RevealOnScroll.tsx`, `InfiniteMarquee.tsx`):** อาศัย Intersection Observer ตรวจจับว่า Scrolling หรี่ถึงหรือยัง และใช้ Framer Motion ยิง Animation `fade-up`, `scale` เข้ามา

### 4.3 ชั้นหน้าจอและเราต์เตอร์ (Pages & Routing Layer)
โครงสร้าง URL อ้างอิงตาม App Router:
1. `/` (`app/page.tsx`): โฮมเพจ (Landing Page) แสดงผลหน้าเต็มจอแบนเนอร์, หมวดหมู่ยอดฮิต, และสินค้าแนะนำ
2. `/shop` (`app/shop/page.tsx`): หน้าช้อปปิ้ง แสดงสินค้าทั้งหมดในตารางกริด มี Dropdown (กรองประเภท) และเรียงลำดับ (ล่าสุด, ราคา)
3. `/product/[id]` (`app/product/[id]/page.tsx`): **Dynamic Route:** หน้ารายละเอียดสินค้า ดึงข้อมูล ID จากพารามิเตอร์ แสดงแกลอรีภาพ, ราคาสินค้า, และโมดูลรีวิว
4. `/cart` & `/checkout` (`app/cart/page.tsx`, `app/checkout/page.tsx`): ทบทวนคำสั่งซื้อ กรอกชื่อ ที่อยู่ รูปแบบการจัดส่ง (Mock Flow)
5. `/profile` (`app/profile/page.tsx`): **Protected Route:** หน้าแผงควบคุมผู้ใช้ ต้อง Login จึงจะเห็นข้อมูล รวบรวมข้อมูลส่วนตัวและแสดงประวัติออเดอร์ (Mock)
6. `/lookbook` (`app/lookbook/page.tsx`): แฟชั่นแม็กกาซีน เน้นความตระการตาและเล่าเรื่องผ่านคอลเลกชันภาพถ่าย

---

## 5. การออกแบบฐานข้อมูล และ แบบจำลอง (Database Design Configuration)

ในอนาคต เมื่อระบบถูกนำไปพัฒนาต่อ (Scale up) ด้วยระบบ Web API ฝั่งเซิร์ฟเวอร์ นี่คือเอกสารชี้แจง Data Dictionary และ ER Diagram ของการจัดเก็บข้อมูลให้มีความสัมพันธ์กัน (RDBMS):

### 5.1 ผังรายการแสดงความสัมพันธ์ (Entity Relationship Diagram - ERD)
```mermaid
erDiagram
    Users {
        int user_id PK
        string email UK
        string password_hash
        string fullname
        string role "Admin, Customer"
        datetime created_at
    }
    Products {
        int product_id PK
        string sku UK
        string title_th
        string title_en
        decimal base_price
        text description
        string image_path
        string category
    }
    Reviews {
        int review_id PK
        int product_id FK
        int user_id FK
        int rating
        string title
        text content
        datetime created_at
    }
    Orders {
        int order_id PK
        int user_id FK
        decimal total_amount
        string shipping_address
        string status "Pending, Paid, Shipped"
        datetime order_date
    }
    Order_Items {
        int id PK
        int order_id FK
        int product_id FK
        string size
        int quantity
        decimal unit_price
    }

    Users ||--o{ Reviews: "submit"
    Users ||--o{ Orders: "make"
    Products ||--o{ Reviews: "have"
    Products ||--o{ Order_Items: "be part of"
    Orders ||--|{ Order_Items: "contains"
```

### 5.2 ตัวอย่างภาษาคิวรีจัดการข้อมูล (SQL DDL Generator)
```sql
CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    fullname VARCHAR(200) NOT NULL,
    role VARCHAR(50) DEFAULT 'Customer'
);

CREATE TABLE products (
    product_id SERIAL PRIMARY KEY,
    title_th VARCHAR(255) NOT NULL,
    base_price DECIMAL(10, 2) NOT NULL,
    category VARCHAR(100),
    image_path TEXT
);

CREATE TABLE reviews (
    review_id SERIAL PRIMARY KEY,
    product_id INT REFERENCES products(product_id),
    user_id INT REFERENCES users(user_id),
    rating INT CHECK (rating >= 1 AND rating <= 5),
    content TEXT
);

CREATE TABLE orders (
    order_id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(user_id),
    total_amount DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) DEFAULT 'Pending'
);
```

---

## 6. แนวทางการทดสอบระบบ (Test Plan & System Validation)

หากมีการประเมินคุณภาพของโค้ดโปรเจกต์ (QA Process) โครงงานนี้สามารถนำไปเขียน Unit Testing (Jest + React Testing Library) เพื่อตรวจสอบความแม่นยำของ Component ได้ดังตัวอย่าง Test Skeletons ต่อไปนี้:

**ตัวอย่างกล่องคำสั่งทดสอบระบบตะกร้า (Cart Flow Testing):**
1. **T01:** จำลองจำลองการส่ง Props `product_id = 1` ผ่านไปยัง `ProductCard` ระบบต้องเรนเดอร์ภาพและราคาไม่ผิดเพี้ยน
2. **T02:** จำลองการคลิกปุ่ม (Fire Event Click) "Add to Cart" ใน `ProductCard` สอดส่องฟังก์ชัน `addItem` ใน `CartContext` ว่าถูกสั่งเรียกใช้งาน
3. **T03:** ยืนยันว่าเมื่อ `addItem` ทำงานสำเร็จ ปริมาณ Badge ของตะกร้าบนแถบหน้าเมนู (Header) ตัวเลขเพิ่มขึ้น (จาก `0` เป็น `1`)

---

## 7. บทสรุปโครงการและก้าวต่อไป (Conclusion and Future Scope)

**7.1 บทสรุปประเมินคุณลักษณะของผลงาน:**
VELURA E-Commerce มีความสมบูรณ์เชิง Interface ในมิติที่สูงมาก ตอบสนองแนวทางการเขียน React Component เชิงลึกได้อย่างมืออาชีพ และตอบโจทย์ด้านการปรับใช้ (User Story) ของแอปพลิเคชันขายของออนไลน์โดยเนื้อแท้ ทลายข้อจำกัดจุกจิกเรื่องการทำงานช้า (Laggy behaviors) ด้วยสปีดที่จัดจ้านและการผูก Contexts ทำงานแบบคู่ขนานหลายตัว

**7.2 แผนการพัฒนาต่อยอด (Roadmap) และข้อควรระวังประเด็นความปลอดภัย:**
สำหรับโปรเจกต์ในอนาคต การจะนำ Source code ชุดนี้ไปขึ้น Production (ออนไลน์ขายของจริง) สิ่งที่ควรและจำเป็นต้องติดตั้งเพิ่มเติม คือ “ระบบเซิร์ฟเวอร์หลังบ้าน (Backend Server) และฐานข้อมูล (Database) สมบูรณ์แบบ”:
1. **API Integration:** นำชุดข้อมูลสินค้า (products.json) ไปประจุในฐานข้อมูลอย่าง MongoDB หรือ PostgreSQL แทน เพื่อให้ระบบหลังบ้านและหน้าบ้านอิสระจากกัน (Decoupling)
2. **Security Fixes:** เลิกใช้ `localStorage` สำหรับ Auth, ควรอัปเกรดไปใช้ระบบบโทเคนเข้ารหัสลับ **JWT (JSON Web Signatures)** หรือติดตั้งแพกเกจ `NextAuth.js` เพื่อทำ OAuth Providers ป้องกันการแก้ไขมูลค่าราคาบัตรหรือตัวตนผู้ใช้
3. **Payment Gateways:** จำเป็นต้องฝัง API ลับ (Secret Keys) ของระบบจ่ายเงินอย่าง Stripe หรือ Omise (GBPrimePay) ไว้ในไฟลล์ `.env.local` เพื่อรับยอดบัตรเครดิตจริง

ซึ่งจากโครงสร้างโค้ดแอปพลิเคชันรูปแบบ App Router ณ ปัจจุบัน สามารถติดตั้งส่วนเติมเต็มเหล่านั้นทั้งหมดได้เลยและไม่กระทบโครงสร้าง Layout UI ที่ทำสำเร็จแล้วแต่อย่างใด 

*(จบรายงานสเกลระบบวิศวกรรมข้อมูลโปรเจกต์เชิงลึก)*
