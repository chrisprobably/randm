var randm = require("../randm");
var t = require("tap");

t.beforeEach(() => {
  randm.next.reset();
  randm.seed.reset();
});

t.test("randm.seed produces same values with same seed", function (t) {
  randm.seed(42);
  t.equal(randm.any(), 0.6011037519201636);
  t.equal(randm.any(), 0.44829055899754167);
  t.equal(randm.any(), 0.8524657934904099);
  t.end();
});

t.test(
  "calling randm.seed again with the integer same value, resets the seed",
  function (t) {
    randm.seed(42);
    t.equal(randm.any(), 0.6011037519201636);
    randm.seed(42);
    t.equal(randm.any(), 0.6011037519201636);
    t.end();
  },
);

t.test("randm.seed produces same values with a string seed", function (t) {
  randm.seed("hello");
  t.equal(randm.any(), 0.9863491714932024);
  t.equal(randm.any(), 0.13703584671020508);
  t.equal(randm.any(), 0.2897355316672474);
  t.end();
});

t.test(
  "randm.seed produces different values with a different string seed",
  function (t) {
    randm.seed("level-1");
    t.equal(randm.any(), 0.8231510953046381);
    randm.seed("level-2");
    t.equal(randm.any(), 0.26454092701897025);
    t.end();
  },
);

t.test("randm.seed throws error with undefined", function (t) {
  t.throws(
    () => randm.seed(undefined),
    new Error("Seed must be a string or integer"),
  );

  t.end();
});

t.test("randm.seed throws error with a floating point number", function (t) {
  t.throws(
    () => randm.seed(0.343),
    new Error("Seed must be a string or integer"),
  );

  t.end();
});

t.test("randm.seed throws error with null", function (t) {
  t.throws(
    () => randm.seed(null),
    new Error("Seed must be a string or integer"),
  );

  t.end();
});

t.test("randm.seed throws error with NaN", function (t) {
  t.throws(
    () => randm.seed(Number.NaN),
    new Error("Seed must be a string or integer"),
  );

  t.end();
});

t.test(
  "randm.seed.reset() resets the seed back to default Math.random",
  function (t) {
    randm.seed(42);
    t.equal(randm.any(), 0.6011037519201636);
    randm.seed.reset();
    t.not(randm.any(), 0.44829055899754167);
    t.end();
  },
);

t.test("randm.next takes priority over the seed", function (t) {
  randm.seed(42);
  randm.next.any.returns(0.5);
  t.equal(randm.any(), 0.5);
  t.equal(randm.any(), 0.6011037519201636);
  t.end();
});
