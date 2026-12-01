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
    subtitle: 'Kundalik ruscha so‘zlar',
    description:
      'Rus tilida eng ko‘p uchraydigan qisqa va ravon so‘zlarni bir maromda tez yozing.',
    newKeys: ['э', 'ё'],
    targetWpm: 38,
    text: 'дом кот мир рука вода окно город книга время день ночь утро слово дело друг путь свет море небо лес поле зима лето эхо всё',
  },
  {
    id: 'lesson-12',
    number: 12,
    title: 'To‘liq gaplar va tinish belgilari',
    subtitle: 'Bosh harflar, nuqta, vergul, ! va ?',
    description:
      'Shift tugmasidan to‘g‘ri foydalanib, bosh harflar va tinish belgilari bilan to‘liq gaplarni yozing.',
    newKeys: ['.', ',', '!', '?'],
    targetWpm: 40,
    text: 'Привет, мой друг! Как твои дела? Сегодня отличная погода, светит яркое солнце. Я быстро печатаю на русской клавиатуре.',
  },
  {
    id: 'lesson-13',
    number: 13,
    title: 'Sonlar va tezkor amaliyot',
    subtitle: 'Raqamlar va murakkab belgilar',
    description:
      'Yuqori qatordagi raqamlar va maxsus belgilarni aralashtirib, haqiqiy matn tezligini sinang.',
    newKeys: ['1', '2', '3', '№', '%', '-'],
    targetWpm: 42,
    text: 'Сегодня 15 мая, урок №13 начался в 09:30. Моя цель - набрать 100% точности и 45 слов в минуту!',
  },
];
