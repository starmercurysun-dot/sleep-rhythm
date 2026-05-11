import { useCallback, useEffect, useState } from "react";

export const PROFILE_KEY = "life-tracker-profile-v1";

export type Profile = {
  displayName: string;
  email: string;
};

const defaultProfile: Profile = {
  displayName: "Star Harry",
  email: "john.doe@example.com",
};

function load(): Profile {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return defaultProfile;
    const p = JSON.parse(raw) as Profile;
    if (p && typeof p.displayName === "string" && typeof p.email === "string") return p;
  } catch {
    /* ignore */
  }
  return defaultProfile;
}

function save(p: Profile) {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
  } catch {
    /* ignore */
  }
}

export function useProfile() {
  const [profile, setProfileState] = useState<Profile>(() => load());

  useEffect(() => {
    save(profile);
  }, [profile]);

  const setProfile = useCallback((next: Partial<Profile>) => {
    setProfileState((prev) => ({ ...prev, ...next }));
  }, []);

  return { profile, setProfile };
}
