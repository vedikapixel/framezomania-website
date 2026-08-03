CREATE TABLE public.involvement_submissions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('volunteer','partner','story')),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  organisation TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);
GRANT ALL ON public.involvement_submissions TO service_role;
ALTER TABLE public.involvement_submissions ENABLE ROW LEVEL SECURITY;