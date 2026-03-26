# Database Design - VELURA Fashion E-Commerce

---

## 1. Entity-Relationship Diagram (English)

```mermaid
erDiagram
    USERS {
        int user_id PK
        varchar username
        varchar email
        varchar password_hash
        varchar full_name
        varchar phone
        text address
        datetime created_at
        datetime updated_at
    }

    ADMINS {
        int admin_id PK
        varchar username
        varchar email
        varchar password_hash
        varchar role
        datetime created_at
    }

    CATEGORIES {
        int category_id PK
        varchar name
        text description
        varchar slug
        varchar image_url
        datetime created_at
    }

    PRODUCTS {
        int product_id PK
        int category_id FK
        varchar name
        text description
        decimal price
        decimal original_price
        int stock_quantity
        varchar image_url
        varchar sizes
        boolean is_featured
        boolean is_new
        float rating
        datetime created_at
        datetime updated_at
    }

    CARTS {
        int cart_id PK
        int user_id FK
        varchar session_id
        datetime created_at
        datetime updated_at
    }

    CART_ITEMS {
        int cart_item_id PK
        int cart_id FK
        int product_id FK
        int quantity
        varchar size
        datetime added_at
    }

    ORDERS {
        int order_id PK
        int user_id FK
        varchar order_number
        decimal total_amount
        decimal shipping_fee
        varchar status
        text shipping_address
        varchar shipping_name
        varchar shipping_phone
        varchar tracking_number
        varchar payment_method
        datetime created_at
        datetime updated_at
    }

    ORDER_ITEMS {
        int order_item_id PK
        int order_id FK
        int product_id FK
        varchar product_name
        int quantity
        varchar size
        decimal unit_price
        decimal subtotal
    }

    PAYMENTS {
        int payment_id PK
        int order_id FK
        varchar payment_method
        varchar payment_status
        decimal amount
        varchar transaction_id
        datetime paid_at
        datetime created_at
    }

    REVIEWS {
        int review_id PK
        int user_id FK
        int product_id FK
        int rating
        text comment
        datetime created_at
    }

    WISHLISTS {
        int wishlist_id PK
        int user_id FK
        int product_id FK
        datetime added_at
    }

    USERS ||--o{ CARTS : "has"
    USERS ||--o{ ORDERS : "places"
    USERS ||--o{ REVIEWS : "writes"
    USERS ||--o{ WISHLISTS : "saves"
    CATEGORIES ||--o{ PRODUCTS : "contains"
    CARTS ||--o{ CART_ITEMS : "includes"
    PRODUCTS ||--o{ CART_ITEMS : "added to"
    PRODUCTS ||--o{ ORDER_ITEMS : "ordered as"
    PRODUCTS ||--o{ REVIEWS : "receives"
    PRODUCTS ||--o{ WISHLISTS : "saved in"
    ORDERS ||--o{ ORDER_ITEMS : "contains"
    ORDERS ||--|| PAYMENTS : "paid by"
    ADMINS ||--o{ PRODUCTS : "manages"
```

---

## 2. Entity-Relationship Diagram (ภาษาไทย)

