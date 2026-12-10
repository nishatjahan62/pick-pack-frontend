
'use client'

import { useEffect, useState, useRef } from 'react'
import {
  FiPackage,
  FiShoppingCart,
  FiGrid,
  FiActivity,
  FiBox,
  FiLayers,
  FiArrowUpRight,
  FiCheckCircle,
} from 'react-icons/fi'
import { motion, useReducedMotion } from 'framer-motion'

const statsConfig = [
  {
    key: 'products',
    label: 'Total Products',
    value: 2500,
    icon: FiPackage,
    accent: 'green',
  },
  {
    key: 'orders',
    label: 'Total Orders',
    value: 1200,
    icon: FiShoppingCart,
    accent: 'yellow',
  },
  {
    key: 'categories',
    label: 'Categories',
    value: 50,
    icon: FiGrid,
    accent: 'green',
  },
]

function CountUp({ target, active, shouldReduceMotion }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!active || shouldReduceMotion) return

    let startTime = null
    let animationFrame

    const duration = 1600

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      )

      setCount(Math.floor(progress * target))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationFrame)
  }, [target, active, shouldReduceMotion])

  const displayValue = shouldReduceMotion
    ? target
    : active
      ? count
      : 0

  return <>{displayValue.toLocaleString()}+</>
}

