import { useEffect, useState, type FormEvent } from 'react';
import { Check, Mail, MapPin, Phone } from 'lucide-react';

interface ConsultationSectionProps {
  selectedReference: string;
  onClearReference: () => void;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  interest: string;
  appointmentType: string;
  notes: string;
}

const INTEREST_OPTIONS = [
  'Upright Monument',
  'Companion or Slant Monument',
  'Memorial Garden Bench',
  'Flush Bronze or Granite Marker',
  'Final Date Lettering / Restoration',
  'Custom Architectural Design',
];

export function ConsultationSection({
  selectedReference,
  onClearReference,
}: ConsultationSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    interest: 'Upright Monument',
    appointmentType: 'In-Studio Visit (216 E. Ellison St.)',
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedReference) {
      setForm((prev) => ({
        ...prev,
        notes: prev.notes.includes(selectedReference)
          ? prev.notes
          : `Regarding: ${selectedReference}${prev.notes ? `\n${prev.notes}` : ''}`,
      }));
      setSubmitted(false);
    }
  }, [selectedReference]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please share your name so we know how to address you.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.phone.trim() && form.phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Please enter a 10-digit phone number or leave blank.';
    }
    if (!form.notes.trim()) {
      nextErrors.notes = 'Please share a brief note about the memorial or cemetery you have in mind.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClearReference();
    setForm({
      fullName: '',
      email: '',
      phone: '',
      interest: 'Upright Monument',
      appointmentType: 'In-Studio Visit (216 E. Ellison St.)',
      notes: '',
    });
    setErrors({});
  };

  return (
    <section
      id="consultation"
      className="bg-[#F9F6F2] py-20 sm:py-24 lg:py-28 border-b border-[#242423]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Welcoming studio invitation & contact info */}
          <div className="lg:col-span-5">
            <p className="text-xs tracking-wide text-[#665159] font-medium mb-3">
              Private Consultation
            </p>
            <h2
              className="font-serif font-normal text-3xl sm:text-4xl lg:text-[2.65rem] text-[#242423] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Sit with us quietly, at your own pace.
            </h2>
            <p className="mt-5 text-[15px] sm:text-base text-[#4A4A47] leading-relaxed">
              Whether you are honoring a recent loss, planning ahead for your family, or adding a
              date to an existing stone, you are always welcome at our East Ellison Street studio
              without appointment pressure.
            </p>

            {/* Studio details */}
            <div className="mt-8 pt-6 border-t border-[#242423]/12 space-y-5 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#3D4E46] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#242423]">Workshop & Showroom</p>
                  <p className="text-[#4A4A47] mt-0.5">
                    216 East Ellison St., Burleson, TX 76028
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-[#3D4E46] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#242423]">Telephone</p>
                  <a
                    href="tel:8172952662"
                    className="text-[#4A4A47] hover:text-[#242423] underline-offset-4 hover:underline mt-0.5 inline-block tabular-nums"
                  >
                    817-295-2662
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-[#3D4E46] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#242423]">Email</p>
                  <a
                    href="mailto:info@burlesonmonuments.com"
                    className="text-[#4A4A47] hover:text-[#242423] underline-offset-4 hover:underline mt-0.5 inline-block"
                  >
                    info@burlesonmonuments.com
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#242423]/12">
              <p className="text-xs text-[#706D68]">Studio Hours</p>
              <p className="text-sm text-[#242423] mt-1">
                Monday – Friday, 9:00 AM – 5:00 PM · Saturday by Appointment
              </p>
            </div>
          </div>

          {/* Right column: Muted Mauve Mist enquiry form */}
          <div className="lg:col-span-7">
            <div className="bg-[#EFE9EC] border border-[#665159]/18 rounded-md p-6 sm:p-8 lg:p-10">
              {submitted ? (
                <div className="py-8 text-center max-w-md mx-auto">
                  <div className="w-11 h-11 rounded-full bg-[#3D4E46] text-[#F9F6F2] inline-flex items-center justify-center mb-4">
                    <Check className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#242423]">
                    Thank you, {form.fullName}.
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#4A4A47] leading-relaxed">
                    We have received your enquiry for{' '}
                    <span className="text-[#242423] font-medium">{form.interest}</span>. Our
                    studio team on East Ellison Street will respond within one business day at{' '}
                    <span className="text-[#242423]">{form.email}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-7 px-5 py-2.5 text-sm font-medium text-[#3D4E46] border border-[#3D4E46]/35 hover:bg-[#F9F6F2] rounded-md transition-colors cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="pb-4 border-b border-[#665159]/15 flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl text-[#242423]">
                      Begin a Conversation
                    </h3>
                    {selectedReference && (
                      <button
                        type="button"
                        onClick={onClearReference}
                        className="text-xs text-[#665159] hover:text-[#242423] underline underline-offset-2 cursor-pointer"
                      >
                        Clear reference ({selectedReference})
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-xs font-medium text-[#242423] mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="e.g., Eleanor Holloway"
                        aria-invalid={Boolean(errors.fullName)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F9F6F2] text-[#242423] border border-[#242423]/20 rounded-sm focus:border-[#3D4E46] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-[#7B343E]" role="alert">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-xs font-medium text-[#242423] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F9F6F2] text-[#242423] border border-[#242423]/20 rounded-sm focus:border-[#3D4E46] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#7B343E]" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-xs font-medium text-[#242423] mb-1.5"
                      >
                        Phone Number (Optional)
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="817-000-0000"
                        aria-invalid={Boolean(errors.phone)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F9F6F2] text-[#242423] border border-[#242423]/20 rounded-sm focus:border-[#3D4E46] focus:outline-none tabular-nums"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#7B343E]" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-interest"
                        className="block text-xs font-medium text-[#242423] mb-1.5"
                      >
                        Memorial Style
                      </label>
                      <select
                        id="enquiry-interest"
                        value={form.interest}
                        onChange={(e) => setForm({ ...form, interest: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F9F6F2] text-[#242423] border border-[#242423]/20 rounded-sm focus:border-[#3D4E46] focus:outline-none"
                      >
                        {INTEREST_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-appointment"
                      className="block text-xs font-medium text-[#242423] mb-1.5"
                    >
                      Preferred Conversation
                    </label>
                    <select
                      id="enquiry-appointment"
                      value={form.appointmentType}
                      onChange={(e) => setForm({ ...form, appointmentType: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F9F6F2] text-[#242423] border border-[#242423]/20 rounded-sm focus:border-[#3D4E46] focus:outline-none"
                    >
                      <option value="In-Studio Visit (216 E. Ellison St.)">
                        In-Studio Visit (216 East Ellison St.)
                      </option>
                      <option value="Telephone Conversation">Telephone Conversation</option>
                      <option value="Email Estimate & Sketch Request">
                        Email Estimate & Sketch Request
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-notes"
                      className="block text-xs font-medium text-[#242423] mb-1.5"
                    >
                      How Can We Help? *
                    </label>
                    <textarea
                      id="enquiry-notes"
                      rows={4}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="Share the cemetery name, preferred granite color, or any symbols and questions you have in mind..."
                      aria-invalid={Boolean(errors.notes)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F9F6F2] text-[#242423] border border-[#242423]/20 rounded-sm focus:border-[#3D4E46] focus:outline-none resize-y"
                    />
                    {errors.notes && (
                      <p className="mt-1.5 text-xs text-[#7B343E]" role="alert">
                        {errors.notes}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#665159]">
                      No obligation · Replies within one business day.
                    </p>
                    <button
                      type="submit"
                      className="px-6 py-3 text-sm font-medium text-[#F9F6F2] bg-[#3D4E46] hover:bg-[#2F3E37] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Send Consultation Request
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
