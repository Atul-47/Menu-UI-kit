import React, { useState, useMemo, useEffect } from 'react';
import BackToHubButton from '../../components/BackToHubButton.jsx';
import RetroClock from './RetroClock.jsx';
import menuData from '../../data/chalkboard-menu.json';
import './chalkboard.css';

export default function ChalkboardMenu() {
  const [selectedHour, setSelectedHour] = useState(() => new Date().getHours());
  const [isLive, setIsLive] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const { operatingHours, slots, itemsPerPage = 4, currency } = menuData;

  // Keep synced with system clock if user hasn't manually overridden it
  useEffect(() => {
    if (!isLive) return;
    const timer = setInterval(() => {
      setSelectedHour(new Date().getHours());
    }, 30000);
    return () => clearInterval(timer);
  }, [isLive]);

  const handleManualHourChange = (updater) => {
    setIsLive(false);
    setSelectedHour(updater);
  };

  const handleResetLive = () => {
    setIsLive(true);
    setSelectedHour(new Date().getHours());
  };

  // Determine open/closed status and active menu items
  const { isClosed, activeSlot, displayItems } = useMemo(() => {
    const closed =
      selectedHour < operatingHours.open || selectedHour >= operatingHours.close;

    if (closed) {
      // Combine regular menu items from all slots with their availability badges
      const combined = slots.flatMap((slot) =>
        slot.items.map((item) => ({
          ...item,
          slotBadge: slot.badge,
        }))
      );
      return { isClosed: true, activeSlot: null, displayItems: combined };
    }

    const matchedSlot =
      slots.find(
        (s) => selectedHour >= s.startHour && selectedHour < s.endHour
      ) || slots[0];

    return {
      isClosed: false,
      activeSlot: matchedSlot,
      displayItems: matchedSlot.items,
    };
  }, [selectedHour, operatingHours, slots]);

  // Reset pagination whenever the active slot or open/closed state changes
  useEffect(() => {
    setCurrentPage(1);
  }, [isClosed, activeSlot?.id]);

  const totalPages = Math.max(1, Math.ceil(displayItems.length / itemsPerPage));
  const paginatedItems = displayItems.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const formatHourLabel = (hr) => `${String(hr).padStart(2, '0')}:00`;

  return (
    <div className="cafe-scene">
      {/* Warm Cafe Ambient Layers */}
      <div className="cafe-brick-wall" />
      <div className="cafe-ambient-glow" />

      {/* Top Navigation */}
      <div className="chalkboard-top-bar">
        <BackToHubButton />
      </div>

      {/* Main Wall-Mounted Chalkboard */}
      <main className="chalkboard-stage">
        <div className="wood-frame">
          {/* Hanging Wooden CLOSED Sign on Top-Left Frame */}
          {isClosed && (
            <div className="hanging-closed-sign" aria-label="Cafe Closed">
              <div className="sign-cord" />
              <div className="sign-board">CLOSED</div>
            </div>
          )}

          {/* Slate Surface */}
          <div className="slate-surface">
            {/* Header */}
            <header className="chalk-header">
              {isClosed ? (
                <>
                  <h1 className="chalk-title chalk-closed-heading">
                    Closed &bull; Opens at {operatingHours.open}:00
                  </h1>
                  <p className="chalk-subtitle">
                    Regular Menu Preview ({formatHourLabel(operatingHours.open)} &ndash;{' '}
                    {formatHourLabel(operatingHours.close)})
                  </p>
                </>
              ) : (
                <>
                  <div className="chalk-slot-pill">
                    {formatHourLabel(activeSlot.startHour)} &ndash;{' '}
                    {formatHourLabel(activeSlot.endHour)}
                  </div>
                  <h1 className="chalk-title">{activeSlot.title}</h1>
                  <p className="chalk-subtitle">{activeSlot.subtitle}</p>
                </>
              )}
            </header>

            <div className="chalk-divider" />

            {/* Menu Items List */}
            <ul className="chalk-menu-list">
              {paginatedItems.map((item) => (
                <li key={item.id} className="chalk-menu-row">
                  <div className="chalk-item-info">
                    <span className="chalk-bullet">&bull;</span>
                    <div>
                      <div className="chalk-item-name">{item.name}</div>
                      {item.note && (
                        <div className="chalk-item-note">{item.note}</div>
                      )}
                    </div>
                  </div>

                  <div className="chalk-item-right">
                    {isClosed && item.slotBadge && (
                      <span className="chalk-time-badge">[{item.slotBadge}]</span>
                    )}
                    <span className="chalk-item-price">
                      {currency}
                      {item.price}
                    </span>
                  </div>
                </li>
              ))}
            </ul>

            {/* Pagination Footer */}
            <footer className="chalk-footer">
              <button
                type="button"
                className="chalk-page-btn"
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              >
                &lt; Prev
              </button>

              <span className="chalk-page-indicator">
                Page {currentPage} / {totalPages}
              </span>

              <button
                type="button"
                className="chalk-page-btn"
                disabled={currentPage >= totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              >
                Next &gt;
              </button>
            </footer>
          </div>

          {/* Bottom Wood Chalk Ledge + Chalk Sticks */}
          <div className="chalk-ledge">
            <span className="chalk-stick white" />
            <span className="chalk-stick blue" />
          </div>
        </div>
      </main>

      {/* Wooden Counter & Retro Clock */}
      <div className="wooden-counter">
        <div className="counter-edge" />
        <RetroClock
          hour={selectedHour}
          onChangeHour={handleManualHourChange}
          isLive={isLive}
          onResetLive={handleResetLive}
        />
      </div>
    </div>
  );
}