export default function Stats() {
  const [isVisible, setIsVisible] = useState(false)

  const sectionRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    observer.observe(section)

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-[#F5F7F3] px-6 py-20 transition-colors duration-300 dark:bg-[#171F1B] sm:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Main Layout */}
        <div className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-12">

          {/* LEFT: Heading + Statistics */}
          <div className="flex h-full flex-col justify-between">

            {/* Heading */}
            <div className="mb-8 lg:mb-0">

              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D9E1D9] bg-white px-4 py-2 text-xs font-bold tracking-widest text-[#237A50] dark:border-[#39483E] dark:bg-[#222D26] dark:text-[#75C99A]">
                <FiActivity size={14} />
                PLATFORM OVERVIEW
              </div>

              <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#17251D] dark:text-[#F1F5F0] sm:text-4xl lg:text-5xl">
                Your inventory,
                <span className="block text-[#237A50] dark:text-[#75C99A]">
                  at a glance.
                </span>
              </h2>

              <p className="mt-4 max-w-md text-sm leading-7 text-[#59675D] dark:text-[#B5C1B7] sm:text-base">
                Get a clear overview of your products, orders, and
                categories. Everything important, all in one place.
              </p>

            </div>

            {/* Statistics Cards */}
            <div className="flex flex-1 flex-col justify-between gap-4 lg:pt-8">

              {statsConfig.map((item, index) => {
                const Icon = item.icon
                const isYellow = item.accent === 'yellow'

                return (
                  <motion.div
                    key={item.key}
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, x: -20 }
                    }
                    animate={
                      isVisible && !shouldReduceMotion
                        ? { opacity: 1, x: 0 }
                        : undefined
                    }
                    transition={{
                      duration: 0.45,
                      delay: index * 0.12,
                    }}
                    className={`flex min-h-[76px] items-center justify-between rounded-2xl border px-4 py-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:px-5 ${
                      isYellow
                        ? 'border-[#E9DDAF] bg-[#FFF9E8] dark:border-[#665A35] dark:bg-[#302C20]'
                        : 'border-[#CFE2D3] bg-[#EAF5EC] dark:border-[#3C5A46] dark:bg-[#223128]'
                    }`}
                  >

                    <div className="flex items-center gap-3">

                      {/* Icon */}
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                          isYellow
                            ? 'bg-[#EABF45]/20 text-[#98700C] dark:text-[#F0CE70]'
                            : 'bg-[#237A50]/10 text-[#237A50] dark:text-[#75C99A]'
                        }`}
                      >
                        <Icon size={20} />
                      </div>

                      {/* Label + Value */}
                      <div>
                        <p className="text-xs font-medium text-[#59675D] dark:text-[#B5C1B7] sm:text-sm">
                          {item.label}
                        </p>

                        <div className="mt-0.5 text-2xl font-bold tracking-tight text-[#17251D] dark:text-[#F1F5F0]">
                          <CountUp
                            target={item.value}
                            active={isVisible}
                            shouldReduceMotion={shouldReduceMotion}
                          />
                        </div>
                      </div>

                    </div>

                    {/* Arrow Icon */}
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                        isYellow
                          ? 'bg-[#EABF45]/20 text-[#98700C] dark:text-[#F0CE70]'
                          : 'bg-[#237A50]/10 text-[#237A50] dark:text-[#75C99A]'
                      }`}
                    >
                      <FiArrowUpRight size={17} />
                    </div>

                  </motion.div>
                )
              })}

            </div>
          </div>

          {/* RIGHT: Inventory Illustration */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: 20 }
            }
            animate={
              isVisible && !shouldReduceMotion
                ? { opacity: 1, y: 0 }
                : undefined
            }
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative flex h-full w-full"
          >

            <div className="relative flex h-full min-h-[483px] w-full flex-col overflow-hidden rounded-[28px] border border-[#D5E5D8] bg-[#EAF3EB] p-6 dark:border-[#39483E] dark:bg-[#202D24] sm:p-9">

              {/* Decorative Background */}
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#B9DCC1]/40 blur-3xl dark:bg-[#315B3E]/30" />

              <div className="absolute -bottom-16 -left-12 h-48 w-48 rounded-full bg-[#EABF45]/15 blur-3xl" />

              <div className="relative z-10 flex flex-1 flex-col">

                {/* Header */}
                <div className="mb-7 flex items-center justify-between gap-3">

                  <div>
                    <p className="text-xs font-bold tracking-widest text-[#237A50] dark:text-[#75C99A]">
                      INVENTORY MANAGEMENT
                    </p>

                    <h3 className="mt-2 text-xl font-bold text-[#17251D] dark:text-[#F1F5F0] sm:text-2xl">
                      Everything organized.
                    </h3>
                  </div>

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#237A50] shadow-sm dark:bg-[#304536] dark:text-[#75C99A]">
                    <FiLayers size={23} />
                  </div>

                </div>

                {/* Inventory Illustration */}
                <div className="flex flex-1 flex-col justify-between rounded-2xl border border-[#D6E5D9] bg-[#F8FCF8]/90 p-5 dark:border-[#39483E] dark:bg-[#29372D]/90 sm:p-7">

                  {/* Illustration Header */}
                  <div className="flex items-center justify-between gap-3">

                    <div>
                      <p className="text-xs font-semibold tracking-wide text-[#718075] dark:text-[#A9B9AC]">
                        INVENTORY SPACE
                      </p>

                      <p className="mt-1 text-lg font-bold text-[#17251D] dark:text-[#F1F5F0]">
                        Product storage
                      </p>
                    </div>

                    <div className="rounded-full bg-[#DDF0E1] px-3 py-1.5 text-xs font-bold text-[#237A50] dark:bg-[#34523B] dark:text-[#A5DBB2]">
                      Organized
                    </div>

                  </div>

                  {/* Shelves */}
                  <div className="my-5 space-y-4">

                    {[0, 1, 2].map((row) => (
                      <div
                        key={row}
                        className="relative flex h-[76px] items-end justify-center gap-3 border-b-[5px] border-[#B9CDBD] pb-2 dark:border-[#536B58]"
                      >

                        {[0, 1, 2, 3, 4].map((box) => (
                          <div
                            key={box}
                            className={`relative flex h-12 flex-1 max-w-[64px] items-center justify-center rounded-t-lg border ${
                              (row + box) % 3 === 0
                                ? 'border-[#E4C875] bg-[#F6E6B3] text-[#98700C] dark:border-[#8D783E] dark:bg-[#51462B] dark:text-[#F0CE70]'
                                : (row + box) % 3 === 1
                                  ? 'border-[#A9CFB1] bg-[#D8EBDD] text-[#237A50] dark:border-[#496F50] dark:bg-[#304C37] dark:text-[#A5DBB2]'
                                  : 'border-[#C8D5C9] bg-[#E6EDE6] text-[#59715F] dark:border-[#536B58] dark:bg-[#344238] dark:text-[#B5C1B7]'
                            }`}
                          >
                            <FiPackage size={21} />
                          </div>
                        ))}

                      </div>
                    ))}

                  </div>

                  {/* Bottom Label */}
                  <div className="flex items-center justify-between gap-3">

                    <div className="flex items-center gap-2">
                      <FiBox className="text-[#237A50] dark:text-[#75C99A]" />
                      <span className="text-xs font-semibold text-[#59675D] dark:text-[#B5C1B7]">
                        Product organization
                      </span>
                    </div>

                    <FiCheckCircle
                      className="text-[#237A50] dark:text-[#75C99A]"
                      size={19}
                    />

                  </div>

                </div>

                {/* Bottom Feature Cards */}
                <div className="mt-5 grid grid-cols-2 gap-4">

                  <div className="rounded-2xl border border-[#D5E5D8] bg-white/75 p-4 dark:border-[#39483E] dark:bg-[#29372D]">

                    <FiPackage
                      className="mb-3 text-[#237A50] dark:text-[#75C99A]"
                      size={21}
                    />

                    <p className="text-xs text-[#718075] dark:text-[#A9B9AC]">
                      Product tracking
                    </p>

                    <p className="mt-1 text-sm font-bold text-[#17251D] dark:text-[#F1F5F0]">
                      Simplified
                    </p>

                  </div>

                  <div className="rounded-2xl border border-[#E9DDAF] bg-[#FFFAEC]/90 p-4 dark:border-[#665A35] dark:bg-[#302C20]">

                    <FiShoppingCart
                      className="mb-3 text-[#98700C] dark:text-[#F0CE70]"
                      size={21}
                    />

                    <p className="text-xs text-[#8C7950] dark:text-[#C8B77E]">
                      Order management
                    </p>

                    <p className="mt-1 text-sm font-bold text-[#17251D] dark:text-[#F1F5F0]">
                      Organized
                    </p>

                  </div>

                </div>

              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  )
}