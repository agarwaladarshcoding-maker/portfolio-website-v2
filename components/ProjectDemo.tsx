import React from "react";
import { Demo } from "../typings";
import CallDemo from "./CallDemo";
import ClaimsDemo from "./ClaimsDemo";
import GateDemo from "./GateDemo";
import InkDemo from "./InkDemo";
import MatchDemo from "./MatchDemo";
import PauseDemo from "./PauseDemo";
import PoolDemo from "./PoolDemo";

const demos: Record<Demo, React.ComponentType> = {
  gate: GateDemo,
  call: CallDemo,
  match: MatchDemo,
  pool: PoolDemo,
  pause: PauseDemo,
  claims: ClaimsDemo,
  ink: InkDemo,
};

export default function ProjectDemo({ demo }: { demo: Demo }) {
  const Component = demos[demo];
  return <Component />;
}
