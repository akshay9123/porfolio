import React, { useState } from 'react';
import { X, Send, Loader2, CheckCircle2 } from 'lucide-react';

const ContactModal = ({ isOpen, onClose }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Web3Forms API Logic
    const formPayload = {
      access_key: "196b23e4-a49a-456f-8b89-9b82e7d9b03f", // Ise hum next step mein generate karenge
      ...formData,
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formPayload),
      });

      const result = await response.json();
      if (result.success) {
        setIsSuccess(true);
        // Form reset
        setFormData({ name: '', email: '', mobile: '', subject: '', message: '' });
        // 3 second baad success message hatakar modal band kar denge
        setTimeout(() => {
          setIsSuccess(false);
          onClose();
        }, 3000);
      }
    } catch (error) {
      console.log("Email sending failed", error);
      alert("Kuch galat ho gaya bhai, baad mein try karna!");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Background Overlay */}
      <div 
        className="absolute inset-0 bg-[#030712]/90 backdrop-blur-sm" 
        onClick={onClose}
      ></div>

      {/* Modal Box */}
      <div className="bg-[#0f172a] border border-white/10 w-full max-w-lg rounded-3xl relative shadow-2xl z-10 overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            Let's <span className="text-blue-400">Connect</span>
          </h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 md:p-8">
          {isSuccess ? (
            <div className="flex flex-col items-center justify-center py-10 text-center animate-in fade-in">
              <CheckCircle2 size={64} className="text-emerald-500 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
              <p className="text-slate-400">Main jaldi hi aapse contact karunga.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Name</label>
                  <input type="text" name="name" required value={formData.name} onChange={handleChange}
                    className="w-full bg-[#030712] border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition" 
                    placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Mobile No.</label>
                  <input type="tel" name="mobile" required value={formData.mobile} onChange={handleChange}
                    className="w-full bg-[#030712] border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition" 
                    placeholder="+91 00000 00000" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Email</label>
                <input type="email" name="email" required value={formData.email} onChange={handleChange}
                  className="w-full bg-[#030712] border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition" 
                  placeholder="john@example.com" />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Subject</label>
                <input type="text" name="subject" required value={formData.subject} onChange={handleChange}
                  className="w-full bg-[#030712] border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition" 
                  placeholder="Project Inquiry / Job Offer" />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Message</label>
                <textarea name="message" required rows="4" value={formData.message} onChange={handleChange}
                  className="w-full bg-[#030712] border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition resize-none" 
                  placeholder="How can I help you?"></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-600/50 text-white font-bold py-4 rounded-xl transition shadow-lg shadow-blue-900/20 flex justify-center items-center gap-2 mt-4"
              >
                {isSubmitting ? <><Loader2 className="animate-spin" size={20} /> Sending...</> : <><Send size={20} /> Send Message</>}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactModal;