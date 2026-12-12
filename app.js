// ---------------------------------------------------------------------------------------------
// Wasl admin panel. Holds only the publishable key: what an admin can see and change is decided
// in the database (public.admin_* functions refuse anyone not in public.admins).
// Open with ?demo to try it with made-up data, without signing in.
// ---------------------------------------------------------------------------------------------
const CONFIG = {
  url: 'https://ykxbmhvlhdiwgzjojpqj.supabase.co',
  key: 'sb_publishable_4GT7iRJiEhEUie7bVdqrEQ_WbIbuLwy',
  price: { month: 99, year: 990 },
  appName: 'Wasl',
};
const DAY = 86400000;
const DEMO = new URLSearchParams(location.search).has('demo');

// ---------------------------------------------------------------- words (fr / ar)
const WORDS = {
  fr: {
    panel: 'Panneau', signInTitle: 'Gérer les abonnements', signInSub: 'Connectez-vous avec le compte Wasl qui a les droits d’administration.',
    phone: 'Téléphone', password: 'Mot de passe', signIn: 'Se connecter', signingIn: 'Connexion…', tryDemo: 'Voir avec des données d’exemple',
    badPhone: 'Numéro marocain attendu, par exemple 06 61 22 33 44.', badLogin: 'Téléphone ou mot de passe incorrect.', notAdmin: 'Ce compte n’a pas les droits d’administration.',
    search: 'Chercher un client ou un numéro', hello: 'Bonjour {name}', today: 'aujourd’hui',
    ribbonTitle: 'Échéances', ribbonSum: '{due} à renouveler cette semaine, {late} passés en Free ce mois-ci, {paid} Pro payés, {trial} Pro en essai.',
    ribbonEmpty: 'Aucune échéance dans les 30 prochains jours.', legPaid: 'Pro payé', legTrial: 'Pro essai', legLate: 'Free', legBlocked: 'Suspendu',
    money: 'Encaissé', thisMonth: 'ce mois-ci', monthly: 'par mois en régime', moneyNote: 'Le régime compte chaque abonnement payant au prix mensuel ({m} DH) ou annuel ({y} DH ÷ 12).',
    todo: 'À relancer', todoNone: 'Personne à relancer pour le moment.', whyTrialEnds: 'Essai terminé dans {n} j', whyPaidEnds: 'Abonnement terminé dans {n} j',
    whyTrialToday: 'Essai terminé aujourd’hui', whyPaidToday: 'Abonnement terminé aujourd’hui', whyExpired: 'En Free depuis {n} j', whyEndedToday: 'Passé en Free aujourd’hui', endedToday: 'en Free depuis aujourd’hui',
    plus1: '+1 mois', plus12: '+12 mois', remind: 'Relancer',
    clients: 'Clients', all: 'Tous', trial: 'Pro essai', paid: 'Pro payé', soon: 'Bientôt', expired: 'Free', blocked: 'Suspendu', admins: 'Admins',
    noClients: 'Aucun client pour ce filtre.', noClientsYet: 'Aucun client encore. Ils apparaissent ici dès qu’ils créent leur compte dans l’app.',
    daysLeft: '{n} j de Pro', endedAgo: 'en Free depuis {n} j', endsToday: 'se termine aujourd’hui', seen: 'vu {when}', neverSeen: 'jamais vu',
    activity: 'Activité', noActivity: 'Les paiements, essais et blocages apparaissent ici.',
    evPay: '{admin} a encaissé {amount} DH de {client} ({months} mois)', evTrial: '{admin} a mis l’essai de {client} à {days} j',
    evBlock: '{admin} a suspendu {client}', evUnblock: '{admin} a réactivé {client}', evStop: '{admin} a arrêté l’abonnement de {client}', evNote: '{admin} a noté pour {client} : {detail}',
    stPaid: 'Payé', stTrial: 'Essai', stExpired: 'Expiré', stBlocked: 'Suspendu', stGift: 'Offert', admin: 'Admin',
    tierPro: 'Pro', tierFree: 'Free', tierLocked: 'Bloqué',
    tierProHint: 'Toutes les fonctions sont ouvertes.', tierFreeHint: 'Version gratuite : BL, factures, paiements et clients. Les fonctions Pro sont fermées.', tierLockedHint: 'L’app affiche l’écran « Compte suspendu ».',
    cardPaid: 'Pro payé jusqu’au {date}', cardGift: 'Pro offert jusqu’au {date}', cardTrial: 'Pro en essai jusqu’au {date}', cardExpired: 'En Free depuis le {date}', cardBlocked: 'Suspendu : {reason}', cardBlockedNo: 'Suspendu',
    daysWord: 'jours', daysAgo: 'jours passés', plan: 'Formule', since: 'Client depuis', lastSeen: 'Dernière visite', backup: 'Sauvegarde', noBackup: 'Aucune',
    call: 'Appeler', whatsapp: 'WhatsApp',
    tPay: 'Paiement', tTrial: 'Essai', tBlock: 'Accès', tNote: 'Note',
    months: 'mois', amount: 'Montant reçu (DH)', method: 'Moyen', note: 'Note', notePh: 'Référence du virement, reçu…',
    mCash: 'Espèces', mTransfer: 'Virement', mCashplus: 'CashPlus', mWafacash: 'Wafacash', mGift: 'Offert (gratuit)',
    giftHint: 'Mois offerts : Pro sans paiement, rien n’est compté dans l’encaissé.', giftSaved: '{months} mois offerts à {client}.', saveGift: 'Offrir les mois',
    evGift: '{admin} a offert {months} mois à {client}', planGift: 'offert',
    payPreview: 'Nouvelle fin : <b>{date}</b>.', savePay: 'Enregistrer le paiement', paySaved: 'Paiement de {amount} DH enregistré pour {client}.',
    trialHint: 'L’essai se terminera ce nombre de jours après aujourd’hui.', trialPreview: 'Fin de l’essai : <b>{date}</b>.', saveTrial: 'Mettre l’essai à jour', trialSaved: 'Essai de {client} : {days} jours.',
    blockHint: 'L’app de ce client affiche un écran « Compte suspendu » dès qu’elle joint le serveur. Ses données restent sur son téléphone.',
    reason: 'Message affiché au client', reasonPh: 'Abonnement impayé, contactez-nous.', doBlock: 'Suspendre le compte', blockedOk: '{client} est suspendu.',
    unblockHint: 'Le client retrouve l’app quand il touche « Réessayer » ou rouvre l’app avec internet.', doUnblock: 'Réactiver le compte', unblockedOk: '{client} est réactivé.',
    stopTitle: 'Arrêter l’abonnement', stopHint: 'Met fin à la période payée aujourd’hui : l’app passe en version gratuite (sans blocage).', doStop: 'Arrêter maintenant', stoppedOk: 'Abonnement de {client} arrêté.',
    confirmBlock: 'Suspendre {client} ?', confirmStop: 'Arrêter l’abonnement de {client} ?', cancel: 'Annuler',
    saveNote: 'Enregistrer la note', noteSaved: 'Note enregistrée.', history: 'Historique', noHistory: 'Rien encore pour ce client.',
    refresh: 'Actualiser', refreshed: 'Données à jour.', theme: 'Thème clair / sombre', lang: 'العربية', signOut: 'Se déconnecter', close: 'Fermer',
    demo: 'Données d’exemple', demoOff: 'Mode exemple : rien n’est enregistré.', errGeneric: 'L’action a échoué : {msg}', offline: 'Pas de connexion. Vérifiez internet puis actualisez.',
    msgTrial: 'Bonjour, votre essai gratuit de Wasl se termine le {date}. Pour continuer : {m} DH par mois ou {y} DH par an. Répondez à ce message pour payer par virement, CashPlus ou Wafacash.',
    msgPaid: 'Bonjour, votre abonnement Wasl se termine le {date}. Pour le renouveler : {m} DH par mois ou {y} DH par an. Répondez à ce message pour payer.',
    msgExpired: 'Bonjour, votre abonnement Wasl est terminé depuis le {date}. Vos documents sont toujours là : pour retrouver les fonctions Pro, c’est {m} DH par mois ou {y} DH par an.',
    ago: { now: 'à l’instant', m: 'il y a {n} min', h: 'il y a {n} h', d: 'il y a {n} j', mo: 'il y a {n} mois' },
  },
  ar: {
    panel: 'لوحة التحكم', signInTitle: 'تسيير الاشتراكات', signInSub: 'سجّل الدخول بحساب وصل الذي له صلاحيات الإدارة.',
    phone: 'الهاتف', password: 'كلمة المرور', signIn: 'تسجيل الدخول', signingIn: 'جارٍ الدخول…', tryDemo: 'الاطلاع ببيانات تجريبية',
    badPhone: 'أدخل رقماً مغربياً، مثلاً 06 61 22 33 44.', badLogin: 'الهاتف أو كلمة المرور غير صحيحة.', notAdmin: 'هذا الحساب ليس له صلاحيات الإدارة.',
    search: 'البحث عن زبون أو رقم', hello: 'مرحباً {name}', today: 'اليوم',
    ribbonTitle: 'الاستحقاقات', ribbonSum: '{due} للتجديد هذا الأسبوع، {late} انتقلوا إلى المجاني هذا الشهر، {paid} Pro مؤدى، {trial} Pro تجربة.',
    ribbonEmpty: 'لا استحقاقات خلال 30 يوماً القادمة.', legPaid: 'Pro مؤدى', legTrial: 'Pro تجربة', legLate: 'مجاني', legBlocked: 'موقوف',
    money: 'المحصّل', thisMonth: 'هذا الشهر', monthly: 'شهرياً بالوتيرة الحالية', moneyNote: 'الوتيرة تحسب كل اشتراك مؤدى بالثمن الشهري ({m} درهم) أو السنوي ({y} درهم ÷ 12).',
    todo: 'للتذكير', todoNone: 'لا أحد يحتاج تذكيراً الآن.', whyTrialEnds: 'تنتهي التجربة بعد {n} ي', whyPaidEnds: 'ينتهي الاشتراك بعد {n} ي',
    whyTrialToday: 'تنتهي التجربة اليوم', whyPaidToday: 'ينتهي الاشتراك اليوم', whyExpired: 'مجاني منذ {n} ي', whyEndedToday: 'صار مجانياً اليوم', endedToday: 'مجاني منذ اليوم',
    plus1: '+شهر', plus12: '+12 شهراً', remind: 'تذكير',
    clients: 'الزبناء', all: 'الكل', trial: 'Pro تجربة', paid: 'Pro مؤدى', soon: 'قريباً', expired: 'مجاني', blocked: 'موقوف', admins: 'المسيّرون',
    noClients: 'لا زبناء لهذا الاختيار.', noClientsYet: 'لا زبناء بعد. يظهرون هنا عند إنشاء حسابهم في التطبيق.',
    daysLeft: 'باقي {n} ي من Pro', endedAgo: 'مجاني منذ {n} ي', endsToday: 'ينتهي اليوم', seen: 'آخر زيارة {when}', neverSeen: 'لم يزر بعد',
    activity: 'النشاط', noActivity: 'تظهر هنا الأداءات والتجارب والتوقيفات.',
    evPay: '{admin} حصّل {amount} درهم من {client} ({months} شهر)', evTrial: '{admin} جعل تجربة {client} {days} ي',
    evBlock: '{admin} أوقف {client}', evUnblock: '{admin} أعاد تفعيل {client}', evStop: '{admin} أوقف اشتراك {client}', evNote: '{admin} كتب عن {client}: {detail}',
    stPaid: 'مؤدى', stTrial: 'تجربة', stExpired: 'منتهٍ', stBlocked: 'موقوف', stGift: 'هدية', admin: 'مسيّر',
    tierPro: 'Pro', tierFree: 'مجاني', tierLocked: 'موقوف',
    tierProHint: 'كل الوظائف مفتوحة.', tierFreeHint: 'النسخة المجانية: وصولات التسليم والفواتير والأداءات والزبناء. وظائف Pro مغلقة.', tierLockedHint: 'يعرض التطبيق شاشة «الحساب موقوف».',
    cardPaid: 'Pro مؤدى إلى {date}', cardGift: 'Pro هدية إلى {date}', cardTrial: 'Pro تجربة إلى {date}', cardExpired: 'مجاني منذ {date}', cardBlocked: 'موقوف: {reason}', cardBlockedNo: 'موقوف',
    daysWord: 'يوماً', daysAgo: 'يوماً مضت', plan: 'الصيغة', since: 'زبون منذ', lastSeen: 'آخر زيارة', backup: 'النسخة الاحتياطية', noBackup: 'لا توجد',
    call: 'اتصال', whatsapp: 'واتساب',
    tPay: 'أداء', tTrial: 'تجربة', tBlock: 'الولوج', tNote: 'ملاحظة',
    months: 'أشهر', amount: 'المبلغ المستلم (درهم)', method: 'الوسيلة', note: 'ملاحظة', notePh: 'مرجع التحويل، الوصل…',
    mCash: 'نقداً', mTransfer: 'تحويل', mCashplus: 'كاش بلوس', mWafacash: 'وفاكاش', mGift: 'هدية (مجاناً)',
    giftHint: 'أشهر مهداة: Pro دون أداء، ولا تُحسب في المحصّل.', giftSaved: 'أُهديت {months} أشهر لـ {client}.', saveGift: 'إهداء الأشهر',
    evGift: '{admin} أهدى {months} شهر لـ {client}', planGift: 'هدية',
    payPreview: 'النهاية الجديدة: <b>{date}</b>.', savePay: 'تسجيل الأداء', paySaved: 'سُجل أداء {amount} درهم لـ {client}.',
    trialHint: 'تنتهي التجربة بعد هذا العدد من الأيام ابتداءً من اليوم.', trialPreview: 'نهاية التجربة: <b>{date}</b>.', saveTrial: 'تحديث التجربة', trialSaved: 'تجربة {client}: {days} يوماً.',
    blockHint: 'يعرض تطبيق هذا الزبون شاشة «الحساب موقوف» عند اتصاله بالخادم. تبقى بياناته على هاتفه.',
    reason: 'الرسالة المعروضة للزبون', reasonPh: 'اشتراك غير مؤدى، تواصل معنا.', doBlock: 'إيقاف الحساب', blockedOk: 'تم إيقاف {client}.',
    unblockHint: 'يعود الزبون إلى التطبيق عند الضغط على «إعادة المحاولة» أو فتحه مع الإنترنت.', doUnblock: 'إعادة تفعيل الحساب', unblockedOk: 'تمت إعادة تفعيل {client}.',
    stopTitle: 'إيقاف الاشتراك', stopHint: 'ينهي الفترة المؤداة اليوم: يتحول التطبيق إلى النسخة المجانية (دون توقيف).', doStop: 'إيقاف الآن', stoppedOk: 'أُوقف اشتراك {client}.',
    confirmBlock: 'إيقاف {client}؟', confirmStop: 'إيقاف اشتراك {client}؟', cancel: 'إلغاء',
    saveNote: 'حفظ الملاحظة', noteSaved: 'حُفظت الملاحظة.', history: 'السجل', noHistory: 'لا شيء بعد لهذا الزبون.',
    refresh: 'تحديث', refreshed: 'البيانات محدّثة.', theme: 'المظهر فاتح / داكن', lang: 'Français', signOut: 'تسجيل الخروج', close: 'إغلاق',
    demo: 'بيانات تجريبية', demoOff: 'وضع تجريبي: لا يُحفظ شيء.', errGeneric: 'فشلت العملية: {msg}', offline: 'لا يوجد اتصال. تحقق من الإنترنت ثم حدّث.',
    msgTrial: 'السلام عليكم، تنتهي تجربتك المجانية لوصل في {date}. للاستمرار: {m} درهم شهرياً أو {y} درهم سنوياً. أجب على هذه الرسالة للأداء بالتحويل أو كاش بلوس أو وفاكاش.',
    msgPaid: 'السلام عليكم، ينتهي اشتراكك في وصل في {date}. للتجديد: {m} درهم شهرياً أو {y} درهم سنوياً. أجب على هذه الرسالة للأداء.',
    msgExpired: 'السلام عليكم، انتهى اشتراكك في وصل منذ {date}. وثائقك ما زالت موجودة: لاسترجاع مزايا Pro، {m} درهم شهرياً أو {y} درهم سنوياً.',
    ago: { now: 'الآن', m: 'منذ {n} د', h: 'منذ {n} س', d: 'منذ {n} ي', mo: 'منذ {n} شهر' },
  },
};
let lang = localStorage.getItem('wasl.panel.lang') === 'ar' ? 'ar' : 'fr';
const t = (k, vars = {}) => String(k.split('.').reduce((o, p) => o?.[p], WORDS[lang]) ?? k).replace(/\{(\w+)\}/g, (_, v) => vars[v] ?? '');

