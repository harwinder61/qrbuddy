"use client";

export function WhatsAppButton() {
  const WHATSAPP_NUMBER = "917210000700";

  const message = encodeURIComponent(
    "Hello Intellisia Technologies, I would like to know more about Qrbuddy."
  );

  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Intellisia Technologies on WhatsApp"
      className="
        fixed
        bottom-6
        right-6
        z-[9999]
        flex
        h-[60px]
        w-[60px]
        items-center
        justify-center
        rounded-full
        bg-[#25D366]
        shadow-[0_8px_25px_rgba(37,211,102,0.28)]
        transition-all
        duration-300
        hover:-translate-y-1
        hover:scale-105
        hover:shadow-[0_12px_30px_rgba(37,211,102,0.4)]
        sm:bottom-7
        sm:right-7
        sm:h-16
        sm:w-16
      "
    >
      <svg
        viewBox="0 0 32 32"
        className="h-[31px] w-[31px] text-white sm:h-[34px] sm:w-[34px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M16 3.2C8.93 3.2 3.2 8.93 3.2 16c0 2.26.59 4.39 1.62 6.24L3.3 28.7l6.62-1.74A12.73 12.73 0 0 0 16 28.8c7.07 0 12.8-5.73 12.8-12.8S23.07 3.2 16 3.2Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        <path
          d="M12.3 10.7c-.3-.66-.62-.68-.9-.69h-.76c-.27 0-.7.1-1.07.5-.37.4-1.4 1.37-1.4 3.34s1.43 3.87 1.63 4.14c.2.27 2.76 4.42 6.8 6.02 3.36 1.33 4.04 1.07 4.77 1 .73-.07 2.35-.96 2.68-1.88.33-.92.33-1.71.23-1.88-.1-.17-.37-.27-.77-.47-.4-.2-2.35-1.16-2.72-1.29-.37-.13-.63-.2-.9.2-.27.4-1.03 1.29-1.27 1.55-.23.27-.47.3-.87.1-.4-.2-1.68-.62-3.2-1.98-1.18-1.05-1.98-2.35-2.21-2.75-.23-.4-.02-.62.18-.82.18-.18.4-.47.6-.7.2-.23.27-.4.4-.67.13-.27.07-.5-.03-.7-.1-.2-.88-2.16-1.2-2.96Z"
          fill="currentColor"
        />
      </svg>
    </a>
  );
}