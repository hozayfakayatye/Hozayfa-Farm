import { create } from "zustand";
import { LOC_MAP, LocId, resetInput, resetTractor } from "./game";

export type Phase = "start" | "play" | "content";
export type CamMode = "follow" | "iso" | "panorama";

interface State {
  phase: Phase;
  ready: boolean;
  camMode: CamMode;
  nearby: LocId | null;
  discovered: LocId[];
  panel: LocId | null;
  muted: boolean;
  toast: string | null;
  reduced: boolean;
  menuOpen: boolean;

  setReady: () => void;
  start: () => void;
  skip: () => void;
  returnToFarm: () => void;
  setNearby: (id: LocId | null) => void;
  discover: (id: LocId) => void;
  openPanel: (id: LocId) => void;
  closePanel: () => void;
  cycleCam: () => void;
  setCam: (m: CamMode) => void;
  toggleMute: () => void;
  setToast: (t: string | null) => void;
  setReduced: (b: boolean) => void;
  setMenu: (b: boolean) => void;
}

const CAMS: CamMode[] = ["follow", "iso", "panorama"];

export const useStore = create<State>()((set, get) => ({
  phase: "start",
  ready: false,
  camMode: "follow",
  nearby: null,
  discovered: [],
  panel: null,
  muted: true,
  toast: null,
  reduced: false,
  menuOpen: false,

  setReady: () => set({ ready: true }),
  start: () => {
    resetTractor();
    resetInput();
    set({ phase: "play", camMode: "follow", panel: null, menuOpen: false });
  },
  skip: () => {
    resetInput();
    set({ phase: "content", panel: null, menuOpen: false });
  },
  returnToFarm: () => {
    resetInput();
    set({ phase: get().ready ? "play" : "start", panel: null });
  },
  setNearby: (id) => set({ nearby: id }),
  discover: (id) => {
    if (get().discovered.includes(id)) return;
    set({ discovered: [...get().discovered, id], toast: `Discovered: ${LOC_MAP[id].name}` });
  },
  openPanel: (id) => {
    resetInput();
    get().discover(id);
    set({ panel: id, menuOpen: false });
  },
  closePanel: () => set({ panel: null }),
  cycleCam: () => set({ camMode: CAMS[(CAMS.indexOf(get().camMode) + 1) % CAMS.length] }),
  setCam: (m) => set({ camMode: m }),
  toggleMute: () => set({ muted: !get().muted }),
  setToast: (t) => set({ toast: t }),
  setReduced: (b) => set({ reduced: b }),
  setMenu: (b) => set({ menuOpen: b }),
}));