// ---------------------------------------------------------------- helpers
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const $ = (sel, root = document) => root.querySelector(sel);
const startOfDay = (ts) => { const d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); };
const locale = () => (lang === 'ar' ? 'ar-MA-u-nu-latn' : 'fr-MA');
const fmtDate = (ts, opts = { day: 'numeric', month: 'short', year: 'numeric' }) => new Date(ts).toLocaleDateString(locale(), opts);
const fmtMoney = (n) => Number(n || 0).toLocaleString('fr-MA', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
const prettyPhone = (p) => String(p || '').replace(/^(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})$/, '$1 $2 $3 $4 $5');
const waNumber = (p) => '212' + String(p || '').replace(/^0/, '');
const initials = (s) => (String(s || '?').trim().split(/\s+/).slice(0, 2).map((w) => [...w][0] || '').join('') || '?').toUpperCase();
function normalizePhone(input) {
  let d = String(input ?? '').replace(/[^\d+]/g, '');
  if (d.startsWith('+212')) d = '0' + d.slice(4);
  else if (d.startsWith('00212')) d = '0' + d.slice(5);
  else if (d.startsWith('212') && d.length === 12) d = '0' + d.slice(3);
  d = d.replace(/\D/g, '');
  return /^0[5-7]\d{8}$/.test(d) ? d : null;
}
function ago(ts) {
  if (!ts) return t('neverSeen');
  const s = (Date.now() - Date.parse(ts)) / 1000;
  if (s < 60) return t('ago.now');
  if (s < 3600) return t('ago.m', { n: Math.floor(s / 60) });
  if (s < 86400) return t('ago.h', { n: Math.floor(s / 3600) });
  if (s < 86400 * 45) return t('ago.d', { n: Math.floor(s / 86400) });
  return t('ago.mo', { n: Math.floor(s / 86400 / 30) });
}
const kb = (n) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} Mo` : `${Math.max(1, Math.round(n / 1024))} Ko`);

const ICON = {
  doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  dots: '<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  out: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  wa: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.3 1.6 1.9 3.6 3.9 4.6l1.2-1.1 2 .9c-.2 1-1 1.7-2 1.6C10.8 15.2 8.2 12.6 7.9 9.4c0-1 .7-1.8 1.6-2l.9 2z"/>',
  cash: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  unlock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/>',
  stop: '<circle cx="12" cy="12" r="9"/><path d="M9 9h6v6H9z"/>',
  note: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  check: '<path d="m5 12 4 4 10-10"/>',
};
const icon = (name, cls = 'i') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON[name]}</svg>`;

