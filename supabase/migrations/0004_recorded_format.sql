-- Sessions (and courses) can be recorded, to watch any time.
alter type delivery_format add value if not exists 'recorded';
