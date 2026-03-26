CREATE TABLE vendors (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    contact VARCHAR(100),
    rating FLOAT
);

CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    sku VARCHAR(50),
    unit_price FLOAT,
    stock_level INT
);

CREATE TABLE purchase_orders (
    id SERIAL PRIMARY KEY,
    reference_no VARCHAR(50),
    vendor_id INT REFERENCES vendors(id),
    total_amount FLOAT,
    status VARCHAR(20)
);

CREATE TABLE purchase_order_items (
    id SERIAL PRIMARY KEY,
    po_id INT REFERENCES purchase_orders(id),
    product_id INT REFERENCES products(id),
    quantity INT
);