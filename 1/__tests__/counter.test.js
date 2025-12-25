import store from "../src/slices/index.js";
import { increment, decrement } from "../src/slices/counterSlice.js";

test("Init state: counterStore.value === 0", () => {
  const state = store.getState();
  expect(state).toHaveProperty("counterStore");
  expect(state.counterStore).toHaveProperty("value");
  expect(state.counterStore.value).toBe(0);
});

test("increment increases value by 1", () => {
  store.dispatch(increment());
  expect(store.getState().counterStore.value).toBe(1);

  store.dispatch(increment());
  expect(store.getState().counterStore.value).toBe(2);
});

test("decrement decreases value by 1", () => {
  store.dispatch(decrement());
  expect(store.getState().counterStore.value).toBe(1);

  store.dispatch(decrement());
  expect(store.getState().counterStore.value).toBe(0);
});

test("unknown action does not break state shape", () => {
  store.dispatch({ type: "UNKNOWN_ACTION" });
  const state = store.getState();
  expect(state).toHaveProperty("counterStore");
  expect(state.counterStore).toHaveProperty("value");
  expect(typeof state.counterStore.value).toBe("number");
});
