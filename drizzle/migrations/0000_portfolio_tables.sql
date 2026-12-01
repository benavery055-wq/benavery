CREATE TABLE public.guestbook_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 40),
  emoji text NOT NULL DEFAULT '👋' CHECK (char_length(emoji) <= 8),
  color text NOT NULL DEFAULT 'sun' CHECK (color IN ('sun','berry','mint','sky','grape')),
  message text NOT NULL CHECK (char_length(message) BETWEEN 1 AND 200),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT ON public.guestbook_entries TO anon, authenticated;
GRANT ALL ON public.guestbook_entries TO service_role;
ALTER TABLE public.guestbook_entries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read guestbook" ON public.guestbook_entries FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Anyone can sign guestbook" ON public.guestbook_entries FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE INDEX guestbook_created_idx ON public.guestbook_entries (created_at DESC);

CREATE TABLE public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
  topic text NOT NULL CHECK (char_length(topic) <= 40),
  message text NOT NULL CHECK (char_length(message) BETWEEN 1 AND 2000),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.contact_messages TO anon, authenticated;
GRANT ALL ON public.contact_messages TO service_role;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can send a message" ON public.contact_messages FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE TABLE public.bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
  meeting_type text NOT NULL CHECK (meeting_type IN ('coffee','deep-dive','freelance')),
  booking_date date NOT NULL,
  slot text NOT NULL CHECK (slot ~ '^[0-2][0-9]:[0-5][0-9]$'),
  note text CHECK (char_length(note) <= 1000),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (booking_date, slot)
);
GRANT INSERT ON public.bookings TO anon, authenticated;
GRANT ALL ON public.bookings TO service_role;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can book" ON public.bookings FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE OR REPLACE FUNCTION public.get_taken_slots(_date date)
RETURNS SETOF text LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT slot FROM public.bookings WHERE booking_date = _date
$$;
GRANT EXECUTE ON FUNCTION public.get_taken_slots(date) TO anon, authenticated;