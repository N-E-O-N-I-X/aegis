<img width="100" src="./frontend/images/favicon.png" style="position: absolute; right: 0;">

# AEGIS 

---

## FRONTEND

### 1) Подключение к API
>_Файл `api.js`_

Через следующую функцию идет преобразование json данных

**JavaScript**
```js
const handleResponse = (response) => {
  return response.json();
}
```

Далее получили данные с ссылки `API_URL` и подключили прошлую функцию, чтобы извлеч информацию 

**JavaScript**
```js
const getData = () => {
  return fetch(API_URL, {
    method: "GET",
  })
    .then(handleResponse)
    .then(data => {
        return data;
    })
    .catch(error => {
      console.error("Error fetching data:", error);
      return 0;
    });
};
```

### 2) Работа с метрикой
>_Файл `metrics.js`_

#### Создание полей 
  - `const pValue = document.getElementById('pValue');` - для общей стоимости протфеля
  - `const TPnL = document.getElementById('tPnL')` - для общего PNL
  - `const PnL = document.getElementById('PnL')`  - для PNL за последние 24 часа
  - `const WR = document.getElementById('WR')`  - для доли побед (winrate)
  - `const pos = document.getElementById('pos')` - для  списка текущих позиций
  - `const trades = document.getElementById('trades')` - для общего количества завершенных сделок

#### Получаем данные 

**JavaScript**
```js
const data = await getData();
```

#### Заполнение данными

- Обновление `pValue` с разделением тысяч
```js
pValue.textContent = formatNumber(data.portfolioValue) || 'Loading...';  
```

- Обновление `WR`
```js
WR.textContent = data.winRate === 0 ? '..' + '%': data.WR;
```

- Обновление и форматирование `PnL` 
```js
const pnl = Math.round(data.pnl24);
const formattedPnL = pnl > 0 ? `+${pnl}%` : pnl < 0 ? `${pnl}%` : '0%';
PnL.textContent = formattedPnL;
```

- Обновление и форматирование `TPnL`
```js
const tPnL = Math.round(data.totalpnl) ;
const formattedTPnL = tPnL > 0 ? `+${tPnL}%` : tPnL < 0 ? `${tPnL}%` : '0%';
TPnL.textContent = formattedTPnL;
```

- Создание списка позиций `pos`

```js
if (data.currentPositions && Array.isArray(data.currentPositions)) {

  // Очищаем старые элементы списка, если они есть
  pos.innerHTML = '';

  // Добавляем новые элементы в список
  data.currentPositions.forEach(position => {
    const li = document.createElement('li');
    li.textContent = position; // Даем текст для каждого элемента списка
    pos.appendChild(li); // Добавляем в DOM
  });
  } else {
    if (!pos.querySelector('li')) {
    const li = document.createElement('li');
    li.textContent = 'empty';
    pos.appendChild(li);
  }
}
```

- Обновление `trades`
```js
trades.textContent = data.totalTrades;
```

### 3) Создание графиков
>_Файл `graph.js`_

Для создания графиков использовалась библиотека `chart.js`

#### Подключение библиотеки

1) Инициализация `npm` для создания связей
**terminal**
```bash
npm init -y
```

2) Установка библиотеки
**terminal**
```bash
npm install chart.js
```

#### Работа с графиками

- Создание локального хранилища, чтобы не создавать сервер и при этом график каждый раз заново не создавался
```js
let portfolioData = JSON.parse(localStorage.getItem('portfolioData')) || []
```

- Получение данных и сохранение их в локальном хранилище с ограничением 6 элементов
```js
if (data.portfolioValue != null) {

  // Удаление самого старого элемента, если элементов больше 6
  if (portfolioData.length >= 7) {
    portfolioData.shift();
  }

  // Добавление нового элемента
  portfolioData.push(data.portfolioValue);

  // Сохраняем до 10 элементов на всякий случай
   let storedData = JSON.parse(localStorage.getItem('portfolioData')) || [];
  if (storedData.length >= 10) {
    storedData.shift();  
  }
  storedData.push(data.portfolioValue);

  // Сохраняем обновленные данные в localStorage
  localStorage.setItem('portfolioData', JSON.stringify(storedData));
  }
```