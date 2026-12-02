
-- Insertar productos
INSERT INTO productos (nombre, marca, descripcion, precio, imagen_url)
VALUES
    ('Air Force 1', 'Nike', 'Zapatilla urbana blanca', 150000.00, NULL),
    ('Suede Classic', 'Puma', 'Zapatilla clásica de gamuza', 110000.00, NULL),
    ('Forum Low', 'Adidas', 'Zapatilla urbana de perfil bajo', 135000.00, NULL);

-- Insertar talles
INSERT INTO talles (numero)
VALUES
    (38),
    (39),
    (40),
    (41),
    (42),
    (43);

-- Insertar color inicial
INSERT INTO colores (nombre, codigo_hex)
VALUES
    ('Sin especificar', NULL);

-- Insertar stock inicial para cada producto, talle y color
INSERT INTO stock_productos (producto_id, talle_id, color_id, cantidad)
SELECT
    p.id,
    t.id,
    c.id,
    CASE
        WHEN p.nombre = 'Air Force 1' THEN 8
        WHEN p.nombre = 'Suede Classic' THEN 5
        WHEN p.nombre = 'Forum Low' THEN 10
    END
FROM productos p
CROSS JOIN talles t
CROSS JOIN colores c
WHERE c.nombre = 'Sin especificar'
  AND p.nombre IN ('Air Force 1', 'Suede Classic', 'Forum Low');
