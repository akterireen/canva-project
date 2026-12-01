(() => {
  const localeCodes = ["en", "ja", "es", "zh", "ko", "fr", "pt", "ar", "hi"];
  const localeNames = {
    en: "English",
    ja: "日本語",
    es: "Español",
    zh: "中文",
    ko: "한국어",
    fr: "Français",
    pt: "Português",
    ar: "العربية",
    hi: "हिन्दी"
  };
  const rows = [
    ["Language", "言語", "Idioma", "语言", "언어", "Langue", "Idioma", "اللغة", "भाषा"],
    ["PERSONAL LEARNING OS", "パーソナル学習スタジオ", "ESTUDIO PERSONAL DE APRENDIZAJE", "个人学习空间", "개인 학습 스튜디오", "STUDIO D’APPRENTISSAGE PERSONNEL", "ESTÚDIO PESSOAL DE APRENDIZAGEM", "مساحة التعلم الشخصية", "व्यक्तिगत शिक्षण स्टूडियो"],
    ["YOUR SPACE TO GROW", "成長するための場所", "TU ESPACIO PARA CRECER", "成长空间", "성장하는 공간", "VOTRE ESPACE POUR PROGRESSER", "SEU ESPAÇO PARA CRESCER", "مساحتك للنمو", "आगे बढ़ने की जगह"],
    ["Show up.", "今日も続けよう。", "Preséntate.", "坚持练习。", "오늘도 시작해요.", "Soyez au rendez-vous.", "Apareça.", "اظهر كل يوم.", "हर दिन शुरुआत करें।"],
    ["Learn something.", "何かを学ぼう。", "Aprende algo.", "学点新东西。", "무언가를 배워요.", "Apprenez quelque chose.", "Aprenda algo.", "تعلّم شيئًا جديدًا.", "कुछ नया सीखें।"],
    ["Repeat.", "繰り返そう。", "Repite.", "不断练习。", "반복해요.", "Recommencez.", "Repita.", "كرّر.", "दोहराएँ।"],
    ["Practice Japanese, English, and technology at your own pace.", "自分のペースで日本語、英語、テクノロジーを練習しましょう。", "Practica japonés, inglés y tecnología a tu ritmo.", "按自己的节奏练习日语、英语和技术。", "자신의 속도로 일본어, 영어, 기술을 연습하세요.", "Pratiquez le japonais, l’anglais et la technologie à votre rythme.", "Pratique japonês, inglês e tecnologia no seu ritmo.", "अपनी गति से जापानी, अंग्रेज़ी और तकनीक का अभ्यास करें।", "अपनी गति से जापानी, अंग्रेज़ी और तकनीक का अभ्यास करें।"],
    ["LANGUAGES · CODE · PROGRESS", "言語 · コード · 成長", "IDIOMAS · CÓDIGO · PROGRESO", "语言 · 编程 · 进步", "언어 · 코드 · 성장", "LANGUES · CODE · PROGRÈS", "IDIOMAS · CÓDIGO · PROGRESSO", "اللغات · البرمجة · التقدم", "भाषाएँ · कोड · प्रगति"],
    ["WELCOME BACK", "おかえりなさい", "TE DAMOS LA BIENVENIDA", "欢迎回来", "다시 오신 것을 환영합니다", "BON RETOUR", "BEM-VINDO DE VOLTA", "مرحبًا بعودتك", "वापसी पर स्वागत है"],
    ["Sign in to SkillLab", "SkillLabにサインイン", "Inicia sesión en SkillLab", "登录 SkillLab", "SkillLab에 로그인", "Se connecter à SkillLab", "Entrar no SkillLab", "سجّل الدخول إلى SkillLab", "SkillLab में साइन इन करें"],
    ["Use a local profile to keep your progress together.", "ローカルプロフィールで学習の進捗を管理します。", "Usa un perfil local para guardar tu progreso.", "使用本地个人资料保存学习进度。", "로컬 프로필로 학습 진행 상황을 저장하세요.", "Utilisez un profil local pour conserver votre progression.", "Use um perfil local para guardar seu progresso.", "استخدم ملفًا محليًا لحفظ تقدمك.", "प्रगति सहेजने के लिए स्थानीय प्रोफ़ाइल का उपयोग करें।"],
    ["Display name", "表示名", "Nombre para mostrar", "显示名称", "표시 이름", "Nom affiché", "Nome de exibição", "الاسم المعروض", "प्रदर्शित नाम"],
    ["Your name", "名前", "Tu nombre", "你的名字", "이름", "Votre nom", "Seu nome", "اسمك", "आपका नाम"],
    ["Email address", "メールアドレス", "Correo electrónico", "电子邮箱", "이메일 주소", "Adresse e-mail", "E-mail", "البريد الإلكتروني", "ईमेल पता"],
    ["Password", "パスワード", "Contraseña", "密码", "비밀번호", "Mot de passe", "Senha", "كلمة المرور", "पासवर्ड"],
    ["Enter any password", "任意のパスワードを入力", "Escribe cualquier contraseña", "输入任意密码", "아무 비밀번호나 입력하세요", "Saisissez n’importe quel mot de passe", "Digite qualquer senha", "أدخل أي كلمة مرور", "कोई भी पासवर्ड दर्ज करें"],
    ["Forgot password?", "パスワードを忘れましたか？", "¿Olvidaste tu contraseña?", "忘记密码？", "비밀번호를 잊으셨나요?", "Mot de passe oublié ?", "Esqueceu a senha?", "هل نسيت كلمة المرور؟", "पासवर्ड भूल गए?"],
    ["Continue to SkillLab →", "SkillLabを続ける →", "Continuar a SkillLab →", "继续使用 SkillLab →", "SkillLab 계속하기 →", "Continuer vers SkillLab →", "Continuar para o SkillLab →", "المتابعة إلى SkillLab →", "SkillLab पर जारी रखें →"],
    ["New here? Create a local profile", "初めてですか？ローカルプロフィールを作成", "¿Nuevo? Crea un perfil local", "新用户？创建本地个人资料", "처음이신가요? 로컬 프로필 만들기", "Nouveau ? Créez un profil local", "Novo por aqui? Crie um perfil local", "جديد هنا؟ أنشئ ملفًا محليًا", "नए हैं? स्थानीय प्रोफ़ाइल बनाएँ"],
    ["Already have a profile? Sign in", "プロフィールをお持ちですか？サインイン", "¿Ya tienes un perfil? Inicia sesión", "已有个人资料？登录", "이미 프로필이 있나요? 로그인", "Vous avez déjà un profil ? Connectez-vous", "Já tem um perfil? Entre", "لديك ملف بالفعل؟ سجّل الدخول", "पहले से प्रोफ़ाइल है? साइन इन करें"],
    ["CREATE YOUR PROFILE", "プロフィールを作成", "CREA TU PERFIL", "创建个人资料", "프로필 만들기", "CRÉEZ VOTRE PROFIL", "CRIE SEU PERFIL", "أنشئ ملفك الشخصي", "अपनी प्रोफ़ाइल बनाएँ"],
    ["Join SkillLab", "SkillLabを始める", "Únete a SkillLab", "加入 SkillLab", "SkillLab 시작하기", "Rejoindre SkillLab", "Comece no SkillLab", "انضم إلى SkillLab", "SkillLab से जुड़ें"],
    ["Create a profile saved only in this browser.", "このブラウザーだけに保存されるプロフィールを作成します。", "Crea un perfil que solo se guarda en este navegador.", "创建仅保存在此浏览器中的个人资料。", "이 브라우저에만 저장되는 프로필을 만드세요.", "Créez un profil enregistré uniquement dans ce navigateur.", "Crie um perfil salvo apenas neste navegador.", "أنشئ ملفًا يُحفظ في هذا المتصفح فقط.", "ऐसी प्रोफ़ाइल बनाएँ जो केवल इस ब्राउज़र में सहेजी जाए।"],
    ["Create local profile", "ローカルプロフィールを作成", "Crear perfil local", "创建本地个人资料", "로컬 프로필 만들기", "Créer un profil local", "Criar perfil local", "إنشاء ملف محلي", "स्थानीय प्रोफ़ाइल बनाएँ"],
    ["WORKSPACE", "ワークスペース", "ESPACIO DE TRABAJO", "工作区", "작업 공간", "ESPACE DE TRAVAIL", "ESPAÇO DE TRABALHO", "مساحة العمل", "कार्यक्षेत्र"],
    ["Practice lab", "練習ラボ", "Laboratorio de práctica", "练习中心", "연습실", "Atelier de pratique", "Laboratório de prática", "مختبر التدريب", "अभ्यास केंद्र"],
    ["My progress", "学習の進捗", "Mi progreso", "我的进度", "내 학습 현황", "Ma progression", "Meu progresso", "تقدمي", "मेरी प्रगति"],
    ["History", "履歴", "Historial", "历史记录", "기록", "Historique", "Histórico", "السجل", "इतिहास"],
    ["YOUR SPACE", "あなたのスペース", "TU ESPACIO", "你的空间", "나의 공간", "VOTRE ESPACE", "SEU ESPAÇO", "مساحتك", "आपकी जगह"],
    ["One session at a time.", "一度に一つのセッション。", "Una sesión a la vez.", "一次专注一个学习时段。", "한 번에 한 세션씩.", "Une séance à la fois.", "Uma sessão de cada vez.", "جلسة واحدة في كل مرة.", "एक बार में एक सत्र।"],
    ["Choose a track, set your pace, and keep building your skills.", "学習内容とペースを選び、スキルを伸ばしましょう。", "Elige un tema, marca tu ritmo y sigue desarrollando tus habilidades.", "选择学习方向和节奏，持续提升技能。", "주제와 속도를 정하고 실력을 키워 보세요.", "Choisissez un parcours, votre rythme et continuez à progresser.", "Escolha um tema, defina seu ritmo e desenvolva suas habilidades.", "اختر مسارًا وحدد وتيرتك وواصل تطوير مهاراتك.", "विषय चुनें, अपनी गति तय करें और कौशल बढ़ाएँ।"],
    ["Your workspace", "あなたのワークスペース", "Tu espacio", "你的工作区", "내 작업 공간", "Votre espace", "Seu espaço", "مساحة عملك", "आपका कार्यक्षेत्र"],
    ["MY WORKSPACE /", "マイワークスペース /", "MI ESPACIO /", "我的工作区 /", "내 작업 공간 /", "MON ESPACE /", "MEU ESPAÇO /", "مساحة عملي /", "मेरा कार्यक्षेत्र /"],
    ["READY TO PRACTICE", "練習の準備完了", "LISTO PARA PRACTICAR", "准备开始练习", "연습 준비 완료", "PRÊT À PRATIQUER", "PRONTO PARA PRATICAR", "جاهز للتدرب", "अभ्यास के लिए तैयार"],
    ["Return to Practice Lab", "練習ラボに戻る", "Volver al laboratorio", "返回练习中心", "연습실로 돌아가기", "Retour à l’atelier", "Voltar ao laboratório", "العودة إلى مختبر التدريب", "अभ्यास केंद्र पर लौटें"],
    ["Install app", "アプリをインストール", "Instalar app", "安装应用", "앱 설치", "Installer l’application", "Instalar app", "تثبيت التطبيق", "ऐप इंस्टॉल करें"],
    ["Sign out", "サインアウト", "Cerrar sesión", "退出登录", "로그아웃", "Se déconnecter", "Sair", "تسجيل الخروج", "साइन आउट"],
    ["FIELD NOTES /", "フィールドノート /", "NOTAS DE CAMPO /", "每日记录 /", "필드 노트 /", "NOTES DE TERRAIN /", "NOTAS DE CAMPO /", "ملاحظات ميدانية /", "फील्ड नोट्स /"],
    ["Make learning", "学びを", "Haz que aprender", "让学习", "배움을", "Faites de l’apprentissage", "Faça do aprendizado", "اجعل التعلم", "सीखने को"],
    ["part of your day.", "毎日の習慣に。", "parte de tu día.", "成为日常的一部分。", "일상의 일부로.", "une partie de votre journée.", "parte do seu dia.", "جزءًا من يومك.", "अपने दिन का हिस्सा।"],
    ["Languages, code, and concepts — sharpened one session at a time.", "言語、コード、概念を一回ずつ磨きましょう。", "Idiomas, código y conceptos: mejora sesión a sesión.", "通过每次练习提升语言、编程和知识。", "언어와 코드, 개념을 한 세션씩 다듬어 보세요.", "Langues, code et concepts : progressez séance après séance.", "Idiomas, código e conceitos — evolua a cada sessão.", "اللغات والبرمجة والمفاهيم — تطور خطوة بعد خطوة.", "भाषाएँ, कोड और अवधारणाएँ — हर सत्र के साथ निखारें।"],
    ["STUDIO STATUS · READY", "スタジオ状況 · 準備完了", "ESTADO DEL ESTUDIO · LISTO", "学习空间状态 · 就绪", "스튜디오 상태 · 준비 완료", "STATUT DU STUDIO · PRÊT", "STATUS DO ESTÚDIO · PRONTO", "حالة الاستوديو · جاهز", "स्टूडियो स्थिति · तैयार"],
    ["Pick a practice track", "練習する内容を選ぶ", "Elige un área de práctica", "选择练习方向", "연습 주제를 선택하세요", "Choisissez un parcours", "Escolha uma área de prática", "اختر مسارًا للتدرب", "अभ्यास का विषय चुनें"],
    ["Configure your session", "セッションを設定", "Configura tu sesión", "设置学习时段", "세션 설정", "Configurez votre séance", "Configure sua sessão", "إعداد الجلسة", "सत्र सेट करें"],
    ["Skill level", "レベル", "Nivel", "技能等级", "실력 수준", "Niveau", "Nível", "المستوى", "कौशल स्तर"],
    ["Japanese practice type", "日本語の練習タイプ", "Tipo de práctica de japonés", "日语练习类型", "일본어 연습 유형", "Type d’exercice japonais", "Tipo de prática de japonês", "نوع تدريب اليابانية", "जापानी अभ्यास का प्रकार"],
    ["Mixed practice", "総合練習", "Práctica mixta", "混合练习", "종합 연습", "Pratique mixte", "Prática mista", "تدريب متنوع", "मिश्रित अभ्यास"],
    ["Kanji", "漢字", "Kanji", "汉字", "한자", "Kanji", "Kanji", "كانجي", "कांजी"],
    ["Grammar", "文法", "Gramática", "语法", "문법", "Grammaire", "Gramática", "القواعد", "व्याकरण"],
    ["Vocabulary", "語彙", "Vocabulario", "词汇", "어휘", "Vocabulaire", "Vocabulário", "المفردات", "शब्दावली"],
    ["Reading", "読解", "Lectura", "阅读", "읽기", "Lecture", "Leitura", "القراءة", "पठन"],
    ["Listening", "聴解", "Comprensión auditiva", "听力", "듣기", "Compréhension orale", "Compreensão auditiva", "الاستماع", "श्रवण"],
    ["Official JLPT sample questions →", "JLPT公式サンプル問題 →", "Preguntas de muestra oficiales del JLPT →", "JLPT 官方样题 →", "공식 JLPT 샘플 문제 →", "Exemples officiels du JLPT →", "Questões oficiais de amostra do JLPT →", "نماذج أسئلة JLPT الرسمية →", "JLPT के आधिकारिक नमूना प्रश्न →"],
    ["Language / technology", "言語 / テクノロジー", "Lenguaje / tecnología", "语言 / 技术", "언어 / 기술", "Langage / technologie", "Linguagem / tecnologia", "اللغة / التقنية", "भाषा / तकनीक"],
    ["Programming languages", "プログラミング言語", "Lenguajes de programación", "编程语言", "프로그래밍 언어", "Langages de programmation", "Linguagens de programação", "لغات البرمجة", "प्रोग्रामिंग भाषाएँ"],
    ["Frameworks & web", "フレームワークとWeb", "Frameworks y web", "框架与 Web", "프레임워크 및 웹", "Frameworks et web", "Frameworks e web", "أطر العمل والويب", "फ्रेमवर्क और वेब"],
    ["Session length", "セッションの長さ", "Duración de la sesión", "练习时长", "세션 길이", "Durée de la séance", "Duração da sessão", "مدة الجلسة", "सत्र की अवधि"],
    ["05 questions · Quick", "05問 · クイック", "05 preguntas · Rápida", "05 道题 · 快速", "05문제 · 빠르게", "05 questions · Rapide", "05 questões · Rápida", "05 أسئلة · سريع", "05 प्रश्न · तेज़"],
    ["10 questions · Standard", "10問 · 標準", "10 preguntas · Estándar", "10 道题 · 标准", "10문제 · 기본", "10 questions · Standard", "10 questões · Padrão", "10 أسئلة · عادي", "10 प्रश्न · सामान्य"],
    ["15 questions · Extended", "15問 · 拡張", "15 preguntas · Ampliada", "15 道题 · 加长", "15문제 · 길게", "15 questions · Longue", "15 questões · Estendida", "15 أسئلة · مطول", "15 प्रश्न · विस्तृत"],
    ["∞ Unlimited · Endless", "∞ 無制限 · エンドレス", "∞ Ilimitada · Sin fin", "∞ 无限 · 持续练习", "∞ 무제한 · 계속", "∞ Illimitée · Sans fin", "∞ Ilimitada · Sem fim", "∞ غير محدود · مستمر", "∞ असीमित · लगातार"],
    ["Timer pace", "タイマーの速さ", "Ritmo del temporizador", "计时速度", "타이머 속도", "Rythme du minuteur", "Ritmo do cronômetro", "سرعة المؤقت", "टाइमर की गति"],
    ["Slow", "ゆっくり", "Lento", "慢速", "느리게", "Lent", "Lento", "بطيء", "धीमा"],
    ["Medium", "普通", "Medio", "中速", "보통", "Moyen", "Médio", "متوسط", "मध्यम"],
    ["Fast", "速い", "Rápido", "快速", "빠르게", "Rapide", "Rápido", "سريع", "तेज़"],
    ["30 seconds per question · no rush", "1問30秒 · ゆっくり", "30 segundos por pregunta · sin prisa", "每题 30 秒 · 不着急", "문제당 30초 · 여유롭게", "30 secondes par question · prenez votre temps", "30 segundos por questão · sem pressa", "30 ثانية لكل سؤال · دون استعجال", "प्रति प्रश्न 30 सेकंड · आराम से"],
    ["20 seconds per question · steady and focused", "1問20秒 · 集中", "20 segundos por pregunta · ritmo constante", "每题 20 秒 · 稳定专注", "문제당 20초 · 집중", "20 secondes par question · régulier et concentré", "20 segundos por questão · foco constante", "20 ثانية لكل سؤال · تركيز ثابت", "प्रति प्रश्न 20 सेकंड · ध्यान से"],
    ["10 seconds per question · quick-fire mode", "1問10秒 · スピード", "10 segundos por pregunta · modo rápido", "每题 10 秒 · 快速模式", "문제당 10초 · 빠르게", "10 secondes par question · mode éclair", "10 segundos por questão · modo rápido", "10 ثوانٍ لكل سؤال · وضع سريع", "प्रति प्रश्न 10 सेकंड · तेज़ मोड"],
    ["Launch session →", "セッション開始 →", "Iniciar sesión →", "开始练习 →", "세션 시작 →", "Lancer la séance →", "Iniciar sessão →", "ابدأ الجلسة →", "सत्र शुरू करें →"],
    ["Lifetime stats", "全期間の統計", "Estadísticas totales", "累计统计", "전체 통계", "Statistiques globales", "Estatísticas gerais", "الإحصاءات الإجمالية", "कुल आँकड़े"],
    ["ALL TIME", "全期間", "TODO EL TIEMPO", "全部时间", "전체 기간", "TOUT", "TODO O PERÍODO", "كل الوقت", "सभी समय"],
    ["Sessions done", "完了したセッション", "Sesiones completadas", "完成的练习", "완료한 세션", "Séances terminées", "Sessões concluídas", "الجلسات المكتملة", "पूरे किए गए सत्र"],
    ["Answers correct", "正解数", "Respuestas correctas", "答对题数", "정답 수", "Bonnes réponses", "Respostas corretas", "الإجابات الصحيحة", "सही उत्तर"],
    ["DAILY REP", "毎日の練習", "PRÁCTICA DIARIA", "每日练习", "매일 연습", "EXERCICE DU JOUR", "PRÁTICA DIÁRIA", "تدريب يومي", "दैनिक अभ्यास"],
    ["Show up today.", "今日も続けよう。", "Practica hoy.", "今天也来练习。", "오늘도 연습해요.", "Entraînez-vous aujourd’hui.", "Pratique hoje.", "تدرّب اليوم.", "आज अभ्यास करें।"],
    ["One focused session is enough to keep your momentum moving.", "集中した1回のセッションで、学習を続けられます。", "Una sesión enfocada basta para mantener el ritmo.", "一次专注练习就能保持学习动力。", "집중 세션 하나면 꾸준함을 이어갈 수 있어요.", "Une séance concentrée suffit pour garder votre élan.", "Uma sessão focada já mantém seu ritmo.", "جلسة مركزة واحدة تكفي للحفاظ على تقدمك.", "एक केंद्रित सत्र आपकी लय बनाए रखने के लिए पर्याप्त है।"],
    ["Studio note", "スタジオノート", "Nota del estudio", "学习提示", "스튜디오 메모", "Note du studio", "Nota do estúdio", "ملاحظة الاستوديو", "स्टूडियो नोट"],
    ["After each answer, check the explanation. That is where the real practice happens.", "回答の後に解説を確認しましょう。そこから本当の練習が始まります。", "Lee la explicación después de cada respuesta: ahí está el verdadero aprendizaje.", "每次作答后查看解释，真正的练习就在这里。", "답변 후 해설을 확인하세요. 거기서 진짜 연습이 시작됩니다.", "Lisez l’explication après chaque réponse : c’est là que se fait le vrai apprentissage.", "Confira a explicação após cada resposta. É aí que o aprendizado acontece.", "راجع الشرح بعد كل إجابة؛ هناك يبدأ التعلم الحقيقي.", "हर उत्तर के बाद व्याख्या देखें। असली अभ्यास वहीं होता है।"],
    ["Strengths & focus areas", "得意分野と重点分野", "Fortalezas y áreas de enfoque", "优势与重点提升", "강점과 집중 영역", "Points forts et axes de progrès", "Pontos fortes e áreas de foco", "نقاط القوة ومجالات التركيز", "ताकत और ध्यान देने योग्य क्षेत्र"],
    ["Based on your completed answers", "回答結果に基づく", "Según tus respuestas completadas", "根据已完成的回答", "완료한 답변을 기준으로", "Selon vos réponses terminées", "Com base nas respostas concluídas", "بناءً على إجاباتك المكتملة", "आपके पूरे किए गए उत्तरों के आधार पर"],
    ["YOUR PROGRESS", "あなたの進捗", "TU PROGRESO", "你的进度", "내 진행 상황", "VOTRE PROGRESSION", "SEU PROGRESSO", "تقدمك", "आपकी प्रगति"],
    ["Strengths", "得意分野", "Fortalezas", "优势", "강점", "Points forts", "Pontos fortes", "نقاط القوة", "ताकत"],
    ["Topics you’re getting right consistently", "安定して正解できているトピック", "Temas que respondes bien con constancia", "持续答对的主题", "꾸준히 맞히는 주제", "Sujets que vous réussissez régulièrement", "Assuntos que você acerta com frequência", "المواضيع التي تجيب عنها بشكل صحيح باستمرار", "वे विषय जिनमें आप लगातार सही उत्तर देते हैं"],
    ["Focus next", "次に集中すること", "Enfoque siguiente", "下一步重点", "다음 집중 영역", "À travailler ensuite", "Foco seguinte", "مجال التركيز التالي", "अगला ध्यान"],
    ["Topics that could use a little more practice", "もう少し練習が必要なトピック", "Temas que necesitan un poco más de práctica", "还需要多练习的主题", "조금 더 연습이 필요한 주제", "Sujets à pratiquer davantage", "Assuntos que precisam de mais prática", "مواضيع تحتاج إلى مزيد من التدريب", "जिन विषयों पर थोड़ा और अभ्यास चाहिए"],
    ["Your recent completed sessions", "最近完了したセッション", "Tus sesiones completadas recientes", "最近完成的练习", "최근 완료한 세션", "Vos dernières séances terminées", "Suas sessões concluídas recentemente", "جلساتك المكتملة مؤخرًا", "आपके हाल ही में पूरे किए गए सत्र"],
    ["LATEST FIRST", "新しい順", "MÁS RECIENTES", "最新优先", "최신순", "PLUS RÉCENT D’ABORD", "MAIS RECENTES PRIMEIRO", "الأحدث أولًا", "सबसे नया पहले"],
    ["READING PASSAGE", "読解文", "TEXTO DE LECTURA", "阅读短文", "읽기 지문", "TEXTE À LIRE", "TEXTO DE LEITURA", "نص القراءة", "पठन अंश"],
    ["Play audio", "音声を再生", "Reproducir audio", "播放音频", "오디오 재생", "Lire l’audio", "Reproduzir áudio", "تشغيل الصوت", "ऑडियो चलाएँ"],
    ["Tap play to hear the conversation. You can replay it.", "再生を押して会話を聞きましょう。何度でも再生できます。", "Pulsa reproducir para escuchar. Puedes volver a hacerlo.", "点击播放收听对话，可重复播放。", "재생을 눌러 대화를 들어보세요. 다시 들을 수 있습니다.", "Appuyez sur lecture pour écouter. Vous pouvez réécouter.", "Toque em reproduzir para ouvir. Você pode repetir.", "اضغط تشغيل للاستماع إلى المحادثة. يمكنك إعادة التشغيل.", "बातचीत सुनने के लिए चलाएँ दबाएँ। आप इसे फिर से सुन सकते हैं।"],
    ["Japanese audio playback is not supported in this browser.", "このブラウザーは日本語音声の再生に対応していません。", "Este navegador no admite audio en japonés.", "此浏览器不支持日语语音播放。", "이 브라우저는 일본어 음성 재생을 지원하지 않습니다.", "La lecture audio japonaise n’est pas prise en charge par ce navigateur.", "Este navegador não oferece suporte a áudio em japonês.", "هذا المتصفح لا يدعم تشغيل الصوت الياباني.", "यह ब्राउज़र जापानी ऑडियो चलाने का समर्थन नहीं करता।"],
    ["Audio could not be played. Try a browser with Japanese speech support.", "音声を再生できませんでした。日本語音声に対応したブラウザーをお試しください。", "No se pudo reproducir el audio. Prueba un navegador compatible con voz japonesa.", "无法播放音频。请尝试支持日语语音的浏览器。", "오디오를 재생할 수 없습니다. 일본어 음성을 지원하는 브라우저를 사용해 보세요.", "Impossible de lire l’audio. Essayez un navigateur prenant en charge la synthèse vocale japonaise.", "Não foi possível reproduzir o áudio. Tente um navegador com suporte à voz japonesa.", "تعذّر تشغيل الصوت. جرّب متصفحًا يدعم النطق الياباني.", "ऑडियो नहीं चल सका। जापानी वाणी वाले ब्राउज़र का उपयोग करें।"],
    ["Take it with you", "いつでも使える", "Llévalo contigo", "随身使用", "언제 어디서나", "Emportez-le", "Leve com você", "اصطحبه معك", "इसे साथ रखें"],
    ["Install SkillLab", "SkillLabをインストール", "Instalar SkillLab", "安装 SkillLab", "SkillLab 설치", "Installer SkillLab", "Instalar SkillLab", "ثبّت SkillLab", "SkillLab इंस्टॉल करें"],
    ["On Android, use your browser menu and choose Install app or Add to Home screen.", "Androidではブラウザーのメニューから「アプリをインストール」または「ホーム画面に追加」を選んでください。", "En Android, abre el menú del navegador y elige Instalar app o Añadir a pantalla de inicio.", "在 Android 上，打开浏览器菜单并选择“安装应用”或“添加到主屏幕”。", "Android에서는 브라우저 메뉴에서 앱 설치 또는 홈 화면에 추가를 선택하세요.", "Sur Android, ouvrez le menu du navigateur et choisissez Installer l’application ou Ajouter à l’écran d’accueil.", "No Android, abra o menu do navegador e escolha Instalar app ou Adicionar à tela inicial.", "على Android، افتح قائمة المتصفح واختر تثبيت التطبيق أو الإضافة إلى الشاشة الرئيسية.", "Android पर ब्राउज़र मेनू खोलें और ऐप इंस्टॉल करें या होम स्क्रीन पर जोड़ें चुनें।"],
    ["On iPhone or iPad, tap Share, then Add to Home Screen.", "iPhoneまたはiPadでは、共有をタップしてから「ホーム画面に追加」を選んでください。", "En iPhone o iPad, toca Compartir y luego Añadir a pantalla de inicio.", "在 iPhone 或 iPad 上，轻点“分享”，然后选择“添加到主屏幕”。", "iPhone 또는 iPad에서 공유를 탭한 다음 홈 화면에 추가를 선택하세요.", "Sur iPhone ou iPad, touchez Partager, puis Sur l’écran d’accueil.", "No iPhone ou iPad, toque em Compartilhar e depois em Adicionar à Tela de Início.", "على iPhone أو iPad، اضغط على مشاركة ثم إضافة إلى الشاشة الرئيسية.", "iPhone या iPad पर शेयर टैप करें, फिर होम स्क्रीन पर जोड़ें चुनें।"],
    ["Install is available when SkillLab is opened from a secure website (HTTPS) or localhost.", "SkillLabをHTTPSまたはlocalhostで開くとインストールできます。", "La instalación está disponible al abrir SkillLab desde un sitio seguro (HTTPS) o localhost.", "从安全网站（HTTPS）或 localhost 打开 SkillLab 时可安装。", "보안 웹사이트(HTTPS) 또는 localhost에서 SkillLab을 열면 설치할 수 있습니다.", "L’installation est disponible lorsque SkillLab est ouvert depuis un site sécurisé (HTTPS) ou localhost.", "A instalação está disponível quando o SkillLab é aberto em um site seguro (HTTPS) ou localhost.", "يتوفر التثبيت عند فتح SkillLab من موقع آمن (HTTPS) أو localhost.", "SkillLab को सुरक्षित वेबसाइट (HTTPS) या localhost से खोलने पर इंस्टॉल किया जा सकता है।"],
    ["Got it", "了解", "Entendido", "知道了", "확인", "Compris", "Entendi", "فهمت", "समझ गया"],
    ["{count} questions", "{count}問", "{count} preguntas", "{count} 道题", "{count}문제", "{count} questions", "{count} questões", "{count} أسئلة", "{count} प्रश्न"],
    ["Unlimited practice", "無制限の練習", "Práctica ilimitada", "无限练习", "무제한 연습", "Pratique illimitée", "Prática ilimitada", "تدريب غير محدود", "असीमित अभ्यास"],
    ["Question {current} of {total}", "問題 {current} / {total}", "Pregunta {current} de {total}", "第 {current} 题，共 {total} 题", "{total}문제 중 {current}번", "Question {current} sur {total}", "Questão {current} de {total}", "السؤال {current} من {total}", "{total} में से प्रश्न {current}"],
    ["Question {current} · Endless", "問題 {current} · エンドレス", "Pregunta {current} · Sin fin", "第 {current} 题 · 无限", "{current}번 문제 · 무제한", "Question {current} · Sans fin", "Questão {current} · Sem fim", "السؤال {current} · مستمر", "प्रश्न {current} · लगातार"],
    ["Time's up!", "時間切れです！", "¡Se acabó el tiempo!", "时间到！", "시간이 끝났어요!", "Temps écoulé !", "O tempo acabou!", "انتهى الوقت!", "समय समाप्त!"],
    ["That's right!", "正解です！", "¡Correcto!", "答对了！", "정답입니다!", "Exact !", "Isso mesmo!", "إجابة صحيحة!", "सही जवाब!"],
    ["Not quite.", "少し違います。", "No exactamente.", "不太对。", "아쉽지만 정답이 아닙니다.", "Pas tout à fait.", "Não exatamente.", "ليس تمامًا.", "बिल्कुल नहीं।"],
    ["Next question", "次の問題", "Siguiente pregunta", "下一题", "다음 문제", "Question suivante", "Próxima questão", "السؤال التالي", "अगला प्रश्न"],
    ["See results", "結果を見る", "Ver resultados", "查看结果", "결과 보기", "Voir les résultats", "Ver resultados", "عرض النتائج", "परिणाम देखें"],
    ["Keep going", "続ける", "Continuar", "继续", "계속하기", "Continuer", "Continuar", "تابع", "जारी रखें"],
    ["Perfect session!", "完璧なセッション！", "¡Sesión perfecta!", "完美的一次练习！", "완벽한 세션!", "Séance parfaite !", "Sessão perfeita!", "جلسة مثالية!", "उत्तम सत्र!"],
    ["Lovely progress!", "すばらしい進歩です！", "¡Excelente progreso!", "进步很棒！", "멋지게 발전하고 있어요!", "Belle progression !", "Ótimo progresso!", "تقدم رائع!", "बहुत अच्छी प्रगति!"],
    ["You're building momentum!", "着実に進んでいます！", "¡Estás ganando impulso!", "你正在稳步进步！", "꾸준히 성장하고 있어요!", "Vous prenez votre élan !", "Você está ganhando ritmo!", "أنت تواصل التقدم!", "आप अच्छी गति बना रहे हैं!"],
    ["You completed {count} {track} questions.", "{track}の問題を{count}問完了しました。", "Completaste {count} preguntas de {track}.", "你完成了 {count} 道{track}题。", "{track} 문제 {count}개를 완료했습니다.", "Vous avez terminé {count} questions de {track}.", "Você concluiu {count} questões de {track}.", "أكملت {count} من أسئلة {track}.", "आपने {track} के {count} प्रश्न पूरे किए।"],
    ["Back to home", "ホームに戻る", "Volver al inicio", "返回主页", "홈으로 돌아가기", "Retour à l’accueil", "Voltar ao início", "العودة إلى الرئيسية", "होम पर लौटें"],
    ["Practice again →", "もう一度練習 →", "Practicar otra vez →", "再练一次 →", "다시 연습 →", "Recommencer →", "Praticar novamente →", "تدرّب مرة أخرى →", "फिर से अभ्यास करें →"],
    ["Completed sessions will appear here.", "完了したセッションがここに表示されます。", "Aquí aparecerán tus sesiones completadas.", "已完成的练习会显示在这里。", "완료한 세션이 여기에 표시됩니다.", "Vos séances terminées apparaîtront ici.", "As sessões concluídas aparecerão aqui.", "ستظهر الجلسات المكتملة هنا.", "पूरे किए गए सत्र यहाँ दिखाई देंगे।"],
    ["No clear weak spots yet. Keep practicing and your focus areas will show here.", "明確な弱点はまだありません。練習を続けると、重点分野がここに表示されます。", "Aún no hay puntos débiles claros. Sigue practicando para verlos aquí.", "暂时没有明显弱项。继续练习，重点提升内容会显示在这里。", "아직 뚜렷한 약점이 없습니다. 계속 연습하면 여기에 표시됩니다.", "Aucun point faible évident pour le moment. Continuez à pratiquer.", "Ainda não há pontos fracos claros. Continue praticando para vê-los aqui.", "لا توجد نقاط ضعف واضحة بعد. واصل التدريب لتظهر هنا.", "अभी कोई स्पष्ट कमज़ोरी नहीं है। अभ्यास जारी रखें।"],
    ["Complete at least 3 answers in a topic to reveal a reliable strength.", "得意分野を表示するには、そのトピックで3問以上回答してください。", "Completa al menos 3 respuestas de un tema para ver una fortaleza.", "在一个主题中至少完成 3 道题，才能显示可靠优势。", "확실한 강점을 보려면 한 주제에서 3개 이상 답변하세요.", "Répondez à au moins 3 questions sur un sujet pour révéler un point fort.", "Responda pelo menos 3 questões de um assunto para revelar um ponto forte.", "أجب عن 3 أسئلة على الأقل في موضوع لإظهار نقاط القوة.", "किसी विषय में भरोसेमंद ताकत देखने के लिए कम से कम 3 उत्तर दें।"],
    ["You've completed all unique questions for this selection. Choose another level or track for more.", "この選択肢の問題をすべて解きました。続けるには別のレベルかコースを選んでください。", "Ya completaste todas las preguntas únicas de esta selección. Elige otro nivel o tema.", "此选择中的所有题目已完成。请选择其他级别或方向继续练习。", "이 선택 항목의 모든 문제를 풀었습니다. 다른 레벨이나 주제를 선택하세요.", "Vous avez terminé toutes les questions uniques de cette sélection. Choisissez un autre niveau ou parcours.", "Você concluiu todas as questões únicas desta seleção. Escolha outro nível ou tema.", "أكملت جميع الأسئلة الفريدة لهذا الاختيار. اختر مستوى أو مسارًا آخر.", "इस विकल्प के सभी अलग प्रश्न पूरे हो गए। आगे के लिए दूसरा स्तर या विषय चुनें।"],
    ["Japanese", "日本語", "Japonés", "日语", "일본어", "Japonais", "Japonês", "اليابانية", "जापानी"],
    ["English", "英語", "Inglés", "英语", "영어", "Anglais", "Inglês", "الإنجليزية", "अंग्रेज़ी"],
    ["Technology", "テクノロジー", "Tecnología", "技术", "기술", "Technologie", "Tecnologia", "التقنية", "तकनीक"],
    ["What", "内容", "Qué es", "是什么", "무엇인가요", "Quoi", "O que é", "ما هو", "क्या है"],
    ["Why", "なぜ使うのか", "Por qué", "为什么", "왜 필요한가요", "Pourquoi", "Por que", "لماذا", "क्यों"],
    ["When", "使う場面", "Cuándo usarlo", "何时使用", "언제 사용하나요", "Quand", "Quando usar", "متى يُستخدم", "कब उपयोग करें"],
    ["Example", "例", "Ejemplo", "示例", "예시", "Exemple", "Exemplo", "مثال", "उदाहरण"],
    ["Try it", "やってみよう", "Pruébalo", "试一试", "직접 해보기", "À vous d’essayer", "Experimente", "جرّب بنفسك", "खुद आज़माएँ"],
    ["Check", "答えの例", "Respuesta de ejemplo", "参考答案", "예시 답안", "Exemple de réponse", "Resposta de exemplo", "إجابة مقترحة", "उदाहरण उत्तर"],
    ["Beginner", "初級", "Principiante", "初级", "초급", "Débutant", "Iniciante", "مبتدئ", "शुरुआती"],
    ["Intermediate", "中級", "Intermedio", "中级", "중급", "Intermédiaire", "Intermediário", "متوسط", "मध्यवर्ती"],
    ["Advanced", "上級", "Avanzado", "高级", "고급", "Avancé", "Avançado", "متقدم", "उन्नत"],
    ["N5", "N5", "N5", "N5", "N5", "N5", "N5", "N5", "N5"],
    ["N4", "N4", "N4", "N4", "N4", "N4", "N4", "N4", "N4"],
    ["N3", "N3", "N3", "N3", "N3", "N3", "N3", "N3", "N3"],
    ["N2", "N2", "N2", "N2", "N2", "N2", "N2", "N2", "N2"],
    ["N1", "N1", "N1", "N1", "N1", "N1", "N1", "N1", "N1"],
    ["Practice", "練習", "Práctica", "练习", "연습", "Pratique", "Prática", "تدريب", "अभ्यास"],
    ["{track} · {level}{category} · {sessionLength}", "{track} · {level}{category} · {sessionLength}", "{track} · {level}{category} · {sessionLength}", "{track} · {level}{category} · {sessionLength}", "{track} · {level}{category} · {sessionLength}", "{track} · {level}{category} · {sessionLength}", "{track} · {level}{category} · {sessionLength}", "{track} · {level}{category} · {sessionLength}", "{track} · {level}{category} · {sessionLength}"],
    ["{track} · {technology} · {level} · {sessionLength}", "{track} · {technology} · {level} · {sessionLength}", "{track} · {technology} · {level} · {sessionLength}", "{track} · {technology} · {level} · {sessionLength}", "{track} · {technology} · {level} · {sessionLength}", "{track} · {technology} · {level} · {sessionLength}", "{track} · {technology} · {level} · {sessionLength}", "{track} · {technology} · {level} · {sessionLength}", "{track} · {technology} · {level} · {sessionLength}"],
    ["Japanese · {category}", "日本語 · {category}", "Japonés · {category}", "日语 · {category}", "일본어 · {category}", "Japonais · {category}", "Japonês · {category}", "اليابانية · {category}", "जापानी · {category}"],
    ["{track} · {focus}", "{track} · {focus}", "{track} · {focus}", "{track} · {focus}", "{track} · {focus}", "{track} · {focus}", "{track} · {focus}", "{track} · {focus}", "{track} · {focus}"],
    ["{count} of 1 session", "{count} / 1 セッション", "{count} de 1 sesión", "{count} / 1 次练习", "1회 중 {count}회", "{count} séance sur 1", "{count} de 1 sessão", "{count} من جلسة واحدة", "1 में से {count} सत्र"],
    ["{correct} / {total} correct", "{correct} / {total} 正解", "{correct} / {total} correctas", "{correct} / {total} 正确", "{total}개 중 {correct}개 정답", "{correct} / {total} correctes", "{correct} / {total} corretas", "{correct} / {total} صحيحة", "{total} में से {correct} सही"],
    ["{correct} correct of {total} answers", "{total}問中{correct}問正解", "{correct} correctas de {total} respuestas", "{total} 个回答中答对 {correct} 个", "{total}개 답변 중 {correct}개 정답", "{correct} bonnes réponses sur {total}", "{correct} corretas de {total} respostas", "{correct} صحيحة من أصل {total} إجابة", "{total} उत्तरों में से {correct} सही"],
    ["correct", "正解", "correctas", "正确", "정답", "correctes", "corretas", "صحيحة", "सही"],
    ["← End session", "← セッションを終了", "← Terminar sesión", "← 结束练习", "← 세션 종료", "← Terminer la séance", "← Encerrar sessão", "← إنهاء الجلسة", "← सत्र समाप्त करें"],
    ["Finish session", "セッションを終了", "Terminar sesión", "结束练习", "세션 종료", "Terminer la séance", "Encerrar sessão", "إنهاء الجلسة", "सत्र समाप्त करें"],
    ["Audio finished. Replay it if you want to listen again.", "音声が終わりました。もう一度聞くには再生してください。", "El audio terminó. Vuelve a reproducirlo si quieres escucharlo otra vez.", "音频播放完毕。如需重听，请再次播放。", "오디오가 끝났습니다. 다시 들으려면 재생하세요.", "Audio terminé. Relancez-le pour réécouter.", "O áudio terminou. Reproduza novamente para ouvir outra vez.", "انتهى الصوت. أعد التشغيل إذا أردت الاستماع مرة أخرى.", "ऑडियो समाप्त हुआ। फिर सुनने के लिए दोबारा चलाएँ।"],
    ["Playing audio…", "音声を再生中…", "Reproduciendo audio…", "正在播放音频…", "오디오 재생 중…", "Lecture audio…", "Reproduzindo áudio…", "جارٍ تشغيل الصوت…", "ऑडियो चल रहा है…"],
    ["Choose the best answer", "最適な答えを選んでください", "Elige la mejor respuesta", "请选择最佳答案", "가장 알맞은 답을 고르세요", "Choisissez la meilleure réponse", "Escolha a melhor resposta", "اختر أفضل إجابة", "सबसे अच्छा उत्तर चुनें"],
    ["Choose the best answer.", "最適な答えを選んでください。", "Elige la mejor respuesta.", "请选择最佳答案。", "가장 알맞은 답을 고르세요.", "Choisissez la meilleure réponse.", "Escolha a melhor resposta.", "اختر أفضل إجابة.", "सबसे अच्छा उत्तर चुनें।"],
    ["Choose the correct reading.", "正しい読み方を選んでください。", "Elige la lectura correcta.", "请选择正确读音。", "올바른 읽기를 고르세요.", "Choisissez la lecture correcte.", "Escolha a leitura correta.", "اختر القراءة الصحيحة.", "सही उच्चारण चुनें।"],
    ["Choose the closest meaning.", "最も近い意味を選んでください。", "Elige el significado más parecido.", "请选择最接近的含义。", "가장 가까운 뜻을 고르세요.", "Choisissez le sens le plus proche.", "Escolha o significado mais próximo.", "اختر المعنى الأقرب.", "सबसे निकट अर्थ चुनें।"],
    ["Choose the correct answer after reading.", "読んだ後、正しい答えを選んでください。", "Lee el texto y elige la respuesta correcta.", "阅读后选择正确答案。", "읽은 후 올바른 답을 고르세요.", "Lisez puis choisissez la bonne réponse.", "Leia e escolha a resposta correta.", "اقرأ ثم اختر الإجابة الصحيحة.", "पढ़ने के बाद सही उत्तर चुनें।"],
    ["Listen to the conversation and choose the correct answer.", "会話を聞いて、正しい答えを選んでください。", "Escucha la conversación y elige la respuesta correcta.", "听对话并选择正确答案。", "대화를 듣고 올바른 답을 고르세요.", "Écoutez la conversation et choisissez la bonne réponse.", "Ouça a conversa e escolha a resposta correta.", "استمع إلى المحادثة واختر الإجابة الصحيحة.", "बातचीत सुनें और सही उत्तर चुनें।"],
    ["Keep showing up and your skills will keep growing.", "続けることで、スキルは伸びていきます。", "Sigue practicando y tus habilidades seguirán creciendo.", "坚持练习，技能就会不断提升。", "꾸준히 연습하면 실력이 계속 늘어요.", "Continuez à pratiquer et vos compétences progresseront.", "Continue praticando e suas habilidades vão crescer.", "واصل المواظبة وستواصل مهاراتك النمو.", "अभ्यास जारी रखें और आपके कौशल बढ़ते रहेंगे।"],
    ["Every question is a chance to learn something new.", "一問一問が新しいことを学ぶ機会です。", "Cada pregunta es una oportunidad para aprender algo nuevo.", "每道题都是学习新知识的机会。", "모든 문제는 새로운 것을 배울 기회예요.", "Chaque question est une occasion d’apprendre.", "Cada questão é uma oportunidade de aprender algo novo.", "كل سؤال فرصة لتعلم شيء جديد.", "हर प्रश्न कुछ नया सीखने का अवसर है।"],
    ["Learner", "学習者", "Estudiante", "学习者", "학습자", "Apprenant", "Estudante", "متعلم", "शिक्षार्थी"],
    ["Use your local profile to continue practicing.", "ローカルプロフィールで練習を続けましょう。", "Usa tu perfil local para seguir practicando.", "使用本地个人资料继续练习。", "로컬 프로필로 계속 연습하세요.", "Utilisez votre profil local pour continuer à pratiquer.", "Use seu perfil local para continuar praticando.", "استخدم ملفك المحلي لمواصلة التدريب.", "अभ्यास जारी रखने के लिए अपनी स्थानीय प्रोफ़ाइल का उपयोग करें।"],
    ["Local demo only: your profile stays in this browser. No password is collected or stored, and this is not a secure online account.", "ローカルデモのみ：プロフィールはこのブラウザーに保存されます。パスワードは収集・保存されず、安全なオンラインアカウントではありません。", "Solo demostración local: tu perfil permanece en este navegador. No se recopila ni guarda ninguna contraseña y no es una cuenta segura en línea.", "仅为本地演示：个人资料保存在此浏览器中。不会收集或保存密码，这不是安全的在线账户。", "로컬 데모 전용입니다. 프로필은 이 브라우저에만 저장됩니다. 비밀번호를 수집하거나 저장하지 않으며 안전한 온라인 계정이 아닙니다.", "Démo locale uniquement : votre profil reste dans ce navigateur. Aucun mot de passe n’est collecté ni enregistré et il ne s’agit pas d’un compte en ligne sécurisé.", "Somente demonstração local: seu perfil fica neste navegador. Nenhuma senha é coletada ou armazenada e esta não é uma conta online segura.", "عرض محلي فقط: يبقى ملفك في هذا المتصفح. لا يتم جمع كلمة مرور أو تخزينها، وهذا ليس حسابًا آمنًا عبر الإنترنت.", "केवल स्थानीय डेमो: आपकी प्रोफ़ाइल इसी ब्राउज़र में रहती है। पासवर्ड न तो लिया जाता है न सहेजा जाता है; यह सुरक्षित ऑनलाइन खाता नहीं है।"],
    ["Local demo only: this app has no authentication server. Any valid email and non-empty password can enter; passwords are never saved or verified.", "ローカルデモのみ：認証サーバーはありません。有効なメールアドレスと空でないパスワードで入れます。パスワードは保存も確認もされません。", "Solo demostración local: esta app no tiene servidor de autenticación. Puedes entrar con un correo válido y cualquier contraseña no vacía; nunca se guardan ni verifican las contraseñas.", "仅为本地演示：此应用没有身份验证服务器。有效邮箱和非空密码即可进入；密码不会被保存或验证。", "로컬 데모 전용입니다. 인증 서버가 없습니다. 유효한 이메일과 비어 있지 않은 비밀번호로 입장할 수 있으며 비밀번호는 저장하거나 확인하지 않습니다.", "Démo locale uniquement : cette application n’a pas de serveur d’authentification. Une adresse e-mail valide et un mot de passe non vide suffisent ; les mots de passe ne sont jamais enregistrés ni vérifiés.", "Somente demonstração local: este app não tem servidor de autenticação. Um e-mail válido e uma senha não vazia permitem entrar; senhas nunca são salvas nem verificadas.", "عرض محلي فقط: لا يحتوي التطبيق على خادم مصادقة. يمكنك الدخول ببريد صالح وكلمة مرور غير فارغة؛ لا تُحفظ كلمات المرور ولا يتم التحقق منها.", "केवल स्थानीय डेमो: इस ऐप में प्रमाणीकरण सर्वर नहीं है। किसी मान्य ईमेल और गैर-खाली पासवर्ड से प्रवेश किया जा सकता है; पासवर्ड कभी सहेजे या सत्यापित नहीं किए जाते।"],
    ["A local profile already exists for this email. Switch to sign in instead.", "このメールアドレスのローカルプロフィールはすでにあります。サインインに切り替えてください。", "Ya existe un perfil local para este correo. Cambia a iniciar sesión.", "此邮箱已存在本地个人资料。请切换到登录。", "이 이메일의 로컬 프로필이 이미 있습니다. 로그인으로 전환하세요.", "Un profil local existe déjà pour cet e-mail. Passez à la connexion.", "Já existe um perfil local para este e-mail. Mude para entrar.", "يوجد ملف محلي لهذا البريد بالفعل. انتقل إلى تسجيل الدخول.", "इस ईमेल के लिए स्थानीय प्रोफ़ाइल पहले से मौजूद है। साइन इन पर जाएँ।"],
    ["Enter a display name for your profile.", "プロフィールの表示名を入力してください。", "Escribe un nombre para mostrar en tu perfil.", "请输入个人资料显示名称。", "프로필에 표시할 이름을 입력하세요.", "Saisissez un nom à afficher sur votre profil.", "Digite um nome para exibir no perfil.", "أدخل اسمًا لعرضه في ملفك الشخصي.", "अपनी प्रोफ़ाइल के लिए प्रदर्शित नाम दर्ज करें।"],
    ["Unable to save or read your local profile. Check your browser storage and try again.", "ローカルプロフィールを保存または読み込めません。ブラウザーのストレージを確認して、もう一度お試しください。", "No se pudo guardar o leer tu perfil local. Revisa el almacenamiento del navegador e inténtalo de nuevo.", "无法保存或读取本地个人资料。请检查浏览器存储并重试。", "로컬 프로필을 저장하거나 읽을 수 없습니다. 브라우저 저장 공간을 확인하고 다시 시도하세요.", "Impossible d’enregistrer ou de lire votre profil local. Vérifiez le stockage du navigateur et réessayez.", "Não foi possível salvar ou ler seu perfil local. Verifique o armazenamento do navegador e tente novamente.", "تعذّر حفظ ملفك المحلي أو قراءته. تحقق من مساحة تخزين المتصفح ثم حاول مجددًا.", "स्थानीय प्रोफ़ाइल सहेजी या पढ़ी नहीं जा सकी। ब्राउज़र स्टोरेज जाँचें और फिर प्रयास करें।"],
    ["This local demo doesn't save or verify passwords. Use any non-empty password to sign in; no reset is needed.", "このローカルデモではパスワードを保存・確認しません。サインインには空でない任意のパスワードを使えます。リセットは不要です。", "Esta demo local no guarda ni verifica contraseñas. Usa cualquier contraseña no vacía para entrar; no hace falta restablecerla.", "此本地演示不会保存或验证密码。使用任意非空密码登录即可，无需重置。", "이 로컬 데모는 비밀번호를 저장하거나 확인하지 않습니다. 비어 있지 않은 아무 비밀번호로 로그인하면 되며 재설정할 필요가 없습니다.", "Cette démo locale n’enregistre ni ne vérifie les mots de passe. Utilisez n’importe quel mot de passe non vide ; aucune réinitialisation n’est nécessaire.", "Esta demonstração local não salva nem verifica senhas. Use qualquer senha não vazia para entrar; não é necessário redefinir.", "لا يحفظ هذا العرض المحلي كلمات المرور ولا يتحقق منها. استخدم أي كلمة مرور غير فارغة لتسجيل الدخول؛ لا حاجة لإعادة التعيين.", "यह स्थानीय डेमो पासवर्ड सहेजता या सत्यापित नहीं करता। साइन इन के लिए कोई भी गैर-खाली पासवर्ड इस्तेमाल करें; रीसेट की ज़रूरत नहीं।"],
    ["General practice", "総合練習", "Práctica general", "综合练习", "일반 연습", "Pratique générale", "Prática geral", "تدريب عام", "सामान्य अभ्यास"],
    ["Workspace", "ワークスペース", "Espacio de trabajo", "工作区", "작업 공간", "Espace de travail", "Espaço de trabalho", "مساحة العمل", "कार्यक्षेत्र"],
    ["Practice track", "練習コース", "Área de práctica", "练习方向", "연습 주제", "Parcours de pratique", "Área de prática", "مسار التدريب", "अभ्यास विषय"],
    ["Session pace", "セッションのペース", "Ritmo de la sesión", "练习节奏", "세션 속도", "Rythme de la séance", "Ritmo da sessão", "وتيرة الجلسة", "सत्र की गति"],
    ["Reading passage", "読解文", "Texto de lectura", "阅读短文", "읽기 지문", "Texte à lire", "Texto de leitura", "نص القراءة", "पठन अंश"],
    ["Your progress", "あなたの進捗", "Tu progreso", "你的进度", "내 진행 상황", "Votre progression", "Seu progresso", "تقدمك", "आपकी प्रगति"],
    ["Session history", "セッション履歴", "Historial de sesiones", "练习记录", "세션 기록", "Historique des séances", "Histórico de sessões", "سجل الجلسات", "सत्र इतिहास"],
    ["SkillLab — your personal learning studio", "SkillLab — あなたの学習スタジオ", "SkillLab — tu estudio personal de aprendizaje", "SkillLab — 你的个人学习空间", "SkillLab — 나만의 학습 스튜디오", "SkillLab — votre studio d’apprentissage personnel", "SkillLab — seu estúdio pessoal de aprendizagem", "SkillLab — مساحة التعلم الشخصية", "SkillLab — आपका व्यक्तिगत शिक्षण स्टूडियो"],
    ["Choose the particle that completes the sentence.", "文を完成させる助詞を選んでください。", "Elige la partícula que completa la oración.", "请选择能完成句子的助词。", "문장을 완성하는 조사를 고르세요.", "Choisissez la particule qui complète la phrase.", "Escolha a partícula que completa a frase.", "اختر أداة الربط التي تكمل الجملة.", "वाक्य पूरा करने वाला कण चुनें।"],
    ["Choose the best translation.", "最適な訳を選んでください。", "Elige la mejor traducción.", "请选择最佳译文。", "가장 알맞은 번역을 고르세요.", "Choisissez la meilleure traduction.", "Escolha a melhor tradução.", "اختر أفضل ترجمة.", "सबसे अच्छा अनुवाद चुनें।"],
    ["Choose the correct word.", "正しい単語を選んでください。", "Elige la palabra correcta.", "请选择正确的单词。", "올바른 단어를 고르세요.", "Choisissez le mot correct.", "Escolha a palavra correta.", "اختر الكلمة الصحيحة.", "सही शब्द चुनें।"],
    ["PRACTICE LAB", "練習ラボ", "LABORATORIO DE PRÁCTICA", "练习中心", "연습실", "ATELIER DE PRATIQUE", "LABORATÓRIO DE PRÁTICA", "مختبر التدريب", "अभ्यास केंद्र"],
    ["FIELD NOTES / 001", "フィールドノート / 001", "NOTAS DE CAMPO / 001", "每日记录 / 001", "필드 노트 / 001", "NOTES DE TERRAIN / 001", "NOTAS DE CAMPO / 001", "ملاحظات ميدانية / 001", "फील्ड नोट्स / 001"],
    ["01 / SELECT", "01 / 選択", "01 / ELEGIR", "01 / 选择", "01 / 선택", "01 / CHOISIR", "01 / ESCOLHER", "01 / اختيار", "01 / चुनें"],
    ["02 / TUNE", "02 / 調整", "02 / AJUSTAR", "02 / 设置", "02 / 설정", "02 / RÉGLER", "02 / AJUSTAR", "02 / ضبط", "02 / सेट करें"],
    ["03 / READY", "03 / 準備", "03 / LISTO", "03 / 准备", "03 / 준비", "03 / PRÊT", "03 / PRONTO", "03 / جاهز", "03 / तैयार"],
    ["SKILLLAB · PERSONAL PRACTICE STUDIO", "SKILLLAB · 個人練習スタジオ", "SKILLLAB · ESTUDIO PERSONAL DE PRÁCTICA", "SKILLLAB · 个人练习空间", "SKILLLAB · 개인 연습 스튜디오", "SKILLLAB · STUDIO DE PRATIQUE PERSONNEL", "SKILLLAB · ESTÚDIO PESSOAL DE PRÁTICA", "SKILLLAB · استوديو التدريب الشخصي", "SKILLLAB · व्यक्तिगत अभ्यास स्टूडियो"],
    ["Official JLPT sample questions ↗", "JLPT公式サンプル問題 ↗", "Preguntas de muestra oficiales del JLPT ↗", "JLPT 官方样题 ↗", "공식 JLPT 샘플 문제 ↗", "Exemples officiels du JLPT ↗", "Questões oficiais de amostra do JLPT ↗", "نماذج أسئلة JLPT الرسمية ↗", "JLPT के आधिकारिक नमूना प्रश्न ↗"],
    ["Lessons and practice questions here are original and JLPT-aligned, not copied from textbooks or official past-year exams. See the official sample page for authentic questions.", "ここにあるレッスンと練習問題はオリジナルのJLPTレベル対応教材で、教科書や過去の公式試験問題を転載したものではありません。公式サンプル問題は公式ページをご覧ください。", "Las lecciones y preguntas son originales y están alineadas con el JLPT; no se copiaron de libros de texto ni de exámenes oficiales anteriores. Consulta la página oficial de muestras.", "这里的课程和练习题均为原创并与 JLPT 等级对应，未复制教材或历年官方试题。请查看官方样题页面。", "여기 수업과 연습 문제는 JLPT 수준에 맞춘 독창적인 자료이며 교재나 공식 기출문제를 복사하지 않았습니다. 공식 샘플 문제는 공식 페이지를 확인하세요.", "Les leçons et questions sont originales et alignées sur les niveaux du JLPT ; elles ne sont copiées ni de manuels ni d’examens officiels antérieurs. Consultez la page officielle d’exemples.", "As lições e questões são originais e alinhadas aos níveis do JLPT; não foram copiadas de livros didáticos nem de provas oficiais anteriores. Consulte a página oficial de amostras.", "الدروس والأسئلة هنا أصلية ومتوافقة مع مستويات JLPT، وليست منسوخة من الكتب أو الاختبارات الرسمية السابقة. راجع صفحة النماذج الرسمية.", "यहाँ के पाठ और प्रश्न मौलिक तथा JLPT स्तरों के अनुरूप हैं; इन्हें पाठ्यपुस्तकों या आधिकारिक पुराने प्रश्नपत्रों से कॉपी नहीं किया गया है। आधिकारिक नमूने देखें।"],
    ["Launch session ↗", "セッション開始 ↗", "Iniciar sesión ↗", "开始练习 ↗", "세션 시작 ↗", "Lancer la séance ↗", "Iniciar sessão ↗", "ابدأ الجلسة ↗", "सत्र शुरू करें ↗"],
    ["↩ Home", "↩ ホーム", "↩ Inicio", "↩ 主页", "↩ 홈", "↩ Accueil", "↩ Início", "↩ الرئيسية", "↩ होम"],
    ["JLPT · vocabulary & grammar", "JLPT · 語彙と文法", "JLPT · vocabulario y gramática", "JLPT · 词汇与语法", "JLPT · 어휘 및 문법", "JLPT · vocabulaire et grammaire", "JLPT · vocabulário e gramática", "JLPT · المفردات والقواعد", "JLPT · शब्दावली और व्याकरण"],
    ["CEFR · grammar & fluency", "CEFR · 文法と流暢さ", "CEFR · gramática y fluidez", "CEFR · 语法与流利度", "CEFR · 문법 및 유창성", "CECR · grammaire et aisance", "QECR · gramática e fluência", "CEFR · القواعد والطلاقة", "CEFR · व्याकरण और प्रवाह"],
    ["C family · Java · frameworks · APIs", "C系 · Java · フレームワーク · API", "Familia C · Java · frameworks · API", "C 系列 · Java · 框架 · API", "C 계열 · Java · 프레임워크 · API", "Famille C · Java · frameworks · API", "Família C · Java · frameworks · APIs", "عائلة C · Java · أطر العمل · واجهات API", "C परिवार · Java · फ्रेमवर्क · API"],
    ["Elementary", "初級", "Elemental", "初级", "초급", "Élémentaire", "Elementar", "ابتدائي", "प्राथमिक"],
    ["Upper intermediate", "中上級", "Intermedio alto", "中高级", "중상급", "Intermédiaire supérieur", "Intermediário avançado", "متوسط أعلى", "उच्च मध्यवर्ती"],
    ["Proficient", "熟達", "Competente", "熟练", "능숙", "Confirmé", "Proficiente", "متمكن", "प्रवीण"],
    ["▶ Play audio", "▶ 音声を再生", "▶ Reproducir audio", "▶ 播放音频", "▶ 오디오 재생", "▶ Lire l’audio", "▶ Reproduzir áudio", "▶ تشغيل الصوت", "▶ ऑडियो चलाएँ"],
    ["IELTS English", "IELTS英語", "Inglés IELTS", "雅思英语", "IELTS 영어", "Anglais IELTS", "Inglês IELTS", "الإنجليزية IELTS", "IELTS अंग्रेज़ी"],
    ["IELTS · reading, listening & skills", "IELTS · 読解・聴解・スキル", "IELTS · lectura, comprensión auditiva y habilidades", "IELTS · 阅读、听力与技能", "IELTS · 읽기, 듣기 및 기술", "IELTS · lecture, écoute et compétences", "IELTS · leitura, compreensão auditiva e habilidades", "IELTS · القراءة والاستماع والمهارات", "IELTS · पठन, श्रवण और कौशल"],
    ["Choose what you want to learn", "学びたい内容を選びましょう", "Elige qué quieres aprender", "选择你想学习的内容", "배우고 싶은 내용을 선택하세요", "Choisissez ce que vous voulez apprendre", "Escolha o que deseja aprender", "اختر ما تريد تعلمه", "चुनें कि आप क्या सीखना चाहते हैं"],
    ["Friendly, bite-sized lessons for your next step.", "次の一歩にぴったりの、短く楽しいレッスン。", "Lecciones breves y amenas para avanzar.", "轻松短小的课程，助你迈出下一步。", "다음 단계로 나아가는 짧고 즐거운 수업.", "Des leçons courtes et agréables pour progresser.", "Lições curtas e agradáveis para seu próximo passo.", "دروس قصيرة وممتعة لخطوتك التالية.", "अगले कदम के लिए छोटी और आसान सीख।"],
    ["LEARN YOUR WAY", "自分らしく学ぶ", "APRENDE A TU MANERA", "按自己的方式学习", "나만의 방식으로 배우기", "APPRENEZ À VOTRE RYTHME", "APRENDA DO SEU JEITO", "تعلّم بطريقتك", "अपने तरीके से सीखें"],
    ["JAPANESE · N5–N1", "日本語 · N5–N1", "JAPONÉS · N5–N1", "日语 · N5–N1", "일본어 · N5–N1", "JAPONAIS · N5–N1", "JAPONÊS · N5–N1", "اليابانية · N5–N1", "जापानी · N5–N1"],
    ["ENGLISH · IELTS", "英語 · IELTS", "INGLÉS · IELTS", "英语 · IELTS", "영어 · IELTS", "ANGLAIS · IELTS", "INGLÊS · IELTS", "الإنجليزية · IELTS", "अंग्रेज़ी · IELTS"],
    ["JLPT learning path", "JLPT学習コース", "Ruta de aprendizaje JLPT", "JLPT学习路径", "JLPT 학습 과정", "Parcours d’apprentissage JLPT", "Trilha de aprendizagem JLPT", "مسار تعلم JLPT", "JLPT सीखने का मार्ग"],
    ["Build vocabulary and grammar, then use them in reading and listening.", "語彙と文法を身につけ、読解と聴解で使いましょう。", "Aprende vocabulario y gramática y úsalos al leer y escuchar.", "学习词汇和语法，并运用在阅读与听力中。", "어휘와 문법을 익히고 읽기와 듣기에 활용하세요.", "Apprenez le vocabulaire et la grammaire, puis appliquez-les en lecture et en écoute.", "Aprenda vocabulário e gramática e use-os na leitura e na escuta.", "تعلّم المفردات والقواعد ثم استخدمها في القراءة والاستماع.", "शब्दावली और व्याकरण सीखें, फिर पठन और श्रवण में उनका उपयोग करें।"],
    ["IELTS learning path", "IELTS学習コース", "Ruta de aprendizaje IELTS", "IELTS学习路径", "IELTS 학습 과정", "Parcours d’apprentissage IELTS", "Trilha de aprendizagem IELTS", "مسار تعلم IELTS", "IELTS सीखने का मार्ग"],
    ["Learn reading, listening, vocabulary, grammar, writing, and speaking skills.", "読解、聴解、語彙、文法、ライティング、スピーキングを学びましょう。", "Aprende lectura, comprensión auditiva, vocabulario, gramática, escritura y expresión oral.", "学习阅读、听力、词汇、语法、写作和口语技能。", "읽기, 듣기, 어휘, 문법, 쓰기, 말하기를 배워 보세요.", "Travaillez la lecture, l’écoute, le vocabulaire, la grammaire, l’écriture et l’expression orale.", "Aprenda leitura, compreensão auditiva, vocabulário, gramática, escrita e fala.", "تعلّم القراءة والاستماع والمفردات والقواعد والكتابة والتحدث.", "पठन, श्रवण, शब्दावली, व्याकरण, लेखन और बोलने के कौशल सीखें।"],
    ["Explore JLPT lessons", "JLPTレッスンを見る", "Explorar lecciones JLPT", "浏览JLPT课程", "JLPT 수업 둘러보기", "Explorer les leçons JLPT", "Explorar lições JLPT", "استكشف دروس JLPT", "JLPT पाठ देखें"],
    ["Explore IELTS lessons", "IELTSレッスンを見る", "Explorar lecciones IELTS", "浏览IELTS课程", "IELTS 수업 둘러보기", "Explorer les leçons IELTS", "Explorar lições IELTS", "استكشف دروس IELTS", "IELTS पाठ देखें"],
    ["IELTS practice skill", "IELTSの練習スキル", "Habilidad de práctica IELTS", "IELTS练习技能", "IELTS 연습 기술", "Compétence IELTS à pratiquer", "Habilidade de prática IELTS", "مهارة تدريب IELTS", "IELTS अभ्यास कौशल"],
    ["LEARNING PATH", "学習コース", "RUTA DE APRENDIZAJE", "学习路径", "학습 과정", "PARCOURS D’APPRENTISSAGE", "TRILHA DE APRENDIZAGEM", "مسار التعلم", "सीखने का मार्ग"],
    ["Explore lessons", "レッスンを見る", "Explorar lecciones", "浏览课程", "수업 둘러보기", "Explorer les leçons", "Explorar lições", "استكشف الدروس", "पाठ देखें"],
    ["Close lessons", "レッスンを閉じる", "Cerrar lecciones", "关闭课程", "수업 닫기", "Fermer les leçons", "Fechar lições", "إغلاق الدروس", "पाठ बंद करें"],
    ["← Back to lessons", "← レッスン一覧へ", "← Volver a las lecciones", "← 返回课程", "← 수업 목록으로", "← Retour aux leçons", "← Voltar às lições", "← العودة إلى الدروس", "← पाठों पर लौटें"],
    ["Your lesson", "レッスン", "Tu lección", "你的课程", "학습 내용", "Votre leçon", "Sua lição", "درسك", "आपका पाठ"],
    ["{course} lessons", "{course}のレッスン", "Lecciones de {course}", "{course}课程", "{course} 수업", "Leçons {course}", "Lições de {course}", "دروس {course}", "{course} पाठ"],
    ["Choose a short lesson for {level}.", "{level}の短いレッスンを選びましょう。", "Elige una lección breve para {level}.", "选择适合{level}的短课程。", "{level}에 맞는 짧은 수업을 선택하세요.", "Choisissez une courte leçon de niveau {level}.", "Escolha uma lição curta para {level}.", "اختر درسًا قصيرًا لمستوى {level}.", "{level} के लिए एक छोटा पाठ चुनें।"],
    ["{done} of {total} lessons completed", "レッスン完了：{done}/{total}", "{done} de {total} lecciones completadas", "已完成{done}/{total}节课程", "{total}개 중 {done}개 수업 완료", "{done} leçons terminées sur {total}", "{done} de {total} lições concluídas", "أكملت {done} من {total} درسًا", "{total} में से {done} पाठ पूरे"],
    ["Mark lesson complete", "レッスンを完了にする", "Marcar lección como completada", "标记课程为已完成", "수업 완료로 표시", "Marquer la leçon comme terminée", "Marcar lição como concluída", "وضع علامة إكمال الدرس", "पाठ पूरा हुआ चिह्नित करें"],
    ["Completed ✓", "完了 ✓", "Completada ✓", "已完成 ✓", "완료 ✓", "Terminée ✓", "Concluída ✓", "مكتمل ✓", "पूरा ✓"],
    ["Practice this skill →", "このスキルを練習 →", "Practicar esta habilidad →", "练习此技能 →", "이 기술 연습하기 →", "Pratiquer cette compétence →", "Praticar esta habilidade →", "تدرّب على هذه المهارة →", "इस कौशल का अभ्यास करें →"],
    ["Nice work — this lesson is complete.", "よくできました。このレッスンは完了です。", "¡Buen trabajo! Has completado esta lección.", "做得好——本课程已完成。", "잘했어요. 이 수업을 완료했습니다.", "Bravo, cette leçon est terminée.", "Muito bem — esta lição foi concluída.", "أحسنت — أكملت هذا الدرس.", "शाबाश — यह पाठ पूरा हुआ।"],
    ["Lesson progress could not be loaded from this browser.", "このブラウザーから学習の進捗を読み込めませんでした。", "No se pudo cargar el progreso de las lecciones en este navegador.", "无法从此浏览器加载课程进度。", "이 브라우저에서 학습 진행 상황을 불러오지 못했습니다.", "Impossible de charger la progression des leçons depuis ce navigateur.", "Não foi possível carregar o progresso das lições neste navegador.", "تعذّر تحميل تقدم الدروس من هذا المتصفح.", "इस ब्राउज़र से पाठ की प्रगति लोड नहीं हो सकी।"],
    ["Lesson progress could not be saved. Check your browser storage and try again.", "学習の進捗を保存できませんでした。ブラウザーの保存領域を確認して、もう一度お試しください。", "No se pudo guardar el progreso. Revisa el almacenamiento del navegador e inténtalo de nuevo.", "无法保存课程进度。请检查浏览器存储并重试。", "학습 진행 상황을 저장하지 못했습니다. 브라우저 저장 공간을 확인하고 다시 시도하세요.", "Impossible d’enregistrer la progression. Vérifiez le stockage du navigateur et réessayez.", "Não foi possível salvar o progresso. Verifique o armazenamento do navegador e tente novamente.", "تعذّر حفظ التقدم. تحقق من مساحة تخزين المتصفح ثم حاول مجددًا.", "प्रगति सहेजी नहीं जा सकी। ब्राउज़र स्टोरेज जाँचें और फिर प्रयास करें।"],
    ["Foundation", "基礎", "Fundamentos", "基础", "기초", "Fondations", "Fundamentos", "تأسيسي", "आधार"],
    ["Developing", "発展", "En desarrollo", "进阶", "발전", "En développement", "Em desenvolvimento", "نامٍ", "विकासशील"],
    ["Competent", "中級", "Competente", "熟练", "능숙", "Compétent", "Competente", "كفء", "दक्ष"],
    ["Strong", "上級", "Sólido", "良好", "우수", "Avancé", "Forte", "قوي", "मज़बूत"],
    ["Expert", "熟達", "Experto", "精通", "전문가", "Expert", "Especialista", "خبير", "विशेषज्ञ"],
    ["Band 4-5", "バンド4〜5", "Banda 4-5", "4-5分", "밴드 4-5", "Bande 4-5", "Banda 4-5", "الدرجة 4-5", "बैंड 4-5"],
    ["Band 5-6", "バンド5〜6", "Banda 5-6", "5-6分", "밴드 5-6", "Bande 5-6", "Banda 5-6", "الدرجة 5-6", "बैंड 5-6"],
    ["Band 6-7", "バンド6〜7", "Banda 6-7", "6-7分", "밴드 6-7", "Bande 6-7", "Banda 6-7", "الدرجة 6-7", "बैंड 6-7"],
    ["Band 7-8", "バンド7〜8", "Banda 7-8", "7-8分", "밴드 7-8", "Bande 7-8", "Banda 7-8", "الدرجة 7-8", "बैंड 7-8"],
    ["Band 8-9", "バンド8〜9", "Banda 8-9", "8-9分", "밴드 8-9", "Bande 8-9", "Banda 8-9", "الدرجة 8-9", "बैंड 8-9"],
    ["Exam strategies", "試験対策", "Estrategias de examen", "考试策略", "시험 전략", "Stratégies d’examen", "Estratégias de prova", "استراتيجيات الاختبار", "परीक्षा रणनीतियाँ"],
    ["Writing", "ライティング", "Escritura", "写作", "쓰기", "Écriture", "Escrita", "الكتابة", "लेखन"],
    ["Speaking", "スピーキング", "Expresión oral", "口语", "말하기", "Expression orale", "Fala", "التحدث", "बोलना"],
    ["Audio playback is not supported in this browser.", "このブラウザーは音声再生に対応していません。", "Este navegador no admite la reproducción de audio.", "此浏览器不支持音频播放。", "이 브라우저는 오디오 재생을 지원하지 않습니다.", "La lecture audio n’est pas prise en charge par ce navigateur.", "Este navegador não oferece suporte à reprodução de áudio.", "هذا المتصفح لا يدعم تشغيل الصوت.", "यह ब्राउज़र ऑडियो चलाने का समर्थन नहीं करता।"],
    ["Audio could not be played. Try another browser.", "音声を再生できませんでした。別のブラウザーをお試しください。", "No se pudo reproducir el audio. Prueba otro navegador.", "无法播放音频。请尝试其他浏览器。", "오디오를 재생할 수 없습니다. 다른 브라우저를 사용해 보세요.", "Impossible de lire l’audio. Essayez un autre navigateur.", "Não foi possível reproduzir o áudio. Tente outro navegador.", "تعذّر تشغيل الصوت. جرّب متصفحًا آخر.", "ऑडियो नहीं चल सका। कोई दूसरा ब्राउज़र आज़माएँ।"],
    ["Learning paths", "学習コース", "Rutas de aprendizaje", "学习路径", "학습 과정", "Parcours d’apprentissage", "Trilhas de aprendizagem", "مسارات التعلم", "सीखने के मार्ग"],
    ["JLPT Japanese", "JLPT日本語", "Japonés JLPT", "JLPT日语", "JLPT 일본어", "Japonais JLPT", "Japonês JLPT", "اليابانية JLPT", "JLPT जापानी"],
    ["CODE · WEB · DIGITAL SKILLS", "コード · ウェブ · デジタルスキル", "CÓDIGO · WEB · HABILIDADES DIGITALES", "编程 · 网络 · 数字技能", "코드 · 웹 · 디지털 기술", "CODE · WEB · COMPÉTENCES NUMÉRIQUES", "CÓDIGO · WEB · COMPETÊNCIAS DIGITAIS", "البرمجة · الويب · المهارات الرقمية", "कोड · वेब · डिजिटल कौशल"],
    ["Technology learning path", "テクノロジー学習コース", "Ruta de aprendizaje de tecnología", "科技学习路径", "기술 학습 과정", "Parcours d’apprentissage technologique", "Trilha de aprendizagem de tecnologia", "مسار تعلم التقنية", "तकनीक सीखने का मार्ग"],
    ["Explore technology lessons", "テクノロジーのレッスンを見る", "Explora las lecciones de tecnología", "探索科技课程", "기술 수업 둘러보기", "Découvrir les leçons de technologie", "Explorar as aulas de tecnologia", "استكشف دروس التقنية", "तकनीक के पाठ देखें"],
    ["Explore programming, debugging, data, and web development through short lessons.", "短いレッスンで、プログラミング、デバッグ、データ、ウェブ開発を学びましょう。", "Explora programación, depuración, datos y desarrollo web con lecciones breves.", "通过简短课程学习编程、调试、数据和 Web 开发。", "짧은 수업으로 프로그래밍, 디버깅, 데이터, 웹 개발을 배워 보세요.", "Découvrez la programmation, le débogage, les données et le développement web grâce à de courtes leçons.", "Aprenda programação, depuração, dados e desenvolvimento web com aulas curtas.", "تعلّم البرمجة وتصحيح الأخطاء والبيانات وتطوير الويب من خلال دروس قصيرة.", "छोटे पाठों से प्रोग्रामिंग, डिबगिंग, डेटा और वेब डेवलपमेंट सीखें।"],
    ["{track} · {category}", "{track} · {category}", "{track} · {category}", "{track} · {category}", "{track} · {category}", "{track} · {category}", "{track} · {category}", "{track} · {category}", "{track} · {category}"],
    ["Complete the common word pair.", "よく使われる語の組み合わせを完成させてください。", "Completa la combinación habitual de palabras.", "补全常见词语搭配。", "자주 쓰이는 단어 조합을 완성하세요.", "Complétez l’association de mots courante.", "Complete a combinação comum de palavras.", "أكمل تركيب الكلمات الشائع.", "आम शब्द-युग्म पूरा करें।"],
    ["Choose the correct verb form.", "正しい動詞の形を選んでください。", "Elige la forma verbal correcta.", "请选择正确的动词形式。", "올바른 동사 형태를 고르세요.", "Choisissez la forme verbale correcte.", "Escolha a forma verbal correta.", "اختر صيغة الفعل الصحيحة.", "सही क्रिया रूप चुनें।"],
    ["Choose the correct time word.", "正しい時間表現を選んでください。", "Elige la expresión de tiempo correcta.", "请选择正确的时间词。", "올바른 시간 표현을 고르세요.", "Choisissez le mot de temps correct.", "Escolha a expressão de tempo correta.", "اختر كلمة الوقت الصحيحة.", "सही समय-सूचक शब्द चुनें।"],
    ["Read the notice and choose the correct answer.", "案内を読んで正しい答えを選んでください。", "Lee el aviso y elige la respuesta correcta.", "阅读通知并选择正确答案。", "안내문을 읽고 올바른 답을 고르세요.", "Lisez l’avis et choisissez la bonne réponse.", "Leia o aviso e escolha a resposta correta.", "اقرأ الإشعار واختر الإجابة الصحيحة.", "सूचना पढ़ें और सही उत्तर चुनें।"],
    ["Listen and choose the correct answer.", "聞いて正しい答えを選んでください。", "Escucha y elige la respuesta correcta.", "听录音并选择正确答案。", "듣고 올바른 답을 고르세요.", "Écoutez et choisissez la bonne réponse.", "Ouça e escolha a resposta correta.", "استمع واختر الإجابة الصحيحة.", "सुनें और सही उत्तर चुनें।"],
    ["Choose the best test strategy.", "最適な試験対策を選んでください。", "Elige la mejor estrategia para el examen.", "请选择最佳考试策略。", "가장 좋은 시험 전략을 고르세요.", "Choisissez la meilleure stratégie d’examen.", "Escolha a melhor estratégia de prova.", "اختر أفضل استراتيجية للاختبار.", "सबसे अच्छी परीक्षा रणनीति चुनें।"],
    ["Choose the best word.", "最適な単語を選んでください。", "Elige la palabra más adecuada.", "请选择最合适的单词。", "가장 알맞은 단어를 고르세요.", "Choisissez le mot le plus adapté.", "Escolha a palavra mais adequada.", "اختر الكلمة الأنسب.", "सबसे उपयुक्त शब्द चुनें।"],
    ["Choose the correct relative pronoun.", "正しい関係代名詞を選んでください。", "Elige el pronombre relativo correcto.", "请选择正确的关系代词。", "올바른 관계대명사를 고르세요.", "Choisissez le pronom relatif correct.", "Escolha o pronome relativo correto.", "اختر ضمير الوصل الصحيح.", "सही संबंधवाचक सर्वनाम चुनें।"],
    ["Read the passage and choose the correct answer.", "文章を読んで正しい答えを選んでください。", "Lee el texto y elige la respuesta correcta.", "阅读文章并选择正确答案。", "지문을 읽고 올바른 답을 고르세요.", "Lisez le passage et choisissez la bonne réponse.", "Leia o texto e escolha a resposta correta.", "اقرأ النص واختر الإجابة الصحيحة.", "अनुच्छेद पढ़ें और सही उत्तर चुनें।"]
  ];

  const dictionaries = Object.fromEntries(localeCodes.map((code) => [code, {}]));
  for (const [source, ...localized] of rows) {
    localeCodes.forEach((code, index) => {
      dictionaries[code][source] = code === "en" ? source : localized[index - 1];
    });
  }

  const textSources = new WeakMap();
  const attributeSources = new WeakMap();
  const renderedSources = new Map();
  let currentLocale = "en";
  const normalize = (text) => text.trim().replace(/\u00a0/g, " ").replace(/\s+/g, " ");

  function translate(source, values) {
    let result = dictionaries[currentLocale][source] || source;
    if (values) {
      result = result.replace(/\{(\w+)\}/g, (placeholder, key) =>
        Object.prototype.hasOwnProperty.call(values, key) ? values[key] : placeholder
      );
    }
    renderedSources.set(normalize(result), { source, values });
    return result;
  }

  function translateTextNode(node) {
    const raw = node.textContent;
    if (!raw.trim()) return;
    const normalized = normalize(raw);
    const descriptor = textSources.get(node)
      || renderedSources.get(normalized)
      || { source: normalized, values: undefined };
    textSources.set(node, descriptor);
    const translated = translate(descriptor.source, descriptor.values);
    const leading = raw.match(/^\s*/)[0];
    const trailing = raw.match(/\s*$/)[0];
    const nextText = `${leading}${translated}${trailing}`;
    if (raw !== nextText) node.textContent = nextText;
  }

  function translateAttribute(element, name) {
    const value = element.getAttribute(name);
    if (!value) return;
    let sources = attributeSources.get(element);
    if (!sources) {
      sources = {};
      attributeSources.set(element, sources);
    }
    const source = sources[name] || normalize(value);
    sources[name] = source;
    element.setAttribute(name, translate(source));
  }

  function apply(locale) {
    currentLocale = dictionaries[locale] ? locale : "en";
    document.documentElement.lang = currentLocale === "zh" ? "zh-CN" : currentLocale;
    document.documentElement.dir = currentLocale === "ar" ? "rtl" : "ltr";
    document.querySelectorAll(".ui-language-select").forEach((select) => {
      select.value = currentLocale;
    });

    const walker = document.createTreeWalker(document.body, 4);
    let node = walker.nextNode();
    while (node) {
      const parent = node.parentElement;
      if (parent && !parent.closest("script, style, noscript")) translateTextNode(node);
      node = walker.nextNode();
    }
    document.querySelectorAll("[placeholder], [title], [aria-label]").forEach((element) => {
      ["placeholder", "title", "aria-label"].forEach((name) => {
        if (element.hasAttribute(name)) translateAttribute(element, name);
      });
    });
    document.title = translate("SkillLab — your personal learning studio");
    document.dispatchEvent(new CustomEvent("skilllab-language-change", { detail: { locale: currentLocale } }));
  }

  function chooseBrowserLocale() {
    try {
      const saved = localStorage.getItem("skilllab-interface-language");
      if (dictionaries[saved]) return saved;
    } catch (error) {
      console.error("Unable to read the saved interface language.", error);
    }
    const browserLocale = (navigator.language || "en").split("-")[0].toLowerCase();
    return dictionaries[browserLocale] ? browserLocale : "en";
  }

  document.querySelectorAll(".ui-language-select").forEach((select) => {
    Object.entries(localeNames).forEach(([code, name]) => {
      const option = document.createElement("option");
      option.value = code;
      option.textContent = name;
      select.append(option);
    });
    select.addEventListener("change", () => {
      try {
        localStorage.setItem("skilllab-interface-language", select.value);
      } catch (error) {
        console.error("Unable to save the interface language preference.", error);
      }
      apply(select.value);
    });
  });

  window.SkillLabI18n = {
    apply,
    localeNames,
    getLocale: () => currentLocale,
    t: translate
  };
  apply(chooseBrowserLocale());
})();
