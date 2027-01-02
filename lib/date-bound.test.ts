import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  DATE_BOUND_CLOCK_SCRIPT,
  filterDateBoundItems,
  isVisibleThroughMadridYmd,
} from "./date-bound.ts";

/** Monday 14 Dec 2026, 12:00 Europe/Madrid (CET). */
const MON_14_DEC_NOON = new Date("2026-12-14T12:00:00+01:00");
/** Wednesday 16 Dec 2026, 23:59:59 Europe/Madrid. */
const WED_16_DEC_LAST_MS = new Date("2026-12-16T23:59:59+01:00");
/** Thursday 17 Dec 2026, 00:00 Europe/Madrid — card must be gone. */
const THU_17_DEC_MIDNIGHT = new Date("2026-12-17T00:00:00+01:00");

describe("isVisibleThroughMadridYmd", () => {
  it("keeps a Wednesday 16 card visible at 23:59 Madrid on that day", () => {
    assert.equal(
      isVisibleThroughMadridYmd({ throughYmd: "2026-12-16" }, WED_16_DEC_LAST_MS),
      true,
    );
  });

  it("hides a Wednesday 16 card from Thursday 17 00:00 Madrid", () => {
    assert.equal(
      isVisibleThroughMadridYmd({ throughYmd: "2026-12-16" }, THU_17_DEC_MIDNIGHT),
      false,
    );
  });

  it("honours fromYmd as well as throughYmd", () => {
    assert.equal(
      isVisibleThroughMadridYmd(
        { fromYmd: "2026-12-03", throughYmd: "2026-12-17" },
        MON_14_DEC_NOON,
      ),
      true,
    );
    assert.equal(
      isVisibleThroughMadridYmd(
        { fromYmd: "2026-12-15", throughYmd: "2026-12-17" },
        MON_14_DEC_NOON,
      ),
      false,
    );
  });
});

describe("filterDateBoundItems — per-item dates in a multi-date block", () => {
  const osasunaBlock = [
    {
      id: "bernabeu-sun-13",
      throughYmd: "2026-12-13",
      text: "Real Madrid v Osasuna Sunday 13",
    },
    {
      id: "copa-wed-16",
      throughYmd: "2026-12-16",
      text: "Rayo Majadahonda v Osasuna Wednesday 16",
    },
  ];

  it("drops the Sunday 13 item on Monday 14 while keeping Wednesday 16", () => {
    const visible = filterDateBoundItems(osasunaBlock, MON_14_DEC_NOON);
    assert.deepEqual(
      visible.map((row) => row.id),
      ["copa-wed-16"],
    );
    assert.equal(
      visible.some((row) => /Sunday 13|domingo 13/i.test(row.text)),
      false,
    );
  });

  it("hides every Osasuna item from Thursday 17 00:00 Madrid", () => {
    const visible = filterDateBoundItems(osasunaBlock, THU_17_DEC_MIDNIGHT);
    assert.equal(visible.length, 0);
  });
});

describe("DATE_BOUND_CLOCK_SCRIPT", () => {
  it("filters with Europe/Madrid, not the visitor's device zone", () => {
    assert.match(DATE_BOUND_CLOCK_SCRIPT, /Europe\/Madrid/);
    assert.match(DATE_BOUND_CLOCK_SCRIPT, /data-through-ymd/);
  });
});
