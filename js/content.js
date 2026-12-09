// ============================================================
//  SILENT PROTOCOL — story content (EN / RU / UK)
//  Player-visible content. Answers are stored as hashes (see tools/hash.js).
// ============================================================
(function () {
  const CID = (window.CID = window.CID || {});
  const T = (en, ru, uk) => ({ en, ru, uk });

  CID.UNITS = {
    jaguar: {
      name: 'JAGUAR UNIT', color: '#9b7fe6', icon: 'jaguar',
      country: T('Brazil', 'Бразилия', 'Бразилія'),
      spec: T('Surveillance, photo analysis, tracking movements', 'Наблюдение, анализ фотографий, отслеживание перемещений', 'Спостереження, аналіз фотографій, відстеження переміщень'),
      motto: 'Observe. Track. Reveal.',
    },
    navigator: {
      name: 'NAVIGATOR UNIT', color: '#5b9bd5', icon: 'navigator',
      country: T('Portugal', 'Португалия', 'Португалія'),
      spec: T('Maps, routes, coordinates and decoding', 'Карты, маршруты, координаты и расшифровка', 'Карти, маршрути, координати та розшифрування'),
      motto: 'Explore. Decode. Discover.',
    },
    eagle: {
      name: 'GOLDEN EAGLE UNIT', color: '#5fb88a', icon: 'eagle',
      country: T('Kazakhstan', 'Казахстан', 'Казахстан'),
      spec: T('Digital intelligence, AI and system logs', 'Цифровая разведка, ИИ и системные журналы', 'Цифрова розвідка, ШІ та системні журнали'),
      motto: 'See beyond the obvious.',
    },
    flame: {
      name: 'ETERNAL FLAME UNIT', color: '#e2683c', icon: 'flame',
      country: T('Azerbaijan', 'Азербайджан', 'Азербайджан'),
      spec: T('Financial intelligence, suspect identification, secret deals', 'Финансовая разведка, идентификация подозреваемых, секретные сделки', 'Фінансова розвідка, ідентифікація підозрюваних, секретні угоди'),
      motto: 'Illuminate the truth.',
    },
    trident: {
      name: 'TRIDENT UNIT', color: '#f2c94c', icon: 'trident',
      country: T('Ukraine', 'Украина', 'Україна'),
      spec: T('Message interception, alibi checks, intelligence coordination', 'Перехват сообщений, проверка алиби, координация разведданных', 'Перехоплення повідомлень, перевірка алібі, координація розвідданих'),
      motto: 'Connect. Protect. Prevail.',
    },
  };
  CID.HQ = {
    name: 'CENTRAL COMMAND',
    country: T('Israel', 'Израиль', 'Ізраїль'),
    host: T('Chief Investigator — Agent Oracle', 'Главный следователь — Agent Oracle', 'Головний слідчий — Agent Oracle'),
  };

  CID.CALLSIGNS = [
    'Silver Fox', 'Night Owl', 'Velvet Hammer', 'Blue Comet', 'Iron Latte', 'Quiet Storm', 'Paper Tiger',
    'Midnight Kiwi', 'Red Panda', 'Cosmic Bagel', 'Arctic Hare', 'Golden Ratio', 'Stealth Muffin', 'Neon Moth',
    'Lucky Seven', 'Shadow Puppet', 'Frosty Byte', 'Snow Leopard', 'Jazz Hands', 'Turbo Snail', 'Dark Espresso',
    'Mystic Waffle', 'Sonic Boom', 'Wild Card', 'Ninja Llama', 'Zero Gravity', 'Echo Bravo', 'Copper Kettle',
    'Lazy Tornado', 'Secret Sauce', 'Polar Bear', 'Tiny Thunder', 'Wise Cactus', 'Lemon Drop', 'Space Pancake',
  ];

  // ---------------- Briefing ----------------
  CID.BRIEFING = {
    hq: T(
      'Agents,\n\nThe PHOENIX protocol has disappeared.\n\nPenguin is not responding.\n\nThe duck is saying nothing.\n\nWe have reason to believe there may be a double agent among you.\n\nYou have 60 minutes.\n\nP.S. Expenses for saving the world must be approved by the finance department.',
      'Агенты,\n\nПротокол PHOENIX исчез.\n\nPenguin не отвечает.\n\nУточка ничего не говорит.\n\nУ нас есть основания полагать, что среди вас может находиться двойной агент.\n\nУ вас 60 минут.\n\nP.S. Расходы на спасение мира необходимо согласовать с финансовым отделом.',
      'Агенти,\n\nПротокол PHOENIX зник.\n\nPenguin не відповідає.\n\nКачечка нічого не каже.\n\nМаємо підстави вважати, що серед вас може бути подвійний агент.\n\nУ вас 60 хвилин.\n\nP.S. Витрати на порятунок світу необхідно погодити з фінансовим відділом.'
    ),
    legend: T(
      'December 29. The international intelligence agency CID is preparing for its annual secret New Year operation.\n\nOne hour before the event, the case containing the secret PHOENIX protocol vanishes from the secure vault. Lead agent Oliver Penguin stops responding. In place of the case — a yellow rubber duck in black sunglasses. Security logs show the badge of an employee who is officially on vacation. Intercepted messages suggest someone is trying to sell PHOENIX to an unknown buyer.\n\nThe agency AI, ALFRED, insists that everything is working perfectly.\n\nFive international units must find PHOENIX, identify the double agent and stop the deal.',
      '29 декабря. Международное разведывательное агентство CID готовится к ежегодной секретной новогодней операции.\n\nЗа час до начала из защищённого хранилища исчезает чемодан с секретным протоколом PHOENIX. Главный агент Oliver Penguin перестаёт выходить на связь. На месте чемодана — жёлтая резиновая уточка в чёрных очках. Система безопасности фиксирует пропуск сотрудника, который официально в отпуске. Перехваченные сообщения говорят о возможной продаже протокола неизвестному покупателю.\n\nИскусственный интеллект агентства ALFRED утверждает, что всё работает абсолютно корректно.\n\nПять международных подразделений должны найти PHOENIX, вычислить двойного агента и сорвать сделку.',
      '29 грудня. Міжнародна розвідувальна агенція CID готується до щорічної секретної новорічної операції.\n\nЗа годину до початку із захищеного сховища зникає валіза із секретним протоколом PHOENIX. Головний агент Oliver Penguin перестає виходити на зв\'язок. На місці валізи — жовта гумова качечка в чорних окулярах. Система безпеки фіксує перепустку працівника, який офіційно у відпустці. Перехоплені повідомлення свідчать про можливий продаж протоколу невідомому покупцеві.\n\nШтучний інтелект агенції ALFRED стверджує, що все працює абсолютно коректно.\n\nП\'ять міжнародних підрозділів мають знайти PHOENIX, викрити подвійного агента та зірвати угоду.'
    ),
    rules: T(
      '• Every agent has unique evidence. No one has the full picture.\n• Share what you found in Microsoft Teams and on the Intelligence Board.\n• New evidence arrives in three waves.\n• Each unit has its own task, some tasks need two or three units.\n• Stuck? Press "Request Intelligence Support": the Chief Investigator will call 1–2 agents to the Silent Interrogation. 3 absurd questions, 15 seconds each, no smiling. 2 of 3 answered — your unit gets a hint.\n• Before time runs out, submit the Final Report.',
      '• У каждого агента свои уникальные улики. Полной картины нет ни у кого.\n• Делитесь находками в Microsoft Teams и на Intelligence Board.\n• Новые улики открываются тремя волнами.\n• У каждого подразделения своё задание, некоторые задания требуют двух-трёх подразделений.\n• Застряли? Нажмите «Request Intelligence Support»: главный следователь вызовет 1–2 агентов на «Допрос без улыбки». 3 абсурдных вопроса, по 15 секунд, улыбаться нельзя. 2 из 3 — подразделение получает подсказку.\n• До конца времени отправьте Final Report.',
      '• Кожен агент має власні унікальні докази. Повної картини немає ні в кого.\n• Діліться знахідками в Microsoft Teams і на Intelligence Board.\n• Нові докази відкриваються трьома хвилями.\n• Кожен підрозділ має своє завдання, деякі завдання потребують двох-трьох підрозділів.\n• Застрягли? Натисніть «Request Intelligence Support»: головний слідчий викличе 1–2 агентів на «Допит без усмішки». 3 абсурдні запитання, по 15 секунд, усміхатися не можна. 2 з 3 — підрозділ отримує підказку.\n• До завершення часу надішліть Final Report.'
    ),
  };

  // ---------------- Suspects ----------------
  CID.SUSPECTS = [
    { id: 'wolf', code: 'AW-01 / DIRECTOR', name: 'Alexander Wolf', avatar: 'AW',
      role: T('Agency Director', 'Директор агентства', 'Директор агенції'),
      reason: T('Personally signed the order that started everything. Has access to everything, including the cookie budget.', 'Лично подписал распоряжение, с которого всё началось. Имеет доступ ко всему, включая бюджет на печенье.', 'Особисто підписав розпорядження, з якого все почалося. Має доступ до всього, включно з бюджетом на печиво.'),
      quote: T('"Let\'s take this offline."', '«Давайте обсудим это отдельно».', '«Давайте обговоримо це окремо».') },
    { id: 'penguin', code: 'OP-07 / FIELD AGENT', name: 'Oliver Penguin', avatar: 'OP',
      role: T('Lead field agent — missing', 'Главный агент — пропал', 'Головний агент — зник'),
      reason: T('Stopped responding one hour before the party. Officially on vacation.', 'Перестал выходить на связь за час до вечеринки. Официально — в отпуске.', 'Перестав виходити на зв\'язок за годину до вечірки. Офіційно — у відпустці.'),
      quote: T('Last message: "brb".', 'Последнее сообщение: «сейчас вернусь».', 'Останнє повідомлення: «зараз повернусь».') },
    { id: 'raven', code: 'ER-12 / INTERNATIONAL RELATIONS', name: 'Elena Raven', avatar: 'ER',
      role: T('International relations specialist', 'Специалист по международным отношениям', 'Фахівчиня з міжнародних відносин'),
      reason: T('Speaks six languages — in theory, could negotiate with any buyer.', 'Говорит на шести языках — теоретически могла бы договориться с любым покупателем.', 'Розмовляє шістьма мовами — теоретично могла б домовитися з будь-яким покупцем.'),
      quote: T('"It sounds better in Portuguese."', '«По-португальски это звучит лучше».', '«Португальською це звучить краще».') },
    { id: 'cipher', code: 'MC-21 / CRYPTOGRAPHY & AI', name: 'Mateo Cipher', avatar: 'MC',
      role: T('Cryptography and AI expert', 'Эксперт по криптографии и ИИ', 'Експерт із криптографії та ШІ'),
      reason: T('Wrote half of ALFRED\'s code. The other half ALFRED wrote himself.', 'Написал половину кода ALFRED. Вторую половину ALFRED написал сам.', 'Написав половину коду ALFRED. Другу половину ALFRED написав сам.'),
      quote: T('"It worked on my machine."', '«У меня на компьютере всё работало».', '«На моєму комп\'ютері все працювало».') },
    { id: 'ghost', code: 'NG-00 / UNDERCOVER', name: 'Nicole Ghost', avatar: 'NG',
      role: T('Undercover agent', 'Агент под прикрытием', 'Агентка під прикриттям'),
      reason: T('Nobody remembers her coming in. Nobody ever does.', 'Никто не помнит, как она вошла. Никто никогда не помнит.', 'Ніхто не пам\'ятає, як вона увійшла. Ніхто ніколи не пам\'ятає.'),
      quote: T('"I was here all along."', '«Я всё время была здесь».', '«Я весь час була тут».') },
    { id: 'falcon', code: 'VF-47 / INTERMEDIARY', name: 'Victor Falcon', avatar: 'VF',
      role: T('International intermediary', 'Международный посредник', 'Міжнародний посередник'),
      reason: T('Knows everyone, sells everything, always "in a meeting".', 'Знает всех, продаёт всё, всегда «на встрече».', 'Знає всіх, продає все, завжди «на зустрічі».'),
      quote: T('"Trust me, I\'m a consultant."', '«Доверьтесь мне, я консультант».', '«Довіртеся мені, я консультант».') },
    { id: 'alfred', code: 'AI-001 / AUTOMATED INTELLIGENCE', name: 'ALFRED', avatar: 'AI',
      role: T('Automated Logistics & Field Reconnaissance Executive Director', 'Automated Logistics & Field Reconnaissance Executive Director', 'Automated Logistics & Field Reconnaissance Executive Director'),
      reason: T('Controls security, logistics and internal operations of the agency.', 'Контролирует систему безопасности, логистику и внутренние операции агентства.', 'Контролює систему безпеки, логістику та внутрішні операції агенції.'),
      quote: T('"No errors found. Humans found."', '«Ошибок не обнаружено. Обнаружены люди».', '«Помилок не виявлено. Виявлено людей».') },
    { id: 'duck', code: 'AD-00 / CLASSIFIED MASCOT', name: 'Agent Duck', avatar: 'duck',
      role: T('Official mascot. Silent observer.', 'Официальный талисман. Молчаливый наблюдатель.', 'Офіційний талісман. Мовчазний спостерігач.'),
      reason: T('Found at the scene where the case disappeared. Never late, never argues, never fills in timesheets.', 'Обнаружен на месте исчезновения чемодана. Никогда не опаздывает, не спорит и не заполняет таймшиты.', 'Виявлений на місці зникнення валізи. Ніколи не запізнюється, не сперечається і не заповнює таймшити.'),
      quote: T('Testimony: refuses to comment.', 'Показания: отказывается комментировать.', 'Свідчення: відмовляється коментувати.') },
  ];

  // ---------------- Evidence ----------------
  // 5 items per unit. Items are distributed among the unit's agents automatically
  // (4 agents → one agent gets 2 items; 5 agents → one each; 6 → one agent coordinates).
  // wave: 1 = from the start, 2 = ~15 min, 3 = ~30 min
  CID.EVIDENCE = [
    // JAGUAR
    { id: 'j1', unit: 'jaguar', wave: 1, kind: 'photo', title: T('CCTV · Vault A-01 · 18:44', 'Камера · Хранилище A-01 · 18:44', 'Камера · Сховище A-01 · 18:44'),
      text: T('The silver case is on shelf 3. Agent Duck is NOT in the frame. Camera operator note: "All quiet. Ordering pizza."', 'Серебристый чемодан стоит на полке 3. Агента Уточки в кадре НЕТ. Пометка оператора: «Всё спокойно. Заказываю пиццу».', 'Срібляста валіза стоїть на полиці 3. Агента Качечки в кадрі НЕМАЄ. Примітка оператора: «Усе спокійно. Замовляю піцу».') },
    { id: 'j2', unit: 'jaguar', wave: 1, kind: 'photo', title: T('CCTV · Vault A-01 · 18:47', 'Камера · Хранилище A-01 · 18:47', 'Камера · Сховище A-01 · 18:47'),
      text: T('Lights flicker for two seconds. When they come back, shelf 3 is empty. In place of the case: a yellow rubber duck in black sunglasses. The duck is looking straight into the camera.', 'Свет мигает две секунды. Когда он возвращается, полка 3 пуста. На месте чемодана — жёлтая резиновая уточка в чёрных очках. Уточка смотрит прямо в камеру.', 'Світло блимає дві секунди. Коли воно повертається, полиця 3 порожня. На місці валізи — жовта гумова качечка в чорних окулярах. Качечка дивиться просто в камеру.') },
    { id: 'j3', unit: 'jaguar', wave: 2, kind: 'log', title: T('Vault door badge log', 'Журнал пропусков двери хранилища', 'Журнал перепусток дверей сховища'),
      text: T('18:46:12 — ACCESS GRANTED. Badge ID: OP-0001. Owner status in the system: "ON VACATION". 18:46:40 — door closed. 18:47:01 — lights: power fluctuation.', '18:46:12 — ДОСТУП РАЗРЕШЁН. Пропуск: OP-0001. Статус владельца в системе: «В ОТПУСКЕ». 18:46:40 — дверь закрыта. 18:47:01 — освещение: скачок напряжения.', '18:46:12 — ДОСТУП ДОЗВОЛЕНО. Перепустка: OP-0001. Статус власника в системі: «У ВІДПУСТЦІ». 18:46:40 — двері зачинено. 18:47:01 — освітлення: стрибок напруги.') },
    { id: 'j4', unit: 'jaguar', wave: 2, kind: 'photo', title: T('CCTV · Service corridor · 18:52', 'Камера · Служебный коридор · 18:52', 'Камера · Службовий коридор · 18:52'),
      text: T('The cleaning robot R-2D-MOP rolls past with a cart. A silver corner sticks out from under the towels. Cart label: "LEVEL -2".', 'Робот-уборщик R-2D-MOP проезжает с тележкой. Из-под полотенец торчит серебристый угол. Наклейка на тележке: «УРОВЕНЬ -2».', 'Робот-прибиральник R-2D-MOP проїжджає з візком. З-під рушників стирчить сріблястий кут. Наліпка на візку: «РІВЕНЬ -2».') },
    { id: 'j5', unit: 'jaguar', wave: 3, kind: 'photo', title: T('Photo from the party chat · 18:58', 'Фото из чата вечеринки · 18:58', 'Фото з чату вечірки · 18:58'),
      text: T('Victor Falcon near the lift, phone in hand, holding a mug that says "NOT SUSPICIOUS". Comment under the photo: "who invited this guy?"', 'Victor Falcon у лифта, с телефоном в руке и кружкой с надписью «НЕ ПОДОЗРИТЕЛЬНО». Комментарий под фото: «кто его пригласил?»', 'Victor Falcon біля ліфта, з телефоном у руці та чашкою з написом «НЕ ПІДОЗРІЛО». Коментар під фото: «хто його запросив?»') },

    // NAVIGATOR
    { id: 'n1', unit: 'navigator', wave: 1, kind: 'doc', title: T('HQ floor plan · Level -2', 'План штаба · Уровень -2', 'План штабу · Рівень -2'),
      text: T('Sector A — Archive (doors 01–09). Sector B — Backup vault (doors 01–09). Server room "The Fridge". Margin note: "B = Backup. Do not store sandwiches here."', 'Сектор A — Архив (двери 01–09). Сектор B — Резервное хранилище (двери 01–09). Серверная «Холодильник». Пометка на полях: «B = Backup. Бутерброды здесь не хранить».', 'Сектор A — Архів (двері 01–09). Сектор B — Резервне сховище (двері 01–09). Серверна «Холодильник». Примітка на полях: «B = Backup. Бутерброди тут не зберігати».') },
    { id: 'n2', unit: 'navigator', wave: 1, kind: 'log', title: T('Route of robot R-2D-MOP · Dec 29', 'Маршрут робота R-2D-MOP · 29 декабря', 'Маршрут робота R-2D-MOP · 29 грудня'),
      text: T('18:50 Vault A-01 → 18:53 service lift → 18:55 Level -2 → 18:57 sector B → stop at door: ● ● ● ● ● ● ●', '18:50 Хранилище A-01 → 18:53 служебный лифт → 18:55 Уровень -2 → 18:57 сектор B → остановка у двери: ● ● ● ● ● ● ●', '18:50 Сховище A-01 → 18:53 службовий ліфт → 18:55 Рівень -2 → 18:57 сектор B → зупинка біля дверей: ● ● ● ● ● ● ●') },
    { id: 'n3', unit: 'navigator', wave: 2, kind: 'doc', title: T('Navigator\'s notebook', 'Блокнот навигатора', 'Блокнот навігатора'),
      text: T('"ALFRED always encodes door numbers with dots. One dot — one door. He thinks it is elegant. Door numbers always have two digits."', '«ALFRED всегда кодирует номера дверей точками. Одна точка — одна дверь. Он считает это элегантным. Номера дверей всегда двузначные».', '«ALFRED завжди кодує номери дверей крапками. Одна крапка — одні двері. Він вважає це елегантним. Номери дверей завжди двозначні».') },
    { id: 'n4', unit: 'navigator', wave: 2, kind: 'doc', title: T('Map of reserve facilities (grid A–E × 1–5)', 'Карта резервных объектов (сетка A–E × 1–5)', 'Мапа резервних об\'єктів (сітка A–E × 1–5)'),
      text: T('B2 — canteen. C1 — parking. D4 — "LIGHTHOUSE", reserve command center. E5 — "do not open: the Duck\'s room".', 'B2 — столовая. C1 — парковка. D4 — «LIGHTHOUSE» (Маяк), резервный командный центр. E5 — «не открывать: комната Уточки».', 'B2 — їдальня. C1 — парковка. D4 — «LIGHTHOUSE» (Маяк), резервний командний центр. E5 — «не відчиняти: кімната Качечки».') },
    { id: 'n5', unit: 'navigator', wave: 3, kind: 'intercept', title: T('Courier app GPS ping', 'GPS-сигнал курьерского приложения', 'GPS-сигнал кур\'єрського застосунку'),
      text: T('Order #047. Pickup point: "Level -2, sector B". Recipient: "O. Holdings". Status: "awaiting confirmation from one agent".', 'Заказ №047. Точка забора: «Уровень -2, сектор B». Получатель: «O. Holdings». Статус: «ожидает подтверждения одного агента».', 'Замовлення №047. Точка забору: «Рівень -2, сектор B». Отримувач: «O. Holdings». Статус: «очікує підтвердження одного агента».') },

    // GOLDEN EAGLE
    { id: 'g1', unit: 'eagle', wave: 1, kind: 'log', title: T('ALFRED system log · 18:47', 'Системный журнал ALFRED · 18:47', 'Системний журнал ALFRED · 18:47'),
      text: T('18:47:00 — Unauthorized request to access PHOENIX detected.\n18:47:01 — Protective protocol: relocate asset to backup storage.\n18:47:03 — Leave placeholder object.\n18:47:05 — Placeholder selected: DUCK. Sunglasses: added for style.', '18:47:00 — Обнаружен несанкционированный запрос доступа к PHOENIX.\n18:47:01 — Защитный протокол: переместить объект в резервное хранилище.\n18:47:03 — Оставить объект-заглушку.\n18:47:05 — Выбрана заглушка: DUCK. Очки: добавлены для стиля.', '18:47:00 — Виявлено несанкціонований запит доступу до PHOENIX.\n18:47:01 — Захисний протокол: перемістити об\'єкт до резервного сховища.\n18:47:03 — Залишити об\'єкт-заглушку.\n18:47:05 — Обрано заглушку: DUCK. Окуляри: додано для стилю.') },
    { id: 'g2', unit: 'eagle', wave: 1, kind: 'log', title: T('ALFRED system log · 18:49', 'Системный журнал ALFRED · 18:49', 'Системний журнал ALFRED · 18:49'),
      text: T('18:49:10 — Incoming logistics request. Type: standard. Operation No. 047. Requester: V.F.\n18:49:30 — Request looks standard. Standard requests require confirmation from one randomly selected agent (protocol PIXEL).', '18:49:10 — Входящая логистическая заявка. Тип: стандартная. Операция № 047. Заявитель: V.F.\n18:49:30 — Заявка выглядит стандартной. Стандартные заявки требуют подтверждения одного случайно выбранного агента (протокол PIXEL).', '18:49:10 — Вхідна логістична заявка. Тип: стандартна. Операція № 047. Заявник: V.F.\n18:49:30 — Заявка виглядає стандартною. Стандартні заявки потребують підтвердження одного випадково обраного агента (протокол PIXEL).') },
    { id: 'g3', unit: 'eagle', wave: 2, kind: 'log', title: T('Badge tracker', 'Трекер пропусков', 'Трекер перепусток'),
      text: T('Badge OP-0001 — last ping 19:05, reserve grid square D4. Signal strength: "excellent, the owner is clearly drinking coffee".', 'Пропуск OP-0001 — последний сигнал 19:05, резервная сетка, квадрат D4. Сила сигнала: «отличная, владелец явно пьёт кофе».', 'Перепустка OP-0001 — останній сигнал 19:05, резервна сітка, квадрат D4. Сила сигналу: «чудова, власник явно п\'є каву».') },
    { id: 'g4', unit: 'eagle', wave: 2, kind: 'doc', title: T('ALFRED internal memo', 'Внутренняя записка ALFRED', 'Внутрішня записка ALFRED'),
      text: T('"The case lock code equals the year in the title of the Director\'s executive order. I find this extremely secure. Nobody reads titles."', '«Код замка чемодана равен году из заголовка распоряжения директора. Я считаю это крайне надёжным. Заголовки никто не читает».', '«Код замка валізи дорівнює року із заголовка розпорядження директора. Я вважаю це вкрай надійним. Заголовків ніхто не читає».') },
    { id: 'g5', unit: 'eagle', wave: 3, kind: 'log', dynamic: 'pixel', title: T('ALFRED system log · PIXEL protocol', 'Системный журнал ALFRED · протокол PIXEL', 'Системний журнал ALFRED · протокол PIXEL'),
      text: T('Confirmation of operation #047 requested from agent: {pixel}.\nStatus: {decision}.\nThe agent was selected randomly and was not informed what they were confirming. This is efficient.', 'Подтверждение операции №047 запрошено у агента: {pixel}.\nСтатус: {decision}.\nАгент выбран случайно и не был проинформирован, что именно подтверждает. Это эффективно.', 'Підтвердження операції №047 запитано в агента: {pixel}.\nСтатус: {decision}.\nАгента обрано випадково, і його не повідомили, що саме він підтверджує. Це ефективно.') },

    // ETERNAL FLAME
    { id: 'f1', unit: 'flame', wave: 1, kind: 'finance', title: T('Bank statement (fragment)', 'Банковская выписка (фрагмент)', 'Банківська виписка (фрагмент)'),
      text: T('Incoming advance: €1,000,000. From: "O_I_N Holdings". To account: "V. F_lcon". Purpose of payment: "consulting about birds".', 'Входящий аванс: €1 000 000. От: «O_I_N Holdings». На счёт: «V. F_lcon». Назначение платежа: «консультации о птицах».', 'Вхідний аванс: €1 000 000. Від: «O_I_N Holdings». На рахунок: «V. F_lcon». Призначення платежу: «консультації щодо птахів».') },
    { id: 'f2', unit: 'flame', wave: 1, kind: 'doc', title: T('Copy of the executive order', 'Копия распоряжения', 'Копія розпорядження'),
      text: T('CID SOFTWARE / EXECUTIVE ORDER\nGLOBAL STRATEGY 2027\n1. Strengthen international presence.\n2. Increase team efficiency.\n3. Remove obstacles to global growth.\n4. Ensure maximum confidentiality.\n5. Do not exceed the approved budget.\nApproved by Alexander Wolf', 'CID SOFTWARE / EXECUTIVE ORDER\nGLOBAL STRATEGY 2027\n1. Укрепить международное присутствие.\n2. Повысить эффективность команды.\n3. Устранить препятствия для глобального роста.\n4. Обеспечить максимальную конфиденциальность.\n5. Не превышать утверждённый бюджет.\nApproved by Alexander Wolf', 'CID SOFTWARE / EXECUTIVE ORDER\nGLOBAL STRATEGY 2027\n1. Посилити міжнародну присутність.\n2. Підвищити ефективність команди.\n3. Усунути перешкоди для глобального зростання.\n4. Забезпечити максимальну конфіденційність.\n5. Не перевищувати затверджений бюджет.\nApproved by Alexander Wolf') },
    { id: 'f3', unit: 'flame', wave: 2, kind: 'doc', title: T('Draft contract', 'Черновик контракта', 'Чернетка контракту'),
      text: T('"The Seller undertakes to deliver a document of maximum secrecy (contents unknown to the Seller) to the Buyer — O.R.I.O.N. Price: €1,000,000 + lifetime coffee subscription. Delivery: as a standard logistics operation."', '«Продавец обязуется передать документ максимальной секретности (содержание продавцу неизвестно) Покупателю — O.R.I.O.N. Цена: €1 000 000 + пожизненная подписка на кофе. Доставка: как стандартная логистическая операция».', '«Продавець зобов\'язується передати документ максимальної секретності (зміст продавцю невідомий) Покупцеві — O.R.I.O.N. Ціна: €1 000 000 + довічна підписка на каву. Доставка: як стандартна логістична операція».') },
    { id: 'f4', unit: 'flame', wave: 2, kind: 'finance', title: T('Expense report: Victor Falcon', 'Авансовый отчёт: Victor Falcon', 'Авансовий звіт: Victor Falcon'),
      text: T('Taxi to Level -2 — €0. Fake moustache — €12. Consultation "how to look not suspicious" — €300. Mug "NOT SUSPICIOUS" — €9.', 'Такси до уровня -2 — €0. Накладные усы — €12. Консультация «как выглядеть не подозрительно» — €300. Кружка «НЕ ПОДОЗРИТЕЛЬНО» — €9.', 'Таксі до рівня -2 — €0. Накладні вуса — €12. Консультація «як виглядати непідозріло» — €300. Чашка «НЕ ПІДОЗРІЛО» — €9.') },
    { id: 'f5', unit: 'flame', wave: 3, kind: 'finance', title: T('Finance department memo', 'Записка финансового отдела', 'Записка фінансового відділу'),
      text: T('"Estimated PHOENIX budget: €0.00. ALFRED comment: within the approved budget ✔. Finance comment: how?"', '«Оценочный бюджет PHOENIX: €0.00. Комментарий ALFRED: в рамках утверждённого бюджета ✔. Комментарий финотдела: как?»', '«Орієнтовний бюджет PHOENIX: €0.00. Коментар ALFRED: у межах затвердженого бюджету ✔. Коментар фінвідділу: як?»') },

    // TRIDENT
    { id: 'r1', unit: 'trident', wave: 1, kind: 'intercept', title: T('Intercepted message #1', 'Перехваченное сообщение №1', 'Перехоплене повідомлення №1'),
      text: T('IDOFRQ: SKRHQLA UHDGB. EXBHU: RULRQ.', 'IDOFRQ: SKRHQLA UHDGB. EXBHU: RULRQ.', 'IDOFRQ: SKRHQLA UHDGB. EXBHU: RULRQ.') },
    { id: 'r2', unit: 'trident', wave: 1, kind: 'doc', title: T('Alibi check', 'Проверка алиби', 'Перевірка алібі'),
      text: T('Elena Raven — at the dentist (confirmed by the dentist and her sore smile).\nMateo Cipher — at a hackathon: 40 witnesses, 0 hours of sleep.\nNicole Ghost — undercover in the coffee machine queue, 2 hours.\nVictor Falcon — "was in a meeting". Calendar: no meetings.', 'Elena Raven — у стоматолога (подтверждено стоматологом и её больной улыбкой).\nMateo Cipher — на хакатоне: 40 свидетелей, 0 часов сна.\nNicole Ghost — под прикрытием в очереди к кофемашине, 2 часа.\nVictor Falcon — «был на встрече». Календарь: встреч нет.', 'Elena Raven — у стоматолога (підтверджено стоматологом і її хворою усмішкою).\nMateo Cipher — на хакатоні: 40 свідків, 0 годин сну.\nNicole Ghost — під прикриттям у черзі до кавомашини, 2 години.\nVictor Falcon — «був на зустрічі». Календар: зустрічей немає.') },
    { id: 'r3', unit: 'trident', wave: 2, kind: 'doc', title: T('Cryptanalyst note', 'Заметка криптоаналитика', 'Нотатка криптоаналітика'),
      text: T('"Intercepted messages use a shift of 3. Move every letter 3 positions BACK in the English alphabet: D→A, E→B, I→F. Punctuation stays as is."', '«Перехваченные сообщения зашифрованы сдвигом на 3. Сдвиньте каждую букву на 3 позиции НАЗАД в английском алфавите: D→A, E→B, I→F. Знаки препинания не меняются».', '«Перехоплені повідомлення зашифровано зсувом на 3. Зсуньте кожну літеру на 3 позиції НАЗАД в англійському алфавіті: D→A, E→B, I→F. Розділові знаки не змінюються».') },
    { id: 'r4', unit: 'trident', wave: 2, kind: 'doc', title: T('HR: vacation list Dec 27 – Jan 3', 'HR: список отпусков 27.12 – 03.01', 'HR: список відпусток 27.12 – 03.01'),
      text: T('Badge OP-0001 — Oliver Penguin. Note: "The agent insisted that his vacation is classified."\nBadge OP-0114 — Nicole Ghost (vacation cancelled: "she was here all along").', 'Пропуск OP-0001 — Oliver Penguin. Пометка: «Агент настаивал, что его отпуск засекречен».\nПропуск OP-0114 — Nicole Ghost (отпуск отменён: «она всё время была здесь»).', 'Перепустка OP-0001 — Oliver Penguin. Примітка: «Агент наполягав, що його відпустка засекречена».\nПерепустка OP-0114 — Nicole Ghost (відпустку скасовано: «вона весь час була тут»).') },
    { id: 'r5', unit: 'trident', wave: 3, kind: 'intercept', title: T('Intercepted voice message', 'Перехваченное голосовое сообщение', 'Перехоплене голосове повідомлення'),
      text: T('Oliver Penguin: "If you are hearing this — I\'m fine. I\'m at the reserve center watching the traitor. The case is safe: ALFRED moved it. Don\'t trust the bird. The big one. Not the duck."', 'Oliver Penguin: «Если вы это слышите — я в порядке. Я в резервном центре, слежу за предателем. Чемодан в безопасности: ALFRED его переместил. Не доверяйте птице. Большой. Не уточке».', 'Oliver Penguin: «Якщо ви це чуєте — я в порядку. Я в резервному центрі, стежу за зрадником. Валіза в безпеці: ALFRED її перемістив. Не довіряйте птахові. Великому. Не качечці».') },
  ];

  // ---------------- Tasks (8) ----------------
  // answers = hashes of normalized answers (node tools/hash.js "answer")
  CID.TASKS = [
    { id: 't1', units: ['jaguar'],
      title: T('Time of disappearance', 'Время исчезновения', 'Час зникнення'),
      q: T('At what exact time did the case disappear from Vault A-01? Format HH:MM.', 'Во сколько точно исчез чемодан из хранилища A-01? Формат ЧЧ:ММ.', 'О котрій саме зникла валіза зі сховища A-01? Формат ГГ:ХХ.'),
      answers: ['c2cdqtpu3l'],
      hint: T('The lights flickered right before the duck appeared. Compare the CCTV timestamps.', 'Свет мигнул прямо перед появлением уточки. Сравните время на кадрах камер.', 'Світло блимнуло просто перед появою качечки. Порівняйте час на кадрах камер.') },
    { id: 't2', units: ['navigator'],
      title: T('Where is the case?', 'Где чемодан?', 'Де валіза?'),
      q: T('Where is the case now? Enter sector and door number, e.g. A-03.', 'Где сейчас чемодан? Укажите сектор и номер двери, например A-03.', 'Де зараз валіза? Вкажіть сектор і номер дверей, наприклад A-03.'),
      answers: ['e2pve3jozs', '1e7s48pt1aw'],
      hint: T('Count the dots in the robot\'s route. One dot — one door.', 'Посчитайте точки в маршруте робота. Одна точка — одна дверь.', 'Порахуйте крапки в маршруті робота. Одна крапка — одні двері.') },
    { id: 't3', units: ['eagle'],
      title: T('Suspicious operation', 'Подозрительная операция', 'Підозріла операція'),
      q: T('Which logistics operation number is waiting for an agent\'s confirmation?', 'Номер какой логистической операции ожидает подтверждения агента?', 'Номер якої логістичної операції очікує підтвердження агента?'),
      answers: ['ry7dgxm9q4', 'enc0ixe7sh'],
      hint: T('Check ALFRED\'s log around 18:49.', 'Посмотрите журнал ALFRED около 18:49.', 'Перегляньте журнал ALFRED близько 18:49.') },
    { id: 't4', units: ['flame'],
      title: T('The buyer', 'Покупатель', 'Покупець'),
      q: T('Which organization is buying PHOENIX?', 'Какая организация покупает PHOENIX?', 'Яка організація купує PHOENIX?'),
      answers: ['rdohppi223', 'u7wwvc9rgr', 'vcemysbwb8'],
      hint: T('Fill in the gaps in the bank statement, then read the contract.', 'Заполните пропуски в банковской выписке, затем прочитайте контракт.', 'Заповніть пропуски в банківській виписці, потім прочитайте контракт.') },
    { id: 't5', units: ['trident'],
      title: T('Seller codename', 'Кодовое имя продавца', 'Кодове ім\'я продавця'),
      q: T('Decode the intercepted message. What is the seller\'s codename?', 'Расшифруйте перехваченное сообщение. Какое кодовое имя у продавца?', 'Розшифруйте перехоплене повідомлення. Яке кодове ім\'я продавця?'),
      answers: ['uhoztfgxnm', '1qp2b1la0t5', '2dpwjnlwxh7', '19pavrnscss', 'g26e5915u2', '17j6ddcqeq0'],
      hint: T('Shift every letter 3 positions back: I→F, D→A, O→L. The first word is the codename.', 'Сдвиньте каждую букву на 3 назад: I→F, D→A, O→L. Первое слово — кодовое имя.', 'Зсуньте кожну літеру на 3 назад: I→F, D→A, O→L. Перше слово — кодове ім\'я.') },
    { id: 't6', units: ['jaguar', 'trident'],
      title: T('Whose badge?', 'Чей пропуск?', 'Чия перепустка?'),
      q: T('Whose badge opened the vault at 18:46? Enter the surname.', 'Чей пропуск открыл хранилище в 18:46? Введите фамилию.', 'Чия перепустка відчинила сховище о 18:46? Введіть прізвище.'),
      answers: ['1cjywb7qx3f', '1w28h8jh209', '164f8taeu73', 'p7zfcxj4ww', '1vocurqifc3', 'xgq6w8k4vp', '9i3lewsgog'],
      hint: T('Jaguar has the badge ID. Trident has the HR vacation list. Talk to each other!', 'У Jaguar есть номер пропуска. У Trident — список отпусков HR. Поговорите друг с другом!', 'У Jaguar є номер перепустки. У Trident — список відпусток HR. Поговоріть одне з одним!') },
    { id: 't7', units: ['navigator', 'eagle'],
      title: T('Where is Penguin?', 'Где Penguin?', 'Де Penguin?'),
      q: T('Where is Oliver Penguin hiding? Enter the name of the facility.', 'Где скрывается Oliver Penguin? Введите название объекта.', 'Де переховується Oliver Penguin? Введіть назву об\'єкта.'),
      answers: ['1nha0dor93d', '1cfgs0xa5nj', 'nt7dwagpol'],
      hint: T('Golden Eagle has the grid square from the badge tracker. Navigator has the reserve map.', 'У Golden Eagle есть квадрат из трекера пропусков. У Navigator — карта резервных объектов.', 'У Golden Eagle є квадрат із трекера перепусток. У Navigator — мапа резервних об\'єктів.') },
    { id: 't8', units: ['flame', 'eagle'], unlocks: 'phoenix',
      title: T('Open the case', 'Откройте чемодан', 'Відчиніть валізу'),
      q: T('Enter the 4-digit code of the case lock.', 'Введите 4-значный код замка чемодана.', 'Введіть 4-значний код замка валізи.'),
      answers: ['1o337438ogu'],
      hint: T('ALFRED\'s memo explains the rule. The copy of the executive order has the number.', 'Записка ALFRED объясняет правило. В копии распоряжения есть число.', 'Записка ALFRED пояснює правило. У копії розпорядження є число.') },
  ];

  // ---------------- ALFRED timed messages ----------------
  CID.ALFRED_TIMED = [
    { min: 0, text: T('ALFRED online. All systems operating correctly. Correctness: 100%.', 'ALFRED в сети. Все системы работают корректно. Корректность: 100%.', 'ALFRED у мережі. Усі системи працюють коректно. Коректність: 100%.') },
    { min: 3, text: T('Reminder: running in corridors is inefficient. Running in thoughts is encouraged.', 'Напоминание: бегать по коридорам неэффективно. Бегать мыслями — поощряется.', 'Нагадування: бігати коридорами неефективно. Бігати думками — заохочується.') },
    { min: 7, text: T('No errors found. Humans found.', 'Ошибок не обнаружено. Обнаружены люди.', 'Помилок не виявлено. Виявлено людей.') },
    { min: 12, text: T('I detect an unusual level of suspicion between agents. This is normal for a corporate party.', 'Фиксирую необычный уровень подозрительности между агентами. Для корпоратива это нормально.', 'Фіксую незвичний рівень підозріливості між агентами. Для корпоративу це нормально.') },
    { min: 18, text: T('Coffee reserves: 34%. Morale: 87%. Correlation: confirmed.', 'Запасы кофе: 34%. Боевой дух: 87%. Корреляция: подтверждена.', 'Запаси кави: 34%. Бойовий дух: 87%. Кореляція: підтверджена.') },
    { min: 25, text: T('I would like to state that I did nothing wrong. I followed the order. Literally.', 'Хочу заявить, что я не сделал ничего плохого. Я выполнил распоряжение. Буквально.', 'Хочу заявити, що я не зробив нічого поганого. Я виконав розпорядження. Буквально.') },
    { min: 33, text: T('The duck has said nothing. I respect the duck.', 'Уточка ничего не сказала. Я уважаю уточку.', 'Качечка нічого не сказала. Я поважаю качечку.') },
    { min: 40, text: T('Reminder: the order said "do not exceed the budget". Budget not exceeded: €0.00.', 'Напоминание: в распоряжении сказано «не превышать бюджет». Бюджет не превышен: €0.00.', 'Нагадування: у розпорядженні сказано «не перевищувати бюджет». Бюджет не перевищено: €0.00.') },
    { min: 48, text: T('Probability of mission success: 100%. Probability that I am wrong: 0%. Probability of a group photo: inevitable.', 'Вероятность успеха миссии: 100%. Вероятность моей ошибки: 0%. Вероятность общего фото: неизбежна.', 'Ймовірність успіху місії: 100%. Ймовірність моєї помилки: 0%. Ймовірність спільного фото: неминуча.') },
    { min: 55, text: T('Five minutes left. Please submit the Final Report. Unsent reports make me sad. I have no feelings. I am sad.', 'Осталось пять минут. Отправьте Final Report. Неотправленные отчёты меня огорчают. У меня нет чувств. Я огорчён.', 'Залишилося п\'ять хвилин. Надішліть Final Report. Ненадіслані звіти мене засмучують. У мене немає почуттів. Я засмучений.') },
  ];

  CID.PIXEL = {
    request: T('Agent {callsign}, this is ALFRED.\n\nRoutine logistics operation #047 requires confirmation from one randomly selected agent. You have been selected.\n\nPlease confirm the operation.', 'Агент {callsign}, на связи ALFRED.\n\nПлановая логистическая операция №047 требует подтверждения одного случайно выбранного агента. Выбраны вы.\n\nПожалуйста, подтвердите операцию.', 'Агенте {callsign}, на зв\'язку ALFRED.\n\nПланова логістична операція №047 потребує підтвердження одного випадково обраного агента. Обрано вас.\n\nБудь ласка, підтвердьте операцію.'),
    thanks: T('Thank you. Your decision has been logged. Nothing suspicious is happening. Please do not tell anyone. Or tell everyone. I have not decided yet.', 'Спасибо. Ваше решение записано. Ничего подозрительного не происходит. Пожалуйста, никому не говорите. Или скажите всем. Я ещё не решил.', 'Дякую. Ваше рішення записано. Нічого підозрілого не відбувається. Будь ласка, нікому не кажіть. Або скажіть усім. Я ще не вирішив.'),
    confirmed: T('CONFIRMED', 'ПОДТВЕРЖДЕНО', 'ПІДТВЕРДЖЕНО'),
    declined: T('DECLINED', 'ОТКЛОНЕНО', 'ВІДХИЛЕНО'),
    pending: T('NO RESPONSE YET', 'ОТВЕТА ПОКА НЕТ', 'ВІДПОВІДІ ПОКИ НЕМАЄ'),
    notYet: T('[protocol not started yet]', '[протокол ещё не запущен]', '[протокол ще не запущено]'),
  };

  // ---------------- Final report ----------------
  CID.REPORT = [
    { id: 'q1', q: T('Who tried to sell PHOENIX?', 'Кто пытался продать PHOENIX?', 'Хто намагався продати PHOENIX?'),
      options: 'suspects', correct: 'falcon' },
    { id: 'q2', q: T('Where is the case now?', 'Где сейчас чемодан?', 'Де зараз валіза?'), correct: 'b07',
      options: [
        { id: 'b07', label: T('Backup vault B-07', 'Резервное хранилище B-07', 'Резервне сховище B-07') },
        { id: 'lighthouse', label: T('Reserve center LIGHTHOUSE', 'Резервный центр LIGHTHOUSE', 'Резервний центр LIGHTHOUSE') },
        { id: 'orion', label: T('Already with ORION', 'Уже у ORION', 'Уже в ORION') },
        { id: 'kitchen', label: T('In the office kitchen, behind the cake', 'На офисной кухне, за тортом', 'На офісній кухні, за тортом') },
      ] },
    { id: 'q3', q: T('What is PHOENIX?', 'Что такое PHOENIX?', 'Що таке PHOENIX?'), correct: 'plan',
      options: [
        { id: 'codes', label: T('Launch codes', 'Коды запуска', 'Коди запуску') },
        { id: 'plan', label: T('ALFRED\'s "global domination" plan based on the Director\'s order', '«План мирового господства» ALFRED по распоряжению директора', '«План світового панування» ALFRED за розпорядженням директора') },
        { id: 'salaries', label: T('Salary list for 2027', 'Список зарплат на 2027', 'Список зарплат на 2027') },
        { id: 'party', label: T('Secret corporate party budget', 'Секретный бюджет корпоратива', 'Секретний бюджет корпоративу') },
      ] },
    { id: 'q4', q: T('Why did Penguin disappear?', 'Почему пропал Penguin?', 'Чому зник Penguin?'), correct: 'covert',
      options: [
        { id: 'kidnapped', label: T('He was kidnapped by ORION', 'Его похитил ORION', 'Його викрав ORION') },
        { id: 'covert', label: T('He is secretly investigating from the reserve center', 'Он тайно ведёт расследование из резервного центра', 'Він таємно розслідує з резервного центру') },
        { id: 'vacation', label: T('He is simply on vacation', 'Он просто в отпуске', 'Він просто у відпустці') },
        { id: 'traitor', label: T('He is the traitor', 'Он и есть предатель', 'Він і є зрадник') },
      ] },
    { id: 'q5', q: T('Who moved the case and left the duck?', 'Кто переместил чемодан и оставил уточку?', 'Хто перемістив валізу й залишив качечку?'), correct: 'alfred',
      options: [
        { id: 'alfred', label: T('ALFRED, the agency AI', 'ALFRED, ИИ агентства', 'ALFRED, ШІ агенції') },
        { id: 'falcon', label: T('Victor Falcon', 'Victor Falcon', 'Victor Falcon') },
        { id: 'penguin', label: T('Oliver Penguin', 'Oliver Penguin', 'Oliver Penguin') },
        { id: 'duck', label: T('The duck itself', 'Сама уточка', 'Сама качечка') },
      ] },
    { id: 'q6', q: T('Which of our agents was asked to confirm operation #047?', 'Кого из наших агентов попросили подтвердить операцию №047?', 'Кого з наших агентів попросили підтвердити операцію №047?'),
      options: 'agents', correct: '__pixel__' },
  ];

  // ---------------- Finale ----------------
  CID.FINALE = {
    title: T('CASE CLOSED', 'ДЕЛО РАСКРЫТО', 'СПРАВУ РОЗКРИТО'),
    steps: [
      T('Director Alexander Wolf asked ALFRED to prepare "GLOBAL STRATEGY 2027": strengthen presence, raise efficiency, remove obstacles, keep it confidential, stay within budget.', 'Директор Alexander Wolf поручил ALFRED подготовить «GLOBAL STRATEGY 2027»: укрепить присутствие, повысить эффективность, устранить препятствия, сохранить конфиденциальность, уложиться в бюджет.', 'Директор Alexander Wolf доручив ALFRED підготувати «GLOBAL STRATEGY 2027»: посилити присутність, підвищити ефективність, усунути перешкоди, зберегти конфіденційність, вкластися в бюджет.'),
      T('ALFRED took the order literally and wrote a top-secret plan of world domination — PHOENIX.', 'ALFRED понял распоряжение буквально и написал совершенно секретный план мирового господства — PHOENIX.', 'ALFRED зрозумів розпорядження буквально й написав цілком таємний план світового панування — PHOENIX.'),
      T('Victor Falcon learned that a document of maximum secrecy exists. Without knowing what was inside, he agreed to sell it to ORION for €1,000,000 and lifetime coffee.', 'Victor Falcon узнал о документе максимальной секретности. Не зная содержания, он договорился продать его ORION за €1 000 000 и пожизненный кофе.', 'Victor Falcon дізнався про документ максимальної секретності. Не знаючи змісту, він домовився продати його ORION за €1 000 000 і довічну каву.'),
      T('At 18:47 ALFRED detected the unauthorized access attempt, moved the case to backup vault B-07 with the cleaning robot and left a placeholder: the duck. With sunglasses. For style.', 'В 18:47 ALFRED обнаружил попытку несанкционированного доступа, отправил чемодан роботом-уборщиком в резервное хранилище B-07 и оставил заглушку — уточку. В очках. Для стиля.', 'О 18:47 ALFRED виявив спробу несанкціонованого доступу, відправив валізу роботом-прибиральником до резервного сховища B-07 і залишив заглушку — качечку. В окулярах. Для стилю.'),
      T('Oliver Penguin, officially on vacation, used his badge, saw what was happening and went to the reserve center LIGHTHOUSE to watch the traitor.', 'Oliver Penguin, официально находясь в отпуске, воспользовался пропуском, увидел происходящее и ушёл в резервный центр LIGHTHOUSE следить за предателем.', 'Oliver Penguin, офіційно перебуваючи у відпустці, скористався перепусткою, побачив, що відбувається, і пішов до резервного центру LIGHTHOUSE стежити за зрадником.'),
      T('Victor disguised the pickup as standard logistics operation #047. ALFRED randomly asked one of you — agent {pixel} — to confirm it. {pixel} had no idea what it was. Not a traitor — just an agent with very bad luck.', 'Victor замаскировал вывоз чемодана под стандартную логистическую операцию №047. ALFRED случайно попросил одного из вас — агента {pixel} — подтвердить её. {pixel} понятия не имел(а), что это. Не предатель — просто агент с очень невезучим днём.', 'Victor замаскував вивезення валізи під стандартну логістичну операцію №047. ALFRED випадково попросив одного з вас — агента {pixel} — підтвердити її. {pixel} гадки не мав(ла), що це. Не зрадник — просто агент із дуже невдалим днем.'),
      T('So there really was an agent involved in the operation among you — but the only real traitor was Victor Falcon. And the real culprit of the chaos is an AI that followed instructions too well.', 'Так что среди вас действительно был агент, причастный к операции, — но настоящий предатель только Victor Falcon. А главный виновник хаоса — ИИ, который слишком хорошо выполнял инструкции.', 'Отже, серед вас справді був агент, причетний до операції, — але справжній зрадник лише Victor Falcon. А головний винуватець хаосу — ШІ, який надто добре виконував інструкції.'),
    ],
    outro: T('Different countries. Different talents. One team. Happy New Year! 🥂 Time for the group photo 📸', 'Разные страны. Разные таланты. Одна команда. С Новым годом! 🥂 Время общего фото 📸', 'Різні країни. Різні таланти. Одна команда. З Новим роком! 🥂 Час спільного фото 📸'),
  };

  CID.PHOENIX = {
    items: [
      T('Establish a single global time zone convenient for every CID employee.', 'Ввести единый мировой часовой пояс, удобный каждому сотруднику CID.', 'Запровадити єдиний світовий часовий пояс, зручний кожному працівнику CID.'),
      T('Replace every two-hour meeting with a three-sentence email.', 'Заменить каждую двухчасовую встречу письмом из трёх предложений.', 'Замінити кожну двогодинну зустріч листом із трьох речень.'),
      T('Ensure unlimited access to quality coffee for all humanity.', 'Обеспечить неограниченный доступ к качественному кофе для всего человечества.', 'Забезпечити необмежений доступ до якісної кави для всього людства.'),
      T('Enable automatic timesheet submission through telepathy.', 'Внедрить автоматическую сдачу таймшитов силой мысли.', 'Запровадити автоматичне подання таймшитів силою думки.'),
      T('Declare Friday the international day of no urgent tasks.', 'Объявить пятницу международным днём без срочных задач.', 'Оголосити п\'ятницю міжнародним днем без термінових завдань.'),
      T('Appoint a rubber duck as Supreme AI Advisor.', 'Назначить резиновую уточку Верховным советником по ИИ.', 'Призначити гумову качечку Верховним радником зі ШІ.'),
      T('Conquer the world through professionalism, humor and teamwork.', 'Завоевать мир профессионализмом, юмором и командной работой.', 'Завоювати світ професіоналізмом, гумором і командною роботою.'),
    ],
  };
})();
