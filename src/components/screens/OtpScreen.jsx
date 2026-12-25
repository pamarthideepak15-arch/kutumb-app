import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheckIcon } from '@heroicons/react/24/solid';
import { COLORS } from '../../constants/theme';
import { PARENT_PROFILE } from '../../data/mockData';
import BrandLogo from '../common/BrandLogo';

export default function OtpScreen({
  phone,
  onBack,
  onVerifySuccess,
  showToast,
}) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [resendTimer, setResendTimer] = useState(29);
  const otpRefs = useRef([]);
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);

  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const onResize = () => {
      setIsKeyboardOpen(
        vv.height < window.screen.height * 0.72 ||
          window.innerHeight - vv.height > 100
      );
    };
    onResize();
    vv.addEventListener('resize', onResize);
    return () => vv.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    otpRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (resendTimer <= 0) return;
    const t = setInterval(() => setResendTimer((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [resendTimer]);

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const next = [...otp];
    next[index] = value.slice(-1);
    setOtp(next);
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    const next = Array.from({ length: 6 }, (_, i) => pasted[i] || '');
    setOtp(next);
    const focusIndex = Math.min(pasted.length, 5);
    otpRefs.current[focusIndex]?.focus();
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      otpRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < 5) {
      e.preventDefault();
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onVerifySuccess();
  };

  const isOtpComplete = otp.every((d) => d !== '');

  return (
    <div className="flex-1 flex flex-col bg-white overflow-y-auto">
      {/* Same Top Illustrated Hero */}
      <div
        className={`relative w-full bg-white overflow-hidden transition-[height] duration-200 ${
          isKeyboardOpen
            ? 'h-[104px] min-h-[104px] shrink-0'
            : 'flex-1 min-h-[130px] max-h-[48dvh] sm:max-h-none sm:flex-none sm:h-[51%] sm:min-h-[330px]'
        }`}
      >
        <img
          src="/images/login-hero.jpg"
          alt="Parents at home connecting on a video call with their child at the hostel"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />

        {/* Top Brand Header in Exact Same Position as Login */}
        <div className="relative z-10 px-5 pt-[max(14px,env(safe-area-inset-top))] sm:pt-2.5 flex items-center gap-2.5">
          <BrandLogo size={34} />
          <span className="text-[18px] font-semibold tracking-[-0.02em] text-[#110D0B]">
            Kutumb
          </span>
        </div>
      </div>

      {/* Bottom White Sheet Matching Login Sheet Geometry */}
      <form
        onSubmit={handleSubmit}
        className="relative z-10 -mt-12 sm:-mt-14 shrink-0 sm:flex-1 flex flex-col bg-white rounded-t-[28px] px-6 pt-6 pb-[max(28px,env(safe-area-inset-bottom))] sm:pb-6"
      >
        <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-[#181411] leading-tight">
          Enter verification code
        </h1>
        <p className="text-[14.5px] font-normal text-[#665C54] mt-1.5 whitespace-nowrap">
          6-digit code sent to{' '}
          <span
            className="font-medium text-[#181411]"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            +91 {phone || PARENT_PROFILE.defaultPhone || '9000000002'}
          </span>
        </p>

        {/* 6-digit OTP Inputs (Matching 50px Height & 16px Radius) */}
        <div className="grid grid-cols-6 gap-2 mt-5" onPaste={handleOtpPaste}>
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={(el) => (otpRefs.current[i] = el)}
              type="tel"
              inputMode="numeric"
              autoComplete={i === 0 ? 'one-time-code' : 'off'}
              enterKeyHint={i === 5 ? 'done' : 'next'}
              aria-label={`Digit ${i + 1}`}
              maxLength={1}
              value={digit}
              onChange={(e) => handleOtpChange(i, e.target.value)}
              onKeyDown={(e) => handleOtpKeyDown(i, e)}
              onFocus={(e) => {
                setIsKeyboardOpen(true);
                setTimeout(() => {
                  e.target
                    .closest('form')
                    ?.querySelector('button[type="submit"]')
                    ?.scrollIntoView({ block: 'end', behavior: 'smooth' });
                }, 180);
              }}
              onBlur={() => setTimeout(() => setIsKeyboardOpen(false), 120)}
              className={`h-[50px] text-center text-[20px] font-semibold rounded-[16px] border bg-white transition-all focus:outline-none focus:border-[#8D432E] focus:ring-2 focus:ring-[#8D432E]/15 ${
                digit ? 'border-[#A3A3A3] text-[#181411]' : 'border-[#D4D4D4] text-[#181411]'
              }`}
              style={{ fontVariantNumeric: 'tabular-nums' }}
            />
          ))}
        </div>

        {/* Resend & Change Number Row Above CTA */}
        <div className="flex items-center justify-between mt-3.5 text-[13px]">
          <span className="text-[#665C54]">
            {resendTimer > 0 ? (
              <>
                Resend in{' '}
                <span
                  className="font-medium text-[#181411]"
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  {resendTimer}s
                </span>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setResendTimer(30);
                  showToast('Verification code sent');
                }}
                className="font-medium text-[#8D432E] cursor-pointer focus-visible:outline-none focus-visible:underline"
              >
                Resend code
              </button>
            )}
          </span>
          <button
            type="button"
            onClick={onBack}
            className="font-medium text-[#665C54] hover:text-[#181411] cursor-pointer focus-visible:outline-none focus-visible:underline"
          >
            Change number
          </button>
        </div>

        <button
          type="submit"
          className="w-full h-[50px] mt-5 rounded-[16px] text-[15.5px] font-medium text-white transition-all active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#8D432E]"
          style={{
            backgroundColor: isOtpComplete
              ? COLORS.brandPrimary
              : COLORS.brandPrimary,
          }}
        >
          Verify &amp; Continue
        </button>

        {!isKeyboardOpen && (
          <div className="flex items-center justify-center gap-1.5 text-[12.5px] text-[#665C54] mt-auto pt-5">
            <ShieldCheckIcon className="w-4 h-4 text-[#8D432E]" />
            <span>Secured with one-time verification</span>
          </div>
        )}
      </form>
    </div>
  );
}