```mermaid
erDiagram
    USERS["ผู้ใช้งาน (Users)"] {
        int รหัสผู้ใช้ PK
        varchar ชื่อผู้ใช้
        varchar อีเมล
        varchar รหัสผ่าน
        varchar ชื่อ-นามสกุล
        varchar เบอร์โทรศัพท์
        text ที่อยู่
        datetime วันที่สร้าง
        datetime วันที่แก้ไข
    }

    ADMINS["ผู้ดูแลระบบ (Admins)"] {
        int รหัสแอดมิน PK
        varchar ชื่อผู้ใช้
        varchar อีเมล
        varchar รหัสผ่าน
        varchar บทบาท
        datetime วันที่สร้าง
    }

    CATEGORIES["หมวดหมู่สินค้า (Categories)"] {
        int รหัสหมวดหมู่ PK
        varchar ชื่อหมวดหมู่
        text รายละเอียด
        varchar slug
        varchar รูปภาพ
        datetime วันที่สร้าง
    }

    PRODUCTS["สินค้า (Products)"] {
        int รหัสสินค้า PK
        int รหัสหมวดหมู่ FK
        varchar ชื่อสินค้า
        text รายละเอียด
        decimal ราคา
        decimal ราคาเดิม
        int จำนวนคงเหลือ
        varchar รูปภาพ
        varchar ขนาดที่มี
        boolean สินค้าแนะนำ
        boolean สินค้าใหม่
        float คะแนน
        datetime วันที่สร้าง
        datetime วันที่แก้ไข
    }

    CARTS["ตะกร้าสินค้า (Carts)"] {
        int รหัสตะกร้า PK
        int รหัสผู้ใช้ FK
        varchar รหัสเซสชัน
        datetime วันที่สร้าง
        datetime วันที่แก้ไข
    }

    CART_ITEMS["รายการในตะกร้า (Cart Items)"] {
        int รหัสรายการ PK
        int รหัสตะกร้า FK
        int รหัสสินค้า FK
        int จำนวน
        varchar ขนาด
        datetime วันที่เพิ่ม
    }

    ORDERS["คำสั่งซื้อ (Orders)"] {
        int รหัสคำสั่งซื้อ PK
        int รหัสผู้ใช้ FK
        varchar หมายเลขคำสั่งซื้อ
        decimal ยอดรวม
        decimal ค่าจัดส่ง
        varchar สถานะ
        text ที่อยู่จัดส่ง
        varchar ชื่อผู้รับ
        varchar เบอร์ผู้รับ
        varchar หมายเลขพัสดุ
        varchar วิธีชำระเงิน
        datetime วันที่สั่งซื้อ
        datetime วันที่แก้ไข
    }

    ORDER_ITEMS["รายการสินค้าในคำสั่งซื้อ (Order Items)"] {
        int รหัสรายการ PK
        int รหัสคำสั่งซื้อ FK
        int รหัสสินค้า FK
        varchar ชื่อสินค้า
        int จำนวน
        varchar ขนาด
        decimal ราคาต่อชิ้น
        decimal ราคารวม
    }

    PAYMENTS["การชำระเงิน (Payments)"] {
        int รหัสการชำระ PK
        int รหัสคำสั่งซื้อ FK
        varchar วิธีชำระเงิน
        varchar สถานะการชำระ
        decimal จำนวนเงิน
        varchar รหัสธุรกรรม
        datetime วันที่ชำระ
        datetime วันที่สร้าง
    }

    REVIEWS["รีวิว (Reviews)"] {
        int รหัสรีวิว PK
        int รหัสผู้ใช้ FK
        int รหัสสินค้า FK
        int คะแนน
        text ความคิดเห็น
        datetime วันที่สร้าง
    }

    WISHLISTS["รายการโปรด (Wishlists)"] {
        int รหัสรายการโปรด PK
        int รหัสผู้ใช้ FK
        int รหัสสินค้า FK
        datetime วันที่เพิ่ม
    }

    USERS ||--o{ CARTS : "มี"
    USERS ||--o{ ORDERS : "สั่งซื้อ"
    USERS ||--o{ REVIEWS : "เขียน"
    USERS ||--o{ WISHLISTS : "บันทึก"
    CATEGORIES ||--o{ PRODUCTS : "ประกอบด้วย"
    CARTS ||--o{ CART_ITEMS : "มีรายการ"
    PRODUCTS ||--o{ CART_ITEMS : "ถูกเพิ่มใน"
    PRODUCTS ||--o{ ORDER_ITEMS : "ถูกสั่งซื้อ"
    PRODUCTS ||--o{ REVIEWS : "ได้รับ"
    PRODUCTS ||--o{ WISHLISTS : "ถูกบันทึกใน"
    ORDERS ||--o{ ORDER_ITEMS : "ประกอบด้วย"
    ORDERS ||--|| PAYMENTS : "ชำระโดย"
    ADMINS ||--o{ PRODUCTS : "จัดการ"
```

---

## 3. Data Schema

