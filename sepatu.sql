CREATE TABLE barang_sepatu (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nama_sepatu TEXT NOT NULL,
    merek TEXT,
    ukuran INTEGER,
    harga INTEGER NOT NULL,
    stok INTEGER DEFAULT 0,
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT NOW(),
    is_deleted BOOLEAN DEFAULT FALSE
);