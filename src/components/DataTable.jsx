import React, { useMemo, useState } from "react";
import { Badge, Button, formatMoney } from "./ui.jsx";

const PAGE_SIZE = 10;

export default function DataTable({ rows, onOpenRow }) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const res = rows.filter((r) => {
      if (!q) return true;
      return (
        r.companyName.toLowerCase().includes(q) ||
        String(r.inn).includes(q) ||
        r.id.toLowerCase().includes(q)
      );
    });
    return res;
  }, [rows, query]);


  React.useEffect(() => {
    setPage(1);
  }, [query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  const pageRows = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  const goPrev = () => setPage((p) => Math.max(1, p - 1));
  const goNext = () => setPage((p) => Math.min(totalPages, p + 1));

  const onCreate = () => alert("Демо: создать заявку");
  const onExport = () => alert("Демо: скачать Excel");

  return (
    <div className="card">
    <div className="cardHeader cardHeader--better">
      <div className="headLeft">
        <div className="titleRow">
          <div className="title">Заявки</div>
          <div className="metaPills">
          <span className="pill">Всего: <b>{rows.length}</b></span>
        </div>
        </div>

        <div className="subtitle">
          Для дополнительных данных нажмите на строку
        </div>
      </div>

      <div className="headRight">
        <div className="searchWrap">
          <span className="searchIcon">⌕</span>
          <input
            className="search search--better"
            placeholder="Поиск: №, наименование, ИНН…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>
    </div>


      <div className="tableWrap">
        <table className="table">
          <thead>
            <tr>
              <th className="stickyCol stickyCol--1" style={{ width: 110 }}>№</th>
              <th style={{ width: 140 }}>Направление</th>
              <th>Наименование</th>
              <th style={{ width: 160 }}>ИНН</th>
              <th style={{ width: 140 }} className="thRight">КФ ВВ</th>
              <th style={{ width: 140 }} className="thRight">КФ ОДО</th>
              <th style={{ width: 140 }} className="thRight">ЧВ</th>
              <th style={{ width: 140 }} className="thRight">ВСТ</th>
            </tr>
          </thead>

          <tbody>
            {pageRows.map((r) => {
              const directionTone =
                r.direction === "ЦСО" ? "danger" : r.direction === "ССП" ? "info" : "success";

              return (
                <tr key={r.id} onClick={() => onOpenRow(r)} className="rowClickable">
                  <td className="mono stickyCol stickyCol--1">{r.id}</td>
                  <td>
                    <Badge tone={directionTone}>{r.direction}</Badge>
                  </td>

                  <td className="truncate">
                    <div className="cellMain">{r.companyName}</div>
                    <div className="cellSub">
                      {r.status ? `Статус: ${r.status}` : "Открыть детали →"}
                      {r.remarksCount ? ` · Замечаний: ${r.remarksCount}` : ""}
                    </div>
                  </td>

                  <td className="mono">{r.inn}</td>
                  <td className="tdRight tabular">{formatMoney(r.kfVV)}</td>
                  <td className="tdRight tabular">{formatMoney(r.kfODO)}</td>
                  <td className="tdRight tabular">{formatMoney(r.chv)}</td>
                  <td className="tdRight tabular">{formatMoney(r.vst)}</td>
                </tr>
              );
            })}

            {pageRows.length === 0 ? (
              <tr>
                <td colSpan={8} className="empty">Ничего не найдено</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      <div className="bottomBar">
        <div className="bottomLeft">
          <Button variant="primary" size="sm" onClick={onCreate}>
            Создать заявку
          </Button>
          <Button variant="secondary" size="sm" onClick={onExport}>
            Скачать Excel
          </Button>
        </div>

        <div className="bottomRight">
          <span className="pageInfo">
            Страница <b>{page}</b> из <b>{totalPages}</b>
          </span>

          <div className="pager">
            <Button variant="secondary" size="sm" onClick={goPrev} disabled={page === 1}>
              ← Назад
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={goNext}
              disabled={page === totalPages}
            >
              Вперёд →
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