```sql
-- =============================================
-- VELURA Fashion E-Commerce Database Schema
-- =============================================

-- ตาราง: ผู้ใช้งาน
CREATE TABLE users (
    user_id       INT           PRIMARY KEY AUTO_INCREMENT,
    username      VARCHAR(50)   NOT NULL UNIQUE,
    email         VARCHAR(100)  NOT NULL UNIQUE,
    password_hash VARCHAR(255)  NOT NULL,
    full_name     VARCHAR(100)  NOT NULL,
    phone         VARCHAR(20)   DEFAULT NULL,
    address       TEXT          DEFAULT NULL,
    created_at    DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at    DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ตาราง: ผู้ดูแลระบบ
CREATE TABLE admins (
    admin_id      INT           PRIMARY KEY AUTO_INCREMENT,
    username      VARCHAR(50)   NOT NULL UNIQUE,
    email         VARCHAR(100)  NOT NULL UNIQUE,
    password_hash VARCHAR(255)  NOT NULL,
    role          VARCHAR(30)   NOT NULL DEFAULT 'admin',
    created_at    DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ตาราง: หมวดหมู่สินค้า
CREATE TABLE categories (
    category_id   INT           PRIMARY KEY AUTO_INCREMENT,
    name          VARCHAR(100)  NOT NULL,
    description   TEXT          DEFAULT NULL,
    slug          VARCHAR(100)  NOT NULL UNIQUE,
    image_url     VARCHAR(500)  DEFAULT NULL,
    created_at    DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ตาราง: สินค้า
CREATE TABLE products (
    product_id     INT           PRIMARY KEY AUTO_INCREMENT,
    category_id    INT           NOT NULL,
    name           VARCHAR(200)  NOT NULL,
    description    TEXT          DEFAULT NULL,
    price          DECIMAL(10,2) NOT NULL,
    original_price DECIMAL(10,2) DEFAULT NULL,
    stock_quantity INT           NOT NULL DEFAULT 0,
    image_url      VARCHAR(500)  DEFAULT NULL,
    sizes          VARCHAR(100)  DEFAULT 'S,M,L,XL',
    is_featured    BOOLEAN       NOT NULL DEFAULT FALSE,
    is_new         BOOLEAN       NOT NULL DEFAULT FALSE,
    rating         FLOAT         DEFAULT 0,
    created_at     DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at     DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(category_id) ON DELETE CASCADE
);

-- ตาราง: ตะกร้าสินค้า
CREATE TABLE carts (
    cart_id     INT           PRIMARY KEY AUTO_INCREMENT,
    user_id     INT           NOT NULL,
    session_id  VARCHAR(100)  DEFAULT NULL,
    created_at  DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at  DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- ตาราง: รายการในตะกร้า
CREATE TABLE cart_items (
    cart_item_id INT           PRIMARY KEY AUTO_INCREMENT,
    cart_id      INT           NOT NULL,
    product_id   INT           NOT NULL,
    quantity     INT           NOT NULL DEFAULT 1,
    size         VARCHAR(10)   NOT NULL DEFAULT 'M',
    added_at     DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cart_id)    REFERENCES carts(cart_id)       ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
);

-- ตาราง: คำสั่งซื้อ
CREATE TABLE orders (
    order_id         INT            PRIMARY KEY AUTO_INCREMENT,
    user_id          INT            NOT NULL,
    order_number     VARCHAR(20)    NOT NULL UNIQUE,
    total_amount     DECIMAL(10,2)  NOT NULL,
    shipping_fee     DECIMAL(10,2)  NOT NULL DEFAULT 0.00,
    status           VARCHAR(30)    NOT NULL DEFAULT 'pending',
    shipping_address TEXT           NOT NULL,
    shipping_name    VARCHAR(100)   NOT NULL,
    shipping_phone   VARCHAR(20)    NOT NULL,
    tracking_number  VARCHAR(50)    DEFAULT NULL,
    payment_method   VARCHAR(50)    NOT NULL,
    created_at       DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at       DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- ตาราง: รายการสินค้าในคำสั่งซื้อ
CREATE TABLE order_items (
    order_item_id INT            PRIMARY KEY AUTO_INCREMENT,
    order_id      INT            NOT NULL,
    product_id    INT            NOT NULL,
    product_name  VARCHAR(200)   NOT NULL,
    quantity      INT            NOT NULL,
    size          VARCHAR(10)    NOT NULL,
    unit_price    DECIMAL(10,2)  NOT NULL,
    subtotal      DECIMAL(10,2)  NOT NULL,
    FOREIGN KEY (order_id)   REFERENCES orders(order_id)     ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
);

-- ตาราง: การชำระเงิน
CREATE TABLE payments (
    payment_id     INT            PRIMARY KEY AUTO_INCREMENT,
    order_id       INT            NOT NULL UNIQUE,
    payment_method VARCHAR(50)    NOT NULL,
    payment_status VARCHAR(30)    NOT NULL DEFAULT 'pending',
    amount         DECIMAL(10,2)  NOT NULL,
    transaction_id VARCHAR(100)   DEFAULT NULL,
    paid_at        DATETIME       DEFAULT NULL,
    created_at     DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE
);

-- ตาราง: รีวิวสินค้า
CREATE TABLE reviews (
    review_id   INT      PRIMARY KEY AUTO_INCREMENT,
    user_id     INT      NOT NULL,
    product_id  INT      NOT NULL,
    rating      INT      NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment     TEXT     DEFAULT NULL,
    created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id)    REFERENCES users(user_id)       ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
);

-- ตาราง: รายการโปรด
CREATE TABLE wishlists (
    wishlist_id INT      PRIMARY KEY AUTO_INCREMENT,
    user_id     INT      NOT NULL,
    product_id  INT      NOT NULL,
    added_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_wishlist (user_id, product_id),
    FOREIGN KEY (user_id)    REFERENCES users(user_id)       ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
);

-- =============================================
-- INDEXES
-- =============================================
CREATE INDEX idx_products_category   ON products(category_id);
CREATE INDEX idx_products_featured   ON products(is_featured);
CREATE INDEX idx_cart_items_cart      ON cart_items(cart_id);
CREATE INDEX idx_orders_user         ON orders(user_id);
CREATE INDEX idx_orders_status       ON orders(status);
CREATE INDEX idx_order_items_order   ON order_items(order_id);
CREATE INDEX idx_reviews_product     ON reviews(product_id);
CREATE INDEX idx_wishlists_user      ON wishlists(user_id);
```

