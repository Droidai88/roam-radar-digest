import { createContext, useContext } from "react";
import type { User } from "@supabase/supabase-js";

export type WorkspaceAuthState = {
  ready: boolean;
  user: User | null;
};

export const WorkspaceAuthContext = createContext<WorkspaceAuthState>({
  ready: false,
  user: null,
});

export function useWorkspaceAuth() {
  return useContext(WorkspaceAuthContext);
}