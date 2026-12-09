// Host-only content. Loaded ONLY on the Mission Control page.
(function () {
  const CID = (window.CID = window.CID || {});
  const T = (en, ru, uk) => ({ en, ru, uk });

  CID.HOST_ANSWERS = {
    t1: '18:47', t2: 'B-07', t3: '047', t4: 'ORION', t5: 'FALCON (Victor Falcon)',
    t6: 'PENGUIN (Oliver Penguin)', t7: 'LIGHTHOUSE / Маяк / D4', t8: '2027',
  };

  CID.HOST_TRUTH = T(
    'Traitor: Victor Falcon (sells PHOENIX to ORION, disguised as operation #047). PHOENIX = ALFRED\'s comic "global domination plan" based on Wolf\'s order. ALFRED moved the case to B-07 and left the duck. Penguin is at reserve center LIGHTHOUSE (D4), investigating; his badge OP-0001 was used at 18:46. Pixel = a random agent asked by ALFRED to confirm #047 — innocent.',
    'Предатель: Victor Falcon (продаёт PHOENIX организации ORION под видом операции №047). PHOENIX — комичный «план мирового господства» ALFRED по распоряжению Wolf. ALFRED переместил чемодан в B-07 и оставил уточку. Penguin в резервном центре LIGHTHOUSE (D4), ведёт расследование; его пропуск OP-0001 использован в 18:46. Pixel — случайный агент, которого ALFRED попросил подтвердить №047, — невиновен.',
    'Зрадник: Victor Falcon (продає PHOENIX організації ORION під виглядом операції №047). PHOENIX — комічний «план світового панування» ALFRED за розпорядженням Wolf. ALFRED перемістив валізу до B-07 і залишив качечку. Penguin у резервному центрі LIGHTHOUSE (D4), розслідує; його перепустку OP-0001 використано о 18:46. Pixel — випадковий агент, якого ALFRED попросив підтвердити №047, — невинний.'
  );

  // The Silent Interrogation — ask with an absolutely serious face
  CID.INTERROGATION = [
    T('Where were you on December 29 at 18:47, and why does the duck say it was with you?', 'Где вы были 29 декабря в 18:47 и почему уточка утверждает, что была с вами?', 'Де ви були 29 грудня о 18:47 і чому качечка стверджує, що була з вами?'),
    T('Describe your relationship with the office coffee machine. Be honest.', 'Опишите ваши отношения с офисной кофемашиной. Честно.', 'Опишіть ваші стосунки з офісною кавомашиною. Чесно.'),
    T('How many of this year\'s meetings could have been an email? Exact number.', 'Сколько встреч в этом году могли быть письмом? Точное число.', 'Скільки зустрічей цього року могли бути листом? Точне число.'),
    T('Explain timesheets to a penguin in 15 seconds.', 'Объясните пингвину, что такое таймшиты, за 15 секунд.', 'Поясніть пінгвіну, що таке таймшити, за 15 секунд.'),
    T('Agent Duck claims you owe him a sandwich. Your comment?', 'Агент Уточка утверждает, что вы должны ему бутерброд. Ваш комментарий?', 'Агент Качечка стверджує, що ви винні йому бутерброд. Ваш коментар?'),
    T('Which Excel formula would you use to find a traitor?', 'Какую формулу Excel вы бы использовали, чтобы найти предателя?', 'Яку формулу Excel ви б використали, щоб знайти зрадника?'),
    T('What is your alibi for the last stand-up?', 'Ваше алиби на последний стендап?', 'Ваше алібі на останній стендап?'),
    T('Rate the duck\'s sunglasses from 1 to 10 and justify your rating.', 'Оцените очки уточки от 1 до 10 и обоснуйте оценку.', 'Оцініть окуляри качечки від 1 до 10 та обґрунтуйте оцінку.'),
    T('What is behind you in your camera frame, and what are you hiding there?', 'Что у вас на фоне в камере и что вы там прячете?', 'Що у вас на фоні в камері і що ви там ховаєте?'),
    T('If you were a spreadsheet cell — which one, and why?', 'Если бы вы были ячейкой таблицы — какой и почему?', 'Якби ви були клітинкою таблиці — якою і чому?'),
    T('Quote the last thing Penguin told you. Word for word.', 'Процитируйте последнее, что сказал вам Penguin. Дословно.', 'Процитуйте останнє, що сказав вам Penguin. Дослівно.'),
    T('Who in your unit would sell a secret protocol for a cookie?', 'Кто в вашем подразделении продал бы секретный протокол за печенье?', 'Хто у вашому підрозділі продав би секретний протокол за печиво?'),
    T('Prove that you are not ALFRED.', 'Докажите, что вы не ALFRED.', 'Доведіть, що ви не ALFRED.'),
    T('Name three secret ingredients of a perfect Friday.', 'Назовите три секретных ингредиента идеальной пятницы.', 'Назвіть три секретні інгредієнти ідеальної п\'ятниці.'),
    T('Why exactly sunglasses? Why not a hat?', 'Почему именно очки? Почему не шляпа?', 'Чому саме окуляри? Чому не капелюх?'),
    T('If ALFRED asked you for a day off, would you approve it? Justify for the budget.', 'Если бы ALFRED попросил у вас выходной, вы бы согласовали? Обоснуйте для бюджета.', 'Якби ALFRED попросив у вас вихідний, ви б погодили? Обґрунтуйте для бюджету.'),
    T('Describe your 2026 in three emojis. Say them out loud.', 'Опишите свой 2026 тремя эмодзи. Вслух.', 'Опишіть свій 2026 трьома емодзі. Вголос.'),
    T('What is the most suspicious thing on your desk right now?', 'Что самое подозрительное сейчас на вашем столе?', 'Що найпідозріліше зараз на вашому столі?'),
  ];
})();
