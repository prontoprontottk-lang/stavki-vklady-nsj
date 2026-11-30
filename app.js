const bankSource = 'https://bankinform.ru/news/143886';
const nszhSource = 'https://www.sravni.ru/invest-strahovanie/nszh/';
const renSource = 'https://shop.renlife.ru/articles/dohodnost-po-programmam-nszh';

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

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderCards(target, items) {
  const root = document.getElementById(target);
  items.forEach((item, index) => {
    const card = el('article', 'rate-card' + (index === 0 ? ' featured' : ''));
    card.append(el('div', 'rank', String(index + 1).padStart(2, '0')));
    const main = el('div', 'card-main');
    main.append(el('p', '', item.company), el('h3', '', item.name), el('small', '', `${item.term} · ${item.terms}`));
    const action = el('div', 'source-action');
    const link = el('a', 'source-button', 'Источник');
    link.href = item.source;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', `Источник для ${item.company}: ${item.name}, ${item.term}`);
    action.append(link, el('span', 'source-domain', new URL(item.source).hostname.replace('www.', '')));
    main.append(action);
    card.append(main);
    const rate = el('div', 'rate');
    if (item.prefix) rate.append(el('small', 'rate-prefix', item.prefix));
    rate.append(document.createTextNode(item.rate), el('sup', '', '%'), el('span', '', 'годовых'));
    card.append(rate, el('div', `change ${item.kind}`, item.change));
    root.append(card);
  });
}

renderCards('deposit-cards', deposits);
renderCards('life-cards', life);

document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab, .panel').forEach((item) => item.classList.remove('active'));
    document.querySelectorAll('.tab').forEach((item) => item.setAttribute('aria-selected', 'false'));
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    document.getElementById(tab.dataset.target).classList.add('active');
  });
});
