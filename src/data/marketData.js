// ─── Market Sentiment Data ──────────────────────────────────────────────────
// Source: unusualwhales.com  |  Date: July 9, 2026

export const SENTIMENT_DATE = 'July 9, 2026';

export const FEAR_GREED = {
  value: 62,
  label: 'Greed',
  description: 'Market participants show greed sentiment, pushing into risk assets.',
};

// Donut chart segments (Indicator Weights)
export const INDICATOR_WEIGHTS = [
  { name: 'Put/Call Ratio',   value: 14, color: '#2ecc71' },
  { name: 'Options Flow',     value: 10, color: '#27ae60' },
  { name: 'Market Momentum',  value: 9,  color: '#f1c40f' },
  { name: 'Premium Ratio',    value: 8,  color: '#f39c12' },
  { name: 'Stock Strength',   value: 8,  color: '#2ecc71' },
  { name: 'Market Breadth',   value: 7,  color: '#e67e22' },
  { name: 'Volatility Index', value: 7,  color: '#27ae60' },
  { name: 'Bond & Risk',      value: 6,  color: '#f39c12' },
  { name: 'Premium Trend',    value: 11, color: '#f1c40f' },
  { name: 'Price Momentum',   value: 6,  color: '#e67e22' },
  { name: 'Market Data',      value: 5,  color: '#c0392b' },
  { name: 'Risk Spread',      value: 9,  color: '#e74c3c' },
];

// Category Breakdown – horizontal bars
export const CATEGORIES = [
  { label: 'Options Sentiment', value: 77.3 },
  { label: 'Volatility',        value: 70.0 },
  { label: 'Market Data',       value: 62.7 },
  { label: 'Market Momentum',   value: 58.2 },
  { label: 'Bond And Risk',     value: 51.5 },
  { label: 'Market Breadth',    value: 34.0 },
];

// Indicator Sentiment – thin bars with tick track
export const INDICATORS = [
  { label: 'Put Call Ratio',       value: 63.9 },
  { label: 'Market Momentum',      value: 58.2 },
  { label: 'Premium Ratio',        value: 100.0 },
  { label: 'Stock Price Strength', value: 43.0 },
  { label: 'Market Breadth',       value: 24.0 },
  { label: 'Premium Trend',        value: 100.0 },
];

// ─── Color Logic ─────────────────────────────────────────────────────────────
export function getBarColor(value) {
  if (value > 55) return { main: '#2ecc71', dim: '#1a7a44' };
  if (value >= 35) return { main: '#f39c12', dim: '#7a5a1e' };
  return { main: '#e67e22', dim: '#7a3e11' };
}

// ─── Gauge Zones ─────────────────────────────────────────────────────────────
export const GAUGE_ZONES = [
  { id: 'extreme-fear',  label: ['EXTREME', 'FEAR'],  start: 0,  end: 20,  color: '#253040', textColor: '#4a5568' },
  { id: 'fear',          label: ['FEAR'],              start: 20, end: 40,  color: '#253040', textColor: '#4a5568' },
  { id: 'neutral',       label: ['NEUTRAL'],           start: 40, end: 60,  color: '#253040', textColor: '#4a5568' },
  { id: 'greed',         label: ['GREED'],             start: 60, end: 80,  color: '#2ecc71', textColor: '#2ecc71' },
  { id: 'extreme-greed', label: ['EXTREME', 'GREED'],  start: 80, end: 100, color: '#253040', textColor: '#4a5568' },
];

