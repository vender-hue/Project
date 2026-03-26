# ER Diagram

```mermaid
erDiagram
    USERS {
        int user_id PK
        string username
        string email
        string password_hash
        string full_name
        string phone
        string address
        datetime created_at
        datetime updated_at
    }

    ADMINS {
        int admin_id PK
        string username
        string email
        string password_hash
        string role
        datetime created_at
    }

    CATEGORIES {
        int category_id PK
        string name
        string description
        string image_url
        datetime created_at
    }

    PRODUCTS {
        int product_id PK
        int category_id FK
        string name
        string description
        decimal price
        int stock_quantity
        string image_url
        boolean is_featured
        datetime created_at
        datetime updated_at
    }

    CARTS {
        int cart_id PK
        int user_id FK
        datetime created_at
        datetime updated_at
    }

    CART_ITEMS {
        int cart_item_id PK
        int cart_id FK
        int product_id FK
        int quantity
        string size
        datetime added_at
    }

    ORDERS {
        int order_id PK
        int user_id FK
        string order_number
        decimal total_amount
        string status
        string shipping_address
        string tracking_number
        datetime created_at
        datetime updated_at
    }

    ORDER_ITEMS {
        int order_item_id PK
        int order_id FK
        int product_id FK
        int quantity
        string size
        decimal unit_price
        decimal subtotal
    }

    PAYMENTS {
        int payment_id PK
        int order_id FK
        string payment_method
        string payment_status
        decimal amount
        string transaction_id
        datetime paid_at
    }

    REVIEWS {
        int review_id PK
        int user_id FK
        int product_id FK
        int rating
        string comment
        datetime created_at
    }

    USERS ||--o{ CARTS : "has"
    USERS ||--o{ ORDERS : "places"
    USERS ||--o{ REVIEWS : "writes"
    CATEGORIES ||--o{ PRODUCTS : "contains"
    CARTS ||--o{ CART_ITEMS : "has"
    PRODUCTS ||--o{ CART_ITEMS : "added_to"
    PRODUCTS ||--o{ ORDER_ITEMS : "included_in"
    PRODUCTS ||--o{ REVIEWS : "receives"
    ORDERS ||--o{ ORDER_ITEMS : "contains"
    ORDERS ||--|| PAYMENTS : "paid_by"
    ADMINS ||--o{ PRODUCTS : "manages"
```

# Flowchart Diagram - Order Matching Engine

```mermaid
graph TD
    A[New Order Arrives] --> B{Order Type?}
    B -- MARKET --> C[Match at Best Available Price]
    B -- LIMIT --> D{Can Match?}
    
    C --> E{Liquidity Available?}
    E -- Yes --> F[Match & Generate Trade]
    E -- No --> H[Reject / Partial Fill]
    
    D -- Yes --> F
    D -- No --> G[Add to Order Book]
    
    F --> I{Fully Filled?}
    I -- Yes --> J[Order Complete]
    I -- No --> K[Order Status: PARTIAL Remaining]
```