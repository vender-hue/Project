-- =============================================
-- VELURA Fashion E-Commerce Database
-- MySQL / MariaDB
-- =============================================

CREATE DATABASE IF NOT EXISTS velura_fashion
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE velura_fashion;

-- =============================================
-- 1. ตาราง: ผู้ใช้งาน (Users)
-- =============================================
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
) ENGINE=InnoDB;

-- =============================================
-- 2. ตาราง: ผู้ดูแลระบบ (Admins)
-- =============================================
CREATE TABLE admins (
    admin_id      INT           PRIMARY KEY AUTO_INCREMENT,
    username      VARCHAR(50)   NOT NULL UNIQUE,
    email         VARCHAR(100)  NOT NULL UNIQUE,
    password_hash VARCHAR(255)  NOT NULL,
    role          VARCHAR(30)   NOT NULL DEFAULT 'admin',
    created_at    DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- =============================================
-- 3. ตาราง: หมวดหมู่สินค้า (Categories)
-- =============================================
CREATE TABLE categories (
    category_id   INT           PRIMARY KEY AUTO_INCREMENT,
    name          VARCHAR(100)  NOT NULL,
    description   TEXT          DEFAULT NULL,
    slug          VARCHAR(100)  NOT NULL UNIQUE,
    image_url     VARCHAR(500)  DEFAULT NULL,
    created_at    DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- =============================================
-- 4. ตาราง: สินค้า (Products)
-- =============================================
CREATE TABLE products (
    product_id     INT            PRIMARY KEY AUTO_INCREMENT,
    category_id    INT            NOT NULL,
    name           VARCHAR(200)   NOT NULL,
    description    TEXT           DEFAULT NULL,
    price          DECIMAL(10,2)  NOT NULL,
    original_price DECIMAL(10,2)  DEFAULT NULL,
    stock_quantity INT            NOT NULL DEFAULT 0,
    image_url      VARCHAR(500)   DEFAULT NULL,
    sizes          VARCHAR(100)   DEFAULT 'S,M,L,XL',
    is_featured    BOOLEAN        NOT NULL DEFAULT FALSE,
    is_new         BOOLEAN        NOT NULL DEFAULT FALSE,
    rating         FLOAT          DEFAULT 0,
    created_at     DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at     DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(category_id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- =============================================
-- 5. ตาราง: ตะกร้าสินค้า (Carts)
-- =============================================
CREATE TABLE carts (
    cart_id     INT           PRIMARY KEY AUTO_INCREMENT,
    user_id     INT           NOT NULL,
    session_id  VARCHAR(100)  DEFAULT NULL,
    created_at  DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at  DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- =============================================
-- 6. ตาราง: รายการในตะกร้า (Cart Items)
-- =============================================
CREATE TABLE cart_items (
    cart_item_id INT         PRIMARY KEY AUTO_INCREMENT,
    cart_id      INT         NOT NULL,
    product_id   INT         NOT NULL,
    quantity     INT         NOT NULL DEFAULT 1,
    size         VARCHAR(10) NOT NULL DEFAULT 'M',
    added_at     DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cart_id)    REFERENCES carts(cart_id)       ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- =============================================
-- 7. ตาราง: คำสั่งซื้อ (Orders)
-- =============================================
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
) ENGINE=InnoDB;

-- =============================================
-- 8. ตาราง: รายการสินค้าในคำสั่งซื้อ (Order Items)
-- =============================================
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
) ENGINE=InnoDB;

-- =============================================
-- 9. ตาราง: การชำระเงิน (Payments)
-- =============================================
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
) ENGINE=InnoDB;

-- =============================================
-- 10. ตาราง: รีวิวสินค้า (Reviews)
-- =============================================
CREATE TABLE reviews (
    review_id   INT      PRIMARY KEY AUTO_INCREMENT,
    user_id     INT      NOT NULL,
    product_id  INT      NOT NULL,
    rating      INT      NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment     TEXT     DEFAULT NULL,
    created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id)    REFERENCES users(user_id)       ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- =============================================
-- 11. ตาราง: รายการโปรด (Wishlists)
-- =============================================
CREATE TABLE wishlists (
    wishlist_id INT      PRIMARY KEY AUTO_INCREMENT,
    user_id     INT      NOT NULL,
    product_id  INT      NOT NULL,
    added_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_wishlist (user_id, product_id),
    FOREIGN KEY (user_id)    REFERENCES users(user_id)       ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
) ENGINE=InnoDB;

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


-- =============================================
-- ข้อมูลตัวอย่าง (Sample Data)
-- =============================================

-- ผู้ดูแลระบบ
INSERT INTO admins (username, email, password_hash, role) VALUES
('admin', 'admin@velura.com', '$2b$10$xJwL5vVng3QzGPBhk5m9neHashedPassword', 'super_admin');

-- ผู้ใช้งานตัวอย่าง
INSERT INTO users (username, email, password_hash, full_name, phone, address) VALUES
('somchai', 'somchai@email.com', '$2b$10$HashedPassword1', 'สมชาย ใจดี', '081-234-5678', '123 ถ.สุขุมวิท กรุงเทพฯ 10110'),
('somying', 'somying@email.com', '$2b$10$HashedPassword2', 'สมหญิง รักสวย', '089-876-5432', '456 ถ.พหลโยธิน กรุงเทพฯ 10400'),
('wichai',  'wichai@email.com',  '$2b$10$HashedPassword3', 'วิชัย เก่งกาจ', '062-111-2222', '789 ถ.รัชดาฯ กรุงเทพฯ 10310');

-- หมวดหมู่สินค้า
INSERT INTO categories (name, description, slug, image_url) VALUES
('เสื้อผ้าผู้ชาย',   'คอลเลกชันเสื้อผ้าผู้ชายสไตล์มินิมอล',    'mens',        '/images/cat-mens.jpg'),
('เสื้อผ้าผู้หญิง',   'แฟชั่นผู้หญิงร่วมสมัยที่ทันสมัย',        'womens',      '/images/cat-womens.jpg'),
('เครื่องประดับ',    'เครื่องประดับดีไซน์เรียบหรู',             'accessories', '/images/cat-acc.jpg'),
('รองเท้า',        'รองเท้าแฟชั่นคุณภาพสูง',               'shoes',       '/images/cat-shoes.jpg');

-- สินค้า
INSERT INTO products (category_id, name, description, price, original_price, stock_quantity, image_url, sizes, is_featured, is_new, rating) VALUES
(1, 'เสื้อยืด Minimal Classic',   'เสื้อยืดคอกลมผ้าคอตตอน 100% สไตล์มินิมอล',          590.00,  790.00,  120, '/images/prod-1.jpg', 'S,M,L,XL',     TRUE,  TRUE,  4.8),
(1, 'กางเกงขายาว Slim Fit',      'กางเกงขายาวทรง Slim Fit ผ้ายืดใส่สบาย',            1290.00, 1590.00, 85,  '/images/prod-2.jpg', 'S,M,L,XL',     TRUE,  FALSE, 4.5),
(2, 'เดรสสั้นลายดอก',            'เดรสสั้นลายดอกผ้าชีฟอง ใส่ได้ทุกโอกาส',             1490.00, NULL,    60,  '/images/prod-3.jpg', 'S,M,L',        TRUE,  TRUE,  4.9),
(2, 'เสื้อเชิ้ตผู้หญิง Oversized', 'เสื้อเชิ้ตทรง Oversized สไตล์สตรีท',               890.00,  1190.00, 95,  '/images/prod-4.jpg', 'S,M,L,XL',     FALSE, TRUE,  4.3),
(3, 'สร้อมคอ Minimal Chain',     'สร้อยคอโซ่สแตนเลสชุบทอง ดีไซน์เรียบหรู',            690.00,  NULL,    200, '/images/prod-5.jpg', 'Free Size',    TRUE,  FALSE, 4.7),
(3, 'แว่นกันแดด Urban Style',    'แว่นกันแดดกรอบโลหะ เลนส์ UV400',                  1290.00, 1590.00, 75,  '/images/prod-6.jpg', 'Free Size',    FALSE, TRUE,  4.4),
(4, 'รองเท้าผ้าใบ Street Walk',  'รองเท้าผ้าใบสไตล์สตรีท พื้นนุ่มใส่สบาย',             1890.00, 2290.00, 50,  '/images/prod-7.jpg', '39,40,41,42,43', TRUE,  TRUE,  4.6),
(4, 'รองเท้าบูทหนัง Chelsea',   'รองเท้าบูทหนังแท้ทรง Chelsea คลาสสิก',             2490.00, NULL,    35,  '/images/prod-8.jpg', '39,40,41,42,43', FALSE, FALSE, 4.8);

-- คำสั่งซื้อ
INSERT INTO orders (user_id, order_number, total_amount, shipping_fee, status, shipping_address, shipping_name, shipping_phone, tracking_number, payment_method) VALUES
(1, 'VLR-20260301-001', 1880.00, 0.00,  'delivered',  '123 ถ.สุขุมวิท กรุงเทพฯ 10110',  'สมชาย ใจดี',     '081-234-5678', 'TH12345678901', 'credit_card'),
(2, 'VLR-20260305-002', 2380.00, 50.00, 'shipped',    '456 ถ.พหลโยธิน กรุงเทพฯ 10400',  'สมหญิง รักสวย',  '089-876-5432', 'TH98765432101', 'bank_transfer'),
(1, 'VLR-20260310-003', 1890.00, 0.00,  'preparing',  '123 ถ.สุขุมวิท กรุงเทพฯ 10110',  'สมชาย ใจดี',     '081-234-5678', NULL,            'cod'),
(3, 'VLR-20260315-004', 3180.00, 0.00,  'pending',    '789 ถ.รัชดาฯ กรุงเทพฯ 10310',    'วิชัย เก่งกาจ',   '062-111-2222', NULL,            'promptpay');

-- รายการสินค้าในคำสั่งซื้อ
INSERT INTO order_items (order_id, product_id, product_name, quantity, size, unit_price, subtotal) VALUES
(1, 1, 'เสื้อยืด Minimal Classic',    2, 'L',  590.00,  1180.00),
(1, 5, 'สร้อมคอ Minimal Chain',      1, 'Free Size', 690.00, 690.00),
(2, 3, 'เดรสสั้นลายดอก',             1, 'M',  1490.00, 1490.00),
(2, 4, 'เสื้อเชิ้ตผู้หญิง Oversized',  1, 'L',  890.00,  890.00),
(3, 7, 'รองเท้าผ้าใบ Street Walk',    1, '42', 1890.00, 1890.00),
(4, 2, 'กางเกงขายาว Slim Fit',       1, 'M',  1290.00, 1290.00),
(4, 7, 'รองเท้าผ้าใบ Street Walk',    1, '41', 1890.00, 1890.00);

-- การชำระเงิน
INSERT INTO payments (order_id, payment_method, payment_status, amount, transaction_id, paid_at) VALUES
(1, 'credit_card',   'completed', 1880.00, 'TXN-CC-20260301-001',  '2026-03-01 14:30:00'),
(2, 'bank_transfer', 'completed', 2380.00, 'TXN-BT-20260305-002',  '2026-03-05 10:15:00'),
(3, 'cod',           'pending',   1890.00, NULL,                    NULL),
(4, 'promptpay',     'completed', 3180.00, 'TXN-PP-20260315-004',  '2026-03-15 09:45:00');

-- รีวิวสินค้า
INSERT INTO reviews (user_id, product_id, rating, comment) VALUES
(1, 1, 5, 'เนื้อผ้าดีมาก ใส่สบาย คุ้มค่าเงินครับ'),
(2, 3, 5, 'ชุดสวยมากค่ะ ผ้าดี ใส่ไปงานได้เลย'),
(1, 5, 4, 'สร้อยสวย ดีไซน์เรียบหรู แต่อยากให้ยาวกว่านี้นิดนึง'),
(3, 7, 5, 'รองเท้าพื้นนุ่มมาก ใส่เดินทั้งวันไม่เมื่อย'),
(2, 4, 4, 'ทรงสวย ผ้าดี แต่ไซส์ใหญ่กว่าปกตินิดนึงค่ะ'),
(3, 2, 5, 'กางเกงทรงสวย ผ้ายืดใส่สบายมากครับ');

-- รายการโปรด
INSERT INTO wishlists (user_id, product_id) VALUES
(1, 3),
(1, 7),
(2, 1),
(2, 7),
(3, 3),
(3, 5);

-- ตะกร้าสินค้า
INSERT INTO carts (user_id) VALUES
(1), (2), (3);

-- รายการในตะกร้า
INSERT INTO cart_items (cart_id, product_id, quantity, size) VALUES
(1, 8, 1, '42'),
(2, 6, 1, 'Free Size'),
(2, 1, 2, 'M'),
(3, 3, 1, 'S');
