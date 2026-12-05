
import * as XLSX from "xlsx-js-style";
import estimates from "./estimate.json";

export default function XCELComponents() {

  const exportExcel = () => {

    const wb = XLSX.utils.book_new();
    const rows = [];
    const merges = [];

    const cellBorder = {
      top: { style: "thin", color: { rgb: "737373" } },
      bottom: { style: "thin", color: { rgb: "737373" } },
      left: { style: "thin", color: { rgb: "737373" } },
      right: { style: "thin", color: { rgb: "737373" } },
    };

    const totalRows = [];

    // Інформація про виконавця
    const executorInfo = [
      ["Виконавець:", "Вітaлій Піддубчак"],
      ["Телефон:", "+38 (097) 543-29-99"],
      ["E-mail:", "vitaliyfront@gmail.com"],
    ];

    executorInfo.forEach(([title, value]) => {
      const currentRow = rows.length;

      rows.push([
        {
          v: title,
          t: "s",
          s: {
            font: { bold: true },
            alignment: { horizontal: "left", vertical: "center" },
          },
        },
        {
          v: value,
          t: "s",
          s: {
            alignment: { horizontal: "left", vertical: "center" },
          },
        },
      ]);

      merges.push({
        s: { r: currentRow, c: 1 },
        e: { r: currentRow, c: 5 },
      });
    });

    // Порожній рядок
    rows.push([]);

    // Заголовок кошторису
    const articleRow = rows.length;

    rows.push([
      {
        v: "КОШТОРИС",
        t: "s",
        s: {
          font: { bold: true, sz: 18 },
          alignment: {
            horizontal: "center",
            vertical: "center",
          },
        },
      },
    ]);

    merges.push({
      s: { r: articleRow, c: 0 },
      e: { r: articleRow, c: 5 },
    });

    // Порожній рядок
    rows.push([]);

    // Адреса об'єкта
    const addressRow = rows.length;

    rows.push([
      {
        v: "Адреса об'єкту:",
        t: "s",
        s: {
          font: { bold: true },
          alignment: { horizontal: "right", vertical: "center" },
        },
      },
      {
        v: "вул. Шевченка, 32",
        t: "s",
        s: {
          alignment: { horizontal: "left", vertical: "center" },
        },
      },
    ]);

    merges.push({
      s: { r: addressRow, c: 1 },
      e: { r: addressRow, c: 5 },
    });

    // Відступ перед таблицями
    rows.push([]);
    rows.push([]);

    // Таблиці кімнат
    estimates.forEach((room) => {

      const roomTitleRow = rows.length;

      rows.push([
        {
          v: room.title,
          t: "s",
          s: {
            font: { bold: true, sz: 14 },
            alignment: {
              horizontal: "center",
              vertical: "center",
            },
          },
        },
      ]);

      merges.push({
        s: { r: roomTitleRow, c: 0 },
        e: { r: roomTitleRow, c: 5 },
      });

      rows.push([]);

      // Заголовки таблиці
      rows.push([
        "№",
        "Назва роботи",
        "Одиниця",
        "Кількість",
        "Ціна",
        "Сума",
      ].map((title) => ({
        v: title,
        t: "s",
        s: {
          font: { bold: true },
          fill: { fgColor: { rgb: "E9E9E9" } },
          alignment: {
            horizontal: "center",
            vertical: "center",
          },
          border: cellBorder,
        },
      })));

      // Позиції кімнати
      room.positions.forEach((position, index) => {

        const values = [
          index + 1,
          position.title,
          position.unit,
          position.number,
          position.price,
          Number(position.result.toFixed(2)),
        ];

        rows.push(
          values.map((value, columnIndex) => ({
            v: value,
            t: typeof value === "number" ? "n" : "s",
            s: {
              alignment: {
                horizontal: columnIndex === 1 ? "left" : "center",
                vertical: "center",
                wrapText: true,
              },
              border: cellBorder,
            },
          }))
        );

      });

      const totalRow = rows.length;
      totalRows.push(totalRow);

      // Підсумок кімнати
      rows.push([
        {
          v: `Разом: ${room.total}`,
          t: "s",
          s: {
            font: { bold: true, sz: 12 },
            alignment: {
              horizontal: "right",
              vertical: "center",
            },
            border: cellBorder,
          },
        },
        "",
        "",
        "",
        "",
        "",
      ]);

      merges.push({
        s: { r: totalRow, c: 0 },
        e: { r: totalRow, c: 5 },
      });

      rows.push([]);

    });

    // Порожній рядок перед загальними підсумками
    rows.push([]);

    // Загальні підсумки
    const summary = [
      ["Загальна сума:", 58525],
      ["Знижка:", 789],
      ["Аванс:", 67890],
      ["Витрачено на матеріали:", 5678],
      ["До сплати:", 12000],
    ];

    summary.forEach(([title, value], index) => {

      const currentRow = rows.length;
      const isLastRow = index === summary.length - 1;

      rows.push([
        {
          v: title,
          t: "s",
          s: {
            font: { bold: isLastRow, sz: 12 },
            alignment: {
              horizontal: "left",
              vertical: "center",
            },
          },
        },
        "",
        "",
        "",
        "",
        {
          v: value,
          t: "n",
          s: {
            font: { bold: isLastRow, sz: 12 },
            alignment: {
              horizontal: "right",
              vertical: "center",
            },
            numFmt: "#,##0.00",
          },
        },
      ]);

      merges.push({
        s: { r: currentRow, c: 0 },
        e: { r: currentRow, c: 4 },
      });

      // Порожній рядок між показниками
      rows.push([]);

    });

    // Створюємо аркуш
    const ws = XLSX.utils.aoa_to_sheet(rows);

    ws["!merges"] = merges;

    // Рамки для підсумків кімнат
    totalRows.forEach((rowIndex) => {

      for (let col = 0; col < 6; col++) {

        const cellAddress = XLSX.utils.encode_cell({
          r: rowIndex,
          c: col,
        });

        if (!ws[cellAddress]) {
          ws[cellAddress] = {
            t: "s",
            v: "",
          };
        }

        ws[cellAddress].s = {
          ...ws[cellAddress].s,
          border: cellBorder,
        };

      }

    });

    // Ширина колонок
    ws["!cols"] = [
      { wch: 25 },
      { wch: 65 },
      { wch: 12 },
      { wch: 15 },
      { wch: 15 },
      { wch: 18 },
    ];

    XLSX.utils.book_append_sheet(wb, ws, "Кошторис");

    XLSX.writeFile(wb, "Кошторис.xlsx");

  };

  return (
    <button onClick={exportExcel}>
      Експортувати Excel
    </button>
  );

}
