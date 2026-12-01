import PropTypes from "prop-types";
import { useId } from "react";

export default function InputField({
  type = "text", className = "", placeholder, name, id, colSpan = "", icon,
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  return (
    <div className={`min-w-0 ${colSpan}`}>
      <label htmlFor={inputId} className="block mb-2 text-sm text-[#60646C]">
        {placeholder}
      </label>
      <div className="relative">
        {icon && <span aria-hidden="true" className="absolute right-4 top-4 pointer-events-none">{icon}</span>}
        <input
          type={type}
          className={`${className} border w-full rounded-2xl p-4 ${icon ? "pr-16" : ""}`}
          name={name}
          id={inputId}
          autoComplete="off"
        />
      </div>
    </div>
  );
}
InputField.propTypes = {
  type: PropTypes.string, className: PropTypes.string,
  placeholder: PropTypes.string.isRequired, name: PropTypes.string,
  id: PropTypes.string, colSpan: PropTypes.string, icon: PropTypes.node,
};
