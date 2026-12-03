const bankSource = 'https://finuslugi.ru/vklady/teg_all_offers';
const nszhSource = 'https://www.sravni.ru/invest-strahovanie/nszh/';
const renSource = 'https://shop.renlife.ru/';

// One entry is one offer for one term. Changes are shown only for comparable rows.
const deposits = [
  {company:'Банк ДОМ.РФ',name:'Надёжный прайм',term:'91 день',terms:'10–50 тыс. ₽ · новый клиент Финуслуг',rate:'22',change:'Без изменений',kind:'same',source:bankSource},
  {company:'Сбер',name:'Выгодный старт +',term:'91 день',terms:'10–100 тыс. ₽ · новый клиент',rate:'19',change:'Без изменений',kind:'same',source:'https://www.sberbank.ru/retail/ru/person/contributions/deposits/vklad_vigodniy_start'},
  {company:'МКБ',name:'МКБ.Преимущество Промо',term:'95 дней',terms:'50–300 тыс. ₽ · первый вклад на Финуслугах',rate:'18',change:'−2 п. п.',kind:'down',source:bankSource},
  {company:'ПСБ',name:'Народный вклад',term:'91 день',terms:'10–150 тыс. ₽ · новый вкладчик',rate:'18',change:'Новый срок',kind:'new',source:'https://www.psbank.ru/personal/saving/narodnyy-vklad'},
  {company:'Банк ДОМ.РФ',name:'Надёжный промо',term:'91 день',terms:'10 тыс.–1 млн ₽ · первый вклад на Финуслугах',rate:'16',change:'Новое',kind:'new',source:bankSource},
  {company:'МКБ',name:'МКБ.Преимущество+',term:'95 дней',terms:'10 тыс.–1 млн ₽ · первый вклад на Финуслугах',rate:'16',change:'−0,5 п. п.',kind:'down',source:bankSource},
  {company:'МКБ',name:'МКБ.Премиальный',term:'3 месяца',terms:'1–15 млн ₽ · первый вклад на Финуслугах',rate:'15',change:'Новое',kind:'new',source:bankSource},
  {company:'Яндекс Банк',name:'Сейв',term:'3 месяца',terms:'для новых клиентов без счёта · проценты в конце срока',rate:'15',change:'Новое',kind:'new',source:bankSource},
  {company:'МТС Банк',name:'МТС Деньги',term:'3 месяца',terms:'проценты в конце срока',rate:'14,5',change:'Новое',kind:'new',source:bankSource},
  {company:'Банк ДОМ.РФ',name:'Мой дом',term:'3 месяца',terms:'новый клиент или новые деньги',rate:'14,5',change:'Новое',kind:'new',source:bankSource}
];

const life = [
  {company:'Ренессанс Жизнь',name:'Выгодный старт',term:'3 месяца',terms:'30–100 тыс. ₽ · единовременный взнос',rate:'16',change:'Без изменений',kind:'same',source:renSource},
  {company:'Согласие-Вита',name:'Фиксированный доход',term:'3 месяца',terms:'от 100 тыс. ₽',rate:'15',change:'Новое',kind:'new',source:nszhSource},
  {company:'АльфаСтрахование-Жизнь',name:'Fort Knox',term:'3 месяца',terms:'от 100 тыс. ₽ · отдельный тариф',rate:'13,6',change:'Без изменений',kind:'same',source:'https://www.sravni.ru/invest-strahovanie/nszh/company/alfastrahovanie-jizn/'},
  {company:'Ингосстрах-Жизнь',name:'Гарантированный доход ПРОМО',term:'3 месяца',terms:'от 100 тыс. ₽',rate:'7,6',change:'Без изменений',kind:'same',source:nszhSource},
  {company:'Ренессанс Жизнь',name:'Финансовая опора',term:'5 лет',terms:'от 50 тыс. ₽ · единовременный взнос',rate:'16',change:'Без изменений',kind:'same',source:renSource},
  {company:'Ренессанс Жизнь',name:'Растущий капитал',term:'5 лет',terms:'единовременный взнос',rate:'14',change:'Новое',kind:'new',source:renSource},
  {company:'РСХБ-Страхование жизни',name:'Безусловный доход',term:'5 лет',terms:'от 30 тыс. ₽',rate:'12,5',change:'Без изменений',kind:'same',source:'https://rshbins-life.ru/insurance-plans/savings/bezuslovnyy-dokhod-5-let/'},
  {company:'Ренессанс Жизнь',name:'Копилка Плюс',term:'2 года',terms:'ежемесячные взносы',rate:'10,3',change:'Без изменений',kind:'same',source:nszhSource},
  {company:'Ренессанс Жизнь',name:'Гарантированный доход',term:'6 лет',terms:'ежегодные взносы · средняя ставка за срок',rate:'10',change:'Новое',kind:'new',source:renSource},
  {company:'МАКС страхование жизни',name:'Фиксированный доход',term:'20 месяцев',terms:'от 50 тыс. ₽',rate:'9,6',change:'Новое',kind:'new',source:nszhSource}
];

