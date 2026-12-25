import React, { useState } from 'react';
import { Check } from 'lucide-react';

type RequestType = 'table' | 'catering';

export const ReservationForm: React.FC = () => {
  const [requestType, setRequestType] = useState<RequestType>('catering');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('25');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name or organization.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!date) {
      setError('Please choose your preferred date.');
      return;
    }
    const guestCount = Number(guests);
    if (!guestCount || guestCount < 1) {
      setError('Please specify at least 1 guest.');
      return;
    }

    setError('');
    setSubmittedRef(`RH-${requestType === 'catering' ? 'CAT' : 'TBL'}-${Math.floor(100 + Math.random() * 899)}`);
  };

  if (submittedRef) {
    return (
      <div className="rounded-lg border border-[#E2E3DE] bg-white p-8">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#1B4332] text-white">
          <Check className="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 className="mt-4 font-serif text-2xl font-semibold text-[#141514]">
          Request Received
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#5A5E5A]">
          Thank you, {name}. Our hospitality desk has logged your {requestType === 'catering' ? 'private catering inquiry' : 'table reservation request'} for{' '}
          <span className="font-medium text-[#141514] tabular-nums">{guests} guests</span> on{' '}
          <span className="font-medium text-[#141514] tabular-nums">{date}</span>. Reference number:{' '}
          <span className="font-semibold text-[#141514] tabular-nums">{submittedRef}</span>.
        </p>
        <p className="mt-3 text-sm text-[#5A5E5A]">
          We will reply to <span className="font-medium text-[#141514]">{email}</span> within one business day to confirm availability and menu selections.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmittedRef(null);
            setName('');
            setEmail('');
            setDate('');
            setNotes('');
          }}
          className="mt-6 inline-flex min-h-[42px] items-center rounded-md border border-[#E2E3DE] px-4 py-2 text-sm font-medium text-[#141514] transition-colors hover:bg-[#F7F7F5]"
        >
          Send Another Request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-[#E2E3DE] bg-white p-6 sm:p-8"
      noValidate
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="font-serif text-2xl font-semibold text-[#141514]">
          Book a Table or Event
        </h3>
        <div className="inline-flex rounded-md bg-[#F7F7F5] p-1 border border-[#E2E3DE]">
          <button
            type="button"
            onClick={() => {
              setRequestType('catering');
              if (guests === '4') setGuests('25');
            }}
            className={`min-h-[36px] rounded px-3 text-xs font-medium whitespace-nowrap transition-colors ${
              requestType === 'catering'
                ? 'bg-white text-[#141514] shadow-sm'
                : 'text-[#5A5E5A] hover:text-[#141514]'
            }`}
          >
            Private Catering
          </button>
          <button
            type="button"
            onClick={() => {
              setRequestType('table');
              if (Number(guests) > 12) setGuests('4');
            }}
            className={`min-h-[36px] rounded px-3 text-xs font-medium whitespace-nowrap transition-colors ${
              requestType === 'table'
                ? 'bg-white text-[#141514] shadow-sm'
                : 'text-[#5A5E5A] hover:text-[#141514]'
            }`}
          >
            Table Booking
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="inq-name" className="block text-xs font-medium text-[#141514]">
            Full Name
          </label>
          <input
            id="inq-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-1.5 w-full rounded-md border border-[#E2E3DE] bg-[#F7F7F5]/60 px-3.5 py-2.5 text-sm text-[#141514] placeholder:text-[#8E928E] focus:border-[#1B4332] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="inq-email" className="block text-xs font-medium text-[#141514]">
            Email Address
          </label>
          <input
            id="inq-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@domain.com"
            className="mt-1.5 w-full rounded-md border border-[#E2E3DE] bg-[#F7F7F5]/60 px-3.5 py-2.5 text-sm text-[#141514] placeholder:text-[#8E928E] focus:border-[#1B4332] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="inq-date" className="block text-xs font-medium text-[#141514]">
            Preferred Date
          </label>
          <input
            id="inq-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-[#E2E3DE] bg-[#F7F7F5]/60 px-3.5 py-2.5 text-sm text-[#141514] tabular-nums focus:border-[#1B4332] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="inq-guests" className="block text-xs font-medium text-[#141514]">
            Estimated Guests
          </label>
          <input
            id="inq-guests"
            type="number"
            min={1}
            max={requestType === 'catering' ? 120 : 16}
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-[#E2E3DE] bg-[#F7F7F5]/60 px-3.5 py-2.5 text-sm text-[#141514] tabular-nums focus:border-[#1B4332] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="inq-notes" className="block text-xs font-medium text-[#141514]">
          {requestType === 'catering'
            ? 'Menu Preferences & Event Details'
            : 'Seating or Dietary Notes'}
        </label>
        <textarea
          id="inq-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={
            requestType === 'catering'
              ? 'Tell us about your event style, dietary requests, or favorite trays...'
              : 'Allergies, celebration details, or preferred seating time...'
          }
          className="mt-1.5 w-full resize-none rounded-md border border-[#E2E3DE] bg-[#F7F7F5]/60 px-3.5 py-2.5 text-sm text-[#141514] placeholder:text-[#8E928E] focus:border-[#1B4332] focus:bg-white focus:outline-none"
        />
      </div>

      {error && (
        <p role="alert" className="mt-3 text-xs font-medium text-[#8B2626]">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="mt-5 w-full min-h-[44px] rounded-md bg-[#1B4332] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#133124] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
      >
        {requestType === 'catering' ? 'Request Catering Quote' : 'Request Table Reservation'}
      </button>
    </form>
  );
};