// ─── Commodities ─────────────────────────────────────────────────────────────
// Prices as of July 9, 2026
export const COMMODITIES = [
  {
    id: 'btc',
    name: 'Bitcoin',
    symbol: 'BTC/USD',
    price: 108450,
    change: +2.43,
    unit: '$',
    unitSuffix: '',
    decimals: 0,
    icon: '₿',
    iconColor: '#f7931a',
    sentiment: 'bullish',
    sentimentScore: 72,
    description: 'أصل رقمي لا مركزي يعتمد على تقنية البلوك تشين. يستجيب بقوة لمشاعر السوق.',
    // Impact of each indicator on BTC
    impacts: {
      fearGreed:         { direction: 'up',      label: 'طلب قوي', note: 'القراءة 62 (طمع) → مشترون يدخلون السوق' },
      optionsSentiment:  { direction: 'up',      label: 'إيجابي جداً', note: 'نسبة Put/Call منخفضة تعني توقع ارتفاع' },
      volatility:        { direction: 'neutral',  label: 'حذر', note: 'تذبذب عالٍ = فرص وأخطار' },
      marketData:        { direction: 'up',      label: 'إيجابي', note: 'بيانات السوق تدعم الاتجاه الصاعد' },
      marketMomentum:    { direction: 'up',      label: 'زخم صاعد', note: 'الزخم يدعم استمرار الارتفاع' },
      bondRisk:          { direction: 'neutral',  label: 'محايد', note: 'البيتكوين لا يتأثر كثيراً بالسندات' },
      marketBreadth:     { direction: 'down',    label: 'تحذير', note: 'اتساع السوق ضعيف → ارتفاع غير مدعوم' },
    },
  },
  {
    id: 'usd',
    name: 'الدولار الأمريكي',
    symbol: 'USD/EGP',
    price: 51.80,
    change: +0.12,
    unit: '',
    unitSuffix: ' جنيه',
    decimals: 2,
    icon: '$',
    iconColor: '#85c1e9',
    sentiment: 'neutral',
    sentimentScore: 52,
    description: 'سعر صرف الدولار مقابل الجنيه المصري. يتأثر بالسياسة النقدية وتدفقات رأس المال.',
    impacts: {
      fearGreed:         { direction: 'down',    label: 'ضغط خفيف', note: 'الطمع يدفع نحو الأصول الخطرة → خروج من الدولار' },
      optionsSentiment:  { direction: 'down',    label: 'سلبي', note: 'ضعف الطلب على التحوط يقلل جاذبية الدولار' },
      volatility:        { direction: 'up',      label: 'ملاذ آمن', note: 'تذبذب عالٍ → طلب على الدولار كملاذ آمن' },
      marketData:        { direction: 'neutral',  label: 'محايد', note: 'بيانات السوق ليس لها تأثير مباشر' },
      marketMomentum:    { direction: 'down',    label: 'ضغط', note: 'زخم إيجابي يبعد الأموال عن الملاذات الآمنة' },
      bondRisk:          { direction: 'up',      label: 'داعم', note: 'فروق السندات تدعم الدولار كملاذ آمن' },
      marketBreadth:     { direction: 'up',      label: 'داعم', note: 'ضعف السوق يزيد الطلب على الدولار' },
    },
  },
  {
    id: 'gold_local',
    name: 'الذهب المحلي',
    symbol: 'XAU/EGP',
    price: 5420,
    change: +1.15,
    unit: '',
    unitSuffix: ' ج/جرام',
    decimals: 0,
    icon: '🥇',
    iconColor: '#f1c40f',
    sentiment: 'bullish',
    sentimentScore: 68,
    description: 'سعر الذهب بالجنيه المصري للجرام. يتأثر بالسعر العالمي وسعر صرف الدولار.',
    impacts: {
      fearGreed:         { direction: 'up',      label: 'إيجابي', note: 'سوق جشع → ارتفاع أسعار الأصول بما فيها الذهب' },
      optionsSentiment:  { direction: 'neutral',  label: 'محايد', note: 'الأوبشن لا يؤثر مباشرة على الذهب المحلي' },
      volatility:        { direction: 'up',      label: 'داعم قوي', note: 'التذبذب العالي يزيد الطلب على الذهب كملاذ' },
      marketData:        { direction: 'up',      label: 'إيجابي', note: 'بيانات قوية → تضخم → ارتفاع الذهب' },
      marketMomentum:    { direction: 'neutral',  label: 'محايد', note: 'الزخم يؤثر على الأسهم أكثر من الذهب' },
      bondRisk:          { direction: 'up',      label: 'داعم', note: 'مخاطر السندات تدفع نحو الذهب كبديل' },
      marketBreadth:     { direction: 'up',      label: 'داعم', note: 'ضعف السوق يزيد الطلب على الذهب' },
    },
  },
  {
    id: 'gold_global',
    name: 'الذهب العالمي',
    symbol: 'XAU/USD',
    price: 3318,
    change: +0.87,
    unit: '$',
    unitSuffix: '/oz',
    decimals: 0,
    icon: '🏅',
    iconColor: '#d4ac0d',
    sentiment: 'bullish',
    sentimentScore: 65,
    description: 'سعر أونصة الذهب بالدولار الأمريكي. أهم ملاذ آمن عالمي ومقياس للتضخم.',
    impacts: {
      fearGreed:         { direction: 'up',      label: 'إيجابي', note: 'طمع السوق يدفع جميع الأصول للأعلى' },
      optionsSentiment:  { direction: 'neutral',  label: 'محايد', note: 'الأوبشن على الأسهم ليس مباشراً للذهب' },
      volatility:        { direction: 'up',      label: 'داعم قوي', note: 'VIX مرتفع = طلب كبير على الذهب' },
      marketData:        { direction: 'up',      label: 'إيجابي', note: 'التضخم وضعف الدولار يرفعان الذهب' },
      marketMomentum:    { direction: 'neutral',  label: 'محايد', note: 'زخم الأسهم غالباً عكس الذهب' },
      bondRisk:          { direction: 'up',      label: 'داعم جداً', note: 'العلاقة عكسية مع عوائد السندات' },
      marketBreadth:     { direction: 'up',      label: 'داعم', note: 'ضعف السوق = ملاذ نحو الذهب' },
    },
  },
  {
    id: 'oil',
    name: 'النفط الخام',
    symbol: 'WTI/USD',
    price: 82.70,
    change: -0.58,
    unit: '$',
    unitSuffix: '/bbl',
    decimals: 2,
    icon: '🛢️',
    iconColor: '#a04000',
    sentiment: 'neutral',
    sentimentScore: 50,
    description: 'سعر برميل النفط الخام الأمريكي (WTI). يتأثر بالعرض والطلب العالمي والمشاعر الاقتصادية.',
    impacts: {
      fearGreed:         { direction: 'up',      label: 'إيجابي', note: 'الطمع يعني توقع نمو اقتصادي → طلب أكثر على النفط' },
      optionsSentiment:  { direction: 'up',      label: 'إيجابي', note: 'توقعات إيجابية تدعم طلب الطاقة' },
      volatility:        { direction: 'down',    label: 'سلبي', note: 'تذبذب عالٍ يخلق عدم يقين في طلب الطاقة' },
      marketData:        { direction: 'up',      label: 'إيجابي', note: 'بيانات اقتصادية قوية = طلب أكثر على الطاقة' },
      marketMomentum:    { direction: 'up',      label: 'داعم', note: 'زخم إيجابي → نمو اقتصادي → طلب نفط' },
      bondRisk:          { direction: 'down',    label: 'سلبي', note: 'مخاوف الركود تقلل الطلب على النفط' },
      marketBreadth:     { direction: 'down',    label: 'سلبي', note: 'ضعف السوق العام يضغط على أسعار النفط' },
    },
  },
];