const depositSources = [
  'https://finuslugi.ru/vklady/nadezhnyy-praym-34051',
  'https://www.sravni.ru/bank/sberbank/vklady/',
  'https://finuslugi.ru/vklady/mkb-preimushchestvo-promo-52251',
  'https://finuslugi.ru/vklady/promsvyazbank_narodnyj_vklad',
  'https://finuslugi.ru/vklady/nadezhnyy-promo-22151',
  'https://finuslugi.ru/vklady/mkb-preimushchestvo-12102',
  'https://finuslugi.ru/vklady/mkb-premialnyy-16951',
  'https://www.sravni.ru/bank/bank-sankt-peterburg/vklad/vigodniy-start/',
  'https://finuslugi.ru/vklady/mts_bank_mts_dengi',
  'https://www.sravni.ru/vklady/poisk/'
];
const depositLogos = ['domrfbank.ru','sberbank.ru','mkb.ru','psbank.ru','domrfbank.ru','mkb.ru','mkb.ru','bspb.ru','mtsbank.ru','domrfbank.ru'];
deposits.forEach((item, i) => Object.assign(item, { source: depositSources[i], logo: depositLogos[i], promo: true }));
Object.assign(deposits[7], {company:'Банк Санкт-Петербург',name:'Выгодный старт',term:'91 день',terms:'10–500 тыс. ₽ · новый клиент',rate:'15'});
Object.assign(deposits[8], {term:'6 месяцев',terms:'от 10 тыс. ₽ · повышенная ставка для новых вкладчиков',rate:'14'});
Object.assign(deposits[9], {terms:'30 тыс.–15 млн ₽ · новый клиент или новые деньги'});
[deposits[8], deposits[9]] = [deposits[9], deposits[8]];
deposits.push(
  {company:'МБ РУС Банк',name:'Простой-А',term:'91 день',terms:'500 тыс.–10 млн ₽',rate:'13,64',promo:false,source:'https://finuslugi.ru/vklady/prostoy-a-56001',logo:'mbrusbank.ru'},
  {company:'Локо-Банк',name:'Локо-Вклад Плюс. Финуслуги',term:'95 дней',terms:'300 тыс.–30 млн ₽',rate:'13,3',promo:false,source:'https://finuslugi.ru/vklady/loko-vklad-plyus-finuslugi-37601',logo:'lockobank.ru'},
  {company:'МТС Банк',name:'МТС Деньги · базовая ставка',term:'6 месяцев',terms:'от 10 тыс. ₽',rate:'13',promo:false,source:'https://finuslugi.ru/vklady/mts_bank_mts_dengi',logo:'mtsbank.ru'}
);
const lifeLogos = ['renlife.ru','soglasie-vita.ru','alfastrah.ru','ingos.ru','alfastrah.ru','alfastrah.ru','renlife.ru','renlife.ru','rshbins-life.ru','makslife.ru'];
const lifeSources = [
  'https://shop.renlife.ru/products/smart-plus',nszhSource,
  'https://www.sravni.ru/invest-strahovanie/nszh/company/alfastrahovanie-jizn/',nszhSource,
  'https://www.sravni.ru/invest-strahovanie/nszh/company/alfastrahovanie-jizn/',
  'https://www.sravni.ru/invest-strahovanie/nszh/company/alfastrahovanie-jizn/',
  'https://shop.renlife.ru/products/nszh-investor-universal-tlm-support',
  'https://shop.renlife.ru/products/growing-capital',
  'https://rshbins-life.ru/insurance-plans/savings/bezuslovnyy-dokhod-5-let/',nszhSource
];
Object.assign(life[4], {company:'АльфаСтрахование-Жизнь',name:'Fort Knox',term:'6 месяцев',terms:'от 50 тыс. ₽',rate:'14,5'});
Object.assign(life[5], {company:'АльфаСтрахование-Жизнь',name:'Fort Knox',term:'12 месяцев',terms:'от 50 тыс. ₽',rate:'14,2'});
Object.assign(life[6], {company:'Ренессанс Жизнь',name:'Финансовая опора',term:'5 лет',terms:'50 тыс.–45 млн ₽',rate:'16'});
Object.assign(life[7], {company:'Ренессанс Жизнь',name:'Растущий капитал',term:'5 лет',terms:'50 тыс.–45 млн ₽',rate:'14'});
Object.assign(life[8], {company:'РСХБ-Страхование жизни',name:'Безусловный доход',term:'5 лет',terms:'от 30 тыс. ₽',rate:'12,5'});
Object.assign(life[9], {company:'МАКС страхование жизни',name:'Фиксированный доход',term:'20 месяцев',terms:'от 50 тыс. ₽',rate:'9,6'});
life.forEach((item, i) => Object.assign(item, { source:lifeSources[i], logo:lifeLogos[i], promo:i === 0 || i === 3 }));
life[0].terms = '30–500 тыс. ₽ · промопродукт, один полис';
life[2].featured = true;
life.sort((a, b) => Number(b.rate.replace(',', '.')) - Number(a.rate.replace(',', '.')));