// ---------------------------------------------------------------- account status (same rules as the app)
function statusOf(a, now = Date.now()) {
  const paid = a.paid_until ? Date.parse(a.paid_until) : 0;
  const trial = Date.parse(a.trial_until);
  const state = paid > now ? 'paid' : trial > now ? 'trial' : 'expired';
  const until = state === 'paid' ? paid : state === 'trial' ? trial : Math.max(paid, trial);
  const daysLeft = Math.round((startOfDay(until) - startOfDay(now)) / DAY);
  const kind = a.blocked ? 'blocked' : state;
  return { state, kind, until, daysLeft, soon: state !== 'expired' && daysLeft <= 7 };
}

const tierOf = (s) => (s.kind === 'blocked' ? 'locked' : s.state === 'expired' ? 'free' : 'pro');
const tierBadge = (s) => { const k = tierOf(s); return `<span class="tier ${k}">${esc(t('tier' + k[0].toUpperCase() + k.slice(1)))}</span>`; };

// ---------------------------------------------------------------- data layer (Supabase or demo)
let api;
const state = { me: null, accounts: [], events: [], admins: [], filter: 'all', q: '', open: null, tab: 'pay', menu: false, firstPaint: true };

function demoData() {
  const now = Date.now();
  const iso = (d) => new Date(now + d * DAY).toISOString();
  const names = [
    ['0661223344', 'Primeurs Atlas', 'paid', 210, 'annuel'], ['0670112233', 'Boulangerie Al Baraka', 'paid', 4, 'mensuel'],
    ['0655443322', 'Fournitures Souss Bureau', 'trial', 2, null], ['0699887766', 'Laiterie Assa', 'trial', 18, null],
    ['0612345678', 'Épicerie Khaddar', 'expired', -3, 'mensuel'], ['0623456789', 'Poissonnerie Agadir Port', 'paid', 26, 'mensuel'],
    ['0634567890', 'Pharma Distribution Sud', 'trial', 0, null], ['0645678901', 'Volailles Zagora', 'paid', 11, 'mensuel'],
    ['0656789012', 'Nettoyage Pro Clinic', 'blocked', -12, 'mensuel'], ['0667890123', 'Fruits du Draa', 'trial', 27, null],
    ['0678901234', 'Gaz & Eau Tata', 'expired', -40, null],
  ];
  const accounts = names.map(([phone, company, st, d, plan], i) => ({
    id: 'demo-' + i, phone, company, plan, note: i === 1 ? 'Paie toujours en espèces, le 5 du mois.' : '',
    trial_until: st === 'trial' ? iso(d) : iso(-60 - i),
    paid_until: st === 'paid' ? iso(d) : st === 'expired' || st === 'blocked' ? iso(d) : null,
    blocked: st === 'blocked', blocked_reason: st === 'blocked' ? 'Abonnement impayé, contactez-nous.' : '',
    created_at: iso(-90 + i * 6), last_seen_at: iso(-(i % 5) * 0.7 - 0.02),
    backup_size: 40000 + i * 61000, backup_at: iso(-(i % 4) * 0.5), backup_device: 'android', is_admin: false,
  }));
  accounts.push({ id: 'demo-me', phone: '0659226281', company: 'Wasl', plan: null, note: '', trial_until: iso(27), paid_until: null, blocked: false, blocked_reason: '', created_at: iso(-4), last_seen_at: iso(-0.01), backup_size: 0, backup_at: null, is_admin: true });
  const admins = [{ id: 'demo-me', name: 'Mohammed' }, { id: 'demo-ami', name: 'Youssef' }];
  const events = [];
  let eid = 1;
  const ev = (acc, kind, dDays, extra = {}) => events.push({ id: eid++, account_id: accounts[acc].id, admin_name: dDays % 2 ? 'Youssef' : 'Mohammed', kind, created_at: iso(dDays), detail: '', ...extra });
  for (let m = 0; m < 6; m++) {
    ev(1, 'pay', -m * 30 - 5, { months: 1, amount: 99, method: 'cash' });
    if (m < 4) ev(5, 'pay', -m * 30 - 4, { months: 1, amount: 99, method: 'transfer' });
    if (m < 3) ev(7, 'pay', -m * 30 - 19, { months: 1, amount: 99, method: 'cashplus' });
  }
  ev(0, 'pay', -155, { months: 12, amount: 990, method: 'transfer' });
  ev(8, 'block', -2, { detail: 'Abonnement impayé, contactez-nous.' });
  ev(3, 'trial', -1, { days: 30 });
  accounts[7].plan = 'offert'; ev(7, 'pay', -0.5, { months: 2, amount: 0, method: 'gift' });
  ev(1, 'note', -0.3, { detail: 'Paie toujours en espèces, le 5 du mois.' });
  events.sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));
  return { me: admins[0], accounts, events, admins };
}

