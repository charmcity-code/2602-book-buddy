/* this will be used for Lincolns affirmations! I went down a lot of rabbit holes deciding what to do but I didnt wanna get too nuts so this is where I landed. I thought people would think it is cute
 */

import { createContext, useContext, useState } from "react";

const LincolnContext = createContext();

export function LincolnProvider({ children }) {
  const affirmations = [
    "Lincoln says: you showed up. That's everything. 🐕",
    "Lincoln knows: no one who kept going ever truly failed. 🐕",
    "Lincoln watched you build this from nothing. He's proud. 🐕",
    "Lincoln has never doubted you. Not once. 🐕",
    "Lincoln says the treats are waiting at the finish line. 🐕",
    "Lincoln would fetch the moon for you if he could. 🐕",
    "Lincoln knows: nothing is impossible. Nothing. 🐕",
    "Lincoln believes in you. Unconditionally. 🐕",
  ];

  const [message, setMessage] = useState("");
  const [showBubble, setShowBubble] = useState(false);

  /* Grab a random affirmation and set the message state to that string
  and also show the bubble that will hold the text */
  const cheer = () => {
    const random = Math.floor(Math.random() * affirmations.length);
    setMessage(affirmations[random]);
    setShowBubble(true);
  };

  const value = { message, showBubble, cheer };
  return (
    <LincolnContext.Provider value={value}>{children}</LincolnContext.Provider>
  );
}

export function useLincoln() {
  const context = useContext(LincolnContext);
  if (!context) throw Error("useLincoln must be used within LincolnProvider");
  return context;
}
