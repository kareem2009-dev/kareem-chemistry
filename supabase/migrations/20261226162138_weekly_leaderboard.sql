-- Weekly opt-in leaderboard. Service role only; public access is through the Cloudflare API.
CREATE TABLE public.leaderboard_participants (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  alias text NOT NULL CHECK (char_length(alias) BETWEEN 2 AND 24),
  opted_in boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX leaderboard_participants_alias_lower_uq
  ON public.leaderboard_participants (lower(alias));
ALTER TABLE public.leaderboard_participants ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.leaderboard_participants FROM PUBLIC, anon, authenticated;
GRANT ALL ON TABLE public.leaderboard_participants TO service_role;

CREATE INDEX question_attempt_answers_leaderboard_week_idx
  ON public.question_attempt_answers (created_at, attempt_id, question_id)
  WHERE is_correct IS TRUE;

CREATE OR REPLACE VIEW public.weekly_leaderboard
WITH (security_invoker = true) AS
SELECT p.alias,
       COUNT(DISTINCT answer.question_id)::integer AS correct_answers,
       (COUNT(DISTINCT answer.question_id) * 10)::integer AS points
FROM public.leaderboard_participants AS p
JOIN public.question_attempts AS attempt ON attempt.user_id = p.user_id
JOIN public.question_attempt_answers AS answer ON answer.attempt_id = attempt.id
WHERE p.opted_in IS TRUE
  AND answer.is_correct IS TRUE
  AND answer.created_at >= (date_trunc('week', timezone('UTC', now())) AT TIME ZONE 'UTC')
GROUP BY p.user_id, p.alias;
REVOKE ALL ON TABLE public.weekly_leaderboard FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.weekly_leaderboard TO service_role;

INSERT INTO public.admin_questions
  (title, chapter, difficulty, question, options, correct_answer, explanation, enabled)
SELECT v.title, v.chapter, v.difficulty, v.question, v.options, v.correct_answer, v.explanation, v.enabled
FROM (VALUES
(E'لوحة الشرف 2027 - سؤال 01', E'الباب الأول: العناصر الانتقالية', E'متوسط', E'أي العناصر التالية لا يُعد عنصرًا انتقاليًا؟', E'["{Fe}","{Cu}","{Zn}","{Mn}"]'::jsonb, 2, E'الخارصين {Zn}: توزيعه {3d10 4s2} وأيونه {Zn^2+} {3d10}، فأوربيتالات d مكتملة في الذرة وفي الأيون، أما العنصر الانتقالي فله (أو لأحد أيوناته) أوربيتال d غير مكتمل.', true),
(E'لوحة الشرف 2027 - سؤال 02', E'الباب الأول: العناصر الانتقالية', E'متوسط', E'التوزيع الإلكتروني لذرة الكروم {Cr} (العدد الذري 24) هو:', E'["{[Ar] 3d4 4s2}","{[Ar] 3d5 4s1}","{[Ar] 3d6}","{[Ar] 4s2 4p4}"]'::jsonb, 1, E'يتخذ الكروم {3d5 4s1} لأن نصف الامتلاء في المستوى d يعطي ثباتًا أكبر.', true),
(E'لوحة الشرف 2027 - سؤال 03', E'الباب الثاني: التحليل الكيميائي', E'متوسط', E'عند إضافة {HCl} المخفف إلى ملح مجهول يتصاعد غاز يعكّر ماء الجير، فالأنيون هو:', E'["كلوريد","كربونات","كبريتات","نيترات"]'::jsonb, 1, E'الكربونات تتحلل بالحمض المخفف وينتج غاز {CO2} الذي يعكّر ماء الجير.', true),
(E'لوحة الشرف 2027 - سؤال 04', E'الباب الثاني: التحليل الكيميائي', E'متوسط', E'الغاز الذي له رائحة خانقة ويُخضّر ورقة مبللة بثنائي كرومات البوتاسيوم المحمضة هو:', E'["{CO2}","{SO2}","{H2S}","{NO2}"]'::jsonb, 1, E'{SO2} الناتج من تفاعل الكبريتيت مع الحمض المخفف يختزل الكرومات البرتقالية إلى كروم III الأخضر.', true),
(E'لوحة الشرف 2027 - سؤال 05', E'الباب الثالث: الاتزان الكيميائي', E'متوسط', E'عند حالة الاتزان الكيميائي يكون:', E'["معدل التفاعل الطردي = معدل التفاعل العكسي","التفاعل قد توقف تمامًا","تركيز المتفاعلات = تركيز النواتج","الحرارة ثابتة دائمًا"]'::jsonb, 0, E'الاتزان ديناميكي: يستمر التفاعلان بنفس المعدل فتبقى التراكيز ثابتة.', true),
(E'لوحة الشرف 2027 - سؤال 06', E'الباب الثالث: الاتزان الكيميائي', E'متوسط', E'تعبير ثابت الاتزان للتفاعل {N2 + 3H2 == 2NH3}:', E'["{Kc = [NH3]/([N2][H2])}","{Kc = [NH3]^2/([N2][H2]^3)}","{Kc = [N2][H2]^3/[NH3]^2}","{Kc = 2[NH3]/(3[H2][N2])}"]'::jsonb, 1, E'النواتج في البسط والمتفاعلات في المقام، وترتفع التراكيز لأسس تساوي معاملاتها.', true),
(E'لوحة الشرف 2027 - سؤال 07', E'الباب الرابع: الكيمياء الكهربية', E'متوسط', E'في الخلية الجلفانية يحدث عند الأنود:', E'["اختزال","أكسدة","تعادل","ترسيب دائمًا"]'::jsonb, 1, E'الأنود قطب الأكسدة والكاثود قطب الاختزال (قاعدة: أنود = أكسدة).', true),
(E'لوحة الشرف 2027 - سؤال 08', E'الباب الرابع: الكيمياء الكهربية', E'متوسط', E'جهد الخلية القياسي لخلية {Zn/Cu} علمًا بأن {E°(Zn^2+/Zn) = -0.76 V} و{E°(Cu^2+/Cu) = +0.34 V}:', E'["0.42 V","1.10 V","-1.10 V","0.76 V"]'::jsonb, 1, E'{E°cell = E°cathode − E°anode = 0.34 − (−0.76) = 1.10 V}.', true),
(E'لوحة الشرف 2027 - سؤال 09', E'الباب الخامس: الكيمياء العضوية', E'متوسط', E'الصيغة العامة للألكينات مفتوحة السلسلة التي تحتوي رابطة ثنائية واحدة:', E'["{CnH2n+2}","{CnH2n}","{CnH2n-2}","{CnHn}"]'::jsonb, 1, E'الألكينات تحتوي رابطة ثنائية واحدة: {C2H4}, {C3H6}, ...', true),
(E'لوحة الشرف 2027 - سؤال 10', E'الباب الخامس: الكيمياء العضوية', E'متوسط', E'المركب {CH3CH2OH} هو:', E'["الإيثانال","الإيثانول","حمض الإيثانويك","إيثيلين"]'::jsonb, 1, E'مجموعة الهيدروكسيل {-OH} على سلسلة من ذرتين كربون: الإيثانول.', true)
) AS v(title, chapter, difficulty, question, options, correct_answer, explanation, enabled)
WHERE NOT EXISTS (SELECT 1 FROM public.admin_questions AS old WHERE old.title = v.title);
