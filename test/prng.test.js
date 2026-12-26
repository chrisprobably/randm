var randm = require("../randm");
var t = require("tap");

t.beforeEach(() => {
  randm.next.reset();
  randm.seed.reset();
});

t.test("mulberry32 produces same values with same seed", function (t) {
  randm.seed(42);
  t.equal(randm.any(), 0.6011037519201636);
  t.equal(randm.any(), 0.44829055899754167);
  t.equal(randm.any(), 0.8524657934904099);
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
