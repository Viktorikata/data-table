import React, { useEffect, useState } from "react";
import { Button, formatMoney } from "./ui.jsx";

export default function Drawer({ open, onClose, row, onRequestReport }) {
  const [requesting, setRequesting] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open || !row) return null;

  const handleRequestReport = async () => {
    setRequesting(true);
    await onRequestReport(row.id); // обновит reportRequestedAt в App.jsx
    setRequesting(false);
  };

  return (
    <div className="drawerOverlay" role="dialog" aria-modal="true">
      <div className="drawerBackdrop" onClick={onClose} />
      <div className="drawer">
        <div className="drawerHeader">
          <div className="drawerTitle">
            <div className="drawerId">{row.id}</div>
            <div className="drawerClient">{row.companyName}</div>
            <div className="drawerMeta">
              <span className="muted">ИНН: {row.inn}</span>
              <span className="dot">•</span>
              <span className="muted">Направление: {row.direction}</span>
            </div>
          </div>

          <button className="drawerClose" onClick={onClose} aria-label="Закрыть">
            ✕
          </button>
        </div>

        <div className="drawerBody">
          <div className="kvGrid">
            <div className="kv">
              <div className="kvLabel">Ответственный</div>
              <div className="kvValue">{row.responsible || "—"}</div>
            </div>

            <div className="kv">
              <div className="kvLabel">Статус заявки</div>
              <div className="kvValue">{row.status || "—"}</div>
            </div>

            <div className="kv">
              <div className="kvLabel">Тип объекта</div>
              <div className="kvValue">{row.objectType || "—"}</div>
            </div>

            <div className="kv">
              <div className="kvLabel">Дата регистрации</div>
              <div className="kvValue">{row.registeredAt || "—"}</div>
            </div>

            <div className="kv">
              <div className="kvLabel">Запрос отчётов</div>
              <div className="kvValue">
                {row.reportRequestedAt ? (
                  <span>{row.reportRequestedAt}</span>
                ) : (
                  <Button
                    variant="secondary"
                    size="sm"
                    loading={requesting}
                    onClick={handleRequestReport}
                  >
                    Запросить
                  </Button>
                )}
              </div>
            </div>

            <div className="kv">
              <div className="kvLabel">Счёт выставлен</div>
              <div className="kvValue">{row.invoiceIssuedAt || "—"}</div>
            </div>

            <div className="kv">
              <div className="kvLabel">Скачать счета</div>
              <div className="kvValue">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={!row.hasInvoiceFiles}
                  onClick={() => alert("Демо: скачивание счетов")}
                >
                  Скачать
                </Button>
                {!row.hasInvoiceFiles ? <div className="hint">Файлов счетов нет</div> : null}
              </div>
            </div>

            <div className="kv">
              <div className="kvLabel">Замечания</div>
              <div className="kvValue">
                {typeof row.remarksCount === "number" ? row.remarksCount : "—"}
              </div>
            </div>

            <div className="kv">
              <div className="kvLabel">Скачать замечания</div>
              <div className="kvValue">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={!row.hasRemarksFile || (row.remarksCount ?? 0) === 0}
                  onClick={() => alert("Демо: скачивание замечаний")}
                >
                  Скачать
                </Button>
                {!row.hasRemarksFile || (row.remarksCount ?? 0) === 0 ? (
                  <div className="hint">Файла замечаний нет</div>
                ) : null}
              </div>
            </div>
          </div>

          <div className="section">
            <div className="sectionTitle">Финансы</div>
            <div className="moneyGrid">
              <div className="moneyItem">
                <div className="kvLabel">КФ ВВ</div>
                <div className="moneyValue">{formatMoney(row.kfVV)}</div>
              </div>
              <div className="moneyItem">
                <div className="kvLabel">КФ ОДО</div>
                <div className="moneyValue">{formatMoney(row.kfODO)}</div>
              </div>
              <div className="moneyItem">
                <div className="kvLabel">ЧВ</div>
                <div className="moneyValue">{formatMoney(row.chv)}</div>
              </div>
              <div className="moneyItem">
                <div className="kvLabel">ВСТ</div>
                <div className="moneyValue">{formatMoney(row.vst)}</div>
              </div>
            </div>
          </div>

          <div className="section">
            <div className="sectionTitle">Примечание</div>
            <div className="notesBox">{row.notes || "—"}</div>
          </div>

          <div className="section">
            <div className="actionsRow">
              <Button variant="ghost" onClick={onClose}>
                Закрыть
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
