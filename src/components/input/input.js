import React, { useEffect, useRef, useState } from "react";

import "./input.css";

export default function Input() {
  const opInputRef = useRef();
  const [opInputText, setOpInputText] = useState("");
  const opNames = {
    "Kyivstar": [67, 68, 96, 97, 98],
    "Vodafone": [50, 66, 95, 99],
    "Lifecell": [63, 73, 93],
    "3mob": [91],
    "People.net": [92],
    "intertelecom": [89, 94],
  };

  useEffect(() => {
    opInputRef.current.focus();
  }, []);

  const phoneInputRef = useRef();
  const [phoneInputText, setPhoneInputText] = useState("");

  function handleOperatorInput(event) {
    const rawCode = event.target.value.replace(/\D/g, "");
    if (rawCode.length === 2) {
      phoneInputRef.current.focus();
    }

    setOpInputText(rawCode);
  }

  function handlePhoneInput(event) {
    const rawPhone = event.target.value.replace(/\D/g, "");
    setPhoneInputText(rawPhone);
  }

  
  const opCode = opInputText.length === 2 ? Number(opInputText) : null;
  const opNameText =
    opCode !== null
      ? (Object.entries(opNames).find(([, codes]) =>
          codes.includes(opCode),
        )?.[0] ?? "Unknown")
      : "";

  const isValid = opInputText.length === 2 && phoneInputText.length === 7;

  return (
    <div>
      <span className="operator-name" data-testid="operator-name">
        {opNameText}
      </span>
      <span>+38 0</span>
      <input
        onInput={handleOperatorInput}
        inputMode="numeric"
        maxLength={2}
        ref={opInputRef}
        className="operator-input"
        type="text"
        data-testid="operator-input"
        value={opInputText}
      />
      <span className="check-icon" data-testid="check-icon">
        {" "}
        {isValid ? "✔️" : "-"}{" "}
      </span>
      <input
        onInput={handlePhoneInput}
        inputMode="numeric"
        maxLength={7}
        ref={phoneInputRef}
        className="phone-input"
        type="text"
        data-testid="phone-input"
        value={phoneInputText}
      />
    </div>
  );
}
