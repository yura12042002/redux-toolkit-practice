import store from "../src/slices/index.js";
import {
  increment,
  decrement,
  setStep,
  addByAmount,
  reset,
} from "../src/slices/counterSlice.js";

test("Init state: counterStore.value=0, step=1", () => {
  const state = store.getState();
  expect(state).toHaveProperty("counterStore");
  expect(state.counterStore).toEqual({ value: 0, step: 1 });
});

test("increment/decrement use step", () => {
  store.dispatch(increment()); // +1
  expect(store.getState().counterStore.value).toBe(1);

  store.dispatch(setStep({ step: 5 }));
  expect(store.getState().counterStore.step).toBe(5);

  store.dispatch(increment()); // +5
  expect(store.getState().counterStore.value).toBe(6);

  store.dispatch(decrement()); // -5
  expect(store.getState().counterStore.value).toBe(1);
});

test("addByAmount adds raw amount, not step-based", () => {
  store.dispatch(addByAmount({ amount: 10 }));
  expect(store.getState().counterStore.value).toBe(11); // 1 + 10
});

test("reset resets only value", () => {
  store.dispatch(reset());
  const { value, step } = store.getState().counterStore;
  expect(value).toBe(0);
  expect(step).toBe(5); // step preserved
});

test("unknown action does not break shape", () => {
  store.dispatch({ type: "UNKNOWN_ACTION" });
  const state = store.getState();
  expect(state).toHaveProperty("counterStore");
  expect(state.counterStore).toHaveProperty("value");
  expect(state.counterStore).toHaveProperty("step");
});
