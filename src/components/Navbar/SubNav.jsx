import PropTypes from "prop-types";
import { useEffect, useState } from "react";

export default function SubNav({ mins }) {
  const duration = Number.isFinite(mins) ? Math.max(0, mins * 60_000) : 0;
  const [remaining, setRemaining] = useState(() => Math.ceil(duration / 1000));

  useEffect(() => {
    const deadline = Date.now() + duration;
    const update = () => {
      const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(seconds);
      return seconds;
    };
    update();
    const interval = setInterval(() => {
      if (update() === 0) clearInterval(interval);
    }, 1000);
    return () => clearInterval(interval);
  }, [duration]);

  return (
    <p className="bg-black text-center text-white text-sm p-3">
      {remaining > 0
        ? <>Demo countdown: <span role="timer" aria-label="Demo time remaining">{Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, "0")}</span> · No tickets are reserved.</>
        : <span role="status">Demo countdown ended. No tickets were reserved.</span>}
    </p>
  );
}
SubNav.propTypes = { mins: PropTypes.number.isRequired };