function makeApi() {
  if (DEMO) {
    const d = demoData();
    const ev = (account_id, kind, extra = {}) => d.events.unshift({ id: Date.now(), account_id, admin_name: d.me.name, kind, created_at: new Date().toISOString(), detail: '', ...extra });
    const acc = (id) => d.accounts.find((a) => a.id === id);
    return {
      demo: true,
      async session() { return true; },
      async signIn() {}, async signOut() { location.search = ''; },
      async snapshot() { return structuredClone(d); },
      async pay(id, months, amount, method, note, plan) {
        const a = acc(id); const from = Math.max(Date.now(), a.paid_until ? Date.parse(a.paid_until) : 0);
        const end = new Date(from); end.setMonth(end.getMonth() + months);
        Object.assign(a, { paid_until: end.toISOString(), plan: plan || (months >= 12 ? 'annuel' : 'mensuel'), blocked: false, blocked_reason: '' });
        ev(id, 'pay', { months, amount, method, detail: note });
      },
      async trial(id, days) { acc(id).trial_until = new Date(Date.now() + days * DAY).toISOString(); ev(id, 'trial', { days }); },
      async block(id, on, reason) { Object.assign(acc(id), { blocked: on, blocked_reason: on ? reason : '' }); ev(id, on ? 'block' : 'unblock', { detail: reason }); },
      async stop(id) { acc(id).paid_until = new Date().toISOString(); ev(id, 'stop'); },
      async note(id, note) { acc(id).note = note; ev(id, 'note', { detail: note }); },
    };
  }
  return import('./vendor/supabase-2.120.0.js').then(({ createClient }) => {
    const sb = createClient(CONFIG.url, CONFIG.key, { auth: { persistSession: true, storageKey: 'wasl-panel-auth' } });
    const rpc = async (fn, args) => {
      const { data, error } = await sb.rpc(fn, args);
      if (error) throw new Error(error.message);
      return data;
    };
    return {
      demo: false,
      async session() { const { data } = await sb.auth.getSession(); return !!data.session; },
      async signIn(phone, password) {
        const { error } = await sb.auth.signInWithPassword({ email: `${phone}@phone.wasl.app`, password });
        if (error) throw new Error(error.status === 400 || error.status === 401 ? 'login' : 'network');
        if (!(await rpc('is_admin'))) { await sb.auth.signOut(); throw new Error('notadmin'); }
      },
      async signOut() { await sb.auth.signOut(); },
      snapshot: () => rpc('admin_snapshot'),
      pay: (id, months, amount, method, note, plan) => rpc('admin_pay', { p_account: id, p_months: months, p_amount: amount, p_method: method, p_plan: plan, p_note: note }),
      trial: (id, days) => rpc('admin_trial', { p_account: id, p_days: days }),
      block: (id, on, reason) => rpc('admin_block', { p_account: id, p_block: on, p_reason: reason }),
      stop: (id) => rpc('admin_stop', { p_account: id }),
      note: (id, note) => rpc('admin_note', { p_account: id, p_note: note }),
    };
  });
}

// ---------------------------------------------------------------- ui plumbing
const app = $('#app');
let toastTimer;
function toast(msg, err = false) {
  const el = $('#toast');
  el.textContent = msg; el.className = 'toast on' + (err ? ' err' : '');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => (el.className = 'toast'), 3200);
}
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = `${CONFIG.appName} · ${t('panel')}`;
}
function confirmDialog(title, body, okLabel, danger = true) {
  return new Promise((resolve) => {
    const d = $('#dlg');
    d.innerHTML = `<h3>${esc(title)}</h3><p class="muted" style="margin:0">${esc(body)}</p>
      <div class="actions"><button class="btn ghost" value="no">${esc(t('cancel'))}</button><button class="btn ${danger ? 'danger' : ''}" value="yes">${esc(okLabel)}</button></div>`;
    d.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => { d.close(); resolve(b.value === 'yes'); }));
    d.addEventListener('cancel', () => resolve(false), { once: true });
    d.showModal();
  });
}
async function act(fn, okMsg) {
  try {
    await fn();
    await load(true);
    if (okMsg) toast(okMsg);
  } catch (e) {
    toast(navigator.onLine ? t('errGeneric', { msg: e.message }) : t('offline'), true);
  }
}

// ---------------------------------------------------------------- login
function renderLogin(error = '') {
  app.innerHTML = `
  <main class="login"><form class="login-card" id="loginForm" novalidate>
    <div class="mark"><div class="mark-tile">${icon('doc')}</div><b>${CONFIG.appName}</b><span class="faint">${esc(t('panel'))}</span></div>
    <h1>${esc(t('signInTitle'))}</h1>
    <p class="muted" style="margin:0">${esc(t('signInSub'))}</p>
    <div class="field"><label for="ph">${esc(t('phone'))}</label><input class="input" id="ph" inputmode="tel" autocomplete="username" placeholder="06 61 22 33 44" dir="ltr" required /></div>
    <div class="field"><label for="pw">${esc(t('password'))}</label><input class="input" id="pw" type="password" autocomplete="current-password" required /></div>
    <div class="form-error" role="alert">${esc(error)}</div>
    <button class="btn wide" id="loginBtn">${esc(t('signIn'))}</button>
    <div class="login-foot" style="display:flex;gap:18px;flex-wrap:wrap"><a class="muted" href="?demo">${esc(t('tryDemo'))}</a><button type="button" class="link faint" style="font-weight:400" id="langLogin">${esc(t('lang'))}</button></div>
  </form></main>`;
  $('#ph').focus();
  $('#langLogin').onclick = () => { lang = lang === 'fr' ? 'ar' : 'fr'; localStorage.setItem('wasl.panel.lang', lang); applyLang(); renderLogin(); };
  $('#loginForm').onsubmit = async (e) => {
    e.preventDefault();
    const phone = normalizePhone($('#ph').value);
    if (!phone) return renderLoginError(t('badPhone'));
    const btn = $('#loginBtn'); btn.disabled = true; btn.textContent = t('signingIn');
    try { await api.signIn(phone, $('#pw').value); await load(); }
    catch (err) { renderLoginError(err.message === 'notadmin' ? t('notAdmin') : err.message === 'login' ? t('badLogin') : t('offline')); btn.disabled = false; btn.textContent = t('signIn'); }
  };
}
function renderLoginError(msg) { $('.form-error').textContent = msg; }

// ---------------------------------------------------------------- load
async function load(quiet = false) {
  if (!quiet) app.innerHTML = '<div class="loading"><div class="spin"></div></div>';
  try {
    const s = await api.snapshot();
    state.me = s.me; state.accounts = s.accounts; state.events = s.events; state.admins = s.admins;
    render();
  } catch (e) {
    if (/not an admin|JWT|auth/i.test(e.message)) { await api.signOut(); return renderLogin(t('notAdmin')); }
    if (!quiet) renderLogin(navigator.onLine ? t('errGeneric', { msg: e.message }) : t('offline'));
    else toast(t('offline'), true);
  }
}

