DROP POLICY IF EXISTS "Anyone can book" ON public.bookings;
CREATE POLICY "Anyone can book" ON public.bookings FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 100
  AND char_length(email) BETWEEN 3 AND 255 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(meeting_type) BETWEEN 1 AND 40
  AND char_length(slot) BETWEEN 1 AND 10
  AND (note IS NULL OR char_length(note) <= 1000)
  AND booking_date >= current_date - 1
);
DROP POLICY IF EXISTS "Anyone can send a message" ON public.contact_messages;
CREATE POLICY "Anyone can send a message" ON public.contact_messages FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 100
  AND char_length(email) BETWEEN 3 AND 255 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(topic) BETWEEN 1 AND 40
  AND char_length(btrim(message)) BETWEEN 1 AND 2000
);
DROP POLICY IF EXISTS "Anyone can sign guestbook" ON public.guestbook_entries;
CREATE POLICY "Anyone can sign guestbook" ON public.guestbook_entries FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 40
  AND char_length(btrim(message)) BETWEEN 1 AND 200
  AND char_length(emoji) BETWEEN 1 AND 16
  AND color IN ('sun','berry','mint','sky','grape')
);