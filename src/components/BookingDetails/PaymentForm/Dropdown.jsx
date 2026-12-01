import { useId } from "react";
import PropTypes from "prop-types";
import Select from "react-select";

export default function Dropdown({
  options,
  placeholder,
  icon,
  colSpan,
  isMulti,
}) {
  const inputId = useId();
  return (
    <div className={`min-w-0 ${colSpan || ""}`}>
      <label htmlFor={inputId} className="block mb-2 text-sm text-[#60646C]">{placeholder}</label>
      <div className="flex items-center border p-2 rounded-2xl">
      {icon}
      <Select
        inputId={inputId}
        instanceId={inputId}
        placeholder="Choose an option"
        isMulti={isMulti ? isMulti : false}
        className="w-full"
        components={{ IndicatorSeparator: () => null }}
        styles={{
          control: (baseStyles) => ({
            ...baseStyles,
            border: 0,
            boxShadow: "none",
            width: "100%",
          }),
        }}
        options={options}
      />
      </div>
    </div>
  );
}

Dropdown.propTypes = {
  options: PropTypes.array.isRequired,
  placeholder: PropTypes.string,
  icon: PropTypes.node,
  colSpan: PropTypes.string,
  isMulti: PropTypes.bool,
};
