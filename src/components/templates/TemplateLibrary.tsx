// src/components/templates/TemplateLibrary.tsx
import { useState, useEffect } from "react";
import { useTranslation } from 'react-i18next';
import { Star, Check, Palette, Save, Zap, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { getUserTemplates, saveUserTemplate, updateTemplateUsage } from "@/services/firestore";
import { useToast } from "@/hooks/use-toast";
import type { UserTemplate, OfferItem } from "@/services/firestore";

interface TemplateLibraryProps {
  onSelectTemplate?: (template: any) => void;
  currentOffer?: { items?: OfferItem[]; clientCompany?: string };
  showAISuggestions?: boolean;
}

// ─── 10 TEMPLATE-URI UNICE ───────────────────────────────────────────────────
const DEFAULT_TEMPLATES = [
  // Existing 5
  { id: "minimal",   category: "professional", previewColor: "#6366F1", accent: "#818CF8", bodyBg: "#F8F9FF" },
  { id: "corporate", category: "professional", previewColor: "#0c1a3a", accent: "#c9a84c", bodyBg: "#f5f3ee" },
  { id: "modern",    category: "creative",     previewColor: "#111827", accent: "#0d9488", bodyBg: "#f0fdfa" },
  { id: "compact",   category: "professional", previewColor: "#065F46", accent: "#10B981", bodyBg: "#F0FDF4" },
  { id: "creative",  category: "creative",     previewColor: "#BE185D", accent: "#F97316", bodyBg: "#FFF7ED" },
  
  // NEW 5 TEMPLATES
  { id: "elegant",   category: "premium",      previewColor: "#1e3a5f", accent: "#d4af37", bodyBg: "#faf7f2" }, // Navy + Gold
  { id: "bold",      category: "creative",     previewColor: "#7f1d1d", accent: "#f97316", bodyBg: "#fef2f2" }, // Dark red + orange
  { id: "nature",    category: "professional", previewColor: "#2d5a27", accent: "#a7c957", bodyBg: "#f7f9f2" }, // Forest green + lime
  { id: "tech",      category: "modern",       previewColor: "#0f172a", accent: "#38bdf8", bodyBg: "#f8fafc" }, // Dark blue + sky blue
  { id: "vintage",   category: "classic",      previewColor: "#854d0e", accent: "#b45309", bodyBg: "#fef9e7" }, // Brown + amber
];

// Funcții de preview pentru fiecare template (existente + noile 5)


const PreviewMinimal = ({ p, a, bg, selected }: any) => (
  // LEFT SIDEBAR layout
  <div style={{ aspectRatio: '3/4', border: `2px solid ${selected ? a : '#E2E8F0'}`, borderRadius: 10, overflow: 'hidden', display: 'flex', flexDirection: 'row', backgroundColor: bg, boxShadow: selected ? `0 0 0 3px ${a}30` : '0 1px 4px rgba(0,0,0,0.08)', marginBottom: 12 }}>
    {/* Sidebar */}
    <div style={{ width: '38%', backgroundColor: p, padding: 8, display: 'flex', flexDirection: 'column', gap: 4 }}>
      <div style={{ width: 24, height: 24, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.15)', marginBottom: 6 }} />
      <div style={{ height: 6, width: '80%', borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.8)' }} />
      <div style={{ height: 4, width: '60%', borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.4)' }} />
      <div style={{ height: 4, width: '70%', borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.3)', marginTop: 2 }} />
      <div style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.2)', margin: '6px 0' }} />
      <div style={{ height: 3, width: '50%', borderRadius: 1, backgroundColor: a, marginBottom: 2 }} />
      <div style={{ height: 5, width: '85%', borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.7)' }} />
      <div style={{ height: 3, width: '70%', borderRadius: 1, backgroundColor: 'rgba(255,255,255,0.4)' }} />
      <div style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.15)', margin: '4px 0' }} />
      <div style={{ height: 3, width: '40%', borderRadius: 1, backgroundColor: a, marginBottom: 2 }} />
      <div style={{ height: 5, width: '75%', borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.6)' }} />
    </div>
    {/* Main */}
    <div style={{ flex: 1, padding: 8, display: 'flex', flexDirection: 'column', gap: 3 }}>
      <div style={{ height: 10, width: '60%', borderRadius: 3, backgroundColor: p, marginBottom: 2 }} />
      <div style={{ height: 5, width: '40%', borderRadius: 2, backgroundColor: `${p}40`, marginBottom: 6 }} />
      <div style={{ height: 4, backgroundColor: p, borderRadius: 2, marginBottom: 6 }} />
      {/* Table header */}
      <div style={{ height: 7, backgroundColor: p, borderRadius: 2, display: 'flex', alignItems: 'center', padding: '0 4px', marginBottom: 2 }}>
        <div style={{ flex: 1, height: 2, backgroundColor: 'rgba(255,255,255,0.6)', borderRadius: 1 }} />
        <div style={{ width: 8, height: 2, backgroundColor: 'rgba(255,255,255,0.6)', borderRadius: 1, marginLeft: 4 }} />
      </div>
      {[1,2,3].map(i => (
        <div key={i} style={{ height: 6, display: 'flex', gap: 3, alignItems: 'center', padding: '0 2px', backgroundColor: i%2===0 ? bg : 'transparent', borderRadius: 1 }}>
          <div style={{ flex: 1, height: 2, borderRadius: 1, backgroundColor: `${p}25` }} />
          <div style={{ width: 10, height: 2, borderRadius: 1, backgroundColor: `${a}70` }} />
        </div>
      ))}
      <div style={{ marginTop: 'auto' }}>
        <div style={{ height: 8, backgroundColor: p, borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 5px' }}>
          <div style={{ height: 2, width: 12, borderRadius: 1, backgroundColor: 'rgba(255,255,255,0.6)' }} />
          <div style={{ height: 3, width: 20, borderRadius: 1, backgroundColor: a }} />
        </div>
      </div>
    </div>
  </div>
);

const PreviewCorporate = ({ p, a, bg, selected }: any) => (
  // THICK TOP BAR + two-column client block
  <div style={{ aspectRatio: '3/4', border: `2px solid ${selected ? a : '#E2E8F0'}`, borderRadius: 10, overflow: 'hidden', display: 'flex', flexDirection: 'column', backgroundColor: '#fff', boxShadow: selected ? `0 0 0 3px ${a}30` : '0 1px 4px rgba(0,0,0,0.08)', marginBottom: 12 }}>
    <div style={{ height: 4, backgroundColor: a }} />
    {/* Header */}
    <div style={{ padding: '8px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid #E2E8F0' }}>
      <div>
        <div style={{ height: 6, width: 40, borderRadius: 2, backgroundColor: p, marginBottom: 3 }} />
        <div style={{ height: 3, width: 28, borderRadius: 1, backgroundColor: `${p}50` }} />
      </div>
      <div style={{ textAlign: 'right' }}>
        <div style={{ height: 3, width: 30, borderRadius: 1, backgroundColor: `${p}40`, marginBottom: 2 }} />
        <div style={{ height: 7, width: 36, borderRadius: 2, backgroundColor: p }} />
      </div>
    </div>
    <div style={{ padding: '6px 10px 0' }}>
      <div style={{ height: 7, width: '55%', borderRadius: 2, backgroundColor: `${p}20`, marginBottom: 6 }} />
      {/* Two-column info */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
        <div style={{ flex: 1, backgroundColor: bg, borderRadius: 4, padding: 5 }}>
          <div style={{ height: 3, width: 20, borderRadius: 1, backgroundColor: `${p}40`, marginBottom: 3 }} />
          <div style={{ height: 5, width: '80%', borderRadius: 2, backgroundColor: p, marginBottom: 2 }} />
          <div style={{ height: 3, width: '60%', borderRadius: 1, backgroundColor: `${p}40` }} />
        </div>
        <div style={{ flex: 1, backgroundColor: p, borderRadius: 4, padding: 5 }}>
          <div style={{ height: 3, width: 20, borderRadius: 1, backgroundColor: 'rgba(255,255,255,0.5)', marginBottom: 3 }} />
          <div style={{ height: 5, width: '80%', borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.85)', marginBottom: 2 }} />
          <div style={{ height: 3, width: '60%', borderRadius: 1, backgroundColor: 'rgba(255,255,255,0.5)' }} />
        </div>
      </div>
      {/* Table */}
      <div style={{ height: 6, backgroundColor: p, borderRadius: 2, marginBottom: 2 }} />
      {[1,2,3].map(i => (
        <div key={i} style={{ height: 5, display: 'flex', alignItems: 'center', gap: 3, padding: '0 3px', backgroundColor: i%2===0 ? bg : 'transparent', borderBottom: '1px solid #F1F5F9' }}>
          <div style={{ flex: 1, height: 2, borderRadius: 1, backgroundColor: `${p}20` }} />
          <div style={{ width: 12, height: 2, borderRadius: 1, backgroundColor: `${a}60` }} />
        </div>
      ))}
      <div style={{ marginTop: 4, display: 'flex', justifyContent: 'flex-end' }}>
        <div style={{ width: '50%', height: 7, backgroundColor: p, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 5px' }}>
          <div style={{ height: 2, width: 12, borderRadius: 1, backgroundColor: 'rgba(255,255,255,0.6)' }} />
          <div style={{ height: 3, width: 18, borderRadius: 1, backgroundColor: a }} />
        </div>
      </div>
    </div>
    <div style={{ height: 4, backgroundColor: p, marginTop: 'auto' }} />
  </div>
);

const PreviewModern = ({ p, a, bg, selected }: any) => (
  // FULL-BLEED colored hero header, borderless table, big total card bottom-right
  <div style={{ aspectRatio: '3/4', border: `2px solid ${selected ? a : '#E2E8F0'}`, borderRadius: 10, overflow: 'hidden', display: 'flex', flexDirection: 'column', backgroundColor: '#fff', boxShadow: selected ? `0 0 0 3px ${a}30` : '0 1px 4px rgba(0,0,0,0.08)', marginBottom: 12 }}>
    {/* Hero band */}
    <div style={{ backgroundColor: p, padding: '10px 10px 8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <div style={{ width: 22, height: 22, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.15)' }} />
        <div style={{ height: 5, width: 28, borderRadius: 2, backgroundColor: a }} />
      </div>
      <div style={{ height: 9, width: '75%', borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.9)', marginBottom: 3 }} />
      <div style={{ height: 4, width: '45%', borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.4)' }} />
    </div>
    {/* Body */}
    <div style={{ flex: 1, padding: '8px 10px', display: 'flex', flexDirection: 'column' }}>
      {/* Client strip */}
      <div style={{ borderLeft: `3px solid ${a}`, paddingLeft: 6, marginBottom: 8 }}>
        <div style={{ height: 3, width: 22, borderRadius: 1, backgroundColor: `${a}80`, marginBottom: 3 }} />
        <div style={{ height: 6, width: '60%', borderRadius: 2, backgroundColor: `${p}80`, marginBottom: 2 }} />
        <div style={{ height: 3, width: '45%', borderRadius: 1, backgroundColor: `${p}30` }} />
      </div>
      {/* Borderless table */}
      <div style={{ borderBottom: `2px solid ${p}`, paddingBottom: 4, marginBottom: 2, display: 'flex', gap: 3 }}>
        <div style={{ flex: 1, height: 3, borderRadius: 1, backgroundColor: `${p}60` }} />
        <div style={{ width: 14, height: 3, borderRadius: 1, backgroundColor: `${p}60` }} />
      </div>
      {[1,2,3].map(i => (
        <div key={i} style={{ height: 6, borderBottom: '1px solid #F8F8F8', display: 'flex', alignItems: 'center', gap: 3 }}>
          <div style={{ flex: 1, height: 2, borderRadius: 1, backgroundColor: `${p}20` }} />
          <div style={{ width: 14, height: 2, borderRadius: 1, backgroundColor: `${a}70` }} />
        </div>
      ))}
      {/* Bottom row: notes + big total card */}
      <div style={{ display: 'flex', gap: 6, marginTop: 'auto', paddingTop: 6 }}>
        <div style={{ flex: 1, backgroundColor: bg, borderRadius: 5, padding: 5 }}>
          <div style={{ height: 2, width: '70%', borderRadius: 1, backgroundColor: `${p}25`, marginBottom: 2 }} />
          <div style={{ height: 2, width: '50%', borderRadius: 1, backgroundColor: `${p}20` }} />
        </div>
        <div style={{ width: 44, backgroundColor: p, borderRadius: 6, padding: 5 }}>
          <div style={{ height: 2, width: '60%', borderRadius: 1, backgroundColor: 'rgba(255,255,255,0.5)', marginBottom: 3 }} />
          <div style={{ height: 2, width: '80%', borderRadius: 1, backgroundColor: 'rgba(255,255,255,0.4)', marginBottom: 4 }} />
          <div style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.2)', marginBottom: 3 }} />
          <div style={{ height: 7, width: '80%', borderRadius: 2, backgroundColor: a }} />
        </div>
      </div>
    </div>
  </div>
);

const PreviewCompact = ({ p, a, bg, selected }: any) => (
  // DENSE: thin header strip, compact info row, tiny rows
  <div style={{ aspectRatio: '3/4', border: `2px solid ${selected ? a : '#E2E8F0'}`, borderRadius: 10, overflow: 'hidden', display: 'flex', flexDirection: 'column', backgroundColor: '#fff', boxShadow: selected ? `0 0 0 3px ${a}30` : '0 1px 4px rgba(0,0,0,0.08)', marginBottom: 12 }}>
    <div style={{ padding: '6px 8px', borderBottom: `2px solid ${p}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
        <div style={{ width: 16, height: 16, borderRadius: 3, backgroundColor: `${p}20` }} />
        <div>
          <div style={{ height: 5, width: 32, borderRadius: 2, backgroundColor: p, marginBottom: 2 }} />
          <div style={{ height: 3, width: 22, borderRadius: 1, backgroundColor: `${p}40` }} />
        </div>
      </div>
      <div style={{ textAlign: 'right' }}>
        <div style={{ height: 6, width: 28, borderRadius: 2, backgroundColor: p }} />
        <div style={{ height: 2.5, width: 22, borderRadius: 1, backgroundColor: `${p}40`, marginTop: 2 }} />
      </div>
    </div>
    {/* Dense info strip */}
    <div style={{ backgroundColor: bg, padding: '4px 8px', display: 'flex', gap: 8, borderBottom: `1px solid ${a}30` }}>
      <div style={{ flex: 1 }}>
        <div style={{ height: 2.5, width: 20, borderRadius: 1, backgroundColor: a, marginBottom: 2 }} />
        <div style={{ height: 4, width: '80%', borderRadius: 1, backgroundColor: `${p}60` }} />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ height: 2.5, width: 16, borderRadius: 1, backgroundColor: a, marginBottom: 2 }} />
        <div style={{ height: 4, width: '70%', borderRadius: 1, backgroundColor: `${p}40` }} />
      </div>
    </div>
    <div style={{ flex: 1, padding: '4px 8px', display: 'flex', flexDirection: 'column' }}>
      {/* Dense table header */}
      <div style={{ height: 5, backgroundColor: p, borderRadius: 1, marginBottom: 1 }} />
      {/* Many rows - compact */}
      {[1,2,3,4,5,6].map(i => (
        <div key={i} style={{ height: 4, display: 'flex', alignItems: 'center', gap: 2, padding: '0 2px', backgroundColor: i%2===0 ? bg : 'transparent', borderBottom: '1px solid #F5F5F5' }}>
          <div style={{ flex: 1, height: 1.5, borderRadius: 0.5, backgroundColor: `${p}25` }} />
          <div style={{ width: 10, height: 1.5, borderRadius: 0.5, backgroundColor: `${a}60` }} />
        </div>
      ))}
      {/* Compact footer */}
      <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingTop: 4, borderTop: `1px solid #E2E8F0` }}>
        <div style={{ height: 3, width: '30%', borderRadius: 1, backgroundColor: `${p}20` }} />
        <div style={{ backgroundColor: p, borderRadius: 3, padding: '3px 6px', display: 'flex', gap: 8 }}>
          <div style={{ height: 3, width: 16, borderRadius: 1, backgroundColor: 'rgba(255,255,255,0.6)' }} />
          <div style={{ height: 3, width: 20, borderRadius: 1, backgroundColor: a }} />
        </div>
      </div>
    </div>
  </div>
);

const PreviewCreative = ({ p, a, bg, selected }: any) => (
  // CREATIVE: company + rounded accent box top, left-border client card, numbered rows
  <div style={{ aspectRatio: '3/4', border: `2px solid ${selected ? a : '#E2E8F0'}`, borderRadius: 10, overflow: 'hidden', display: 'flex', flexDirection: 'column', backgroundColor: '#fff', boxShadow: selected ? `0 0 0 3px ${a}30` : '0 1px 4px rgba(0,0,0,0.08)', marginBottom: 12 }}>
    <div style={{ padding: '8px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <div style={{ width: 22, height: 22, borderRadius: 5, backgroundColor: `${p}15` }} />
        <div>
          <div style={{ height: 5, width: 34, borderRadius: 2, backgroundColor: `${p}90`, marginBottom: 2 }} />
          <div style={{ height: 3, width: 24, borderRadius: 1, backgroundColor: `${p}40` }} />
        </div>
      </div>
      {/* Rounded accent box */}
      <div style={{ backgroundColor: p, borderRadius: 8, padding: '5px 8px', textAlign: 'right' }}>
        <div style={{ height: 2.5, width: 22, borderRadius: 1, backgroundColor: 'rgba(255,255,255,0.5)', marginBottom: 3 }} />
        <div style={{ height: 7, width: 28, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.9)', marginBottom: 2 }} />
        <div style={{ height: 2.5, width: 18, borderRadius: 1, backgroundColor: a }} />
      </div>
    </div>
    {/* Title */}
    <div style={{ padding: '0 10px', marginBottom: 6 }}>
      <div style={{ height: 7, width: '65%', borderRadius: 2, backgroundColor: p, marginBottom: 2 }} />
      <div style={{ height: 3, width: '40%', borderRadius: 1, backgroundColor: `${p}30` }} />
    </div>
    {/* Client card with left border */}
    <div style={{ margin: '0 10px 6px', borderLeft: `3px solid ${a}`, borderRadius: 5, backgroundColor: bg, padding: '5px 8px' }}>
      <div style={{ height: 2.5, width: 22, borderRadius: 1, backgroundColor: a, marginBottom: 3 }} />
      <div style={{ height: 5, width: '60%', borderRadius: 2, backgroundColor: `${p}70`, marginBottom: 2 }} />
      <div style={{ height: 3, width: '45%', borderRadius: 1, backgroundColor: `${p}35` }} />
    </div>
    {/* Table with numbered badges */}
    <div style={{ flex: 1, padding: '0 10px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ borderBottom: `2px solid ${a}`, paddingBottom: 3, marginBottom: 2, display: 'flex', gap: 3 }}>
        <div style={{ flex: 1, height: 2.5, borderRadius: 1, backgroundColor: `${p}60` }} />
        <div style={{ width: 14, height: 2.5, borderRadius: 1, backgroundColor: `${p}60` }} />
      </div>
      {[1,2,3].map(i => (
        <div key={i} style={{ height: 7, borderBottom: '1px solid #F8F8F8', display: 'flex', alignItems: 'center', gap: 4 }}>
          <div style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: a, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <div style={{ width: 3, height: 3, borderRadius: 1.5, backgroundColor: '#fff' }} />
          </div>
          <div style={{ flex: 1, height: 2, borderRadius: 1, backgroundColor: `${p}20` }} />
          <div style={{ width: 14, height: 2.5, borderRadius: 1, backgroundColor: `${p}60` }} />
        </div>
      ))}
      {/* Summary card right */}
      <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'flex-end', paddingTop: 4 }}>
        <div style={{ width: '50%', overflow: 'hidden', borderRadius: 6 }}>
          <div style={{ padding: '3px 7px', backgroundColor: bg, borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between' }}>
            <div style={{ height: 2.5, width: 18, borderRadius: 1, backgroundColor: `${p}30` }} />
            <div style={{ height: 2.5, width: 22, borderRadius: 1, backgroundColor: `${p}60` }} />
          </div>
          <div style={{ padding: '4px 7px', backgroundColor: p, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ height: 3, width: 14, borderRadius: 1, backgroundColor: 'rgba(255,255,255,0.7)' }} />
            <div style={{ height: 5, width: 22, borderRadius: 2, backgroundColor: a }} />
          </div>
        </div>
      </div>
    </div>
  </div>
);



// NEW PREVIEWS
const PreviewElegant = ({ p, a, bg, selected }: any) => (
  <div style={{ aspectRatio: '3/4', border: `2px solid ${selected ? a : '#E2E8F0'}`, borderRadius: 10, overflow: 'hidden', display: 'flex', flexDirection: 'column', backgroundColor: bg, boxShadow: selected ? `0 0 0 3px ${a}30` : '0 1px 4px rgba(0,0,0,0.08)', marginBottom: 12 }}>
    {/* Top gold bar */}
    <div style={{ height: 6, backgroundColor: a }} />
    <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Logo + title row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ width: 40, height: 40, borderRadius: 8, backgroundColor: p, opacity: 0.9 }} />
        <div style={{ textAlign: 'right' }}>
          <div style={{ height: 4, width: 60, backgroundColor: p, borderRadius: 2, marginBottom: 4 }} />
          <div style={{ height: 3, width: 40, backgroundColor: a, borderRadius: 2 }} />
        </div>
      </div>
      {/* Divider */}
      <div style={{ height: 1, backgroundColor: `${a}40`, marginTop: 8, marginBottom: 8 }} />
      {/* Client info */}
      <div style={{ display: 'flex', gap: 16 }}>
        <div style={{ flex: 1 }}>
          <div style={{ height: 3, width: 40, backgroundColor: a, borderRadius: 2, marginBottom: 4 }} />
          <div style={{ height: 5, width: '80%', backgroundColor: p, borderRadius: 2, marginBottom: 2 }} />
          <div style={{ height: 3, width: '60%', backgroundColor: `${p}40`, borderRadius: 2 }} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ height: 3, width: 30, backgroundColor: a, borderRadius: 2, marginBottom: 4 }} />
          <div style={{ height: 5, width: '70%', backgroundColor: p, borderRadius: 2 }} />
        </div>
      </div>
      {/* Table header */}
      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        <div style={{ flex: 1, height: 4, backgroundColor: p, borderRadius: 2 }} />
        <div style={{ width: 40, height: 4, backgroundColor: p, borderRadius: 2 }} />
      </div>
      {/* Table rows */}
      {[1,2,3].map(i => (
        <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <div style={{ flex: 1, height: 3, backgroundColor: `${p}25`, borderRadius: 2 }} />
          <div style={{ width: 40, height: 3, backgroundColor: `${a}60`, borderRadius: 2 }} />
        </div>
      ))}
      {/* Total box */}
      <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'flex-end' }}>
        <div style={{ width: '60%', backgroundColor: p, borderRadius: 6, padding: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ height: 4, width: 40, backgroundColor: 'rgba(255,255,255,0.6)', borderRadius: 2 }} />
            <div style={{ height: 8, width: 60, backgroundColor: a, borderRadius: 4 }} />
          </div>
        </div>
      </div>
    </div>
    {/* Bottom gold bar */}
    <div style={{ height: 4, backgroundColor: a, marginTop: 'auto' }} />
  </div>
);

const PreviewBold = ({ p, a, bg, selected }: any) => (
  <div style={{ aspectRatio: '3/4', border: `2px solid ${selected ? a : '#E2E8F0'}`, borderRadius: 10, overflow: 'hidden', display: 'flex', flexDirection: 'column', backgroundColor: bg, boxShadow: selected ? `0 0 0 3px ${a}30` : '0 1px 4px rgba(0,0,0,0.08)', marginBottom: 12 }}>
    {/* Bold header */}
    <div style={{ backgroundColor: p, padding: 20 }}>
      <div style={{ width: 50, height: 50, borderRadius: 10, backgroundColor: '#FFFFFF20', marginBottom: 12 }} />
      <div style={{ height: 14, width: '80%', backgroundColor: '#FFFFFF', borderRadius: 4, marginBottom: 6 }} />
      <div style={{ height: 8, width: '50%', backgroundColor: a, borderRadius: 4 }} />
    </div>
    {/* Body with big numbers */}
    <div style={{ padding: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <div style={{ width: '45%' }}>
          <div style={{ fontSize: 20, fontWeight: 'bold', color: p, marginBottom: 4 }}>12</div>
          <div style={{ height: 4, backgroundColor: a, width: '70%', borderRadius: 2 }} />
        </div>
        <div style={{ width: '45%', textAlign: 'right' }}>
          <div style={{ fontSize: 20, fontWeight: 'bold', color: p, marginBottom: 4 }}>5</div>
          <div style={{ height: 4, backgroundColor: a, width: '70%', marginLeft: '30%', borderRadius: 2 }} />
        </div>
      </div>
      {/* Items with thick lines */}
      {[1,2,3].map(i => (
        <div key={i} style={{ marginBottom: 12 }}>
          <div style={{ height: 8, backgroundColor: `${p}30`, borderRadius: 4, marginBottom: 4 }} />
          <div style={{ height: 4, width: '40%', backgroundColor: `${a}50`, borderRadius: 2 }} />
        </div>
      ))}
      {/* Bold total */}
      <div style={{ marginTop: 20, backgroundColor: p, padding: 12, borderRadius: 8 }}>
        <div style={{ height: 6, width: '40%', backgroundColor: '#FFFFFF60', borderRadius: 3, marginBottom: 6 }} />
        <div style={{ height: 14, width: '70%', backgroundColor: a, borderRadius: 4 }} />
      </div>
    </div>
  </div>
);

const PreviewNature = ({ p, a, bg, selected }: any) => (
  <div style={{ aspectRatio: '3/4', border: `2px solid ${selected ? a : '#E2E8F0'}`, borderRadius: 10, overflow: 'hidden', display: 'flex', flexDirection: 'column', backgroundColor: bg, boxShadow: selected ? `0 0 0 3px ${a}30` : '0 1px 4px rgba(0,0,0,0.08)', marginBottom: 12 }}>
    {/* Organic top */}
    <div style={{ height: 30, backgroundColor: p, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 }} />
    <div style={{ padding: 16 }}>
      {/* Leaf-like shapes */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <div style={{ width: 30, height: 30, borderRadius: '50% 50% 0 50%', backgroundColor: a, transform: 'rotate(45deg)' }} />
        <div style={{ flex: 1 }}>
          <div style={{ height: 8, backgroundColor: p, borderRadius: 4, marginBottom: 4, width: '70%' }} />
          <div style={{ height: 4, backgroundColor: `${p}40`, borderRadius: 2, width: '50%' }} />
        </div>
      </div>
      {/* Natural texture lines */}
      <div style={{ borderLeft: `3px solid ${a}`, paddingLeft: 12, marginBottom: 16 }}>
        <div style={{ height: 6, backgroundColor: p, borderRadius: 3, marginBottom: 6, width: '60%' }} />
        <div style={{ height: 4, backgroundColor: `${p}30`, borderRadius: 2, marginBottom: 3, width: '80%' }} />
        <div style={{ height: 4, backgroundColor: `${p}30`, borderRadius: 2, width: '40%' }} />
      </div>
      {/* Table */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ flex: 1, height: 5, backgroundColor: p, borderRadius: 2 }} />
          <div style={{ width: 30, height: 5, backgroundColor: a, borderRadius: 2 }} />
        </div>
        {[1,2,3].map(i => (
          <div key={i} style={{ display: 'flex', gap: 8 }}>
            <div style={{ flex: 1, height: 4, backgroundColor: `${p}20`, borderRadius: 2 }} />
            <div style={{ width: 30, height: 4, backgroundColor: `${a}60`, borderRadius: 2 }} />
          </div>
        ))}
      </div>
      {/* Natural footer */}
      <div style={{ marginTop: 16, borderTop: `2px solid ${p}`, paddingTop: 12, display: 'flex', justifyContent: 'space-between' }}>
        <div style={{ height: 6, width: 40, backgroundColor: p, borderRadius: 3 }} />
        <div style={{ height: 10, width: 60, backgroundColor: a, borderRadius: 5 }} />
      </div>
    </div>
  </div>
);

const PreviewTech = ({ p, a, bg, selected }: any) => (
  <div style={{ aspectRatio: '3/4', border: `2px solid ${selected ? a : '#E2E8F0'}`, borderRadius: 10, overflow: 'hidden', display: 'flex', flexDirection: 'column', backgroundColor: bg, boxShadow: selected ? `0 0 0 3px ${a}30` : '0 1px 4px rgba(0,0,0,0.08)', marginBottom: 12 }}>
    {/* Tech header with lines */}
    <div style={{ padding: 16, borderBottom: `1px solid ${p}` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ width: 30, height: 30, borderRadius: 6, backgroundColor: p }} />
        <div style={{ display: 'flex', gap: 4 }}>
          {[1,2,3].map(i => <div key={i} style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: a }} />)}
        </div>
      </div>
      <div style={{ height: 8, width: '60%', backgroundColor: p, borderRadius: 4, marginBottom: 4 }} />
      <div style={{ height: 4, width: '40%', backgroundColor: `${p}40`, borderRadius: 2 }} />
    </div>
    <div style={{ padding: 16 }}>
      {/* Grid pattern */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
        <div>
          <div style={{ height: 4, width: 20, backgroundColor: a, borderRadius: 2, marginBottom: 4 }} />
          <div style={{ height: 8, backgroundColor: p, borderRadius: 4 }} />
        </div>
        <div>
          <div style={{ height: 4, width: 20, backgroundColor: a, borderRadius: 2, marginBottom: 4 }} />
          <div style={{ height: 8, backgroundColor: p, borderRadius: 4 }} />
        </div>
      </div>
      {/* Table with thin lines */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', gap: 8, borderBottom: `1px solid ${a}` }}>
          <div style={{ flex: 1, height: 6, backgroundColor: p, borderRadius: 1 }} />
          <div style={{ width: 40, height: 6, backgroundColor: p, borderRadius: 1 }} />
        </div>
        {[1,2,3,4].map(i => (
          <div key={i} style={{ display: 'flex', gap: 8 }}>
            <div style={{ flex: 1, height: 4, backgroundColor: `${p}15`, borderRadius: 1 }} />
            <div style={{ width: 40, height: 4, backgroundColor: `${a}50`, borderRadius: 1 }} />
          </div>
        ))}
      </div>
      {/* Tech total */}
      <div style={{ marginTop: 16, backgroundColor: p, padding: 12, borderRadius: 8, border: `1px solid ${a}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ height: 4, width: 40, backgroundColor: '#FFFFFF60', borderRadius: 2 }} />
          <div style={{ height: 8, width: 50, backgroundColor: a, borderRadius: 4 }} />
        </div>
      </div>
    </div>
  </div>
);

const PreviewVintage = ({ p, a, bg, selected }: any) => (
  <div style={{ aspectRatio: '3/4', border: `2px solid ${selected ? a : '#E2E8F0'}`, borderRadius: 10, overflow: 'hidden', display: 'flex', flexDirection: 'column', backgroundColor: bg, boxShadow: selected ? `0 0 0 3px ${a}30` : '0 1px 4px rgba(0,0,0,0.08)', marginBottom: 12 }}>
    {/* Ornate top border */}
    <div style={{ height: 16, backgroundColor: p, borderBottom: `3px double ${a}` }} />
    <div style={{ padding: 16, borderLeft: `1px solid ${p}`, borderRight: `1px solid ${p}`, flex: 1 }}>
      {/* Vintage badge */}
      <div style={{ textAlign: 'center', marginBottom: 12 }}>
        <div style={{ display: 'inline-block', padding: '4px 12px', border: `1px solid ${a}`, borderRadius: 30 }}>
          <div style={{ height: 6, width: 40, backgroundColor: p, borderRadius: 3 }} />
        </div>
      </div>
      {/* Company with underline */}
      <div style={{ borderBottom: `2px dotted ${a}`, paddingBottom: 8, marginBottom: 12 }}>
        <div style={{ height: 8, width: '50%', backgroundColor: p, marginBottom: 4 }} />
        <div style={{ height: 4, width: '30%', backgroundColor: `${p}40` }} />
      </div>
      {/* Client info with border */}
      <div style={{ border: `1px solid ${p}`, padding: 10, marginBottom: 12 }}>
        <div style={{ height: 5, width: '60%', backgroundColor: p, marginBottom: 3 }} />
        <div style={{ height: 4, width: '80%', backgroundColor: `${p}30`, marginBottom: 2 }} />
        <div style={{ height: 4, width: '40%', backgroundColor: `${p}30` }} />
      </div>
      {/* Table */}
      <div>
        <div style={{ display: 'flex', gap: 8, marginBottom: 6 }}>
          <div style={{ flex: 1, height: 5, backgroundColor: p }} />
          <div style={{ width: 40, height: 5, backgroundColor: p }} />
        </div>
        {[1,2,3].map(i => (
          <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 4 }}>
            <div style={{ flex: 1, height: 4, backgroundColor: `${p}20` }} />
            <div style={{ width: 40, height: 4, backgroundColor: `${a}50` }} />
          </div>
        ))}
      </div>
    </div>
    {/* Ornate bottom border */}
    <div style={{ height: 16, backgroundColor: p, borderTop: `3px double ${a}` }} />
  </div>
);

const PREVIEWS: Record<string, (props: any) => JSX.Element> = {
  minimal:   PreviewMinimal,
  corporate: PreviewCorporate,
  modern:    PreviewModern,
  compact:   PreviewCompact,
  creative:  PreviewCreative,
  elegant:   PreviewElegant,
  bold:      PreviewBold,
  nature:    PreviewNature,
  tech:      PreviewTech,
  vintage:   PreviewVintage,
};

// ─── Main component — 100% original logic preserved ──────────────────────────

const TemplateLibrary = ({ onSelectTemplate, currentOffer, showAISuggestions = true }: TemplateLibraryProps) => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { toast } = useToast();

  const [userTemplates, setUserTemplates] = useState<UserTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null);
  const [aiSuggestions, setAiSuggestions] = useState<any[]>([]);

  useEffect(() => { loadData(); }, [user]);
  useEffect(() => { if (currentOffer && showAISuggestions) generateAISuggestions(); }, [currentOffer]);

  const loadData = async () => {
    if (!user) return;
    try {
      setLoading(true);
      setUserTemplates(await getUserTemplates(user.uid));
    } catch (error) { console.error("Error loading templates:", error); }
    finally { setLoading(false); }
  };

  const generateAISuggestions = () => setAiSuggestions(analyzeOfferForTemplates(currentOffer));

  const analyzeOfferForTemplates = (offer: any) => {
    const itemCount = offer?.items?.length || 0;
    const descLength = offer?.items?.reduce((s: number, i: OfferItem) => s + (i.description?.length || 0), 0) || 0;
    const isService = offer?.items?.some((i: OfferItem) => i.unit === 'ore' || i.unit === 'zile');
    const suggestions = [];
    if (itemCount > 10) suggestions.push({ templateId: "compact",   matchScore: 95, reasoning: t('templates.aiReasons.manyItems'),        priority: 1 });
    if (descLength > 2000) suggestions.push({ templateId: "minimal",   matchScore: 85, reasoning: t('templates.aiReasons.longDescriptions'), priority: 2 });
    if (isService)        suggestions.push({ templateId: "corporate", matchScore: 80, reasoning: t('templates.aiReasons.services'),          priority: 3 });
    if (suggestions.length === 0) suggestions.push({ templateId: "modern", matchScore: 75, reasoning: t('templates.aiReasons.default'), priority: 4 });
    return suggestions.sort((a, b) => b.matchScore - a.matchScore);
  };

  const handleSaveTemplate = async (templateId: string, customName?: string) => {
    if (!user) return;
    try {
      await saveUserTemplate(user.uid, {
        name: customName || `${t(`templates.${templateId}.name`)} Template`,
        baseTemplateId: templateId,
        customizations: {
          colors: { primary: '#6366F1', secondary: '#8B5CF6', accent: '#10B981', background: '#FFFFFF', text: '#1F2937' },
          fonts: { heading: 'Inter', body: 'Inter' },
          layout: 'single' as const,
          sections: { showLogo: true, showCompanyDetails: true, showClientDetails: true, itemsLayout: 'table' as const },
        },
      });
      await loadData();
      toast({ title: t('common.success'), description: t('templates.savedSuccess') });
    } catch (error) {
      console.error("Error saving template:", error);
      toast({ title: t('common.error'), description: t('templates.savedError'), variant: "destructive" });
    }
  };

  const handleSelectTemplate = async (template: any) => {
    setSelectedTemplate(template);
    onSelectTemplate?.(template);
    if (user && template.id) {
      try { await updateTemplateUsage(user.uid, template.id); }
      catch (error) { console.error("Error updating template usage:", error); }
    }
  };

  const renderTemplateCard = (template: any, isUserTemplate = false) => {
    const isSelected = selectedTemplate?.id === template.id;
    const base = DEFAULT_TEMPLATES.find(t => t.id === (template.baseTemplateId || template.id));
    const PreviewComponent = PREVIEWS[base?.id || 'minimal'];

    // ✅ FIX: t() returnează string dacă cheia nu există → Array.isArray guard
    const featuresRaw = t(`templates.${template.id}.features`, { returnObjects: true });
    const features: string[] = Array.isArray(featuresRaw) ? featuresRaw : [];

    const bestForRaw = t(`templates.${template.id}.bestFor`, { returnObjects: true });
    const bestFor: string[] = Array.isArray(bestForRaw) ? bestForRaw : [];

    return (
      <Card
        key={template.id}
        className={`cursor-pointer transition-all hover:shadow-lg ${isSelected ? 'ring-2 ring-primary' : ''}`}
        onClick={() => handleSelectTemplate(template)}
      >
        <CardContent className="p-4">
          {PreviewComponent && base && (
            <PreviewComponent p={base.previewColor} a={base.accent} bg={base.bodyBg} selected={isSelected} />
          )}

          <div className="flex items-start justify-between mb-2">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: base?.previewColor || '#6366F1' }} />
                <h3 className="font-semibold text-foreground">
                  {isUserTemplate ? template.name : t(`templates.${template.id}.name`)}
                </h3>
                {isUserTemplate && template.isFavorite && <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />}
              </div>
              <p className="text-sm text-muted-foreground">
                {isUserTemplate ? template.description : t(`templates.${template.id}.description`)}
              </p>
            </div>
            {isUserTemplate && (
              <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary ml-2 flex-shrink-0">
                {template.usageCount}x {t('common.used')}
              </span>
            )}
          </div>

          {features.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-2">
              {features.slice(0, 3).map((f: string, i: number) => (
                <span key={i} className="text-xs px-2 py-0.5 rounded-md bg-secondary text-muted-foreground">{f}</span>
              ))}
            </div>
          )}

          {bestFor.length > 0 && (
            <div className="mb-3">
              <p className="text-xs text-muted-foreground mb-1">{t('templates.bestFor')}:</p>
              <div className="flex flex-wrap gap-1">
                {bestFor.map((u: string, i: number) => (
                  <span key={i} className="text-xs px-2 py-0.5 rounded-full bg-primary/5 text-primary">{u}</span>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 pt-3 border-t border-border">
            <Button variant={isSelected ? "default" : "outline"} size="sm" className="flex-1">
              {isSelected ? <><Check className="w-4 h-4 mr-2" />{t('common.selected')}</> : t('common.select')}
            </Button>
            {!isUserTemplate && (
              <Button variant="ghost" size="sm" onClick={e => { e.stopPropagation(); handleSaveTemplate(template.id); }}>
                <Save className="w-4 h-4" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  };

  if (loading) return <div className="flex items-center justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;

  return (
    <div className="space-y-6">
      {showAISuggestions && aiSuggestions.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">{t('templates.aiSuggestions')}</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            {aiSuggestions.map((suggestion, index) => {
              const template = DEFAULT_TEMPLATES.find(t => t.id === suggestion.templateId);
              if (!template) return null;
              const PreviewComponent = PREVIEWS[template.id];
              return (
                <Card key={index} className="border-primary/20">
                  <CardContent className="p-4">
                    {PreviewComponent && <PreviewComponent p={template.previewColor} a={template.accent} bg={template.bodyBg} selected={false} />}
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">{suggestion.matchScore}% {t('templates.matchScore')}</span>
                      <span className="text-xs text-muted-foreground">#{index + 1} {t('templates.recommendation')}</span>
                    </div>
                    <h4 className="font-medium text-foreground mb-1">{t(`templates.${template.id}.name`)}</h4>
                    <p className="text-xs text-muted-foreground mb-3">{suggestion.reasoning}</p>
                    <Button variant="outline" size="sm" className="w-full" onClick={() => handleSelectTemplate(template)}>{t('templates.useTemplate')}</Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* All templates grid — 10 templates */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DEFAULT_TEMPLATES.map(t => renderTemplateCard(t))}
      </div>
    </div>
  );
};

export default TemplateLibrary;