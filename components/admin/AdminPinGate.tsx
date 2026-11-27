'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Delete, Eye, EyeOff, Lock, ShieldCheck } from 'lucide-react';

const SESSION_KEY = 'chispa-admin-unlocked';
const LOCAL_PIN_HASH_KEY = 'chispa-admin-pin-hash';
// SHA-256 of default numeric passcode "123456"
const DEFAULT_PIN_HASH =
  '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92';

export async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function isAdminUnlocked(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export function lockAdminSession() {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {}
}

export async function verifyAdminPin(pin: string): Promise<{ ok: boolean; error?: string }> {
  const clean = pin.replace(/\D/g, '');
  if (clean.length < 4 || clean.length > 8) {
    return { ok: false, error: 'Enter a 4 to 8 digit number passcode.' };
  }

  try {
    const res = await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'verify', pin: clean }),
    });
    if (res.ok) {
      const json = await res.json();
      if (json.ok) {
        try {
          sessionStorage.setItem(SESSION_KEY, '1');
        } catch {}
        return { ok: true };
      }
      return { ok: false, error: json.error || 'Incorrect number passcode.' };
    }
    if (res.status === 401 || res.status === 403) {
      return { ok: false, error: 'Incorrect number passcode.' };
    }
  } catch {
    // Fallback below when /api/auth is unavailable on local static serve
  }

  const candidateHash = await sha256Hex(clean);
  const storedHash =
    (typeof window !== 'undefined' && localStorage.getItem(LOCAL_PIN_HASH_KEY)) ||
    DEFAULT_PIN_HASH;

  if (candidateHash === storedHash) {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {}
    return { ok: true };
  }
  return { ok: false, error: 'Incorrect number passcode.' };
}

export async function changeAdminPin(
  currentPin: string,
  newPin: string
): Promise<{ ok: boolean; error?: string }> {
  const curClean = currentPin.replace(/\D/g, '');
  const nextClean = newPin.replace(/\D/g, '');

  if (nextClean.length < 4 || nextClean.length > 8) {
    return { ok: false, error: 'New passcode must be 4 to 8 digits.' };
  }

  try {
    const res = await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'change', currentPin: curClean, newPin: nextClean }),
    });
    if (res.ok) {
      const json = await res.json();
      if (json.ok) {
        const nextHash = await sha256Hex(nextClean);
        try {
          localStorage.setItem(LOCAL_PIN_HASH_KEY, nextHash);
        } catch {}
        return { ok: true };
      }
      return { ok: false, error: json.error || 'Could not update passcode.' };
    }
    if (res.status === 401 || res.status === 403) {
      return { ok: false, error: 'Current passcode does not match.' };
    }
  } catch {}

  const curHash = await sha256Hex(curClean);
  const storedHash =
    (typeof window !== 'undefined' && localStorage.getItem(LOCAL_PIN_HASH_KEY)) ||
    DEFAULT_PIN_HASH;
  if (curHash !== storedHash) {
    return { ok: false, error: 'Current passcode does not match.' };
  }
  const nextHash = await sha256Hex(nextClean);
  try {
    localStorage.setItem(LOCAL_PIN_HASH_KEY, nextHash);
  } catch {}
  return { ok: true };
}

export function AdminPinGate({
  brandName,
  onUnlock,
}: {
  brandName: string;
  onUnlock: () => void;
}) {
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const appendDigit = (digit: string) => {
    setError(null);
    setPin((prev) => (prev.length < 8 ? prev + digit : prev));
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!pin || checking) return;
    setChecking(true);
    setError(null);
    const res = await verifyAdminPin(pin);
    setChecking(false);
    if (res.ok) {
      onUnlock();
    } else {
      setError(res.error || 'Incorrect number passcode.');
      setPin('');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#fff8ee] px-4 py-10 text-[#193d2d]">
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-sm rounded-[28px] border border-[#193d2d]/12 bg-[#fffdf8] p-7 shadow-[0_22px_50px_-24px_rgba(25,61,45,0.24)]"
      >
        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#193d2d] text-[#fccb3b] shadow-sm">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="mt-4 font-display text-[28px] leading-none text-[#193d2d]">
            {brandName || 'Chispa'} Admin
          </h1>
          <p className="mt-2 text-[13px] text-[#193d2d]/65">
            Enter your numeric passcode to access CRM & store analytics
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="relative">
            <input
              type={showPin ? 'text' : 'password'}
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete="one-time-code"
              maxLength={8}
              value={pin}
              onChange={(e) => {
                setError(null);
                setPin(e.target.value.replace(/\D/g, ''));
              }}
              placeholder="Enter passcode"
              className="w-full rounded-2xl border border-[#193d2d]/18 bg-white px-4 py-3 pr-11 text-center font-sans text-[18px] font-bold tracking-[0.3em] text-[#193d2d] outline-none transition placeholder:tracking-normal placeholder:text-[13px] placeholder:font-medium placeholder:text-[#193d2d]/35 focus:border-[#009563] focus:ring-2 focus:ring-[#009563]/15"
            />
            <button
              type="button"
              onClick={() => setShowPin((v) => !v)}
              aria-label={showPin ? 'Hide passcode' : 'Show passcode'}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#193d2d]/55 hover:bg-[#fff1dc] hover:text-[#193d2d]"
            >
              {showPin ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>

          {error && (
            <div className="rounded-xl border border-[#e30e36]/25 bg-[#e30e36]/8 px-3 py-2 text-center text-[12px] font-semibold text-[#b30a29]">
              {error}
            </div>
          )}

          {/* Tactile Number Keypad */}
          <div className="grid grid-cols-3 gap-2">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
              <button
                key={digit}
                type="button"
                onClick={() => appendDigit(digit)}
                className="h-12 rounded-2xl border border-[#193d2d]/10 bg-[#fff6e9]/75 font-sans text-[16px] font-bold text-[#193d2d] transition hover:border-[#193d2d]/25 hover:bg-[#ffefd6] active:scale-95"
              >
                {digit}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setError(null);
                setPin('');
              }}
              className="h-12 rounded-2xl border border-[#193d2d]/10 bg-white text-[12px] font-semibold text-[#193d2d]/70 transition hover:bg-[#fff1dc] active:scale-95"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => appendDigit('0')}
              className="h-12 rounded-2xl border border-[#193d2d]/10 bg-[#fff6e9]/75 font-sans text-[16px] font-bold text-[#193d2d] transition hover:border-[#193d2d]/25 hover:bg-[#ffefd6] active:scale-95"
            >
              0
            </button>
            <button
              type="button"
              onClick={() => {
                setError(null);
                setPin((p) => p.slice(0, -1));
              }}
              aria-label="Backspace"
              className="flex h-12 items-center justify-center rounded-2xl border border-[#193d2d]/10 bg-white text-[#193d2d]/75 transition hover:bg-[#fff1dc] active:scale-95"
            >
              <Delete className="h-4 w-4" />
            </button>
          </div>

          <button
            type="submit"
            disabled={checking || pin.length < 4}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#009563] py-3 text-[14px] font-semibold text-white shadow-sm transition hover:bg-[#007d53] disabled:opacity-50"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>{checking ? 'Checking...' : 'Unlock Dashboard'}</span>
          </button>
        </form>
      </motion.div>
    </div>
  );
}
