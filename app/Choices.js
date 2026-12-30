"use client";

import { createContext, useContext, useState } from "react";

// What the person has entered so far, shared by every screen. It lives only in
// memory, so the address is never saved or put in the page link.
const ChoicesContext = createContext(null);

const start = {
  text: "",
  place: null,
  options: ["Jobs", "Childcare", "Bakeries"],
  picked: ["Jobs", "Childcare"],
  range: "drive20",
  role: "",
  age: "any",
  jobId: 1,
  list: "Bakeries",
  addFrom: "/",
};

export function ChoicesProvider({ children, initial }) {
  const [choices, setChoices] = useState({ ...start, ...initial });
  const update = (changes) => setChoices((current) => ({ ...current, ...changes }));

  const toggle = (name) =>
    setChoices((current) => {
      const on = current.picked.includes(name);
      return {
        ...current,
        options: current.options.includes(name) ? current.options : [...current.options, name],
        picked: on ? current.picked.filter((n) => n !== name) : [...current.picked, name],
      };
    });

  return (
    <ChoicesContext.Provider value={{ ...choices, update, toggle }}>
      {children}
    </ChoicesContext.Provider>
  );
}

export const useChoices = () => useContext(ChoicesContext);