// Подтверждённый срез 3 декабря 2026 года; старые карточки выше не публикуются.
deposits.splice(0, deposits.length,
  {company:'Банк ДОМ.РФ',name:'Надёжный прайм',term:'91 день',terms:'10–50 тыс. ₽ · новый клиент Финуслуг',rate:'22',promo:true,source:'https://finuslugi.ru/vklady/nadezhnyy-praym-34051',logo:'domrfbank.ru'},
  {company:'Сбер',name:'Выгодный старт +',term:'91 день',terms:'10–100 тыс. ₽ · без продуктов Сбера до 30.07.2026; только онлайн',rate:'19',promo:true,source:'https://www.sravni.ru/bank/sberbank-rossii/vklad/vigodniy-start-plus/?int_source=mag',logo:'sberbank.ru'},
  {company:'МКБ',name:'МКБ.Преимущество Промо',term:'95 дней',terms:'50–300 тыс. ₽ · первый вклад на Финуслугах',rate:'18',promo:true,source:'https://finuslugi.ru/vklady/mkb-preimushchestvo-promo-52251',logo:'mkb.ru'},
  {company:'ПСБ',name:'Народный вклад',term:'91 день',terms:'10–150 тыс. ₽ · новый вкладчик; 20% действует только 32 дня',rate:'18',promo:true,source:'https://finuslugi.ru/vklady/promsvyazbank_narodnyj_vklad',logo:'psbank.ru'},
  {company:'Банк ДОМ.РФ',name:'Надёжный промо',term:'91 день',terms:'10 тыс.–1 млн ₽ · первый вклад на Финуслугах',rate:'16',promo:true,source:'https://finuslugi.ru/vklady/nadezhnyy-promo-22151',logo:'domrfbank.ru'},
  {company:'МКБ',name:'МКБ.Преимущество+',term:'95 дней',terms:'10 тыс.–1 млн ₽ · первый вклад на Финуслугах',rate:'16',promo:true,source:'https://finuslugi.ru/vklady/mkb-preimushchestvo-12102',logo:'mkb.ru'},
  {company:'МКБ',name:'МКБ.Премиальный',term:'95 дней',terms:'1–15 млн ₽ · первый вклад на Финуслугах',rate:'15',promo:true,source:'https://finuslugi.ru/vklady/mkb-premialnyy-16951',logo:'mkb.ru'},
  {company:'Прио-Внешторгбанк',name:'Давай дружить',term:'91 день',terms:'10–100 тыс. ₽ · новым вкладчикам; оформление в отделении',rate:'15',promo:true,source:'https://priovtb.com/deposits/vklad-davay-druzhit/',logo:'priovtb.com'},
  {company:'Банк ДОМ.РФ',name:'Мой Дом',term:'3 месяца',terms:'30 тыс.–15 млн ₽ · новый клиент или новые деньги',rate:'14,5',promo:true,source:'https://www.sravni.ru/bank/bank-domrf/vklad/moy-dom/?int_source=mag',logo:'domrfbank.ru'},
  {company:'Локо-Банк',name:'Локо-Вклад Плюс. Финуслуги',term:'95 дней',terms:'300 тыс.–30 млн ₽',rate:'13,3',promo:false,source:'https://finuslugi.ru/vklady/loko-vklad-plyus-finuslugi-37601',logo:'lockobank.ru'}
);
life.splice(0, life.length,
  {company:'Ренессанс Жизнь',name:'Выгодный старт',term:'3 месяца',terms:'30–500 тыс. ₽ · промопродукт, один полис',rate:'16',promo:true,source:'https://shop.renlife.ru/products/smart-plus',logo:'renlife.ru'},
  {company:'Согласие-Вита',name:'Фиксированный доход',term:'3 месяца',terms:'от 100 тыс. ₽',rate:'15',promo:false,source:'https://www.sravni.ru/invest-strahovanie/nszh/',logo:'soglasie-vita.ru'},
  {company:'АльфаСтрахование-Жизнь',name:'Fort Knox',term:'3 месяца',terms:'от 100 тыс. ₽ · доход за весь срок 3,4%',rate:'13,6',promo:false,featured:true,source:'https://api.aslife.ru/onlinetrademarket/api/promo?partner=Aslife_Online&productCode=8935',logo:'alfastrah.ru'},
  {company:'Ингосстрах-Жизнь',name:'Гарантированный доход ПРОМО',term:'3 месяца',terms:'от 100 тыс. ₽',rate:'12,5',change:'+4,9 п. п.',kind:'up',promo:true,source:'https://www.sravni.ru/invest-strahovanie/nszh/',logo:'ingos.ru'}
);

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderCards(target, items) {
  const root = document.getElementById(target);
  root.replaceChildren();
  items.forEach((item, index) => {
    const card = el('article', 'rate-card' + (item.featured ? ' featured' : ''));
    card.append(el('div', 'rank', String(index + 1).padStart(2, '0')));
    const main = el('div', 'card-main');
    const company = el('div', 'company-pill');
    const logo = el('span', 'company-logo');
    const img = el('img');
    img.src = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(item.logo)}&sz=64`;
    img.alt = '';
    img.loading = 'lazy';
    img.onerror = () => { img.remove(); logo.textContent = item.company.slice(0, 1); };
    logo.append(img);
    company.append(logo, el('strong', '', item.company));
    main.append(company, el('h3', '', item.name));
    const facts = el('div', 'facts');
    const term = el('span', 'fact');
    term.append(el('small', '', 'Срок'), el('b', '', item.term));
    const amount = el('span', 'fact');
    amount.append(el('small', '', 'Сумма'), el('b', '', item.terms.split(' · ')[0]));
    facts.append(term, amount);
    main.append(facts);
    if (item.terms.includes(' · ')) main.append(el('p', 'offer-note', item.terms.split(' · ').slice(1).join(' · ')));
    const action = el('div', 'source-action');
    const sourceHost = new URL(item.source).hostname.replace('www.', '');
    const link = el('a', 'source-link', `Источник: ${sourceHost}`);
    link.href = item.source;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', `Источник для ${item.company}: ${item.name}, ${item.term}`);
    action.append(link);
    main.append(action);
    card.append(main);
    const rate = el('div', 'rate');
    if (item.prefix) rate.append(el('small', 'rate-prefix', item.prefix));
    rate.append(document.createTextNode(item.rate), el('sup', '', '%'), el('span', '', 'годовых'));
    card.append(rate);
    if (item.kind === 'up' || item.kind === 'down') card.append(el('div', `change ${item.kind}`, item.change));
    root.append(card);
  });
}

function updateLists() {
  const hidePromo = document.getElementById('hide-promo').checked;
  const isThreeMonth = item => item.term === '3 месяца' || /^(?:90|91|92|93|94|95) (?:день|дня|дней)$/.test(item.term);
  const visibleDeposits = deposits.filter(item => isThreeMonth(item) && (!hidePromo || !item.promo)).slice(0, 10);
  const visibleLife = life.filter(item => isThreeMonth(item) && (!hidePromo || !item.promo)).slice(0, 10);
  renderCards('deposit-cards', visibleDeposits);
  renderCards('life-cards', visibleLife);
  document.getElementById('deposit-count').textContent = visibleDeposits.length;
  document.getElementById('life-count').textContent = visibleLife.length;
}

document.getElementById('hide-promo').addEventListener('change', updateLists);
updateLists();

document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab, .panel').forEach((item) => item.classList.remove('active'));
    document.querySelectorAll('.tab').forEach((item) => item.setAttribute('aria-selected', 'false'));
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    document.getElementById(tab.dataset.target).classList.add('active');
  });
});
