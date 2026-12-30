import { afterEach, expect, test } from "vitest";
import { getLocale, LOCALES, setLocale, t } from "./i18n";

afterEach(() => setLocale("en"));

test("locales are discovered from the folder", () => {
  expect(LOCALES.map((l) => l.code)).toEqual(expect.arrayContaining(["en", "de", "zh-CN"]));
  expect(LOCALES[0].code).toBe("en");
  expect(LOCALES.find((l) => l.code === "de")?.name).toBe("Deutsch");
  const zh = LOCALES.find((l) => l.code === "zh-CN");
  expect(zh?.name).toBe("简体中文");
  expect(zh?.english).toBe("Chinese (Simplified)");
});

test("interpolation and plurals", () => {
  expect(t("queue.summary", { count: 1, duration: "1:00", size: "1 MB" })).toBe("1 file · 1:00 · 1 MB");
  expect(t("queue.summary", { count: 3, duration: "1:00", size: "1 MB" })).toBe("3 files · 1:00 · 1 MB");
  setLocale("de");
  expect(t("queue.summary", { count: 3, duration: "1:00", size: "1 MB" })).toBe("3 Dateien · 1:00 · 1 MB");
});

test("unknown keys fall back to the key, unknown languages to English", () => {
  expect(t("does.not.exist")).toBe("does.not.exist");
  setLocale("xx");
  expect(t("queue.title")).toBe("Queue");
});

test("Simplified Chinese is selectable and formats interpolated plurals", () => {
  setLocale("zh-CN");
  expect(getLocale()).toBe("zh-CN");
  expect(t("queue.title")).toBe("队列");
  expect(t("queue.summary", { count: 1, duration: "1:00", size: "1 MB" })).toBe("1 个文件 · 1:00 · 1 MB");
  expect(t("queue.summary", { count: 3, duration: "1:00", size: "1 MB" })).toBe("3 个文件 · 1:00 · 1 MB");
  expect(t("profiles.applied", { count: 3, name: "我的预设" })).toBe("已将“我的预设”应用到 3 个文件");
});
