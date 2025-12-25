# Задание 3 — Redux Toolkit + React (пощупать руками)

## Цель
Собрать **минимальное** React-приложение с Redux Toolkit:

- создать **slice**
- создать **store**
- подключить **Provider**
- проверить работу через UI (кнопки + инпуты)

Это проще, чем “таски” (задание 4), потому что данные — это просто counter.

---

## Что должно получиться

В приложении есть:

- текущее значение `value`
- шаг `step`
- кнопки:
  - **+step** (increment)
  - **-step** (decrement)
  - **Reset** (сбрасывает value в 0, step не трогает)
- инпут для step (меняет `step`)
- инпут для amount + кнопка **Add amount** (прибавляет amount к value)

---

## Структура Redux state

Глобальный state должен быть таким:

```js
{
  counterStore: {
    value: 0,
    step: 1
  }
}
```

---

## Что нужно сделать

### 1) `src/slices/counterSlice.js`
Создайте slice `counter` через `createSlice`:

- initialState: `{ value: 0, step: 1 }`
- reducers:
  - `increment()` -> `value += step`
  - `decrement()` -> `value -= step`
  - `setStep({ step })` -> `state.step = step`
  - `addByAmount({ amount })` -> `value += amount`
  - `reset()` -> `value = 0` (step не трогать)

Экспортируйте actions и reducer.

### 2) `src/store.js`
Создайте store через `configureStore()` и подключите reducer под ключом **`counterStore`**.

### 3) `src/Root.jsx`
Подключите Redux к React:

- импортируйте `Provider` из `react-redux`
- импортируйте store из `./store.js`
- оберните `<App />` в `<Provider store={store}>`

---

## Запуск

Установка:
```bash
npm i
```

Тесты:
```bash
npm test
```
