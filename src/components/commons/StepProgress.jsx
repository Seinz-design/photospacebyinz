const StepProgress = ({ currentStep = 1, totalSteps = 5 }) => {
    const steps = Array.from({ length: totalSteps }, (_, i) => i + 1)

    return (
        <div
            className="flex items-center justify-center"
            role="progressbar"
            aria-valuenow={currentStep}
            aria-valuemin={1}
            aria-valuemax={totalSteps}
            aria-label={`Langkah ${currentStep} dari ${totalSteps}`}
        >
            {steps.map((step, index) => {
                const isActive = step === currentStep
                const isCompleted = step < currentStep

                return (
                    <div key={step} className="flex items-center">
                        <span
                            className={`block size-2.5 rounded-full transition-colors sm:size-3 ${
                                isActive || isCompleted
                                    ? 'bg-brand'
                                    : 'bg-ink/15'
                            }`}
                        />
                        {index < totalSteps - 1 && (
                            <span
                                className={`h-px w-6 sm:w-9 ${
                                    isCompleted ? 'bg-brand/40' : 'bg-ink/10'
                                }`}
                            />
                        )}
                    </div>
                )
            })}
        </div>
    )
}

export default StepProgress
