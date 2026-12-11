"use client";

import { useState, type ReactNode } from "react";

type PaginationProps<T> = {
  items: T[];
  pageSize?: number;
  itemLabel: string;
  emptyMessage: string;
  renderItem: (item: T) => ReactNode;
};

export default function Pagination<T>({
  items,
  pageSize = 5,
  itemLabel,
  emptyMessage,
  renderItem
}: PaginationProps<T>) {
  const [currentPage, setCurrentPage] = useState(1);
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const visibleItems = items.slice(startIndex, startIndex + pageSize);
  const start = total > 0 ? startIndex + 1 : 0;
  const end = Math.min(startIndex + pageSize, total);

  return (
    <>
      <div className="activity-list">
        {visibleItems.length > 0
          ? visibleItems.map((item) => renderItem(item))
          : <div className="empty-state">{emptyMessage}</div>}
      </div>

      {total > 0 ? (
        <div className="pagination dashboard-condition-footer">
          <small>Menampilkan {start}–{end} dari {total} {itemLabel}</small>
          {totalPages > 1 ? (
            <div className="pagination-controls">
              <button
                className="pagination-button"
                type="button"
                aria-label="Halaman sebelumnya"
                title="Sebelumnya"
                disabled={safePage <= 1}
                onClick={() => setCurrentPage(Math.max(1, safePage - 1))}
              >
                <i className="ti ti-chevron-left" aria-hidden="true" />
              </button>
              <button
                className="pagination-button"
                type="button"
                aria-label="Halaman berikutnya"
                title="Berikutnya"
                disabled={safePage >= totalPages}
                onClick={() => setCurrentPage(Math.min(totalPages, safePage + 1))}
              >
                <i className="ti ti-chevron-right" aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
