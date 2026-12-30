import { drawer } from "./drawer";
import { projectsIndex } from "./projectsIndex";

// Index data joined with the drawer copy.
export const previews = projectsIndex.map((p) => ({ ...p, ...drawer[p.num] }));
export const preview = (num) => previews.find((p) => p.num === num);
export const total = previews.length;
