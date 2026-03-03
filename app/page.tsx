"use client";
import React, { useState, useEffect } from "react";
import { supabase } from "./supabase";

export default function Home() {
  const [not, setNot] = useState("");
  const [notlar, setNotlar] = useState<any[]>([]);
  const [duzenlenenId, setDuzenlenenId] = useState<number | null>(null);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    const { data, error } = await supabase
      .from('notes')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) setNotlar(data);
  };

  const notKaydet = async () => {
    if (not.trim() === "") return;

    if (duzenlenenId) {
      // GÜNCELLEME (UPDATE) MANTIĞI
      const { error } = await supabase
        .from('notes')
        .update({ content: not })
        .eq('id', duzenlenenId);

      if (!error) {
        setNotlar(notlar.map(n => n.id === duzenlenenId ? { ...n, content: not } : n));
        setDuzenlenenId(null);
        setNot("");
      }
    } else {
      // YENİ EKLEME (INSERT) MANTIĞI
      const { data, error } = await supabase
        .from('notes')
        .insert([{ content: not }])
        .select();

      if (!error && data) {
        setNotlar([data[0], ...notlar]);
        setNot("");
      }
    }
  };

  const duzenleModunaGec = (n: any) => {
    setNot(n.content);
    setDuzenlenenId(n.id);
  };

  const notSil = async (id: number) => {
    const { error } = await supabase.from('notes').delete().eq('id', id);
    if (!error) setNotlar(notlar.filter((n) => n.id !== id));
  };

  return (
    <main style={{ padding: "50px", fontFamily: 'sans-serif', maxWidth: "600px", margin: "0 auto" }}>
      <h1 style={{ textAlign: "center", color: "#333" }}>📓 Not Defterim</h1>
      
      <div style={{ display: "flex", gap: "10px", marginBottom: "30px" }}>
        <input 
          type="text" 
          value={not} 
          onChange={(e) => setNot(e.target.value)}
          placeholder={duzenlenenId ? "Notu düzenle..." : "Yeni bir not ekle..."}
          style={{ padding: "12px", flex: 1, borderRadius: "8px", border: "2px solid #0070f3", fontSize: "16px", color: "black" }}
        />
        <button 
          onClick={notKaydet}
          style={{ padding: "12px 25px", backgroundColor: duzenlenenId ? "#f5a623" : "#0070f3", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" }}
        >
          {duzenlenenId ? "Güncelle" : "Ekle"}
        </button>
        {duzenlenenId && (
          <button onClick={() => {setDuzenlenenId(null); setNot("");}} style={{ background: "none", border: "none", color: "#666", cursor: "pointer" }}>İptal</button>
        )}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        {notlar.map((n) => (
          <div key={n.id} style={{ padding: "20px", backgroundColor: "#fff", borderRadius: "12px", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", border: "1px solid #f0f0f0" }}>
            <span style={{ color: "#333", fontSize: "16px" }}>{n.content}</span>
            <div style={{ display: "flex", gap: "10px" }}>
              <button 
                onClick={() => duzenleModunaGec(n)}
                style={{ backgroundColor: "#0070f3", color: "white", border: "none", borderRadius: "6px", padding: "8px 12px", cursor: "pointer" }}
              >
                ✏️ Düzenle
              </button>
              <button 
                onClick={() => notSil(n.id)}
                style={{ backgroundColor: "#ff4d4f", color: "white", border: "none", borderRadius: "6px", padding: "8px 12px", cursor: "pointer" }}
              >
                🗑️ Sil
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
