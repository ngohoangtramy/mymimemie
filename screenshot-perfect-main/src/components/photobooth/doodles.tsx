import { hamsterSvg } from "@/lib/photobooth";
export function Hamster({ kind = 0 }: { kind?: number }) {
  return (
    <span
      className="hamster"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: hamsterSvg(kind) }}
    />
  );
}
export function StripIcon() {
  return (
    <svg
      viewBox="0 0 32 38"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    >
      <path d="m7 3 20 2-3 31-20-2Z" />
      <path d="m10 7 12 1-1 7-12-1Zm-1 10 12 1-1 7-12-1Zm-1 10 12 1-.3 3-12-1Z" />
      <path d="m13 10 3-1 3 2m-7 10 3-1 3 2" />
    </svg>
  );
}
export function BoothDrawing() {
  return (
    <svg
      className="booth-drawing"
      viewBox="0 0 430 460"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-label="Hand-drawn photobooth with a pink curtain and little hamster"
    >
      <path d="m76 8 280 2 1 62-282-1Z" fill="var(--background)" />
      <path d="m82 15 268 1-1 40-267-1Z" />
      <text
        x="216"
        y="43"
        textAnchor="middle"
        stroke="none"
        fill="currentColor"
        fontFamily="Gaegu"
        fontSize="32"
      >
        PHOTOBOOTH
      </text>
      <path d="m104 71 1 12m220-10v11" />
      <path d="M25 85 410 87l-2 334-384-2Z" fill="var(--background)" />
      <path d="m26 107 382 2M177 108l-1 311m160-310-1 311" />
      <path
        d="m189 110 137 1-1 266c-14 5-25 2-31-4-13 8-27 7-38-1-15 6-30 7-44-1-7 4-16 4-23 1Z"
        fill="var(--primary)"
      />
      <path d="M211 111c-13 42 16 60 3 101s10 73 2 116m26-216c-9 35 10 52 2 85s10 64 2 97 8 50 8 76m22-258c-11 31 10 50 1 83s13 61 3 87 3 58 13 90m16-260c-5 26 2 46-1 77s4 48-2 75 2 68 2 86" />
      <path d="m43 130 115 1 1 128-117-1Z" fill="var(--paper)" />
      <path d="m49 138 102 1-1 92-101-1Z" />
      <g transform="translate(61 151) rotate(-8)">
        <path d="M0 0h25v76H0Z" />
        <path d="M4 5h17v12H4Zm0 17h17v12H4Zm0 17h17v12H4Zm0 17h17v12H4Z" fill="var(--secondary)" />
        <path d="m8 9 3 4 6-2m-9 15 3 3 6-3m-9 17 3 3 6-2m-9 15 3 2 6-3" />
      </g>
      <g transform="translate(99 146) rotate(6)">
        <path d="M0 0h25v76H0Z" />
        <path d="M4 5h17v12H4Zm0 17h17v12H4Zm0 17h17v12H4Zm0 17h17v12H4Z" fill="var(--blue)" />
        <path d="m8 9 3 4 6-2m-9 15 3 3 6-3m-9 17 3 3 6-2m-9 15 3 2 6-3" />
      </g>
      <path d="m78 282 35 1-1 59-33-1Z" />
      <path d="m84 289 24 1-1 8-22-1Zm3 18 16 1-1 25H87Z" />
      <path d="m92 311 0 17m5-17v17" />
      <circle cx="102" cy="294" r="1" />
      <path
        d="M231 375q30-13 61 0l1 11q-30 14-63 0Zm29 21 1 33m-23 7q22-12 45-1l3 5h-51Z"
        fill="var(--background)"
      />
      <path d="m353 131 38 1-1 104-39-1Z" fill="var(--blue)" />
      <path d="m361 145 13-8m-8 13 11-7m-17 81 13-8m-8 13 11-7" />
      <g transform="translate(350 351)">
        <path
          d="M5 18C-5 8 6 0 12 9c9-4 17-4 24 1 7-11 17-2 10 9 12 22 4 41-22 41S-8 39 5 18Z"
          fill="var(--secondary)"
        />
        <circle cx="15" cy="30" r="1.5" />
        <circle cx="33" cy="30" r="1.5" />
        <path d="m22 37 3 2 3-2m-6 8q4 4 8-1" />
        <path d="M10 53 5 58m29-6 8 6" />
      </g>
      <path d="m13 31 0 13m-6-6h13m388 21 2 8m-6-3 9-2m14 258v13m-6-6h12" />
    </svg>
  );
}