---

## 4. Table Specification

### 4.1 ตาราง users (ผู้ใช้งาน)

| ลำดับ | ชื่อฟิลด์ | ชนิดข้อมูล | ขนาด | Null | Key | Default | คำอธิบาย |
|:---:|-----------|-----------|:---:|:---:|:---:|---------|---------|
| 1 | user_id | INT | - | NO | PK | AUTO_INCREMENT | รหัสผู้ใช้ |
| 2 | username | VARCHAR | 50 | NO | UQ | - | ชื่อผู้ใช้งาน |
| 3 | email | VARCHAR | 100 | NO | UQ | - | อีเมล |
| 4 | password_hash | VARCHAR | 255 | NO | - | - | รหัสผ่าน (เข้ารหัส) |
| 5 | full_name | VARCHAR | 100 | NO | - | - | ชื่อ-นามสกุล |
| 6 | phone | VARCHAR | 20 | YES | - | NULL | เบอร์โทรศัพท์ |
| 7 | address | TEXT | - | YES | - | NULL | ที่อยู่ |
| 8 | created_at | DATETIME | - | NO | - | CURRENT_TIMESTAMP | วันที่สร้าง |
| 9 | updated_at | DATETIME | - | NO | - | CURRENT_TIMESTAMP | วันที่แก้ไขล่าสุด |

---

### 4.2 ตาราง admins (ผู้ดูแลระบบ)

| ลำดับ | ชื่อฟิลด์ | ชนิดข้อมูล | ขนาด | Null | Key | Default | คำอธิบาย |
|:---:|-----------|-----------|:---:|:---:|:---:|---------|---------|
| 1 | admin_id | INT | - | NO | PK | AUTO_INCREMENT | รหัสแอดมิน |
| 2 | username | VARCHAR | 50 | NO | UQ | - | ชื่อผู้ใช้งาน |
| 3 | email | VARCHAR | 100 | NO | UQ | - | อีเมล |
| 4 | password_hash | VARCHAR | 255 | NO | - | - | รหัสผ่าน (เข้ารหัส) |
| 5 | role | VARCHAR | 30 | NO | - | 'admin' | บทบาท |
| 6 | created_at | DATETIME | - | NO | - | CURRENT_TIMESTAMP | วันที่สร้าง |

