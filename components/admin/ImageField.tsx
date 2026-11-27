'use client';

import React, { useRef, useState } from 'react';
import { Check, Image as ImageIcon, Upload, X } from 'lucide-react';
import { AVAILABLE_MEDIA } from '@/data/site';

interface ImageFieldProps {
  label: string;
  value: string;
  onChange: (next: string) => void;
  hint?: string;
}

async function compressImageToWebP(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        const maxSide = 960;
        let w = img.naturalWidth || img.width;
        let h = img.naturalHeight || img.height;
        if (w > maxSide || h > maxSide) {
          if (w >= h) {
            h = Math.round((h * maxSide) / w);
            w = maxSide;
          } else {
            w = Math.round((w * maxSide) / h);
            h = maxSide;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(typeof reader.result === 'string' ? reader.result : '');
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const webp = canvas.toDataURL('image/webp', 0.78);
        resolve(webp);
      };
      img.src = typeof reader.result === 'string' ? reader.result : '';
    };
    reader.readAsDataURL(file);
  });
}

export function ImageField({ label, value, onChange, hint }: ImageFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const compressed = await compressImageToWebP(file);
      if (compressed) onChange(compressed);
    } catch {
      // ignore invalid file
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#193d2d]/80">
          {label}
        </label>
        {hint ? <span className="text-[11px] text-[#193d2d]/55">{hint}</span> : null}
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#193d2d]/12 bg-[#fff6e9]/70 p-2.5">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#193d2d]/12 bg-[#f5e7cf]">
          {value ? (
            <img
              src={value}
              alt={label}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[#193d2d]/35">
              <ImageIcon className="h-5 w-5" />
            </div>
          )}
        </div>

        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/media/plate.24ew1ljk4y4u3.webp or https://..."
          className="min-w-[180px] flex-1 rounded-xl border border-[#193d2d]/15 bg-white px-3 py-2 text-[13px] text-[#193d2d] outline-none transition focus:border-[#009563]"
        />

        <div className="flex items-center gap-1.5">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#193d2d]/15 bg-white px-3 py-2 text-[12px] font-semibold text-[#193d2d] transition hover:border-[#009563] hover:text-[#009563] disabled:opacity-50"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>{uploading ? 'Processing' : 'Upload'}</span>
          </button>

          <button
            type="button"
            onClick={() => setGalleryOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#193d2d]/15 bg-white px-3 py-2 text-[12px] font-semibold text-[#193d2d] transition hover:border-[#e30e36] hover:text-[#e30e36]"
          >
            {galleryOpen ? <X className="h-3.5 w-3.5" /> : <ImageIcon className="h-3.5 w-3.5" />}
            <span>{galleryOpen ? 'Close' : 'Gallery'}</span>
          </button>
        </div>
      </div>

      {galleryOpen && (
        <div className="rounded-2xl border border-[#193d2d]/15 bg-white p-3 shadow-lg">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[12px] font-semibold text-[#193d2d]">
              Built-in Photography ({AVAILABLE_MEDIA.length})
            </span>
            <button
              type="button"
              onClick={() => setGalleryOpen(false)}
              className="rounded-lg p-1 text-[#193d2d]/60 hover:bg-[#fff1dc] hover:text-[#193d2d]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="grid max-h-56 grid-cols-3 gap-2 overflow-y-auto pr-1 m:grid-cols-5">
            {AVAILABLE_MEDIA.map((item) => {
              const selected = value === item.src;
              return (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => {
                    onChange(item.src);
                    setGalleryOpen(false);
                  }}
                  className={`group relative overflow-hidden rounded-xl border text-left transition ${
                    selected
                      ? 'border-[#009563] ring-2 ring-[#009563]/30'
                      : 'border-[#193d2d]/10 hover:border-[#193d2d]/35'
                  }`}
                >
                  <div className="aspect-square w-full bg-[#fff6e9]">
                    <img
                      src={item.src}
                      alt={item.label}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="truncate px-1.5 py-1 text-[10px] font-medium text-[#193d2d]">
                    {item.label}
                  </div>
                  {selected && (
                    <span className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#009563] text-white">
                      <Check className="h-3 w-3" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
