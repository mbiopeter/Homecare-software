import { useEffect, useRef } from "react";

export function getUse24HourSetting() {
    const settings = JSON.parse(localStorage.getItem("calendar_settings")) || {};
    return settings.use24Hour === true;
}

/** Format a time string (e.g., "18:00" or "6:00 PM") based on the setting  */
export function formatTimeString(timeStr) {
    if (!timeStr) return "";

    const use24Hour = getUse24HourSetting();

    const today = new Date();
    const date = new Date(`${today.toDateString()} ${timeStr}`);

    if (isNaN(date)) {
        console.warn("Invalid time string:", timeStr);
        return timeStr;
    }

    const options = {
        hour: "numeric",
        minute: "2-digit",
        hour12: !use24Hour,
    };

    return new Intl.DateTimeFormat(undefined, options).format(date);
}

export function applyTimeInputFormat(inputEl) {
    if (!inputEl) return;
    const use24Hour = getUse24HourSetting();
    inputEl.setAttribute("lang", use24Hour ? "en-GB" : "en-US");
}

export function useTimeInputFormat() {
    const ref = useRef(null);

    useEffect(() => {
        if (ref.current) {
            applyTimeInputFormat(ref.current);
        }
    }, []);

    return ref;
}
