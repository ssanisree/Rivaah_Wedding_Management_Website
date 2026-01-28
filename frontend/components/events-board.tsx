"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar, Users, IndianRupee, Store, Plus, X } from "lucide-react";

interface Event {
  name: string;
  dateTime: string;
  vendors: string;
  budget: string;
  guests: string;
}

export default function EventsBoard() {
  const [events, setEvents] = useState<Event[]>([
    {
      name: "Mehendi",
      dateTime: "12 Feb • 6:00 PM",
      vendors: "Decorator, Mehendi Artist",
      budget: "₹40,000",
      guests: "80",
    },
    {
      name: "Sangeet",
      dateTime: "13 Feb • 7:00 PM",
      vendors: "DJ, Lights",
      budget: "₹70,000",
      guests: "120",
    },
    {
      name: "Wedding",
      dateTime: "14 Feb • 10:00 AM",
      vendors: "Pandit, Catering",
      budget: "₹2,00,000",
      guests: "300",
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<Event>({
    name: "",
    dateTime: "",
    vendors: "",
    budget: "",
    guests: "",
  });

  const addEvent = () => {
    if (!form.name) return;
    setEvents([...events, form]);
    setForm({ name: "", dateTime: "", vendors: "", budget: "", guests: "" });
    setShowForm(false);
  };

  const formFields = [
    { key: "name" as const, label: "Event Name", placeholder: "e.g. Haldi Ceremony" },
    { key: "dateTime" as const, label: "Date & Time", placeholder: "e.g. 15 Feb • 4:00 PM" },
    { key: "vendors" as const, label: "Vendors", placeholder: "e.g. Caterer, Decorator" },
    { key: "budget" as const, label: "Budget", placeholder: "e.g. ₹50,000" },
    { key: "guests" as const, label: "Approx Guests", placeholder: "e.g. 100" },
  ];

  return (
    <div className="w-full">
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2">
        Add your events
      </h2>
      <p className="text-muted-foreground mb-10">
        Plan and organize all your wedding ceremonies in one place
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event, index) => (
          <div
            key={index}
            className="rounded-2xl p-6 bg-card border border-border shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300"
          >
            <h3 className="text-xl font-serif font-semibold text-primary mb-4">
              {event.name}
            </h3>

            <div className="space-y-3">
              <div className="flex items-start gap-3 pt-3 border-t border-border">
                <Calendar className="w-4 h-4 text-primary mt-0.5" />
                <div>
                  <p className="text-xs text-muted-foreground">Date & Time</p>
                  <p className="text-sm text-foreground">{event.dateTime}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-border">
                <Store className="w-4 h-4 text-primary mt-0.5" />
                <div>
                  <p className="text-xs text-muted-foreground">Vendors</p>
                  <p className="text-sm text-foreground">{event.vendors}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-border">
                <IndianRupee className="w-4 h-4 text-primary mt-0.5" />
                <div>
                  <p className="text-xs text-muted-foreground">Budget</p>
                  <p className="text-sm text-foreground">{event.budget}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-border">
                <Users className="w-4 h-4 text-primary mt-0.5" />
                <div>
                  <p className="text-xs text-muted-foreground">Approx Guests</p>
                  <p className="text-sm text-foreground">{event.guests}</p>
                </div>
              </div>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="flex flex-col items-center justify-center gap-3 rounded-2xl min-h-[280px] bg-secondary/50 border-2 border-dashed border-primary/30 text-primary hover:bg-secondary hover:border-primary/50 transition-all duration-300"
        >
          <Plus className="w-10 h-10" />
          <span className="font-medium">Add Event</span>
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-foreground/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-card p-6 rounded-2xl w-full max-w-md shadow-xl border border-border">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-serif font-semibold text-foreground">
                Add New Event
              </h3>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              {formFields.map((field) => (
                <div key={field.key} className="space-y-2">
                  <Label htmlFor={field.key} className="text-foreground">
                    {field.label}
                  </Label>
                  <Input
                    id={field.key}
                    placeholder={field.placeholder}
                    value={form[field.key]}
                    onChange={(e) =>
                      setForm({ ...form, [field.key]: e.target.value })
                    }
                    className="bg-background border-border focus:ring-primary"
                  />
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <Button
                variant="outline"
                onClick={() => setShowForm(false)}
                className="border-border text-foreground"
              >
                Cancel
              </Button>
              <Button
                onClick={addEvent}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Add Event
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
