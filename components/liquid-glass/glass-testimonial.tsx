"use client";

import { MediaOptic } from "./lanes/media/optic";
import {
  forwardRef,
  useEffect,
  useState,
  type ComponentPropsWithoutRef,
} from "react";
import Image from "next/image";

import { cn } from "@/lib/cn";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

export type TestimonialItem = {
  quote: string;
  name: string;
  role: string;
  rating?: number;
  avatar?: string;
};

export type TestimonialCardProps = Readonly<
  {
    testimonials?: TestimonialItem[];
    quote?: string;
    name?: string;
    role?: string;
    rating?: number;
    avatar?: string;
    avatarAlt?: string;
    quoteIcon?: React.ReactNode;
    autoPlayMs?: number;
    onChange?: (index: number) => void;
  } & ComponentPropsWithoutRef<"div">
>;


const RATING_STARS = [
  "star-1",
  "star-2",
  "star-3",
  "star-4",
  "star-5",
] as const;

const defaultTestimonials: TestimonialItem[] = [
  {
    quote: "The way each component feels cohesive without being overly uniform is genuinely impressive.",
    name: "Alex Morgan",
    role: "Product Designer",
    rating: 5,
    avatar: "/profile-picture.png",
  },
  {
    quote: "The attention to detail in each component really shows, especially spacing and typography.",
    name: "Sarah Chen",
    role: "Frontend Engineer",
    rating: 5,
    avatar: "/woman.png",
  },
  {
    quote: "Clean code, zero bloat, and works seamlessly out of the box with Tailwind CSS.",
    name: "David Kim",
    role: "Tech Lead",
    rating: 5,
    avatar: "/profile-picture.png",
  },
];

// Production-ready Testimonial component — styled with Tailwind CSS.
export const TestimonialCard = forwardRef<HTMLDivElement, TestimonialCardProps>(
  (
    {
      className,
      testimonials,
      quote = defaultTestimonials[0].quote,
      name = defaultTestimonials[0].name,
      role = defaultTestimonials[0].role,
      rating = 5,
      avatar = "/profile-picture.png",
      avatarAlt = "Reviewer",
      quoteIcon,
      autoPlayMs = 6000,
      onChange,
      ...props
    },
    ref,
  ) => {
    const items =
      testimonials ??
      defaultTestimonials.map((item, index) =>
        index === 0 ? { ...item, quote, name, role, rating, avatar } : item,
      );

    const [index, setIndex] = useState(0);
    const [animating, setAnimating] = useState(false);
    const current = items[index];

    const goTo = (next: number) => {
      if (animating || next === index) return;
      setAnimating(true);
      setIndex(next);
      onChange?.(next);
      globalThis.setTimeout(() => setAnimating(false), 320);
    };

    const prev = () => goTo((index - 1 + items.length) % items.length);
    const next = () => goTo((index + 1) % items.length);

    useEffect(() => {
      if (autoPlayMs <= 0) return;
      const timer = globalThis.setInterval(() => {
        setIndex((current) => {
          const next = (current + 1) % items.length;
          onChange?.(next);
          return next;
        });
      }, autoPlayMs);
      return () => globalThis.clearInterval(timer);
    }, [autoPlayMs, items.length, onChange]);

    return (
      <div data-media-surface="plate"
        ref={ref}
        data-slot="testimonial-card"
        className={cn(
          "relative w-72 rounded-2xl border border-neutral-100 bg-white p-6 font-sans shadow-lg",
          className,
        )}
        {...props}
      >
        <MediaOptic finish="plate" lens />
        <style>{`
          @keyframes testimonial-fade {
            from { opacity: 0; transform: translateY(6px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>

        <div
          data-slot="testimonial-card-quote-icon"
          className="pointer-events-none absolute top-5 right-5 text-neutral-100 select-none"
        >
          {quoteIcon ?? <Quote size={24} />}
        </div>

        <div
          key={current.name}
          style={{ animation: "testimonial-fade 0.32s ease-out" }}
        >
          <div
            data-slot="testimonial-card-rating"
            className="mb-4 flex gap-0.5"
          >
            {RATING_STARS.slice(0, current.rating ?? 5).map((starId) => (
              <Star
                key={starId}
                size={12}
                className="text-yellow-400"
                fill="#FFD700"
              />
            ))}
          </div>

          <p
            data-slot="testimonial-card-quote"
            className="relative z-10 mb-6 text-sm leading-relaxed text-neutral-700"
          >
            {current.quote}
          </p>

          <div
            data-slot="testimonial-card-author"
            className="flex items-center gap-3 border-t border-neutral-100 pt-4"
          >
            <div
              data-slot="testimonial-card-avatar"
              className="h-10 w-10 overflow-hidden rounded-full border-2 border-neutral-100"
            >
              <Image
                src={current.avatar ?? avatar}
                alt={avatarAlt}
                width={40}
                height={40}
                className="h-full w-full object-cover"
              />
            </div>

            <div data-slot="testimonial-card-author-info">
              <p className="text-sm font-semibold text-neutral-900">
                {current.name}
              </p>
              <p className="text-[11px] text-neutral-400">{current.role}</p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex gap-1">
            {items.map((item) => (
              <button data-media-surface="key"
                key={item.name}
                type="button"
                aria-label={`Go to testimonial ${items.indexOf(item) + 1}`}
                onClick={() => goTo(items.indexOf(item))}
                className={cn(
                  "h-1.5 cursor-pointer rounded-full transition-all duration-300",
                  items.indexOf(item) === index
                    ? "w-5 bg-neutral-900"
                    : "w-1.5 bg-neutral-200 hover:bg-neutral-300",
                )}>
                <MediaOptic finish="key" />
              </button>
            ))}
          </div>

          <div className="flex gap-1">
            <button data-media-surface="key"
              type="button"
              aria-label="Previous testimonial"
              onClick={prev}
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-neutral-200 text-neutral-500 transition-colors hover:bg-neutral-50"
            >
              <MediaOptic finish="key" />
              <ChevronLeft size={14} />
            </button>
            <button data-media-surface="key"
              type="button"
              aria-label="Next testimonial"
              onClick={next}
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-neutral-200 text-neutral-500 transition-colors hover:bg-neutral-50"
            >
              <MediaOptic finish="key" />
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    );
  },
);

TestimonialCard.displayName = "TestimonialCard";

export const GlassTestimonial = TestimonialCard;
export type GlassTestimonialProps = React.ComponentPropsWithRef<typeof TestimonialCard>;
export default GlassTestimonial;
