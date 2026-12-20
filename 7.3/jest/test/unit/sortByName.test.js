const sorting = require("../../app");

describe("sortByName", () => {
  test("сортирует строки по возрастанию без учёта регистра", () => {
    expect(
      sorting.sortByName(["Гарри Поттер", "Властелин Колец", "Волшебник изумрудного города"])
    ).toEqual([
      "Властелин Колец",
      "Волшебник изумрудного города",
      "Гарри Поттер"
    ]);
  });

  test("возвращает тот же массив после сортировки", () => {
    const books = ["c", "a", "b"];
    const result = sorting.sortByName(books);

    expect(result).toBe(books);
    expect(result).toEqual(["a", "b", "c"]);
  });

  test("возвращает 0 для одинаковых строк без учёта регистра", () => {
    const books = ["Book", "book"];
    expect(sorting.sortByName(books)).toEqual(["Book", "book"]);
  });

  test("корректно обрабатывает пустой массив", () => {
    const books = [];
    expect(sorting.sortByName(books)).toBe(books);
    expect(sorting.sortByName(books)).toEqual([]);
  });

  test("корректно обрабатывает массив из одного элемента", () => {
    expect(sorting.sortByName(["Одна книга"])).toEqual(["Одна книга"]);
  });
});