// ---------------------------------------------------------------- dashboard
const clientsOnly = () => state.accounts.filter((a) => !a.is_admin);
const nameOf = (id) => { const a = state.accounts.find((x) => x.id === id); return a ? a.company || prettyPhone(a.phone) : '—'; };

function topBar() {
  return `
  <header class="top" id="top"><div class="top-inner">
    <div class="mark"><div class="mark-tile">${icon('doc')}</div><b>${CONFIG.appName}</b></div>
    ${api.demo ? `<span class="demo-flag">${esc(t('demo'))}</span>` : ''}
    <label class="search"><span class="sr">${esc(t('search'))}</span>${icon('search')}
      <input class="input" id="q" type="search" placeholder="${esc(t('search'))}" value="${esc(state.q)}" autocomplete="off" /><kbd>/</kbd></label>
    <button class="icon-btn" data-act="refresh" title="${esc(t('refresh'))}" aria-label="${esc(t('refresh'))}">${icon('refresh')}</button>
    <div class="menu-wrap">
      <button class="icon-btn" data-act="menu" aria-haspopup="true" aria-expanded="${state.menu}" aria-label="menu">${icon('dots')}</button>
      ${state.menu ? `<div class="menu" role="menu">
        <div class="who">${esc(state.me?.name || '')}</div>
        <button role="menuitem" data-act="lang">${icon('globe')}${esc(t('lang'))}</button>
        <button role="menuitem" data-act="theme">${icon('moon')}${esc(t('theme'))}</button>
        <button role="menuitem" data-act="signout">${icon('out')}${esc(t('signOut'))}</button>
      </div>` : ''}
    </div>
  </div></header>`;
}

function ribbon() {
  const now = Date.now();
  const today = startOfDay(now);
  const PAST = 7, AHEAD = 30, span = PAST + AHEAD;
  const pos = (ts) => {
    const d = Math.round((startOfDay(ts) - today) / DAY);
    return ((Math.max(-PAST, Math.min(AHEAD, d)) + PAST) / span) * 100;
  };
  const list = clientsOnly().map((a) => ({ a, s: statusOf(a, now) })).filter(({ s }) => s.daysLeft <= AHEAD && (s.daysLeft >= -60 || s.kind === 'blocked'));
  list.sort((x, y) => x.s.until - y.s.until);
  // Stack chips in lanes so they never overlap. A chip covers ~20% of the width after its day,
  // or before it when it sits near the end (it then opens backwards).
  const lanes = [];
  const placed = list.map((it) => {
    const x = pos(it.s.until);
    const rev = x > 76;
    const from = rev ? x - 21 : x - 1, to = rev ? x + 1 : x + 21;
    let lane = lanes.findIndex((spans) => spans.every(([a, b]) => to < a || from > b));
    if (lane < 0) { lane = lanes.length; lanes.push([]); }
    lanes[lane].push([from, to]);
    return { ...it, x, lane, rev };
  });
  const height = Math.max(1, lanes.length) * 38 + 26;
  const side = document.documentElement.dir === 'rtl' ? 'right' : 'left';
  const weeks = [0, 7, 14, 21, 28].map((d) => `<div class="ribbon-week" style="${side}:${((d + PAST) / span) * 100}%">${d ? `<span>${esc(fmtDate(today + d * DAY, { day: 'numeric', month: 'short' }))}</span>` : ''}</div>`).join('');
  const all = clientsOnly().map((a) => statusOf(a, now));
  const due = all.filter((s) => s.soon && s.kind !== 'blocked').length;
  const late = all.filter((s) => s.state === 'expired' && s.daysLeft >= -30 && s.kind !== 'blocked').length;
  const paid = all.filter((s) => s.state === 'paid' && s.kind !== 'blocked').length;
  const trial = all.filter((s) => s.state === 'trial' && s.kind !== 'blocked').length;
  return `
  <section class="panel ribbon-wrap" aria-labelledby="rbt">
    <h2 id="rbt">${esc(t('ribbonTitle'))}</h2>
    <p class="ribbon-summary">${t('ribbonSum', { due: `<b>${due}</b>`, late: `<b>${late}</b>`, paid: `<b>${paid}</b>`, trial: `<b>${trial}</b>` })}</p>
    <div class="ribbon ${state.firstPaint ? 'enter' : ''}" id="ribbon">
      <div class="ribbon-track"><div class="ribbon-inner">
        <div class="ribbon-lanes" style="height:${height}px">
          ${placed.length ? placed.map(({ a, s, x, lane, rev }, i) => `
            <button class="chip ${s.kind} ${rev ? 'rev' : ''}" data-open="${esc(a.id)}" style="${side}:${x}%;top:${lane * 38 + 4}px;animation-delay:${i * 35}ms"
              title="${esc(`${a.company || prettyPhone(a.phone)} — ${fmtDate(s.until)}`)}">
              <i>${esc(initials(a.company || a.phone))}</i><em>${esc(a.company || prettyPhone(a.phone))}</em></button>`).join('')
            : `<div class="ribbon-empty">${esc(t('ribbonEmpty'))}</div>`}
        </div>
        <div class="ribbon-axis">
          <div class="ribbon-past" style="width:${(PAST / span) * 100}%"></div>
          ${weeks}
          <div class="ribbon-today" style="${side}:${(PAST / span) * 100}%"><span>${esc(t('today'))}</span></div>
        </div>
      </div></div>
    </div>
    <div class="legend">
      <span><i style="background:var(--emerald)"></i>${esc(t('legPaid'))}</span><span><i style="background:var(--saffron)"></i>${esc(t('legTrial'))}</span>
      <span><i style="background:var(--brick)"></i>${esc(t('legLate'))} / ${esc(t('legBlocked'))}</span>
    </div>
  </section>`;
}

function money() {
  const now = new Date();
  const months = Array.from({ length: 6 }, (_, i) => { const d = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1); return { y: d.getFullYear(), m: d.getMonth(), total: 0 }; });
  for (const e of state.events) {
    if (e.kind !== 'pay') continue;
    const d = new Date(e.created_at);
    const slot = months.find((x) => x.y === d.getFullYear() && x.m === d.getMonth());
    if (slot) slot.total += Number(e.amount || 0);
  }
  const max = Math.max(1, ...months.map((x) => x.total));
  const thisMonth = months[5].total;
  const run = clientsOnly().reduce((sum, a) => {
    const s = statusOf(a);
    if (s.state !== 'paid' || a.blocked || a.plan === 'offert') return sum;
    return sum + (a.plan === 'annuel' ? CONFIG.price.year / 12 : CONFIG.price.month);
  }, 0);
  return `
  <section class="panel" aria-labelledby="mnt">
    <div class="panel-head"><h2 id="mnt">${esc(t('money'))}</h2></div>
    <div class="money-grid">
      <div>
        <div class="money-big">${fmtMoney(thisMonth)}<small>DH</small></div>
        <div class="faint" style="font-size:13px">${esc(t('thisMonth'))}</div>
        <div class="money-big" style="font-size:20px;margin-top:14px">${fmtMoney(Math.round(run))}<small>DH</small></div>
        <div class="faint" style="font-size:13px">${esc(t('monthly'))}</div>
      </div>
      <div class="bars" role="img" aria-label="${esc(months.map((x) => `${fmtDate(new Date(x.y, x.m, 15), { month: 'short' })}: ${fmtMoney(x.total)} DH`).join(', '))}">
        ${months.map((x, i) => `<div class="bar ${i === 5 ? 'now' : ''}" title="${fmtMoney(x.total)} DH"><div style="height:${Math.round((x.total / max) * 72)}px"></div><span>${esc(fmtDate(new Date(x.y, x.m, 15), { month: 'narrow' }))}</span></div>`).join('')}
      </div>
    </div>
    <p class="money-note">${esc(t('moneyNote', { m: CONFIG.price.month, y: CONFIG.price.year }))}</p>
  </section>`;
}

