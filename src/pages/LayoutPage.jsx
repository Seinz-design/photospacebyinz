import PageLayout from '../components/commons/PageLayout'
import Navbar from '../components/commons/Navbar'
import Button from '../components/commons/Button'
import StepProgress from '../components/commons/StepProgress'
import LayoutOptionCard from '../components/layout/LayoutOptionCard'
import { ArrowRightIcon } from '../components/commons/Icons'
import usePhotoboothStore, { LAYOUT_OPTIONS } from '../store/usePhotoboothStore'

const LayoutPage = () => {
    const selectedLayout = usePhotoboothStore((state) => state.selectedLayout)
    const setSelectedLayout = usePhotoboothStore((state) => state.setSelectedLayout)

    return (
        <PageLayout
            title="Pilih Layout"
            className="relative flex flex-col overflow-hidden bg-canvas font-sans text-ink"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-ink/[0.025] sm:size-96"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-28 -left-24 size-72 rounded-full bg-ink/[0.025] sm:size-96"
            />

            <Navbar variant="flow" />

            <section className="relative z-10 mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center px-5 pt-2 pb-10 sm:px-6 sm:pb-14">
                <StepProgress currentStep={1} totalSteps={5} />

                <div className="mt-6 text-center sm:mt-8">
                    <h1 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
                        Pilih Layout
                    </h1>
                    <p className="mt-1.5 text-sm text-ink/60 sm:mt-2 sm:text-base">
                        Tentukan susunan foto yang kamu mau
                    </p>
                </div>

                <div
                    role="radiogroup"
                    aria-label="Pilihan layout foto"
                    className="mt-7 grid w-full grid-cols-2 gap-3 sm:mt-9 sm:gap-5"
                >
                    {LAYOUT_OPTIONS.map((option) => (
                        <LayoutOptionCard
                            key={option.id}
                            option={option}
                            selected={selectedLayout === option.id}
                            onSelect={setSelectedLayout}
                        />
                    ))}
                </div>

                <Button to="/camera" className="mt-8 w-full sm:mt-10 sm:w-80">
                    Mulai Foto
                    <ArrowRightIcon />
                </Button>
            </section>
        </PageLayout>
    )
}

export default LayoutPage
