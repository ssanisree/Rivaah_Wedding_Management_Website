"use client";

import React from "react"

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pencil, Trash2, Plus, Wallet, TrendingUp, PiggyBank } from "lucide-react";

interface BudgetItem {
  id: number;
  category: string;
  estimated: number;
  actual: number;
}

export default function BudgetTracker() {
  const [items, setItems] = useState<BudgetItem[]>([
    { id: 1, category: "Catering", estimated: 300000, actual: 320000 },
    { id: 2, category: "Venue", estimated: 500000, actual: 480000 },
    { id: 3, category: "Decor", estimated: 150000, actual: 120000 },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState({ category: "", estimated: "", actual: "" });

  const totalEstimated = useMemo(() => items.reduce((s, i) => s + i.estimated, 0), [items]);
  const totalActual = useMemo(() => items.reduce((s, i) => s + i.actual, 0), [items]);
  const remaining = totalEstimated - totalActual;

  const statusFor = (item: BudgetItem) => {
    if (item.actual > item.estimated) return "over";
    if (item.actual < item.estimated) return "under";
    return "on";
  };

  const openAdd = () => {
    setEditingId(null);
    setForm({ category: "", estimated: "", actual: "" });
    setShowForm(true);
  };

  const openEdit = (item: BudgetItem) => {
    setEditingId(item.id);
    setForm({ category: item.category, estimated: String(item.estimated), actual: String(item.actual) });
    setShowForm(true);
  };

  const saveItem = () => {
    if (!form.category || !form.estimated || !form.actual) return;

    if (editingId) {
      setItems(items.map(i => i.id === editingId ? { ...i, category: form.category, estimated: +form.estimated, actual: +form.actual } : i));
    } else {
      setItems([...items, { id: Date.now(), category: form.category, estimated: +form.estimated, actual: +form.actual }]);
    }
    setShowForm(false);
  };

  const deleteItem = (id: number) => setItems(items.filter(i => i.id !== id));

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-8">Budget Tracker</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <SummaryCard 
          title="Total Budget" 
          value={totalEstimated} 
          icon={<Wallet className="w-5 h-5" />}
          variant="default"
        />
        <SummaryCard 
          title="Spent" 
          value={totalActual} 
          icon={<TrendingUp className="w-5 h-5" />}
          variant="spent"
        />
        <SummaryCard 
          title="Remaining" 
          value={remaining} 
          icon={<PiggyBank className="w-5 h-5" />}
          variant="remaining"
        />
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-6 py-4 text-left font-semibold text-foreground">Category</th>
                <th className="px-6 py-4 text-left font-semibold text-foreground">Estimated</th>
                <th className="px-6 py-4 text-left font-semibold text-foreground">Actual</th>
                <th className="px-6 py-4 text-left font-semibold text-foreground">Status</th>
                <th className="px-6 py-4 text-right font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => {
                const status = statusFor(item);
                return (
                  <tr key={item.id} className="border-t border-border hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4 text-foreground font-medium">{item.category}</td>
                    <td className="px-6 py-4 text-muted-foreground">₹{item.estimated.toLocaleString("en-IN")}</td>
                    <td className="px-6 py-4 text-muted-foreground">₹{item.actual.toLocaleString("en-IN")}</td>
                    <td className="px-6 py-4">
                      <StatusBadge status={status} />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2 justify-end">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => openEdit(item)}
                          className="h-8 w-8 text-muted-foreground hover:text-primary"
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => deleteItem(item.id)}
                          className="h-8 w-8 text-muted-foreground hover:text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-10 flex justify-center">
        <Button 
          onClick={openAdd} 
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-full"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Budget Item
        </Button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-foreground/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-card p-6 rounded-xl w-full max-w-md border border-border shadow-xl">
            <h2 className="font-serif text-xl font-semibold text-foreground mb-6">
              {editingId ? "Edit" : "Add"} Budget Item
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Category</label>
                <Input 
                  placeholder="e.g., Photography" 
                  value={form.category} 
                  onChange={e => setForm({ ...form, category: e.target.value })} 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Estimated Amount (₹)</label>
                <Input 
                  placeholder="e.g., 100000" 
                  type="number" 
                  value={form.estimated} 
                  onChange={e => setForm({ ...form, estimated: e.target.value })} 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Actual Amount (₹)</label>
                <Input 
                  placeholder="e.g., 95000" 
                  type="number" 
                  value={form.actual} 
                  onChange={e => setForm({ ...form, actual: e.target.value })} 
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <Button variant="outline" onClick={() => setShowForm(false)}>
                Cancel
              </Button>
              <Button onClick={saveItem} className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Save
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryCard({ 
  title, 
  value, 
  icon,
  variant 
}: { 
  title: string; 
  value: number; 
  icon: React.ReactNode;
  variant: "default" | "spent" | "remaining";
}) {
  const variantStyles = {
    default: "text-foreground",
    spent: "text-amber-700",
    remaining: "text-emerald-700",
  };

  return (
    <div className="rounded-xl p-6 bg-card border border-border shadow-sm">
      <div className="flex items-center gap-2 text-muted-foreground mb-2">
        {icon}
        <p className="text-sm">{title}</p>
      </div>
      <p className={`text-2xl font-bold ${variantStyles[variant]}`}>
        ₹{value.toLocaleString("en-IN")}
      </p>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  if (status === "over") {
    return (
      <span className="inline-flex px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
        Over Budget
      </span>
    );
  }
  if (status === "under") {
    return (
      <span className="inline-flex px-3 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-700">
        Under Budget
      </span>
    );
  }
  return (
    <span className="inline-flex px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
      On Track
    </span>
  );
}
