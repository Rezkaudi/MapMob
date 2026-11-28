import { GameQuestionDraft } from '../models/game-draft';

export const SAMPLE_GAME_NAME = 'الأكثرية والأقلية';

export const SAMPLE_QUESTIONS: readonly GameQuestionDraft[] = [
  {
    text: 'ما المشروب الذي يفضله معظم الأشخاص في الصباح؟',
    englishText: 'What drink do most people prefer in the morning?',
    options: ['القهوة', 'الشاي'],
    englishOptions: ['Coffee', 'Tea'],
  },
  {
    text: 'أين تفضّل قضاء عطلة نهاية الأسبوع للتجديد والراحة؟',
    englishText: 'Where do you prefer to spend the weekend to rest?',
    options: ['البحر', 'الجبل'],
    englishOptions: ['The sea', 'The mountains'],
  },
  {
    text: 'أيهما تفضّل لتناول العشاء خارج المنزل؟',
    englishText: 'Where do you prefer to eat dinner out?',
    options: ['المطاعم الشعبية', 'المطاعم الراقية'],
    englishOptions: ['Local restaurants', 'Fine restaurants'],
  },
  {
    text: 'كيف تفضّل التنقل داخل المدينة؟',
    englishText: 'How do you prefer to get around the city?',
    options: ['سيارة أجرة', 'المواصلات العامة'],
    englishOptions: ['Taxi', 'Public transport'],
  },
  {
    text: 'أي وجبة لا يمكنك الاستغناء عنها؟',
    englishText: 'Which meal can you not do without?',
    options: ['الفطور', 'العشاء'],
    englishOptions: ['Breakfast', 'Dinner'],
  },
  {
    text: 'أين تفضّل التسوق؟',
    englishText: 'Where do you prefer to shop?',
    options: ['الأسواق القديمة', 'المراكز التجارية'],
    englishOptions: ['Old markets', 'Malls'],
  },
  {
    text: 'متى تفضّل ممارسة الرياضة؟',
    englishText: 'When do you prefer to exercise?',
    options: ['الصباح', 'المساء'],
    englishOptions: ['Morning', 'Evening'],
  },
  {
    text: 'ما الحلوى المفضلة لديك؟',
    englishText: 'What is your favourite sweet?',
    options: ['الكنافة', 'البقلاوة'],
    englishOptions: ['Knafeh', 'Baklava'],
  },
  {
    text: 'ماذا تشرب في ليالي الشتاء؟',
    englishText: 'What do you drink on winter nights?',
    options: ['السحلب', 'الشوكولا الساخنة'],
    englishOptions: ['Sahlab', 'Hot chocolate'],
  },
  {
    text: 'مع من تقضي سهرة الجمعة؟',
    englishText: 'Who do you spend Friday night with?',
    options: ['العائلة', 'الأصدقاء'],
    englishOptions: ['Family', 'Friends'],
  },
];

export const SAMPLE_SPONSORS: readonly string[] = ['كافية النور', 'مطعم النور', 'حلويات الشام'];

export const SAMPLE_WINNER_NAMES: readonly string[] = [
  'أحمد جمال',
  'سارة علي',
  'محمد خالد',
  'ليلى حسن',
  'عمر يوسف',
  'رنا سليمان',
  'خالد العلي',
  'هبة منصور',
  'يزن الأحمد',
  'نور الهدى',
];
