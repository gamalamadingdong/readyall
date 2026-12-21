'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { createClient } from '@supabase/supabase-js';

import {
  isThemePreference, SYSTEM_DARK_QUERY, THEME_STORAGE_KEY, type ThemePreference,
} from '@/lib/theme';

type ProfileRow = {
  preferences?: Record<string, unknown> | null;
};

function getStoredTheme(): ThemePreference | null {
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isThemePreference(value) ? value : null;
  } catch {
    return null;
  }
}

function storeTheme(preference: ThemePreference) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, preference);
  } catch {
    // The selection remains usable when storage is unavailable.
  }
}

function applyTheme(preference: ThemePreference) {
  const dark = preference === 'dark' ||
    (preference === 'system' && window.matchMedia(SYSTEM_DARK_QUERY).matches);
  const root = document.documentElement;
  root.classList.toggle('dark', dark);
  root.style.colorScheme = dark ? 'dark' : 'light';
}

const getSupabaseClient = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return null;
  return createClient(url, key);
};

export function ThemeToggle() {
  const [themePreference, setThemePreference] = useState<ThemePreference>('light');
  const selectedOnThisPage = useRef(false);
  const supabase = useMemo(() => getSupabaseClient(), []);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (active && !selectedOnThisPage.current) setThemePreference(getStoredTheme() ?? 'light');
    });

    const reconcileProfileTheme = async () => {
      if (!supabase) return;
      const { data: authData } = await supabase.auth.getUser();
      const userId = authData.user?.id;
      if (!userId) return;

      const { data: profile } = await supabase
        .from('user_profiles')
        .select('preferences')
        .eq('user_id', userId)
        .maybeSingle();
      const preference = (profile as ProfileRow | null)?.preferences?.theme;
      if (active && !selectedOnThisPage.current && isThemePreference(preference)) {
        applyTheme(preference);
        storeTheme(preference);
        setThemePreference(preference);
      }
    };

    void reconcileProfileTheme();
    return () => {
      active = false;
    };
  }, [supabase]);

  useEffect(() => {
    if (themePreference !== 'system') return;
    const query = window.matchMedia(SYSTEM_DARK_QUERY);
    const update = () => applyTheme('system');
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, [themePreference]);

  const handleChange = async (nextTheme: ThemePreference) => {
    selectedOnThisPage.current = true;
    setThemePreference(nextTheme);
    applyTheme(nextTheme);
    storeTheme(nextTheme);

    if (!supabase) return;

    const { data: authData } = await supabase.auth.getUser();
    const userId = authData.user?.id;
    if (!userId) return;

    const { data: profileData } = await supabase
      .from('user_profiles')
      .select('preferences')
      .eq('user_id', userId)
      .maybeSingle();

    const existingPreferences =
      profileData && typeof profileData === 'object' && 'preferences' in profileData
        ? ((profileData as { preferences?: Record<string, unknown> | null }).preferences ?? {})
        : {};

    const nextPreferences = {
      ...existingPreferences,
      theme: nextTheme,
    };

    const { error: upsertError } = await supabase
      .from('user_profiles')
      .upsert(
        {
          user_id: userId,
          email: authData.user?.email ?? '',
          preferences: nextPreferences,
        },
        { onConflict: 'user_id' }
      );

    if (upsertError) {
      console.error('[ThemeToggle] Failed to persist theme preference:', upsertError);
    }
  };

  return (
    <label className="inline-flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-300">
      <span className="sr-only sm:not-sr-only">Theme</span>
      <select
        aria-label="Theme preference"
        className="rounded-md border border-neutral-300 bg-white px-1 py-1 min-[360px]:px-2 min-h-11 sm:min-h-9 text-xs text-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100"
        value={themePreference}
        onChange={(event) => {
          const value = event.target.value;
          if (isThemePreference(value)) {
            void handleChange(value);
          }
        }}
      >
        <option value="light">Light</option>
        <option value="dark">Dark</option>
        <option value="system">System</option>
      </select>
    </label>
  );
}
