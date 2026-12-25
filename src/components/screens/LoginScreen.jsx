import React, { useEffect, useState } from 'react';
import { ShieldCheckIcon } from '@heroicons/react/24/solid';
import {
  ModernArrowRightIcon,
  ModernSmartphoneIcon,
} from '../call/CallIcons';
import { COLORS } from '../../constants/theme';
import BrandLogo from '../common/BrandLogo';

export default function LoginScreen({ phone, onPhoneChange, onContinue }) {
  const digits = phone.replace(/\D/g, '');
  const isPhoneValid = digits.length === 10;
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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isPhoneValid) {
      onContinue();
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-white overflow-y-auto">
      {/* Top Warm Illustrated Home-to-Hostel Hero */}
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

        {/* Top Brand Header Positioned Above the Curtain */}
        <div className="relative z-10 px-5 pt-[max(14px,env(safe-area-inset-top))] sm:pt-2.5 flex items-center gap-2.5">
          <BrandLogo size={34} />
          <span className="text-[18px] font-semibold tracking-[-0.02em] text-[#110D0B]">
            Kutumb
          </span>
        </div>
      </div>

      {/* Bottom White Sheet with Curved Top Shape */}
      <form
        onSubmit={handleSubmit}
        className="relative z-10 -mt-12 sm:-mt-14 shrink-0 sm:flex-1 flex flex-col bg-white rounded-t-[28px] px-6 pt-6 pb-[max(28px,env(safe-area-inset-bottom))] sm:pb-6"
      >
        <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-[#181411] leading-tight">
          Parent sign in
        </h1>
        <p className="text-[14.5px] font-normal text-[#665C54] mt-1.5 whitespace-nowrap">
          Enter your hostel-registered number.
        </p>

        <label
          htmlFor="parent-phone-input"
          className="block text-[13.5px] font-medium text-[#181411] mt-5 mb-2"
        >
          Mobile number
        </label>

        <div className="flex items-center h-[50px] bg-white border border-[#D4D4D4] focus-within:border-[#8D432E] focus-within:ring-2 focus-within:ring-[#8D432E]/15 rounded-[16px] px-4 transition-all">
          <ModernSmartphoneIcon
            className="w-[18px] h-[18px] text-[#8D432E] mr-2.5 shrink-0"
          />
          <span className="text-[15.5px] font-medium text-[#181411] pr-3 border-r border-[#E5E5E5] select-none">
            +91
          </span>
          <input
            id="parent-phone-input"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            enterKeyHint="next"
            maxLength={10}
            value={phone}
            onChange={(e) =>
              onPhoneChange(e.target.value.replace(/\D/g, '').slice(0, 10))
            }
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
            placeholder="Enter 10-digit number"
            className="flex-1 bg-transparent pl-3 text-[16px] font-normal text-[#181411] placeholder:text-[#9E9E9E] focus:outline-none tracking-[0.01em]"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          />
        </div>

        <button
          type="submit"
          disabled={!isPhoneValid}
          className="w-full h-[50px] mt-5 rounded-[16px] text-[15.5px] font-medium flex items-center justify-center gap-2 text-white transition-all active:scale-[0.99] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#8D432E]"
          style={{
            backgroundColor: COLORS.brandPrimary,
          }}
        >
          <span>Get verification code</span>
          <ModernArrowRightIcon className="w-[18px] h-[18px]" />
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
