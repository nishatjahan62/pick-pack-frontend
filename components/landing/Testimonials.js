
'use client'

import { FiStar } from 'react-icons/fi'
import { motion, useReducedMotion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectCoverflow } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/effect-coverflow'

const testimonials = [
  {
    name: 'Rafiul Islam',
    role: 'Shop Owner, Dhaka',
    avatar: 'R',
    color: 'bg-green-100 text-green-800 dark:bg-green-400/15 dark:text-green-300',
    rating: 5,
    comment:
      'pick&pack has completely changed how I manage my inventory. Stock alerts save me every week!',
  },
  {
    name: 'Nusrat Jahan',
    role: 'Inventory Manager, Chittagong',
    avatar: 'N',
    color: 'bg-yellow-100 text-yellow-900 dark:bg-yellow-400/15 dark:text-yellow-200',
    rating: 5,
    comment:
      'The order management is super clean. Auto stock deduction means I never oversell anymore.',
  },
  {
    name: 'Tanvir Ahmed',
    role: 'E-commerce Seller, Sylhet',
    avatar: 'T',
    color: 'bg-green-100 text-green-800 dark:bg-green-400/15 dark:text-green-300',
    rating: 5,
    comment:
      'Dashboard gives me everything at a glance. Revenue, orders, low stock — all in one place.',
  },
  {
    name: 'Farhana Rahman',
    role: 'Retail Business Owner, Rajshahi',
    avatar: 'F',
    color: 'bg-yellow-100 text-yellow-900 dark:bg-yellow-400/15 dark:text-yellow-200',
    rating: 5,
    comment:
      'Managing multiple products is now much easier. The organized dashboard saves me valuable time.',
  },
  {
    name: 'Mahmud Hasan',
    role: 'Online Store Owner, Khulna',
    avatar: 'M',
    color: 'bg-green-100 text-green-800 dark:bg-green-400/15 dark:text-green-300',
    rating: 5,
    comment:
      'I can track orders and stock levels from one place. It makes my daily business operations much smoother.',
  },
]

export default function Testimonials() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="overflow-hidden bg-[#F5F7F3] px-5 py-20 transition-colors duration-300 dark:bg-[#171F1B] sm:px-8 sm:py-24 lg:px-10">

      <div className="mx-auto w-full max-w-7xl">

        {/* Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
          whileInView={
            shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
          }
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <div className="mb-4 inline-flex items-center rounded-full border border-[#CFE2D3] bg-[#EFF8F0] px-4 py-2 text-xs font-bold tracking-widest text-[#237A50] dark:border-[#3C5A46] dark:bg-[#25352A] dark:text-[#75C99A]">
            COMMUNITY STORIES
          </div>

          <h2 className="mb-4 text-3xl font-bold tracking-tight text-[#17251D] dark:text-[#F1F5F0] sm:text-4xl">
            Loved by{' '}
            <span className="text-[#237A50] dark:text-[#75C99A]">
              inventory managers
            </span>
          </h2>

          <p className="mx-auto max-w-md text-sm leading-7 text-[#59675D] dark:text-[#B5C1B7] sm:text-base">
            Real feedback from people who use pick&pack every day.
          </p>
        </motion.div>

        {/* Center-Focused Testimonial Slider */}
        <div className="mx-auto w-full">

          <Swiper
            modules={[Autoplay, EffectCoverflow]}
            effect="coverflow"
            centeredSlides
            grabCursor
            loop
            speed={900}
            autoplay={
              shouldReduceMotion
                ? false
                : {
                    delay: 1800,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: false,
                    waitForTransition: true,
                  }
            }
            slidesPerView={1}
            spaceBetween={20}
            breakpoints={{
              640: {
                slidesPerView: 1.5,
                spaceBetween: 24,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 24,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 28,
              },
            }}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 100,
              modifier: 1.5,
              slideShadows: false,
            }}
            className="!overflow-visible !pb-10"
          >

            {testimonials.map((t) => (
              <SwiperSlide
                key={t.name}
                className="!h-auto"
              >
                {({ isActive }) => (
                  <motion.div
                    animate={{
                      scale: isActive ? 1 : 0.94,
                      opacity: isActive ? 1 : 0.72,
                    }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className={`flex h-full min-h-[290px] flex-col rounded-2xl border p-6 transition-colors duration-300 sm:p-7 ${
                      isActive
                        ? 'border-[#237A50] bg-white shadow-[0_12px_35px_rgba(35,122,80,0.14)] ring-1 ring-[#237A50]/20 dark:border-[#75C99A] dark:bg-[#25352A] dark:shadow-[0_12px_35px_rgba(0,0,0,0.2)] dark:ring-[#75C99A]/20'
                        : 'border-[#D9E1D9] bg-white shadow-sm dark:border-[#39483E] dark:bg-[#222D26]'
                    }`}
                  >

                    {/* Active Card Indicator */}
                    <div className="mb-5 flex items-center justify-between">

                      <div
                        className="flex items-center gap-1"
                        role="img"
                        aria-label={`${t.rating} out of 5 stars`}
                      >
                        {Array.from({ length: t.rating }).map((_, j) => (
                          <FiStar
                            key={j}
                            size={16}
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

                    {/* Comment */}
                    <p className="mb-8 flex-1 text-sm leading-7 text-[#59675D] dark:text-[#D0D9D1] sm:text-base">
                      &ldquo;{t.comment}&rdquo;
                    </p>

                    {/* Author */}
                    <div className={`flex items-center gap-3 border-t pt-5 ${
                      isActive
                        ? 'border-[#CFE2D3] dark:border-[#49634E]'
                        : 'border-[#E3E9E3] dark:border-[#39483E]'
                    }`}>

                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold ${t.color}`}
                      >
                        {t.avatar}
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#17251D] dark:text-[#F1F5F0]">
                          {t.name}
                        </p>

                        <p className="mt-1 text-xs text-[#718075] dark:text-[#AAB8AC]">
                          {t.role}
                        </p>
                      </div>

                    </div>

                  </motion.div>
                )}
              </SwiperSlide>
            ))}

          </Swiper>

        </div>

      </div>
    </section>
  )
}