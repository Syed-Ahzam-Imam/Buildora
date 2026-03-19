import React from 'react';

const ContactInfoCards: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Visit Our Office Card */}
      <div className="bg-white border border-[#E6E0DA] rounded-xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-[#F0F9FF] rounded-full flex items-center justify-center flex-shrink-0">
            <span className="material-icons text-2xl text-[#1E40AF]">
              location_on
            </span>
          </div>
          <div className="flex-1">
            <h3 className="font-syne font-bold text-lg text-[#221410] mb-2">
              Visit Our Office
            </h3>
            <p className="font-manrope font-extralight text-sm text-[#4B5563] leading-relaxed mb-3">
              2000 Avenue of the Stars,<br />
              Century City, Los Angeles,<br />
              CA 90067, USA
            </p>
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-manrope font-medium text-sm text-[#1E3A8A] hover:text-[#1E3A8A] transition-colors"
            >
              <span>Get Directions</span>
              <span className="material-icons text-sm">
                arrow_forward
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Call or Email Us Card */}
      <div className="bg-white border border-[#E6E0DA] rounded-xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-[#F0F9FF] rounded-full flex items-center justify-center flex-shrink-0">
            <span className="material-icons text-2xl text-[#1E40AF]">
              phone
            </span>
          </div>
          <div className="flex-1">
            <h3 className="font-syne font-bold text-lg text-[#221410] mb-3">
              Call or Email Us
            </h3>
            <div className="space-y-2">
              <a 
                href="tel:+13055550123" 
                className="flex items-center gap-2 font-manrope font-extralight text-sm text-[#4B5563] hover:text-[#1E40AF] transition-colors"
              >
                <span className="material-icons text-base">
                  call
                </span>
                <span>+1 (305) 555-0123</span>
              </a>
              <a 
                href="mailto:hello@buildora.com" 
                className="flex items-center gap-2 font-manrope font-extralight text-sm text-[#4B5563] hover:text-[#1E40AF] transition-colors"
              >
                <span className="material-icons text-base">
                  email
                </span>
                <span>hello@buildora.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Business Hours Card */}
      <div className="bg-white border border-[#E6E0DA] rounded-xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-[#F0F9FF] rounded-full flex items-center justify-center flex-shrink-0">
            <span className="material-icons text-2xl text-[#1E40AF]">
              schedule
            </span>
          </div>
          <div className="flex-1">
            <h3 className="font-syne font-bold text-lg text-[#221410] mb-3">
              Business Hours
            </h3>
            <div className="space-y-2 font-manrope font-extralight text-sm text-[#4B5563]">
              <div className="flex justify-between items-center">
                <span>Mon - Fri:</span>
                <span className="font-medium text-[#221410]">09:00 - 18:00</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Saturday:</span>
                <span className="font-medium text-[#221410]">10:00 - 16:00</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Sunday:</span>
                <span className="font-medium text-[#221410]">Closed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfoCards;