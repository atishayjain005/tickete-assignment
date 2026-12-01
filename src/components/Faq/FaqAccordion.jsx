import { useId } from "react";
import PropTypes from "prop-types";

const FaqAccordion = ({
  question,
  children,
  index,
  openIndex,
  setOpenIndex,
}) => {
  const panelId = useId();
  const triggerId = useId();
  const isOpen = index === openIndex;

  const toggleAccordion = () => {
    setOpenIndex(isOpen ? null : index);
  };

  return (
    <div className={`border  text-[#8B8D98] py-6 px-7 rounded-2xl my-5 first:mt-0`}>
      <h3>
        <button type="button" id={triggerId} aria-expanded={isOpen}
          aria-controls={panelId} onClick={toggleAccordion}
          className="w-full text-left flex gap-4 items-start text-base lg:text-lg text-black font-semibold">
          <img src="/assets/others/plusVector.png" alt=""
            className={`shrink-0 size-4 mt-1 ${isOpen ? "rotate-45" : ""}`} />
          {question}
        </button>
      </h3>
      <div id={panelId} role="region" aria-labelledby={triggerId} hidden={!isOpen}>
        {children}
      </div>
    </div>
  );
};

export default FaqAccordion;

FaqAccordion.propTypes = {
  question: PropTypes.string,
  children: PropTypes.node,
  index: PropTypes.number,
  openIndex: PropTypes.number,
  setOpenIndex: PropTypes.func.isRequired,
};
