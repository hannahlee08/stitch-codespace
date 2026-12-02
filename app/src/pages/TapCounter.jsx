import { useEffect, useState } from 'react'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import CounterButton from '../components/CounterButton.jsx'
import StepInput from '../components/StepInput.jsx'
import { counterText, startCount, startStep } from '../data/counter.js'

export default function TapCounter() {
  const [count, setCount] = useState(startCount)
  const [changes, setChanges] = useState(0)
  const [pulse, setPulse] = useState(false)
  const [stepText, setStepText] = useState(String(startStep))

  // Use the typed step if it's a whole number of 1 or more; otherwise use 1.
  const typed = parseInt(stepText, 10)
  const step = Number.isNaN(typed) || typed < 1 ? 1 : typed

  // Make the number grow a little for a moment after each tap.
  useEffect(() => {
    if (!pulse) return
    const timer = setTimeout(() => setPulse(false), 90)
    return () => clearTimeout(timer)
  }, [pulse])

  function change(newCount) {
    setCount(newCount)
    setChanges((c) => c + 1)
    setPulse(true)
  }

  return (
    <div className="min-h-screen flex flex-col justify-between px-lg py-xl md:px-2xl md:py-2xl max-w-5xl mx-auto">
      <Header title={counterText.appName} tag={counterText.tag} />

      <main className="my-auto py-2xl">
        <section
          aria-label="Counter instrument"
          className="grid grid-cols-1 md:grid-cols-12 border border-light-outline-variant rounded bg-light-surface-container-lowest overflow-hidden"
        >
          {/* Left side: the big number */}
          <div className="md:col-span-7 p-xl md:p-3xl flex flex-col justify-between gap-2xl border-b md:border-b-0 md:border-r border-light-outline-variant bg-light-surface-container-lowest">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-wider">
                {counterText.countLabel}
              </span>
            </div>

            <div className="py-lg">
              <p
                aria-live="polite"
                className="counter-motion font-display text-display-xl-mobile md:text-display-xl text-light-on-surface tabular-nums select-none transition-transform duration-100 ease-state-change"
                style={{ transform: pulse ? 'scale(1.03)' : 'scale(1)' }}
              >
                {count}
              </p>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {counterText.helpText}
            </p>
          </div>

          {/* Right side: the buttons */}
          <div className="md:col-span-5 p-xl md:p-2xl bg-light-surface-container-low flex flex-col justify-center gap-lg">
            <StepInput
              label={counterText.stepLabel}
              help={counterText.stepHelp}
              value={stepText}
              onChange={setStepText}
            />

            <div className="flex flex-col gap-md">
              <CounterButton icon="add" label={counterText.increase} variant="primary" onClick={() => change(count + step)} />
              <CounterButton icon="remove" label={counterText.decrease} variant="secondary" onClick={() => change(count - step)} />
            </div>

            <div className="pt-md border-t border-light-outline-variant flex items-center justify-between">
              <CounterButton
                icon="restart_alt"
                label={counterText.clear}
                variant="tertiary"
                onClick={() => {
                  if (count !== 0) change(0)
                }}
              />
            </div>
          </div>
        </section>
      </main>

      <Footer status={counterText.status} changes={changes} />
    </div>
  )
}