function todoList() {
  const now = Date.now();
  const rows = clientsOnly()
    .map((a) => ({ a, s: statusOf(a, now) }))
    .filter(({ a, s }) => !a.blocked && (s.soon || (s.state === 'expired' && s.daysLeft >= -30)))
    .sort((x, y) => x.s.until - y.s.until);
  const why = ({ s }) =>
    s.state === 'expired' ? (s.daysLeft === 0 ? t('whyEndedToday') : t('whyExpired', { n: -s.daysLeft }))
      : s.daysLeft <= 0 ? t(s.state === 'trial' ? 'whyTrialToday' : 'whyPaidToday')
      : t(s.state === 'trial' ? 'whyTrialEnds' : 'whyPaidEnds', { n: s.daysLeft });
  return `
  <section class="panel" aria-labelledby="tdt">
    <div class="panel-head"><h2 id="tdt">${esc(t('todo'))}</h2><span class="faint">${rows.length || ''}</span></div>
    ${rows.length ? `<div class="todo">${rows.map((r) => `
      <div class="todo-row">
        <div class="avatar av-${r.s.kind}">${esc(initials(r.a.company || r.a.phone))}</div>
        <div style="min-width:0">
          <div class="cname-line">${tierBadge(r.s)}<button class="link cname" data-open="${esc(r.a.id)}">${esc(r.a.company || prettyPhone(r.a.phone))}</button></div>
          <div class="why ${r.s.state === 'expired' ? '' : 'muted'}" style="${r.s.state === 'expired' ? 'color:var(--brick)' : ''}">${esc(why(r))}</div>
        </div>
        <div class="todo-actions">
          <button class="btn small soft" data-remind="${esc(r.a.id)}" title="${esc(t('remind'))}">${icon('wa')}<span class="hide-sm">${esc(t('remind'))}</span></button>
          <button class="btn small" data-quickpay="${esc(r.a.id)}" data-months="1">${esc(t('plus1'))}</button>
        </div>
      </div>`).join('')}</div>`
    : `<div class="allgood">${icon('check')}<span>${esc(t('todoNone'))}</span></div>`}
  </section>`;
}

function clientList() {
  const now = Date.now();
  const all = state.accounts.map((a) => ({ a, s: statusOf(a, now) }));
  const clients = all.filter((x) => !x.a.is_admin);
  const counts = {
    all: clients.length,
    trial: clients.filter((x) => x.s.kind === 'trial').length,
    paid: clients.filter((x) => x.s.kind === 'paid').length,
    soon: clients.filter((x) => x.s.soon && x.s.kind !== 'blocked').length,
    expired: clients.filter((x) => x.s.kind === 'expired').length,
    blocked: clients.filter((x) => x.s.kind === 'blocked').length,
    admins: all.length - clients.length,
  };
  const q = state.q.trim().toLowerCase();
  const qDigits = q.replace(/\D/g, '');
  let rows = state.filter === 'admins' ? all.filter((x) => x.a.is_admin) : clients;
  if (state.filter === 'soon') rows = rows.filter((x) => x.s.soon && x.s.kind !== 'blocked');
  else if (!['all', 'admins'].includes(state.filter)) rows = rows.filter((x) => x.s.kind === state.filter);
  if (q) rows = all.filter((x) => (x.a.company || '').toLowerCase().includes(q) || (qDigits.length >= 3 && x.a.phone.includes(qDigits.replace(/^212/, '0'))));
  const rank = (x) => (x.s.kind === 'blocked' ? 2 : x.s.state === 'expired' ? 1 : 0);
  rows.sort((x, y) => rank(x) - rank(y) || (rank(x) === 1 ? y.s.until - x.s.until : x.s.until - y.s.until));
  const filters = ['all', 'soon', 'trial', 'paid', 'expired', 'blocked', 'admins'].filter((f) => f === 'all' || counts[f] > 0 || state.filter === f);
  const bar = (s) => {
    const total = s.state === 'paid' ? 30 : 30;
    const pct = Math.max(0, Math.min(100, (s.daysLeft / total) * 100));
    const col = s.kind === 'paid' ? 'var(--emerald)' : s.kind === 'trial' ? 'var(--saffron)' : 'var(--brick)';
    const label = s.state === 'expired' ? (s.daysLeft === 0 ? t('endedToday') : t('endedAgo', { n: -s.daysLeft })) : s.daysLeft <= 0 ? t('endsToday') : t('daysLeft', { n: s.daysLeft });
    return `<div class="days"><div class="days-bar"><div style="width:${s.state === 'expired' ? 100 : Math.max(4, pct)}%;background:${col};opacity:${s.state === 'expired' ? .35 : 1}"></div></div><small>${esc(label)}</small></div>`;
  };
  const pill = (a, s) => a.is_admin ? `<span class="pill admin">${esc(t('admin'))}</span>` : `<span class="pill ${s.kind}">${esc(t(s.kind === 'paid' && a.plan === 'offert' ? 'stGift' : 'st' + s.kind[0].toUpperCase() + s.kind.slice(1)))}</span>`;
  return `
  <section class="panel" aria-labelledby="clt">
    <div class="panel-head"><h2 id="clt">${esc(t('clients'))}</h2><span class="faint">${clients.length}</span></div>
    <div class="filters" role="group" aria-label="${esc(t('clients'))}">
      ${filters.map((f) => `<button data-filter="${f}" aria-pressed="${state.filter === f && !q}">${esc(t(f))}<b>${counts[f]}</b></button>`).join('')}
    </div>
    <div class="clients">
      ${rows.length ? rows.map(({ a, s }) => `
        <button class="client-row" data-open="${esc(a.id)}">
          <div class="avatar av-${a.is_admin ? 'admin' : s.kind}">${esc(initials(a.company || a.phone))}</div>
          <div style="min-width:0"><div class="cname-line">${a.is_admin ? '' : tierBadge(s)}<span class="cname">${esc(a.company || '—')}</span></div><div class="cphone">${esc(prettyPhone(a.phone))}</div></div>
          ${bar(s)}
          <div style="display:grid;justify-items:end;gap:4px">${pill(a, s)}<span class="seen">${esc(t('seen', { when: ago(a.last_seen_at) }))}</span></div>
        </button>`).join('')
      : `<div class="empty">${esc(clients.length ? t('noClients') : t('noClientsYet'))}</div>`}
    </div>
  </section>`;
}

const EV_ICON = { gift: 'check', pay: 'cash', trial: 'clock', block: 'lock', unblock: 'unlock', stop: 'stop', note: 'note' };
function eventText(e) {
  const vars = { admin: e.admin_name || '—', client: nameOf(e.account_id), amount: fmtMoney(e.amount), months: e.months, days: e.days, detail: e.detail };
  if (e.kind === 'pay' && (e.method === 'gift' || !Number(e.amount))) return t('evGift', vars);
  return t({ pay: 'evPay', trial: 'evTrial', block: 'evBlock', unblock: 'evUnblock', stop: 'evStop', note: 'evNote' }[e.kind], vars);
}
function eventRow(e) {
  const k = e.kind === 'pay' && (e.method === 'gift' || !Number(e.amount)) ? 'gift' : e.kind;
  return `<div class="ev"><div class="ev-dot k-${k}">${icon(EV_ICON[k] || 'note')}</div>
    <div><p>${esc(eventText(e))}</p><small title="${esc(new Date(e.created_at).toLocaleString(locale()))}">${esc(ago(e.created_at))}</small></div></div>`;
}
function activity() {
  const evs = state.events.slice(0, 8);
  return `
  <section class="panel" aria-labelledby="act">
    <div class="panel-head"><h2 id="act">${esc(t('activity'))}</h2></div>
    ${evs.length ? `<div class="feed">${evs.map(eventRow).join('')}</div>` : `<p class="faint" style="margin:0">${esc(t('noActivity'))}</p>`}
  </section>`;
}

