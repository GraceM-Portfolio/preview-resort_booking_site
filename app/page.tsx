"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  CheckCircle2, ArrowRight, Star, Calendar, Clock, User, Mail, 
  MessageSquare, Trash2, X, Wifi, Dumbbell, Sparkles, Utensils, 
  Waves, Mountain, Coffee, Sun, MapPin
} from "lucide-react";

// Resort navigation
const navItems = ["Suites", "Experiences", "Gallery", "FAQ"];
const trustedLogos = ["Forbes Travel Guide", "Condé Nast", "Luxury Lifestyle", "World's Best Awards"];

// Premium resort features
const features = [
  {
    title: "Infinity Pool",
    description: "Overlooking the ocean with private cabanas and sunset service.",
    icon: Waves,
    image: "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=600&h=400&fit=crop",
    color: "text-slate-700"
  },
  {
    title: "Private Beach Access",
    description: "Two miles of pristine white sand, reserved for guests only.",
    icon: Sun,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop",
    color: "text-slate-700"
  },
  {
    title: "Michelin Dining",
    description: "Three signature restaurants helmed by award‑winning chefs.",
    icon: Utensils,
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop",
    color: "text-slate-700"
  }
];

// Steps to book
const steps = ["Select your dates", "Choose accommodation", "Confirm & arrive"];

// Suite packages
const pricingTiers = [
  { 
    name: "Ocean View Suite", 
    price: "$495", 
    description: "650 sq ft with floor‑to‑ceiling windows.", 
    features: ["King bed", "Marble bathroom", "Private terrace", "Breakfast included"], 
    cta: "Book Now", 
    popular: false,
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&h=400&fit=crop"
  },
  { 
    name: "Beachfront Villa", 
    price: "$895", 
    description: "Direct beach access + plunge pool.", 
    features: ["Butler service", "Outdoor shower", "Daily spa credit", "Sunset cocktails"], 
    cta: "Book Villa", 
    popular: true,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop"
  },
  { 
    name: "Presidential Residence", 
    price: "$2,200", 
    description: "3‑bedroom with private chef.", 
    features: ["Private pool", "Cinema room", "Personal trainer", "Airport transfer"], 
    cta: "Inquire", 
    popular: false,
    image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=600&h=400&fit=crop"
  }
];

const testimonials = [
  { quote: "The most refined experience we've ever had. Every detail, from the welcome champagne to the turndown service, was flawless.", author: "Elizabeth & William", role: "Frequent luxury travelers" },
  { quote: "The beachfront villa exceeded every expectation. We’re already planning our return for next season.", author: "Michael Cheng", role: "Managing Director, Asia Pacific" }
];

const faqs = [
  { q: "What is the cancellation policy?", a: "Complimentary cancellation up to 14 days before arrival. Within 14 days, a one‑night deposit is retained." },
  { q: "Do you offer airport transfers?", a: "Yes – we arrange private luxury vehicles or helicopter transfers upon request." },
  { q: "Is the resort family‑friendly?", a: "Absolutely. We have a kids' club, family suites, and babysitting services." }
];

// Helper
const formatDate = (date: Date) => date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

const availableTimeSlots = ["9:00 AM", "11:00 AM", "1:00 PM", "3:00 PM", "5:00 PM"]; // check‑in times

interface Booking {
  id: string;
  date: string;
  time: string;
  name: string;
  email: string;
  notes: string;
  createdAt: string;
}

