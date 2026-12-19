"use client";

import { useState } from "react";
import { factFamilies } from "../lib/research";

export function FactFamilyExplorer() {
  const [selected, setSelected] = useState(0);
  const family = factFamilies[selected];
  return <section className="family-explorer" aria-labelledby="family-title">
    <div className="family-copy"><p className="eyebrow">Explore the experimental variable</p><h2 id="family-title">Which fact<br/>is missing?</h2><p>Choose a fact family to see the kind of reasoning relation the protocol withholds. These are experimental categories, not accuracy labels.</p></div>
    <div className="family-console">
      <div className="family-tabs" role="tablist" aria-label="Fact families">
        {factFamilies.map((item, index) => <button key={item.code} role="tab" aria-selected={selected === index} className={selected === index ? `active ${item.color}` : ""} onClick={() => setSelected(index)}><span>{item.code}</span>{item.name}</button>)}
      </div>
      <div className={`family-detail ${family.color}`} role="tabpanel">
        <span className="detail-index">FACT FAMILY / {String(selected + 1).padStart(2, "0")}</span>
        <h3>{family.name}</h3>
        <p>{family.description}</p>
        <div className="detail-rule" />
        <small>In the controlled setting, this required relation is deliberately absent from the evidence supplied to the model.</small>
      </div>
    </div>
  </section>;
}