---

### 4.3 ตาราง categories (หมวดหมู่สินค้า)

| ลำดับ | ชื่อฟิลด์ | ชนิดข้อมูล | ขนาด | Null | Key | Default | คำอธิบาย |
|:---:|-----------|-----------|:---:|:---:|:---:|---------|---------|
| 1 | category_id | INT | - | NO | PK | AUTO_INCREMENT | รหัสหมวดหมู่ |
| 2 | name | VARCHAR | 100 | NO | - | - | ชื่อหมวดหมู่ |
| 3 | description | TEXT | - | YES | - | NULL | รายละเอียด |
| 4 | slug | VARCHAR | 100 | NO | UQ | - | URL slug |
| 5 | image_url | VARCHAR | 500 | YES | - | NULL | รูปภาพหมวดหมู่ |
| 6 | created_at | DATETIME | - | NO | - | CURRENT_TIMESTAMP | วันที่สร้าง |

---

### 4.4 ตาราง products (สินค้า)

| ลำดับ | ชื่อฟิลด์ | ชนิดข้อมูล | ขนาด | Null | Key | Default | คำอธิบาย |
|:---:|-----------|-----------|:---:|:---:|:---:|---------|---------|
| 1 | product_id | INT | - | NO | PK | AUTO_INCREMENT | รหัสสินค้า |
| 2 | category_id | INT | - | NO | FK | - | รหัสหมวดหมู่ |
| 3 | name | VARCHAR | 200 | NO | - | - | ชื่อสินค้า |
| 4 | description | TEXT | - | YES | - | NULL | รายละเอียดสินค้า |
| 5 | price | DECIMAL | 10,2 | NO | - | - | ราคาขาย |
| 6 | original_price | DECIMAL | 10,2 | YES | - | NULL | ราคาเดิม (ก่อนลด) |
| 7 | stock_quantity | INT | - | NO | - | 0 | จำนวนคงเหลือ |
| 8 | image_url | VARCHAR | 500 | YES | - | NULL | URL รูปภาพ |
| 9 | sizes | VARCHAR | 100 | YES | - | 'S,M,L,XL' | ขนาดที่มีจำหน่าย |
| 10 | is_featured | BOOLEAN | - | NO | - | FALSE | สินค้าแนะนำ |
| 11 | is_new | BOOLEAN | - | NO | - | FALSE | สินค้าใหม่ |
| 12 | rating | FLOAT | - | YES | - | 0 | คะแนนเฉลี่ย |
| 13 | created_at | DATETIME | - | NO | - | CURRENT_TIMESTAMP | วันที่สร้าง |
| 14 | updated_at | DATETIME | - | NO | - | CURRENT_TIMESTAMP | วันที่แก้ไขล่าสุด |

---

### 4.5 ตาราง carts (ตะกร้าสินค้า)

| ลำดับ | ชื่อฟิลด์ | ชนิดข้อมูล | ขนาด | Null | Key | Default | คำอธิบาย |
|:---:|-----------|-----------|:---:|:---:|:---:|---------|---------|
| 1 | cart_id | INT | - | NO | PK | AUTO_INCREMENT | รหัสตะกร้า |
| 2 | user_id | INT | - | NO | FK | - | รหัสผู้ใช้ |
| 3 | session_id | VARCHAR | 100 | YES | - | NULL | รหัสเซสชัน |
| 4 | created_at | DATETIME | - | NO | - | CURRENT_TIMESTAMP | วันที่สร้าง |
| 5 | updated_at | DATETIME | - | NO | - | CURRENT_TIMESTAMP | วันที่แก้ไขล่าสุด |

---

### 4.6 ตาราง cart_items (รายการในตะกร้า)