export default function Home() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [bookingSuccess, setBookingSuccess] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  useEffect(() => {
    const stored = localStorage.getItem("resort_premium_bookings");
    if (stored) setBookings(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem("resort_premium_bookings", JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    if (bookingSuccess) setTimeout(() => setBookingSuccess(null), 4000);
    if (errorMessage) setTimeout(() => setErrorMessage(null), 4000);
  }, [bookingSuccess, errorMessage]);

  const isSlotBooked = (date: Date, time: string): boolean => {
    const dateStr = date.toISOString().split('T')[0];
    return bookings.some(b => b.date === dateStr && b.time === time);
  };

  const getAvailableSlots = () => {
    if (!selectedDate) return [];
    return availableTimeSlots.filter(time => !isSlotBooked(selectedDate, time));
  };

  const handleBooking = () => {
    if (!selectedDate) { setErrorMessage("Please select a check‑in date"); return; }
    if (!selectedTime) { setErrorMessage("Please select an arrival time"); return; }
    if (!name.trim()) { setErrorMessage("Please enter your full name"); return; }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMessage("Please enter a valid email address");
      return;
    }
    if (isSlotBooked(selectedDate, selectedTime)) {
      setErrorMessage("This arrival slot has just been reserved. Please choose another time.");
      return;
    }
    const newBooking: Booking = {
      id: crypto.randomUUID(),
      date: selectedDate.toISOString().split('T')[0],
      time: selectedTime,
      name: name.trim(),
      email: email.trim(),
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };
    setBookings(prev => [...prev, newBooking]);
    setBookingSuccess(`✓ Reservation confirmed. A confirmation has been sent to ${email}. We look forward to welcoming you.`);
    setSelectedTime(null);
    setName("");
    setEmail("");
    setNotes("");
  };

  const cancelBooking = (id: string) => {
    setBookings(prev => prev.filter(b => b.id !== id));
    setBookingSuccess("Reservation cancelled. We hope to host you another time.");
  };

  // Calendar helpers (weekdays only, no past dates)
  const getDaysInMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const getFirstDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  const isWeekend = (date: Date) => [0, 6].includes(date.getDay());
  const isPastDate = (date: Date) => {
    const today = new Date(); today.setHours(0,0,0,0);
    return date < today;
  };
  const isDateDisabled = (date: Date) => isWeekend(date) || isPastDate(date);

  const handleDateSelect = (day: number) => {
    const newDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    if (isDateDisabled(newDate)) return;
    setSelectedDate(newDate);
    setSelectedTime(null);
  };

  const changeMonth = (inc: number) => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + inc, 1));
    setSelectedDate(null);
    setSelectedTime(null);
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDay(currentMonth);
    const days = [];
    for (let i = 0; i < firstDay; i++) days.push(<div key={`empty-${i}`} className="h-10 w-10" />);
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
      const isSelected = selectedDate?.toDateString() === date.toDateString();
      const isDisabled = isDateDisabled(date);
      const hasBooking = bookings.some(b => b.date === date.toISOString().split('T')[0]);
      days.push(
        <button
          key={day}
          onClick={() => handleDateSelect(day)}
          disabled={isDisabled}
          className={`h-10 w-10 rounded-full text-sm font-medium transition-all flex items-center justify-center relative
            ${isDisabled ? 'text-gray-300 dark:text-gray-700 cursor-not-allowed bg-gray-50 dark:bg-gray-800' : 'hover:bg-amber-100 dark:hover:bg-amber-900/40 cursor-pointer'}
            ${isSelected ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30' : ''}
            ${!isDisabled && !isSelected && hasBooking ? 'border-2 border-amber-400 bg-amber-50 dark:bg-amber-950/30' : ''}
          `}
        >
          {day}
          {hasBooking && !isSelected && !isDisabled && (
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-amber-600 rounded-full"></span>
          )}
        </button>
      );
    }
    return days;
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      {/* Header - minimalist premium */}
      <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/90 backdrop-blur-xl supports-[backdrop-filter]:bg-white/70 dark:bg-gray-950/80">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-amber-600 flex items-center justify-center text-white text-sm font-serif">R</div>
            <span className="text-xl font-light tracking-wide text-gray-800 dark:text-white">The Haven</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-gray-600 hover:text-amber-600 transition-colors">
                {item}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="hidden md:inline-flex text-gray-600">My Stays</Button>
            <Button size="sm" className="bg-amber-600 text-white shadow-md hover:bg-amber-700 transition-all">Reserve</Button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero - full width image overlay */}
        <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center bg-black/40">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600&h=900&fit=crop" 
              alt="Luxury resort" 
              className="w-full h-full object-cover brightness-75"
            />
          </div>
          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 mb-6">
              <Sparkles className="h-3 w-3 text-amber-300" />
              <span className="text-xs uppercase tracking-wider text-white">World’s Best Awards 2026</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-light tracking-tight text-white leading-[1.2] drop-shadow-xl">
              Where the horizon meets <br className="hidden md:block" />your soul
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mt-6">
              An exclusive coastal sanctuary – private villas, culinary artistry, and service beyond compare.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white shadow-lg rounded-full px-8">View Availability</Button>
              <Button 
  variant="outline" 
  size="lg" 
  className="bg-white text-gray-800 border-gray-300 hover:bg-gray-50 rounded-full px-8"
>
  Explore Suites
