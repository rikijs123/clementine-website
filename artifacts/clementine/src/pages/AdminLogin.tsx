import React, { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { api } from "@/lib/api";

export default function AdminLogin() {
  const [, setLocation] = useLocation();
  const [setupDone, setSetupDone] = useState<boolean | null>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get("/admin/status").then((r: { setupDone: boolean }) => setSetupDone(r.setupDone)).catch(() => setSetupDone(false));
    api.get("/admin/me").then(() => setLocation("/admin")).catch(() => {});
  }, [setLocation]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!setupDone && password !== confirmPassword) {
      setError("Paroles nesakrīt");
      return;
    }
    setLoading(true);
    try {
      if (setupDone) {
        await api.post("/admin/login", { username, password });
      } else {
        await api.post("/admin/setup", { username, password });
      }
      setLocation("/admin");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Kļūda");
    } finally {
      setLoading(false);
    }
  }

  if (setupDone === null) return (
    <div className="min-h-screen flex items-center justify-center bg-[#FDF6EC]">
      <div className="w-8 h-8 border-4 border-[#F4A261] border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FDF6EC] p-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="font-['Playfair_Display'] text-3xl text-[#2D2D2D] mb-2">Clementine</h1>
          <p className="text-gray-500 text-sm">
            {setupDone ? "Ieiet administrācijā" : "Izveidot administratora kontu"}
          </p>
        </div>

        {!setupDone && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-6 text-sm text-amber-800">
            <strong>Pirmā ieejas reize:</strong> Izveidojiet lietotājvārdu un paroli. Paroli var nomainīt tikai <strong>vienu reizi</strong>.
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#2D2D2D] mb-1">Lietotājvārds</label>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#F4A261]/50"
              required
              data-testid="input-username"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#2D2D2D] mb-1">Parole</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#F4A261]/50"
              required
              minLength={6}
              data-testid="input-password"
            />
          </div>
          {!setupDone && (
            <div>
              <label className="block text-sm font-medium text-[#2D2D2D] mb-1">Apstiprināt paroli</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#F4A261]/50"
                required
                data-testid="input-confirm-password"
              />
            </div>
          )}
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#F4A261] text-white rounded-lg py-2.5 font-medium hover:bg-[#e8935a] transition-colors disabled:opacity-50"
            data-testid="button-submit"
          >
            {loading ? "Lūdzu uzgaidiet..." : setupDone ? "Ieiet" : "Izveidot kontu"}
          </button>
        </form>

        <p className="text-center mt-6">
          <a href="/" className="text-sm text-[#A8B5A0] hover:text-[#F4A261] transition-colors">← Atpakaļ uz vietni</a>
        </p>
      </div>
    </div>
  );
}