function render() {
  applyLang();
  const first = (state.me?.name || '').split(' ')[0];
  const scrollY = window.scrollY;
  app.innerHTML = `
    ${topBar()}
    <main class="page">
      <div class="col-main">
        <div class="hello"><h1>${esc(t('hello', { name: first }))}</h1><p class="muted">${esc(fmtDate(Date.now(), { weekday: 'long', day: 'numeric', month: 'long' }))}</p></div>
        ${ribbon()}
        ${todoList()}
        ${clientList()}
      </div>
      <aside class="col-side">
        ${money()}
        ${activity()}
      </aside>
    </main>
    <div class="scrim ${state.open ? 'on' : 'hidden'}" data-act="close"></div>
    <aside class="drawer ${state.open ? 'on' : ''}" role="dialog" aria-modal="true" aria-labelledby="dh">${state.open ? drawer() : ''}</aside>`;
  state.firstPaint = false;
  window.scrollTo(0, scrollY);
  bind();
}

// ---------------------------------------------------------------- client drawer
function drawer() {
  const a = state.accounts.find((x) => x.id === state.open);
  if (!a) return '';
  const s = statusOf(a);
  const card = a.blocked ? (a.blocked_reason ? t('cardBlocked', { reason: a.blocked_reason }) : t('cardBlockedNo'))
    : t(s.state === 'paid' ? (a.plan === 'offert' ? 'cardGift' : 'cardPaid') : s.state === 'trial' ? 'cardTrial' : 'cardExpired', { date: fmtDate(s.until) });
  const evs = state.events.filter((e) => e.account_id === a.id);
  const tabs = [['pay', 'tPay'], ['trial', 'tTrial'], ['block', 'tBlock'], ['note', 'tNote']];
  return `
  <div class="drawer-head">
    <div class="avatar av-${a.is_admin ? 'admin' : s.kind}">${esc(initials(a.company || a.phone))}</div>
    <div style="min-width:0"><h2 id="dh">${esc(a.company || '—')}</h2><div class="cphone">${esc(prettyPhone(a.phone))}</div></div>
    <button class="icon-btn" data-act="close" aria-label="${esc(t('close'))}">${icon('close')}</button>
  </div>
  <div class="drawer-body">
    <div class="status-card ${s.kind}">
      <b>${esc(card)}</b>
      <div class="n">${Math.abs(s.daysLeft)}<small>${esc(s.daysLeft < 0 ? t('daysAgo') : t('daysWord'))}</small></div>
      <span class="muted" style="font-size:13.5px">${esc(a.plan ? `${t('plan')} : ${a.plan === 'offert' ? t('planGift') : a.plan}` : t('st' + s.state[0].toUpperCase() + s.state.slice(1)))}</span>
    </div>
    ${a.is_admin ? '' : `<div class="tier-banner">${tierBadge(s)}<span>${esc(t('tier' + tierOf(s)[0].toUpperCase() + tierOf(s).slice(1) + 'Hint'))}</span></div>`}
    <div class="contact">
      <a class="btn soft small" href="tel:${esc(a.phone)}">${icon('phone')}${esc(t('call'))}</a>
      <a class="btn soft small" target="_blank" rel="noopener" href="https://wa.me/${waNumber(a.phone)}">${icon('wa')}${esc(t('whatsapp'))}</a>
      <button class="btn soft small" data-remind="${esc(a.id)}">${icon('wa')}${esc(t('remind'))}</button>
    </div>
    <div class="facts">
      <div class="fact"><small>${esc(t('since'))}</small><span>${esc(fmtDate(Date.parse(a.created_at)))}</span></div>
      <div class="fact"><small>${esc(t('lastSeen'))}</small><span>${esc(ago(a.last_seen_at))}</span></div>
      <div class="fact"><small>${esc(t('backup'))}</small><span>${a.backup_size ? `${esc(kb(a.backup_size))}, ${esc(ago(a.backup_at))}` : esc(t('noBackup'))}</span></div>
      <div class="fact"><small>${esc(t('plan'))}</small><span>${esc(a.plan === 'offert' ? t('planGift') : a.plan || '—')}</span></div>
    </div>
    <div class="tabs" role="tablist">${tabs.map(([k, l]) => `<button role="tab" data-tab="${k}" aria-selected="${state.tab === k}">${esc(t(l))}</button>`).join('')}</div>
    <div id="tabBody">${tabBody(a, s)}</div>
    <div>
      <h2 style="font-size:15px;margin-bottom:6px">${esc(t('history'))}</h2>
      ${evs.length ? `<div class="timeline">${evs.map(eventRow).join('')}</div>` : `<p class="faint" style="margin:0">${esc(t('noHistory'))}</p>`}
    </div>
  </div>`;
}

let payForm = { months: 1, amount: CONFIG.price.month, method: 'cash', note: '' };
let trialDays = 15;
function tabBody(a, s) {
  if (state.tab === 'pay') {
    const from = Math.max(Date.now(), a.paid_until ? Date.parse(a.paid_until) : 0);
    const end = new Date(from); end.setMonth(end.getMonth() + payForm.months);
    const gift = payForm.method === 'gift';
    const opts = [[1, CONFIG.price.month], [3, CONFIG.price.month * 3], [6, CONFIG.price.month * 6], [12, CONFIG.price.year]];
    return `<form class="form" id="payForm">
      <div class="seg" role="group">${opts.map(([m, p]) => `<button type="button" data-months="${m}" data-price="${p}" aria-pressed="${payForm.months === m}"><b>${m}</b><small>${esc(t('months'))}${gift ? '' : ` · ${fmtMoney(p)} DH`}</small></button>`).join('')}</div>
      <div class="form-row">
        <div class="field" style="margin:0"><label for="amt">${esc(t('amount'))}</label><input class="input" id="amt" inputmode="decimal" value="${gift ? 0 : payForm.amount}" dir="ltr" ${gift ? 'disabled' : ''} /></div>
        <div class="field" style="margin:0"><label for="mth">${esc(t('method'))}</label>
          <select class="input" id="mth">${['cash', 'transfer', 'cashplus', 'wafacash', 'gift'].map((m) => `<option value="${m}" ${payForm.method === m ? 'selected' : ''}>${esc(t('m' + m[0].toUpperCase() + m.slice(1)))}</option>`).join('')}</select></div>
      </div>
      <div class="field" style="margin:0"><label for="pnote">${esc(t('note'))}</label><input class="input" id="pnote" placeholder="${esc(t('notePh'))}" value="${esc(payForm.note)}" /></div>
      <div class="preview">${gift ? esc(t('giftHint')) + ' ' : ''}${t('payPreview', { date: esc(fmtDate(end.getTime())) })}</div>
      <button class="btn wide">${icon('cash')}${esc(t(gift ? 'saveGift' : 'savePay'))}</button>
    </form>`;
  }
  if (state.tab === 'trial') {
    return `<form class="form" id="trialForm">
      <p class="muted" style="margin:0;font-size:14px">${esc(t('trialHint'))}</p>
      <div class="seg small" role="group">${[0, 7, 15, 30].map((d) => `<button type="button" data-days="${d}" aria-pressed="${trialDays === d}">${d} j</button>`).join('')}</div>
      <div class="preview">${t('trialPreview', { date: esc(fmtDate(Date.now() + trialDays * DAY)) })}</div>
      <button class="btn wide">${icon('clock')}${esc(t('saveTrial'))}</button>
    </form>`;
  }
  if (state.tab === 'block') {
    const self = a.id === state.me?.id;
    return `<div class="form">
      ${a.blocked
        ? `<p class="muted" style="margin:0;font-size:14px">${esc(t('unblockHint'))}</p><button class="btn wide" data-act="unblock">${icon('unlock')}${esc(t('doUnblock'))}</button>`
        : `<p class="muted" style="margin:0;font-size:14px">${esc(t('blockHint'))}</p>
           <div class="field" style="margin:0"><label for="reason">${esc(t('reason'))}</label><input class="input" id="reason" placeholder="${esc(t('reasonPh'))}" maxlength="300" /></div>
           <button class="btn danger wide" data-act="block" ${self ? 'disabled' : ''}>${icon('lock')}${esc(t('doBlock'))}</button>`}
      ${s.state === 'paid' ? `<div style="border-top:1px solid var(--line);padding-top:14px;margin-top:4px">
        <b style="font-size:14.5px">${esc(t('stopTitle'))}</b><p class="muted" style="margin:4px 0 10px;font-size:14px">${esc(t('stopHint'))}</p>
        <button class="btn ghost" data-act="stop">${icon('stop')}${esc(t('doStop'))}</button></div>` : ''}
    </div>`;
  }
  return `<form class="form" id="noteForm">
    <textarea class="input" id="note" maxlength="1000" placeholder="${esc(t('notePh'))}">${esc(a.note || '')}</textarea>
    <button class="btn wide">${icon('note')}${esc(t('saveNote'))}</button>
  </form>`;
}

