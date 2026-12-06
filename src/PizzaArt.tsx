// Original, local SVG illustration. Decorative; all meaning is conveyed in adjacent text.
export function PizzaArt() {
  return (
    <svg viewBox="0 0 560 420" fill="none" aria-hidden="true" className="pizza-art">
      <defs>
        <radialGradient id="cheese">
          <stop stopColor="#FFE6A2" />
          <stop offset="1" stopColor="#F8C65E" />
        </radialGradient>
        <linearGradient
          id="crust"
          x1="130"
          y1="100"
          x2="440"
          y2="330"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#ECA45C" />
          <stop offset="1" stopColor="#C96C2C" />
        </linearGradient>
        <filter id="plate-shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="15" stdDeviation="15" floodColor="#6C4B28" floodOpacity=".14" />
        </filter>
      </defs>
      <path
        d="M65 141c17-42 72-61 121-33M461 271c-10 45-41 61-73 66"
        stroke="currentColor"
        opacity=".12"
        strokeWidth="2"
        strokeDasharray="5 7"
      />
      <ellipse cx="298" cy="242" rx="165" ry="137" fill="#DDD9CB" opacity=".4" />
      <g transform="rotate(-13 290 220)" filter="url(#plate-shadow)">
        <ellipse cx="291" cy="219" rx="169" ry="146" fill="#FFFDF8" />
        <ellipse cx="291" cy="219" rx="152" ry="130" stroke="#E5E0D3" strokeWidth="2" />
        <path
          d="M290 95a135 119 0 1 0 122 169L290 219l115-55A135 119 0 0 0 290 95Z"
          fill="url(#crust)"
        />
        <path
          d="M290 108a122 106 0 1 0 108 151l-108-40 102-51A122 106 0 0 0 290 108Z"
          fill="#C64E2B"
        />
        <path
          d="M290 115a115 99 0 1 0 99 141l-99-37 95-47A115 99 0 0 0 290 115Z"
          fill="url(#cheese)"
        />
        <path
          d="m290 219-91-67m91 67-115 34m115-34-18 102m18-102 42-93"
          stroke="#DA8B35"
          strokeWidth="2.5"
        />
        <g fill="#C94E32" stroke="#B43E29" strokeWidth="2">
          <ellipse cx="248" cy="151" rx="16" ry="14" />
          <ellipse cx="202" cy="213" rx="16" ry="14" />
          <ellipse cx="252" cy="276" rx="16" ry="14" />
          <ellipse cx="329" cy="279" rx="16" ry="14" />
          <ellipse cx="338" cy="155" rx="15" ry="13" />
        </g>
        <g fill="#EF9870">
          <circle cx="243" cy="148" r="3" />
          <circle cx="253" cy="155" r="2.5" />
          <circle cx="199" cy="208" r="3" />
          <circle cx="207" cy="218" r="2" />
          <circle cx="247" cy="277" r="3" />
          <circle cx="332" cy="275" r="3" />
          <circle cx="335" cy="153" r="3" />
        </g>
        <g fill="#3D7650">
          <path d="M235 201q-21-28 7-31 13 16-7 31Z" />
          <path d="M297 144q-3-27 21-20 6 18-21 20Z" />
          <path d="M308 304q-23-15-1-27 18 8 1 27Z" />
          <path d="M185 256q-1-27 22-18 4 18-22 18Z" />
          <path d="M280 241q-3-27 20-20 7 17-20 20Z" />
        </g>
        <g fill="#FFF3CE">
          <ellipse cx="224" cy="246" rx="9" ry="6" />
          <ellipse cx="285" cy="175" rx="8" ry="6" />
          <ellipse cx="327" cy="244" rx="8" ry="6" />
        </g>
        <g fill="#A0652E" opacity=".55">
          <circle cx="175" cy="184" r="3" />
          <circle cx="235" cy="111" r="3" />
          <circle cx="182" cy="280" r="3" />
          <circle cx="290" cy="328" r="3" />
          <circle cx="356" cy="114" r="3" />
        </g>
      </g>
      <g transform="translate(47 -20) rotate(-12 351 218)">
        <path d="m300 218 115-57q24 37 6 88Z" fill="url(#crust)" />
        <path d="m300 218 105-49q17 28 7 68Z" fill="#C64E2B" />
        <path d="m302 218 99-44q15 25 5 58Z" fill="url(#cheese)" />
        <ellipse cx="370" cy="203" rx="14" ry="13" fill="#C94E32" />
        <path d="M391 223q-15-21 8-24 12 14-8 24Z" fill="#3D7650" />
        <path
          d="M346 226q-1 32-8 15l-1-17"
          stroke="#F7C967"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>
      <g transform="rotate(-9 128 99)">
        <rect x="48" y="74" width="153" height="45" rx="12" fill="#355C47" />
        <text x="66" y="102" fill="#FFFDF5" fontFamily="monospace" fontSize="17">
          {'{ clean: true }'}
        </text>
      </g>
      <g transform="rotate(8 419 341)">
        <rect x="347" y="316" width="150" height="49" rx="12" fill="#F5E8D8" />
        <circle cx="371" cy="340" r="10" fill="#D95130" />
        <path d="m366 340 3 3 6-7" stroke="white" strokeWidth="2" />
        <text x="390" y="345" fill="#593821" fontFamily="sans-serif" fontSize="14" fontWeight="700">
          freshly refactored
        </text>
      </g>
      <path
        d="m462 94 4 12 12 4-12 4-4 12-4-12-12-4 12-4Zm-352 203 3 9 9 3-9 3-3 9-3-9-9-3 9-3Z"
        fill="#D98C4C"
      />
      <path d="M437 72q12-23 20-10-16 3-20 10Zm-9-9q-13-22-1-24 10 8 1 24Z" fill="#517750" />
      <circle cx="92" cy="176" r="4" fill="#D95130" opacity=".6" />
      <circle cx="482" cy="286" r="4" fill="#73946E" />
    </svg>
  );
}
