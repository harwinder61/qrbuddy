
const tickerItems = [
  "HELPDESK MANAGEMENT",
  "REAL-TIME LOGS",
  "GATE CHECK-IN",
  "GUEST PASS",
  "ATTENDANT PASS",
  "OPD PASS",
  "QR SCANNING",
  "WHATSAPP DELIVERY",
  "OVERSTAY ALERTS",
  "ASSET MANAGEMENT",
  "AUDIT & COMPLIANCE",
  "SOP MANAGEMENT",
];

export default function OperationalTicker() {
  return (
    <div className="qrb-ticker relative w-full overflow-hidden border-y border-[#e5e2ef] bg-[#f5f6fa] py-5 md:py-6">
      <div className="qrb-ticker-track flex w-max items-center">
        {[0, 1].map((group) => (
          <div
            key={group}
            className="flex shrink-0 items-center"
            aria-hidden={group === 1}
          >
            {tickerItems.map((item, index) => (
              <div
                key={`${group}-${item}`}
                className="flex shrink-0 items-center gap-8 px-7 md:gap-10 md:px-9"
              >
                <span className="whitespace-nowrap text-[10px] font-extrabold uppercase tracking-[0.19em] text-[#3b4c6a] md:text-[11px]">
                  {item}
                </span>

                <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-[#155dfc] shadow-[0_0_8px_rgba(118,82,255,0.3)]" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