function reminderText(a) {
  const s = statusOf(a);
  const k = s.state === 'expired' ? 'msgExpired' : s.state === 'trial' ? 'msgTrial' : 'msgPaid';
  return t(k, { date: fmtDate(s.until, { day: 'numeric', month: 'long' }), m: CONFIG.price.month, y: CONFIG.price.year });
}

function openClient(id) {
  state.open = id; state.tab = 'pay';
  const a = state.accounts.find((x) => x.id === id);
  payForm = { months: 1, amount: CONFIG.price.month, method: 'cash', note: '' };
  trialDays = 15;
  render();
  if (a) setTimeout(() => $('.drawer .icon-btn')?.focus(), 50);
}

// ---------------------------------------------------------------- events
function bind() {
  const top = $('#top');
  if (top) top.classList.toggle('scrolled', window.scrollY > 4);
  const q = $('#q');
  if (q) q.oninput = (e) => {
    state.q = e.target.value;
    const pos = e.target.selectionStart;
    $('#clt')?.closest('section')?.replaceWith(htmlToEl(clientList()));
    bindLists();
    const nq = $('#q'); nq.focus(); nq.setSelectionRange(pos, pos);
  };
  bindLists();
  app.onclick = onClick;
  const pf = $('#payForm');
  if (pf) {
    pf.onsubmit = (e) => {
      e.preventDefault();
      const a = state.accounts.find((x) => x.id === state.open);
      const method = $('#mth').value, gift = method === 'gift';
      const amount = gift ? 0 : Number(String($('#amt').value).replace(',', '.'));
      if (!(amount >= 0)) return toast(t('errGeneric', { msg: t('amount') }), true);
      const months = payForm.months, note = $('#pnote').value.trim(), who = a.company || prettyPhone(a.phone);
      payForm = { months: 1, amount: CONFIG.price.month, method: 'cash', note: '' };
      act(() => api.pay(a.id, months, amount, method, note, gift ? 'offert' : null),
        gift ? t('giftSaved', { months, client: who }) : t('paySaved', { amount: fmtMoney(amount), client: who }));
    };
    $('#mth').onchange = () => { payForm = { ...payForm, method: $('#mth').value, note: $('#pnote').value }; rerenderTab(); };
    pf.querySelectorAll('[data-months]').forEach((b) => (b.onclick = () => {
      payForm = { ...payForm, months: Number(b.dataset.months), amount: Number(b.dataset.price), method: $('#mth').value, note: $('#pnote').value };
      rerenderTab();
    }));
  }
  const tf = $('#trialForm');
  if (tf) {
    tf.onsubmit = (e) => {
      e.preventDefault();
      const a = state.accounts.find((x) => x.id === state.open);
      act(() => api.trial(a.id, trialDays), t('trialSaved', { client: a.company || prettyPhone(a.phone), days: trialDays }));
    };
    tf.querySelectorAll('[data-days]').forEach((b) => (b.onclick = () => { trialDays = Number(b.dataset.days); rerenderTab(); }));
  }
  const nf = $('#noteForm');
  if (nf) nf.onsubmit = (e) => { e.preventDefault(); act(() => api.note(state.open, $('#note').value.trim()), t('noteSaved')); };
}
function bindLists() {
  document.querySelectorAll('[data-filter]').forEach((b) => (b.onclick = () => { state.filter = b.dataset.filter; state.q = ''; render(); }));
}
function rerenderTab() {
  const a = state.accounts.find((x) => x.id === state.open);
  $('#tabBody').innerHTML = tabBody(a, statusOf(a));
  bind();
}
const htmlToEl = (html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; };

async function onClick(e) {
  const el = e.target.closest('[data-act],[data-open],[data-tab],[data-remind],[data-quickpay]');
  if (!el) { if (state.menu && !e.target.closest('.menu')) { state.menu = false; render(); } return; }
  if (el.dataset.open) return openClient(el.dataset.open);
  if (el.dataset.tab) { state.tab = el.dataset.tab; document.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-selected', b.dataset.tab === state.tab)); return rerenderTab(); }
  if (el.dataset.remind) {
    const a = state.accounts.find((x) => x.id === el.dataset.remind);
    return window.open(`https://wa.me/${waNumber(a.phone)}?text=${encodeURIComponent(reminderText(a))}`, '_blank', 'noopener');
  }
  if (el.dataset.quickpay) {
    const a = state.accounts.find((x) => x.id === el.dataset.quickpay);
    openClient(a.id);
    return;
  }
  const a = state.accounts.find((x) => x.id === state.open);
  const who = a ? a.company || prettyPhone(a.phone) : '';
  switch (el.dataset.act) {
    case 'close': state.open = null; return render();
    case 'menu': state.menu = !state.menu; return render();
    case 'refresh': await load(true); return toast(t('refreshed'));
    case 'lang': lang = lang === 'fr' ? 'ar' : 'fr'; localStorage.setItem('wasl.panel.lang', lang); state.menu = false; return render();
    case 'theme': {
      const dark = document.documentElement.dataset.theme ? document.documentElement.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.dataset.theme = dark ? 'light' : 'dark';
      localStorage.setItem('wasl.panel.theme', document.documentElement.dataset.theme);
      state.menu = false; return render();
    }
    case 'signout': await api.signOut(); state.menu = false; return renderLogin();
    case 'block': {
      const reason = $('#reason').value.trim();
      if (await confirmDialog(t('confirmBlock', { client: who }), reason || t('blockHint'), t('doBlock'))) act(() => api.block(a.id, true, reason), t('blockedOk', { client: who }));
      return;
    }
    case 'unblock': return act(() => api.block(a.id, false, ''), t('unblockedOk', { client: who }));
    case 'stop':
      if (await confirmDialog(t('confirmStop', { client: who }), t('stopHint'), t('doStop'))) act(() => api.stop(a.id), t('stoppedOk', { client: who }));
      return;
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.open) { state.open = null; render(); }
  if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement?.tagName || '')) { e.preventDefault(); $('#q')?.focus(); }
});
window.addEventListener('scroll', () => $('#top')?.classList.toggle('scrolled', window.scrollY > 4), { passive: true });
// Fresh numbers when the tab comes back (the other admin may have recorded a payment).
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && state.me) load(true); });

// ---------------------------------------------------------------- start
(async () => {
  const theme = localStorage.getItem('wasl.panel.theme');
  if (theme) document.documentElement.dataset.theme = theme;
  applyLang();
  try {
    api = await makeApi();
  } catch {
    app.innerHTML = `<div class="loading"><p>${esc(t('offline'))}</p></div>`;
    return;
  }
  if (api.demo) toast(t('demoOff'));
  if (await api.session()) await load();
  else renderLogin();
})();