</Button>
            </div>
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
              <MapPin className="h-5 w-5 text-white opacity-70" />
            </div>
          </div>
        </section>

        {/* Booking widget - elevated card */}
        <section id="booking" className="container mx-auto px-4 -mt-16 relative z-20">
          <div className="max-w-5xl mx-auto">
            <Card className="border-0 shadow-2xl rounded-2xl overflow-hidden bg-white dark:bg-gray-900">
              <div className="grid md:grid-cols-2 divide-x divide-gray-200 dark:divide-gray-800">
                {/* Calendar Section */}
                <div className="p-6 md:p-8">
                  <h3 className="text-lg font-semibold flex items-center gap-2 mb-6"><Calendar className="h-5 w-5 text-amber-600" /> Select your dates</h3>
                  
                  {bookingSuccess && (
                    <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">{bookingSuccess}</div>
                  )}
                  {errorMessage && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">{errorMessage}</div>
                  )}

                  <div className="flex items-center justify-between mb-4">
                    <Button variant="outline" size="sm" onClick={() => changeMonth(-1)} className="h-8 w-8 p-0">←</Button>
                    <span className="font-medium">{currentMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span>
                    <Button variant="outline" size="sm" onClick={() => changeMonth(1)} className="h-8 w-8 p-0">→</Button>
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-gray-500 mb-2">
                    <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
                  </div>
                  <div className="grid grid-cols-7 gap-1 place-items-center mb-6">
                    {renderCalendar()}
                  </div>
                  <div className="flex justify-center gap-4 text-xs text-gray-500 mb-6">
                    <span className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-amber-100 border border-amber-400"></div> Limited availability</span>
                    <span className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-amber-600"></div> Selected</span>
                    <span className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-gray-200"></div> Unavailable</span>
                  </div>
                  <Separator className="my-4" />
                  <div>
                    <h4 className="font-medium mb-3 flex items-center gap-2"><Clock className="h-4 w-4 text-amber-600" /> Arrival time</h4>
                    {selectedDate ? (
                      <div className="grid grid-cols-2 gap-2">
                        {getAvailableSlots().length ? getAvailableSlots().map(time => (
                          <button key={time} onClick={() => setSelectedTime(time)} className={`py-2 px-3 rounded-lg border text-sm transition-all ${selectedTime === time ? 'bg-amber-600 text-white border-amber-600' : 'border-gray-300 hover:border-amber-400 hover:bg-amber-50'}`}>{time}</button>
                        )) : <p className="text-sm text-gray-500 col-span-2 text-center py-2">No arrival slots available. Please choose another date.</p>}
                      </div>
                    ) : <p className="text-sm text-gray-500">First, select a check‑in date from the calendar.</p>}
                  </div>
                </div>

                {/* Guest Details */}
                <div className="p-6 md:p-8">
                  <h3 className="text-lg font-semibold flex items-center gap-2 mb-6"><User className="h-5 w-5 text-amber-600" /> Guest details</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium block mb-1">Full name</label>
                      <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="First & Last" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 outline-none" />
                    </div>
                    <div>
                      <label className="text-sm font-medium block mb-1">Email address</label>
                      <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="hello@example.com" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 outline-none" />
                    </div>
                    <div>
                      <label className="text-sm font-medium block mb-1">Special requests (optional)</label>
                      <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Dietary preferences, room location, celebrations..." rows={3} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 outline-none resize-none" />
                    </div>
                    <Button onClick={handleBooking} className="w-full bg-amber-600 hover:bg-amber-700 text-white shadow-md" disabled={!selectedDate || !selectedTime || !name || !email}>
                      Complete reservation <CheckCircle2 className="h-4 w-4 ml-2" />
                    </Button>
                    <p className="text-xs text-center text-gray-500 mt-2">No deposit required. Cancel free up to 14 days prior.</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* My reservations */}
        <section className="container mx-auto px-4 py-16">
          <Card className="max-w-4xl mx-auto border border-gray-200 shadow-sm">
            <CardHeader><CardTitle className="text-xl">Your upcoming stays</CardTitle><CardDescription>Manage your reservations</CardDescription></CardHeader>
            <CardContent>
              {bookings.length === 0 ? (
                <div className="text-center py-8 text-gray-500"><Calendar className="h-12 w-12 mx-auto mb-3 opacity-30" /><p>No upcoming reservations. Use the widget above to book your escape.</p></div>
              ) : (
                <div className="space-y-3">
                  {bookings.map(b => (
                    <div key={b.id} className="flex justify-between items-center p-4 rounded-lg border border-gray-200 bg-gray-50/50">
                      <div>
                        <p className="font-semibold">{formatDate(new Date(b.date))} at {b.time}</p>
                        <p className="text-sm text-gray-600">{b.name} — {b.email}</p>
                        {b.notes && <p className="text-xs text-gray-500 mt-1">Note: {b.notes}</p>}
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => cancelBooking(b.id)} className="text-red-500 hover:text-red-700"><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </section>

        {/* Trusted by */}
        <section className="container mx-auto px-4 py-8 border-t border-gray-200">
          <p className="text-center text-xs uppercase tracking-wider text-gray-500">Recognized by</p>
          <div className="flex flex-wrap justify-center gap-8 mt-6 opacity-60">
            {trustedLogos.map(logo => <span key={logo} className="text-sm font-light text-gray-500">{logo}</span>)}
          </div>
        </section>

        {/* Features with images */}
        <section id="experiences" className="container mx-auto px-4 py-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-light tracking-tight">Unforgettable experiences</h2>
            <p className="text-gray-600 mt-3">Discover the essence of coastal luxury.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div key={i} className="group relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all">
                <img src={f.image} alt={f.title} className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 text-white">
                  <div className="flex items-center gap-2 mb-2"><f.icon className="h-5 w-5" /><h3 className="text-xl font-semibold">{f.title}</h3></div>
                  <p className="text-sm text-gray-200">{f.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="bg-gray-50 dark:bg-gray-900 py-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-serif font-light mb-4">How to reserve</h2>
            <p className="text-gray-600 max-w-md mx-auto mb-12">Three simple steps to your dream getaway</p>
            <div className="grid md:grid-cols-3 gap-12 max-w-4xl mx-auto">
              {steps.map((step, i) => (
                <div key={i}>
                  <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-xl font-semibold mx-auto mb-4">{i+1}</div>
                  <h3 className="font-medium">{step}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Suites (pricing) */}
        <section id="suites" className="container mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-light">Curated accommodations</h2>
            <p className="text-gray-600 mt-2">Each space thoughtfully designed for comfort and beauty.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, i) => (
              <Card key={i} className={`overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all ${tier.popular ? 'ring-2 ring-amber-500' : ''}`}>
                <img src={tier.image} alt={tier.name} className="w-full h-56 object-cover" />
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-xl">{tier.name}</CardTitle>
                    {tier.popular && <Badge className="bg-amber-600 text-white">Most sought‑after</Badge>}
                  </div>
                  <CardDescription>{tier.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-semibold text-amber-700 mb-4">{tier.price}<span className="text-sm font-normal text-gray-500"> / night</span></div>
                  <ul className="space-y-2 mb-6">
                    {tier.features.map((f, j) => <li key={j} className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-green-600"/>{f}</li>)}
                  </ul>
                  <Button variant={tier.popular ? "default" : "outline"} className={`w-full ${tier.popular ? 'bg-amber-600 hover:bg-amber-700' : 'border-amber-600 text-amber-700 hover:bg-amber-50'}`}>{tier.cta}</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-gray-50 dark:bg-gray-900 py-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-serif font-light mb-2">What our guests say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-12">Words from those who have stayed with us</p>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {testimonials.map((t, i) => (
                <Card key={i} className="border-0 shadow-sm bg-white dark:bg-gray-800">
                  <CardContent className="pt-8">
                    <div className="flex gap-1 mb-4">{[...Array(5)].map((_,j)=><Star key={j} className="h-4 w-4 fill-amber-500 text-amber-500"/>)}</div>
                    <p className="italic text-gray-700 dark:text-gray-300">“{t.quote}”</p>
                    <div className="mt-4"><p className="font-medium">{t.author}</p><p className="text-sm text-gray-500">{t.role}</p></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="container mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-light">Frequently asked questions</h2>
            <p className="text-gray-600 mt-2">Everything you need to know before your arrival.</p>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, i) => (
              <Card key={i} className="border border-gray-200 shadow-sm">
                <CardHeader><CardTitle className="text-lg font-medium">{faq.q}</CardTitle><CardDescription>{faq.a}</CardDescription></CardHeader>
              </Card>
            ))}
          </div>
        </section>

        {/* Final CTA with image background */}
        <section className="relative py-24 bg-black/70 text-white">
          <div className="absolute inset-0 z-0">
            <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&h=600&fit=crop" alt="Luxury resort sunset" className="w-full h-full object-cover brightness-50" />
          </div>
          <div className="relative z-10 text-center px-4">
            <h2 className="text-3xl md:text-4xl font-serif font-light mb-4">Your escape awaits</h2>
            <p className="text-gray-200 max-w-lg mx-auto mb-8">Book directly for exclusive perks – room upgrade, spa credit, and late checkout.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white rounded-full px-8">Reserve your stay</Button>
              <Button variant="outline" size="lg" className="border-white text-black hover:bg-white/10 rounded-full px-8">Contact concierge</Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-200 bg-white dark:bg-gray-950 py-12">
        <div className="container mx-auto px-4 text-center text-sm text-gray-500">
          <p>© 2026 The Haven Resort. Where luxury meets serenity.</p>
          <div className="flex justify-center gap-6 mt-4">
            <a href="#" className="hover:text-amber-600">Privacy</a>
            <a href="#" className="hover:text-amber-600">Terms</a>
            <a href="#" className="hover:text-amber-600">Accessibility</a>
          </div>
        </div>
      </footer>
    </div>
  );
}