| ลำดับ | ชื่อฟิลด์ | ชนิดข้อมูล | ขนาด | Null | Key | Default | คำอธิบาย |
|:---:|-----------|-----------|:---:|:---:|:---:|---------|---------|
| 1 | cart_item_id | INT | - | NO | PK | AUTO_INCREMENT | รหัสรายการ |
| 2 | cart_id | INT | - | NO | FK | - | รหัสตะกร้า |
| 3 | product_id | INT | - | NO | FK | - | รหัสสินค้า |
| 4 | quantity | INT | - | NO | - | 1 | จำนวน |
| 5 | size | VARCHAR | 10 | NO | - | 'M' | ขนาดที่เลือก |
| 6 | added_at | DATETIME | - | NO | - | CURRENT_TIMESTAMP | วันที่เพิ่ม |

---

### 4.7 ตาราง orders (คำสั่งซื้อ)

| ลำดับ | ชื่อฟิลด์ | ชนิดข้อมูล | ขนาด | Null | Key | Default | คำอธิบาย |
|:---:|-----------|-----------|:---:|:---:|:---:|---------|---------|
| 1 | order_id | INT | - | NO | PK | AUTO_INCREMENT | รหัสคำสั่งซื้อ |
| 2 | user_id | INT | - | NO | FK | - | รหัสผู้ใช้ |
| 3 | order_number | VARCHAR | 20 | NO | UQ | - | หมายเลขคำสั่งซื้อ |
| 4 | total_amount | DECIMAL | 10,2 | NO | - | - | ยอดรวมทั้งหมด |
| 5 | shipping_fee | DECIMAL | 10,2 | NO | - | 0.00 | ค่าจัดส่ง |
| 6 | status | VARCHAR | 30 | NO | - | 'pending' | สถานะคำสั่งซื้อ |
| 7 | shipping_address | TEXT | - | NO | - | - | ที่อยู่จัดส่ง |
| 8 | shipping_name | VARCHAR | 100 | NO | - | - | ชื่อผู้รับสินค้า |
| 9 | shipping_phone | VARCHAR | 20 | NO | - | - | เบอร์ผู้รับสินค้า |
| 10 | tracking_number | VARCHAR | 50 | YES | - | NULL | หมายเลขพัสดุ |
| 11 | payment_method | VARCHAR | 50 | NO | - | - | วิธีชำระเงิน |
| 12 | created_at | DATETIME | - | NO | - | CURRENT_TIMESTAMP | วันที่สั่งซื้อ |
| 13 | updated_at | DATETIME | - | NO | - | CURRENT_TIMESTAMP | วันที่แก้ไขล่าสุด |

---

### 4.8 ตาราง order_items (รายการสินค้าในคำสั่งซื้อ)

| ลำดับ | ชื่อฟิลด์ | ชนิดข้อมูล | ขนาด | Null | Key | Default | คำอธิบาย |
|:---:|-----------|-----------|:---:|:---:|:---:|---------|---------|
| 1 | order_item_id | INT | - | NO | PK | AUTO_INCREMENT | รหัสรายการ |
| 2 | order_id | INT | - | NO | FK | - | รหัสคำสั่งซื้อ |
| 3 | product_id | INT | - | NO | FK | - | รหัสสินค้า |
| 4 | product_name | VARCHAR | 200 | NO | - | - | ชื่อสินค้า (snapshot) |
| 5 | quantity | INT | - | NO | - | - | จำนวน |
| 6 | size | VARCHAR | 10 | NO | - | - | ขนาด |
| 7 | unit_price | DECIMAL | 10,2 | NO | - | - | ราคาต่อชิ้น |
| 8 | subtotal | DECIMAL | 10,2 | NO | - | - | ราคารวม |

---

### 4.9 ตาราง payments (การชำระเงิน)

