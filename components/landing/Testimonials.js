
'use client'

import { useSwiperSlide, Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectCoverflow } from 'swiper/modules'
import { useReducedMotion } from 'framer-motion'
import { FiStar, FiMessageSquare } from 'react-icons/fi'

import 'swiper/css'
import 'swiper/css/effect-coverflow'

const testimonials = [
  {
    id: 1,
    name: 'Rafiul Islam',
    role: 'Shop Owner, Dhaka',
    avatar: 'R',
    color: 'bg-green-100 text-green-800 dark:bg-green-400/15 dark:text-green-300',
    rating: 5,
    comment:
      'pick&pack has completely changed how I manage my inventory. Stock alerts save me every week!',
  },
  {
    id: 2,
    name: 'Nusrat Jahan',
    role: 'Inventory Manager, Chittagong',
    avatar: 'N',
    color: 'bg-yellow-100 text-yellow-900 dark:bg-yellow-400/15 dark:text-yellow-200',
    rating: 5,
    comment:
      'The order management is super clean. Auto stock deduction means I never oversell anymore.',
  },
  {
    id: 3,
    name: 'Tanvir Ahmed',
    role: 'E-commerce Seller, Sylhet',
    avatar: 'T',
    color: 'bg-green-100 text-green-800 dark:bg-green-400/15 dark:text-green-300',
    rating: 5,
    comment:
      'Dashboard gives me everything at a glance. Revenue, orders, low stock — all in one place.',
  },
  {
    id: 4,
    name: 'Farhana Rahman',
    role: 'Retail Business Owner, Rajshahi',
    avatar: 'F',
    color: 'bg-yellow-100 text-yellow-900 dark:bg-yellow-400/15 dark:text-yellow-200',
    rating: 5,
    comment:
      'Managing multiple products is now much easier. The organized dashboard saves me valuable time.',
  },
  {
    id: 5,
    name: 'Mahmud Hasan',
    role: 'Online Store Owner, Khulna',
    avatar: 'M',
    color: 'bg-green-100 text-green-800 dark:bg-green-400/15 dark:text-green-300',
    rating: 5,
    comment:
      'I can track orders and stock levels from one place. It makes my daily business operations much smoother.',
  },
]

// Testimonial Card
const TestimonialCard = ({ testimonial }) => {
  const swiperSlide = useSwiperSlide()
  const isActive = swiperSlide.isActive

  return (
    <div
      className={`
        group flex h-full min-h-[300px] flex-col
        rounded-3xl border p-6
        transition-all duration-500 sm:p-8
        ${
          isActive
            ? 'scale-100 border-[#237A50] bg-white opacity-100 shadow-2xl ring-1 ring-[#237A50]/20 dark:border-[#75C99A] dark:bg-[#25352A] dark:ring-[#75C99A]/20'
            : 'scale-90 border-[#D9E1D9] bg-white opacity-60 shadow-sm dark:border-[#39483E] dark:bg-[#222D26]'
        }
      `}
    >
      {/* Rating */}
      <div className="mb-5 flex items-center justify-between">
        <div
          className="flex items-center gap-1"
          role="img"
          aria-label={`${testimonial.rating} out of 5 stars`}
        >
          {Array.from({ length: testimonial.rating }).map((_, index) => (
            <FiStar
              key={index}
              size={17}
              className="fill-[#EABF45] text-[#D5A92E]"
              aria-hidden="true"
            />
          ))}
        </div>

        {isActive && (
          <span className="rounded-full bg-[#EAF5EC] px-3 py-1 text-[10px] font-bold tracking-wider text-[#237A50] dark:bg-[#34523B] dark:text-[#A5DBB2]">
            FEATURED
          </span>
        )}
      </div>

      {/* Quote Icon */}
      <div className="mb-4">
        <FiMessageSquare
          size={28}
          className={
            isActive
              ? 'text-[#237A50] dark:text-[#75C99A]'
              : 'text-[#AAB8AC]'
          }
        />
      </div>

      {/* Comment */}
      <p className="mb-8 flex-1 text-center text-sm leading-7 text-[#59675D] dark:text-[#D0D9D1] sm:text-base">
        &ldquo;{testimonial.comment}&rdquo;
      </p>

      {/* Author */}
      <div
        className={`
          mt-auto flex items-center gap-3 border-t pt-5
          ${
            isActive
              ? 'border-[#CFE2D3] dark:border-[#49634E]'
              : 'border-[#E3E9E3] dark:border-[#39483E]'
          }
        `}
      >
        {/* Avatar */}
        <div
          className={`
            flex h-12 w-12 shrink-0 items-center
            justify-center rounded-full text-base font-bold
            ${testimonial.color}
          `}
        >
          {testimonial.avatar}
        </div>

        {/* Name + Role */}
        <div className="min-w-0 text-left">
          <h3 className="truncate text-sm font-bold text-[#17251D] dark:text-[#F1F5F0]">
            {testimonial.name}
          </h3>

          <p className="mt-1 text-xs text-[#718075] dark:text-[#AAB8AC]">
            {testimonial.role}
          </p>
        </div>
      </div>
    </div>
  )
}

// Main Testimonials Component
export default function Testimonials() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="overflow-hidden rounded-2xl bg-[#F5F7F3] px-4 py-16 transition-colors duration-300 dark:bg-[#171F1B] sm:px-8 sm:py-20 lg:px-10">

      <div className="mx-auto w-full max-w-7xl">

        {/* Header */}
        <div className="mb-14 text-center">

          <div className="mb-4 inline-flex items-center rounded-full border border-[#CFE2D3] bg-[#EFF8F0] px-4 py-2 text-xs font-bold tracking-widest text-[#237A50] dark:border-[#3C5A46] dark:bg-[#25352A] dark:text-[#75C99A]">
            COMMUNITY STORIES
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-[#17251D] dark:text-[#F1F5F0] sm:text-4xl">
            Loved by{' '}
            <span className="text-[#237A50] dark:text-[#75C99A]">
              inventory managers
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#59675D] dark:text-[#B5C1B7] sm:text-base">
            Real feedback from people who use pick&pack every day.
          </p>

        </div>

        {/* Slider */}
        <Swiper
          modules={[Autoplay, EffectCoverflow]}
          centeredSlides
          grabCursor
          loop
          speed={800}
          autoplay={
            shouldReduceMotion
              ? false
              : {
                  delay: 3000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: false,
                }
          }
          breakpoints={{
            0: {
              slidesPerView: 1,
              spaceBetween: 15,
              effect: 'slide',
            },
            768: {
              slidesPerView: 1,
              spaceBetween: 20,
              effect: 'slide',
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 30,
              effect: 'coverflow',
            },
          }}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 2.5,
            slideShadows: false,
          }}
          className="!overflow-visible !pb-10"
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide
              key={testimonial.id}
              className="!h-auto"
            >
              <TestimonialCard testimonial={testimonial} />
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  )
}