import type { Lesson } from '../types/typing';

export const LESSONS: Lesson[] = [
  {
    id: 'lesson-1',
    number: 1,
    title: 'Asosiy ko‘rsatkich barmoqlar',
    subtitle: '«А» va «О» harflari',
    description:
      'Ko‘rsatkich barmoqlaringizni klaviaturadagi bo‘rtma belgili А (F) va О (J) tugmalariga qo‘ying.',
    newKeys: ['а', 'о'],
    targetWpm: 20,
    text: 'аа оо ао оа аоа оао ааа ооо аоао оаоа ооа аао оа ао аоа оао аа оо ао оа',
  },
  {
    id: 'lesson-2',
    number: 2,
    title: 'Qo‘shni o‘rta barmoqlar',
    subtitle: '«В» va «Л» harflari',
    description:
      'Chap va o‘ng o‘rta barmoqlarni ishga solib, В (D) va Л (K) harflarini qo‘shing.',
    newKeys: ['в', 'л'],
    targetWpm: 22,
    text: 'вв лл вл лв ао вл ва ол во ал вал вол лава овал алло вола лова вал вол овал',
  },
  {
    id: 'lesson-3',
    number: 3,
    title: 'Asosiy qator davomi',
    subtitle: '«Ы» va «Д» harflari',
    description:
      'Nomsiz barmoqlar yordamida Ы (S) va Д (L) harflarini yozishni mashq qiling.',
    newKeys: ['ы', 'д'],
    targetWpm: 24,
    text: 'ыы дд ыд ды да ад лад дал вы вода довод вывод вылов дылда лада оводы додал',
  },
  {
    id: 'lesson-4',
    number: 4,
    title: 'Asosiy qator chetlari',
    subtitle: '«Ф» va «Ж» harflari',
    description:
      'Jimjiloq barmoqlaringiz bilan chetdagi Ф (A) va Ж (;) tugmalarini his qiling.',
    newKeys: ['ф', 'ж'],
    targetWpm: 25,
    text: 'фф жж фж жф фа фо фы жа жо жы фал фол жал жало ложа лыжа жажда даф вожжа',
  },
  {
    id: 'lesson-5',
    number: 5,
    title: 'Markaziy tugmalar',
    subtitle: '«П» va «Р» harflari',
    description:
      'Ko‘rsatkich barmoqlarni markazga cho‘zib П (G) va Р (H) harflarini bosing. Asosiy qator yakunlanadi!',
    newKeys: ['п', 'р'],
    targetWpm: 28,
    text: 'пп рр пр рп па ра по ро пар пол папа двор жар фара правда повар флора парад пожар',
  },
  {
    id: 'lesson-6',
    number: 6,
    title: 'Yuqori qator boshlanishi',
    subtitle: '«К», «Е», «Н», «Г» harflari',
    description:
      'Ko‘rsatkich barmoqlar bilan yuqori qator markazidagi К, Е, Н, Г tugmalariga chiqing.',
    newKeys: ['к', 'е', 'н', 'г'],
    targetWpm: 30,
    text: 'кк ее нн гг ке ен нг река кофе пена окно гора нога поле дело колено океан перо жена флаг парк',
  },
  {
    id: 'lesson-7',
    number: 7,
    title: 'Yuqori qator davomi',
    subtitle: '«У», «Ш», «Ц», «Щ» harflari',
    description:
      'O‘rta va nomsiz barmoqlar yordamida У, Ш, Ц, Щ harflarini xatosiz yozishni o‘rganing.',
    newKeys: ['у', 'ш', 'ц', 'щ'],
    targetWpm: 30,
    text: 'уу шш цц щщ уш цщ рука школа урок щука роща душ каша пушка цена щека щенок конец палец луна груша',
  },
  {
    id: 'lesson-8',
    number: 8,
    title: 'Yuqori qator chetlari',
    subtitle: '«Й», «З», «Х», «Ъ» harflari',
    description:
      'Jimjiloqlar bilan yuqori qator chetidagi Й, З, Х, Ъ harflarini ishonchli bosing.',
    newKeys: ['й', 'з', 'х', 'ъ'],
    targetWpm: 32,
    text: 'йй зз хх ъъ йз хъ йод край герой зал закон глаз звонок воздух ухо холод хорошо подъезд въезд выход',
  },
  {
    id: 'lesson-9',
    number: 9,
    title: 'Pastki qator boshlanishi',
    subtitle: '«М», «И», «Т», «Ь» harflari',
    description:
      'Ko‘rsatkich barmoqlarni pastki qatorga tushirib М, И, Т, Ь tugmalarini o‘zlashtiring.',
    newKeys: ['м', 'и', 'т', 'ь'],
    targetWpm: 32,
    text: 'мм ии тт ьь ми ть мир дом кот мама зима книга море ветер утро день дождь дверь тетрадь путь тигр кит',
  },
  {
    id: 'lesson-10',
    number: 10,
    title: 'Pastki qator davomi',
    subtitle: '«С», «Б», «Ч», «Ю», «Я» harflari',
    description:
      'Qolgan С, Б, Ч, Ю, Я harflarini o‘rganib, deyarli butun rus alifbosini egallang.',
    newKeys: ['с', 'б', 'ч', 'ю', 'я'],
    targetWpm: 34,
    text: 'сс бб чч юю яя сб чю сад брат час ключ люди земля семья яблоко башня свет число юг берег солнце',
  },
  {
    id: 'lesson-11',
    number: 11,
    title: 'Eng ko‘p ishlatiladigan so‘zlar',
    subtitle: '«Э» va «Ё» hamda 40 ta qisqa so‘z',
    description:
      'Rus alifbosi yakunlandi! Endi «Э» va «Ё» harflari bilan 40 ta eng kerakli qisqa so‘zni tez yozing.',
    newKeys: ['э', 'ё'],
    targetWpm: 36,
    text: 'дом кот мир рука вода окно город книга время день ночь утро слово дело друг путь свет море небо лес поле зима лето весна осень земля солнце луна дождь ветер снег гора река стол стул хлеб соль чай эхо всё',
  },
  {
    id: 'lesson-12',
    number: 12,
    title: 'To‘liq gaplar va tinish belgilari',
    subtitle: 'Bosh harflar, nuqta, vergul, ! va ?',
    description:
      'Shift tugmasi bilan bosh harflar va tinish belgilarini qo‘llab 40 ta so‘zdan iborat matnni yozing.',
    newKeys: ['.', ',', '!', '?'],
    targetWpm: 38,
    text: 'Привет, мой друг! Как твои дела сегодня? Утром на улице светит яркое солнце, а легкий ветер качает зеленые деревья. Я каждый день учусь быстро и точно печатать на русской клавиатуре. Сначала было трудно, но теперь пальцы сами находят нужные клавиши!',
  },
  {
    id: 'lesson-13',
    number: 13,
    title: 'Sonlar va maxsus belgilar',
    subtitle: 'Raqamlar, №, %, : va tire',
    description:
      'Yuqori qatordagi raqamlar va maxsus belgilarni aralashtirib 40 so‘zlik amaliy matnni tering.',
    newKeys: ['1', '5', '№', '%', '-'],
    targetWpm: 38,
    text: 'Сегодня 15 мая, урок №13 начался ровно в 09:30 утра. За первые 10 минут я набрал 42 слова, а моя точность составила 98%. Осталось немного: выполнить еще 3 упражнения, проверить 2 задания и закрепить результат на 100% без лишней спешки!',
  },
  {
    id: 'lesson-14',
    number: 14,
    title: 'Tonggi reja va odatlar',
    subtitle: '40 so‘zlik kundalik matn',
    description:
      'Kundalik hayot mavzusidagi ravon ruscha matnni ritmni yo‘qotmasdan yozishga harakat qiling.',
    newKeys: ['40 so‘z'],
    targetWpm: 40,
    text: 'Каждое утро я просыпаюсь рано, открываю окно и делаю легкую зарядку. Потом я пью теплый чай, проверяю список задач на сегодня и сажусь за рабочий стол. Спокойное начало дня помогает сохранять внимание, работать быстрее и успевать больше до самого вечера.',
  },
  {
    id: 'lesson-15',
    number: 15,
    title: 'Tabiat va fasllar go‘zalligi',
    subtitle: '40 so‘zlik tasviriy matn',
    description:
      'Tabiat haqidagi matnda har bir so‘zni bir tekis maromda va xatosiz terishni mashq qiling.',
    newKeys: ['40 so‘z'],
    targetWpm: 40,
    text: 'Весной природа просыпается после долгой зимы. В садах распускаются первые цветы, на деревьях появляются молодые листья, а в лесу звонко поют птицы. Летом река манит прохладной водой, осенью листва становится золотой, а зимой пушистый белый снег тихо укрывает спящую землю.',
  },
  {
    id: 'lesson-16',
    number: 16,
    title: 'Dasturlash va texnologiya',
    subtitle: '40 so‘zlik IT matni',
    description:
      'Zamonaviy texnologiyalar va dasturlashga oid so‘zlar bilan barmoqlar tezligini oshiring.',
    newKeys: ['40 so‘z'],
    targetWpm: 42,
    text: 'Современный разработчик каждый день работает с кодом, документацией и сообщениями в командном чате. Умение быстро печатать вслепую экономит массу времени и позволяет полностью сосредоточиться на логике программы. Хорошая клавиатура, удобное кресло и регулярная практика делают работу за компьютером гораздо приятнее.',
  },
  {
    id: 'lesson-17',
    number: 17,
    title: 'Kitob o‘qish va bilim',
    subtitle: '40 so‘zlik o‘quv matni',
    description:
      'Uzoqroq so‘z birikmalarini ko‘z bilan oldindan o‘qib, barmoqlarni uzluksiz harakatlantiring.',
    newKeys: ['40 so‘z'],
    targetWpm: 42,
    text: 'Чтение книг расширяет кругозор, обогащает словарный запас и учит ясно выражать свои мысли. Даже двадцать минут чтения перед сном помогают отдохнуть от экранов и узнать что-то новое. Знания приходят постепенно, когда человек сохраняет любопытство и каждый день делает шаг вперед.',
  },
  {
    id: 'lesson-18',
    number: 18,
    title: 'Shahar hayoti va sayohat',
    subtitle: '40 so‘zlik sayohat matni',
    description:
      'Shahar ko‘chalari va sayohat haqidagi matn orqali barcha qatorlararo o‘tishlarni mustahkamlang.',
    newKeys: ['40 so‘z'],
    targetWpm: 44,
    text: 'Путешествия дарят впечатления и новые знакомства. Приятно гулять по незнакомым улицам старого города, заходить в маленькие уютные кафе, смотреть на красивые площади и слушать живую музыку. Даже короткая поездка на выходные в другой город заряжает энергией на целую рабочую неделю.',
  },
  {
    id: 'lesson-19',
    number: 19,
    title: 'Sog‘lom turmush va sport',
    subtitle: '40 so‘zlik faol hayot matni',
    description:
      'Tezlik bilan birga aniqlikni 95% dan yuqori ushlab turishga e’tibor qarating.',
    newKeys: ['40 so‘z'],
    targetWpm: 45,
    text: 'Регулярное движение и прогулки на свежем воздухе укрепляют здоровье и поднимают настроение. Не обязательно ставить мировые рекорды: достаточно больше ходить пешком, пить чистую воду и вовремя ложиться спать. Когда тело чувствует легкость, любая сложная задача решается спокойнее, быстрее и увереннее.',
  },
  {
    id: 'lesson-20',
    number: 20,
    title: 'Yakuniy tezlik marafoni',
    subtitle: '40 so‘zlik yakuniy sinov',
    description:
      'Tabriklaymiz! Barcha harflar, bosh harflar, raqamlar va tinish belgilari ishtirokidagi yakuniy sinovni bajaring.',
    newKeys: ['20/20', 'ё', 'ъ'],
    targetWpm: 48,
    text: 'Поздравляю, вы дошли до 20 урока! Теперь вы уверенно знаете все буквы русской раскладки: от простых "а" и "о" до сложных "ъ", "э" и "ё". Продолжайте печатать по 10 минут каждый день - скоро скорость превысит 60 слов в минуту!',
  },
];