// ─── Indicators explanation (for the explanation section) ────────────────────
export const INDICATOR_EXPLANATIONS = [
  {
    key: 'fearGreed',
    name: 'مؤشر الخوف والطمع',
    value: 62,
    label: 'طمع',
    color: '#2ecc71',
    icon: '🎯',
    description: 'يقيس المشاعر العامة للسوق من 0 (خوف شديد) إلى 100 (طمع شديد). القراءة الحالية 62 تعني أن المستثمرين في وضع طمع — يشترون بقوة ويتوقعون الارتفاع.',
    howItWorks: 'يُحسب من 6 مؤشرات: زخم السوق، قوة الأسهم، اتساع السوق، Put/Call Ratio، الطلب على السندات المضمونة، والتذبذب.',
  },
  {
    key: 'optionsSentiment',
    name: 'مشاعر الأوبشن',
    value: 77.3,
    label: 'قوي جداً',
    color: '#2ecc71',
    icon: '📊',
    description: 'يقيس نسبة المراكز الإيجابية (Call) مقابل السلبية (Put) في سوق الأوبشن. القراءة 77.3 تعني أن المتداولين يشترون Calls بكثافة → توقعات صاعدة قوية.',
    howItWorks: 'كلما ارتفع المؤشر، كلما زاد ثقة المتداولين في الارتفاع. أقل من 40 = خوف، أكثر من 60 = ثقة.',
  },
  {
    key: 'volatility',
    name: 'مؤشر التذبذب',
    value: 70.0,
    label: 'مرتفع',
    color: '#2ecc71',
    icon: '📈',
    description: 'يقيس مستوى التذبذب في السوق. القراءة 70 مرتفعة — تعني تحركات كبيرة في الأسعار. سكين ذو حدّين: فرص كبيرة ومخاطر كبيرة.',
    howItWorks: 'مستمد من VIX (مؤشر الخوف في S&P 500). تذبذب مرتفع = طلب على ملاذات آمنة (ذهب، دولار). منخفض = ثقة.',
  },
  {
    key: 'marketData',
    name: 'بيانات السوق',
    value: 62.7,
    label: 'إيجابي',
    color: '#2ecc71',
    icon: '🗂️',
    description: 'يجمع البيانات الاقتصادية الكلية: أرباح الشركات، حجم التداول، التدفقات النقدية. 62.7 يشير لصحة جيدة للسوق.',
    howItWorks: 'يُحسب من حجم التداول اليومي، أرباح S&P 500، ومستوى السيولة في السوق.',
  },
  {
    key: 'marketMomentum',
    name: 'زخم السوق',
    value: 58.2,
    label: 'معتدل',
    color: '#2ecc71',
    icon: '🚀',
    description: 'يقيس قوة الاتجاه الحالي. 58.2 يعني زخم إيجابي معتدل — السوق يرتفع لكن ليس بسرعة مفرطة.',
    howItWorks: 'يُحسب من المتوسطات المتحركة (MA50, MA200) ومعدل التغيير السعري. فوق 50 = اتجاه صاعد.',
  },
  {
    key: 'bondRisk',
    name: 'السندات والمخاطر',
    value: 51.5,
    label: 'محايد',
    color: '#f39c12',
    icon: '🏦',
    description: 'يقيس الفارق بين عوائد السندات عالية المخاطر والمضمونة. 51.5 محايد — المستثمرون لا يتجنبون المخاطر بشكل كبير.',
    howItWorks: 'كلما اتسع الفارق (spread) كلما زاد الخوف. انخفاضه يعني شهية للمخاطرة وإيجابية للأسهم والبيتكوين.',
  },
  {
    key: 'marketBreadth',
    name: 'اتساع السوق',
    value: 34.0,
    label: 'ضعيف',
    color: '#e67e22',
    icon: '⚠️',
    description: 'يقيس كم سهم يشارك في الاتجاه الصاعد. 34 ضعيف جداً — يعني أن الارتفاع مدفوع بعدد محدود من الأسهم الكبيرة فقط.',
    howItWorks: 'يُحسب من نسبة الأسهم الصاعدة للهابطة (Advance/Decline). أقل من 40 = تحذير من انعكاس.',
  },
];
