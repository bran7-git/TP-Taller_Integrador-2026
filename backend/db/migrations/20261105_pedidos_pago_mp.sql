BEGIN;

ALTER TABLE public.pedidos
ADD COLUMN IF NOT EXISTS estado_pago VARCHAR(30) NOT NULL DEFAULT 'legacy';

ALTER TABLE public.pedidos
ADD COLUMN IF NOT EXISTS stock_descontado BOOLEAN NOT NULL DEFAULT TRUE;

ALTER TABLE public.pedidos
ADD COLUMN IF NOT EXISTS mp_order_id VARCHAR(100);

ALTER TABLE public.pedidos
ADD COLUMN IF NOT EXISTS mp_idempotency_key UUID;

ALTER TABLE public.pedidos
ADD COLUMN IF NOT EXISTS fecha_pago TIMESTAMP WITHOUT TIME ZONE;

CREATE UNIQUE INDEX IF NOT EXISTS idx_pedidos_mp_order_id
ON public.pedidos(mp_order_id)
WHERE mp_order_id IS NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS idx_pedidos_mp_idempotency_key
ON public.pedidos(mp_idempotency_key)
WHERE mp_idempotency_key IS NOT NULL;

COMMIT;
