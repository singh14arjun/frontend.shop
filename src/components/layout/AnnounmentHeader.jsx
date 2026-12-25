import { RxLoop } from "react-icons/rx";
import "./announcementHeader.css";

export default function AnnouncementHeader() {
  return (
    <div className="announcement-header bg-primary text-on-primary overflow-hidden py-2 ">
      <div className="announcement-marquee ">
        <div className="announcement-group font-label">
          <span className="announcement-star ">✦</span>

          <span>
            Festive & Winter Edit 2026 — Complimentary shipping across India on
            orders above ₹1,499
          </span>

          <span className="announcement-star">✦</span>

          <span>
            फेस्टिव और विंटर कलेक्शन — ₹1,499 से अधिक की खरीदारी पर पूरे भारत
            में मुफ़्त डिलीवरी
          </span>

          <span className="announcement-star">✦</span>

          <span>Store Hours: 8 AM – 9 PM</span>

          <span className="announcement-star">✦</span>

          <span className="flex items-center gap-2">
            <RxLoop />
            14-Day Easy Exchange
          </span>

          <span className="announcement-star">✦</span>
        </div>

        <div className="announcement-group font-label" aria-hidden="true">
          <span>
            Festive & Winter Edit 2026 — Complimentary shipping across India on
            orders above ₹1,499
          </span>

          <span className="announcement-star">✦</span>

          <span>
            फेस्टिव और विंटर कलेक्शन — ₹1,499 से अधिक की खरीदारी पर पूरे भारत
            में मुफ़्त डिलीवरी
          </span>

          <span className="announcement-star">✦</span>

          <span>Store Hours: 8 AM – 9 PM</span>

          <span className="announcement-star">✦</span>

          <span className="flex items-center gap-2">
            <RxLoop />
            14-Day Easy Exchange
          </span>

          <span className="announcement-star">✦</span>
        </div>
      </div>
    </div>
  );
}