| ลำดับ | ชื่อฟิลด์ | ชนิดข้อมูล | ขนาด | Null | Key | Default | คำอธิบาย |
|:---:|-----------|-----------|:---:|:---:|:---:|---------|---------|
| 1 | payment_id | INT | - | NO | PK | AUTO_INCREMENT | รหัสการชำระ |
| 2 | order_id | INT | - | NO | FK,UQ | - | รหัสคำสั่งซื้อ |
| 3 | payment_method | VARCHAR | 50 | NO | - | - | วิธีชำระเงิน |
| 4 | payment_status | VARCHAR | 30 | NO | - | 'pending' | สถานะการชำระ |
| 5 | amount | DECIMAL | 10,2 | NO | - | - | จำนวนเงิน |
| 6 | transaction_id | VARCHAR | 100 | YES | - | NULL | รหัสธุรกรรม |
| 7 | paid_at | DATETIME | - | YES | - | NULL | วันที่ชำระ |
| 8 | created_at | DATETIME | - | NO | - | CURRENT_TIMESTAMP | วันที่สร้าง |

---

### 4.10 ตาราง reviews (รีวิวสินค้า)

| ลำดับ | ชื่อฟิลด์ | ชนิดข้อมูล | ขนาด | Null | Key | Default | คำอธิบาย |
|:---:|-----------|-----------|:---:|:---:|:---:|---------|---------|
| 1 | review_id | INT | - | NO | PK | AUTO_INCREMENT | รหัสรีวิว |
| 2 | user_id | INT | - | NO | FK | - | รหัสผู้ใช้ |
| 3 | product_id | INT | - | NO | FK | - | รหัสสินค้า |
| 4 | rating | INT | - | NO | - | - | คะแนน (1-5) |
| 5 | comment | TEXT | - | YES | - | NULL | ความคิดเห็น |
| 6 | created_at | DATETIME | - | NO | - | CURRENT_TIMESTAMP | วันที่สร้าง |

---

### 4.11 ตาราง wishlists (รายการโปรด)

| ลำดับ | ชื่อฟิลด์ | ชนิดข้อมูล | ขนาด | Null | Key | Default | คำอธิบาย |
|:---:|-----------|-----------|:---:|:---:|:---:|---------|---------|
| 1 | wishlist_id | INT | - | NO | PK | AUTO_INCREMENT | รหัสรายการโปรด |
| 2 | user_id | INT | - | NO | FK | - | รหัสผู้ใช้ |
| 3 | product_id | INT | - | NO | FK | - | รหัสสินค้า |
| 4 | added_at | DATETIME | - | NO | - | CURRENT_TIMESTAMP | วันที่เพิ่ม |

> **Constraint:** UNIQUE(user_id, product_id) — ผู้ใช้แต่ละคนสามารถเพิ่มสินค้าชิ้นเดียวในรายการโปรดได้เพียงครั้งเดียว

---

### สรุปความสัมพันธ์ระหว่างตาราง

| ตารางหลัก | ความสัมพันธ์ | ตารางรอง | คำอธิบาย |
|-----------|:---:|-----------|---------|
| users | 1:N | carts | ผู้ใช้ 1 คน มีได้หลายตะกร้า |
| users | 1:N | orders | ผู้ใช้ 1 คน สั่งซื้อได้หลายครั้ง |
| users | 1:N | reviews | ผู้ใช้ 1 คน รีวิวได้หลายสินค้า |
| users | 1:N | wishlists | ผู้ใช้ 1 คน มีรายการโปรดหลายรายการ |
| categories | 1:N | products | 1 หมวดหมู่ มีได้หลายสินค้า |
| carts | 1:N | cart_items | 1 ตะกร้า มีได้หลายรายการ |
| products | 1:N | cart_items | 1 สินค้า อยู่ในหลายตะกร้าได้ |
| products | 1:N | order_items | 1 สินค้า ถูกสั่งซื้อหลายครั้ง |
| products | 1:N | reviews | 1 สินค้า มีรีวิวได้หลายรายการ |
| products | 1:N | wishlists | 1 สินค้า ถูกบันทึกโดยหลายผู้ใช้ |
| orders | 1:N | order_items | 1 คำสั่งซื้อ มีได้หลายรายการ |
| orders | 1:1 | payments | 1 คำสั่งซื้อ ชำระเงิน 1 ครั้ง |
| admins | 1:N | products | 1 แอดมิน จัดการได้หลายสินค้า |
