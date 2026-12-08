create table orders (
  id bigint generated always
    as identity primary key,
  customer text not null,
  items jsonb not null,
  status text not null default 'recibido'
    check (status in (
      'recibido', 'preparando',
      'en_camino', 'entregado')),
  created_at timestamptz
    not null default now()
);

create index orders_status_idx
  on orders (status, created_at desc);
