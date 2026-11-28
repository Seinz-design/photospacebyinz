import { CheckIcon } from '../commons/Icons'

const LayoutPreview = ({ id, selected }) => {
    const slotColor = selected ? 'bg-ink/20' : 'bg-ink/15'

    if (id === 'strip') {
        return (
            <div className="flex flex-col items-center justify-center gap-1" aria-hidden="true">
                {[0, 1, 2, 3].map((slot) => (
                    <span
                        key={slot}
                        className={`h-5 w-11 rounded-[3px] transition-colors sm:h-6 sm:w-14 ${slotColor}`}
                    />
                ))}
            </div>
        )
    }

    return (
        <div className="grid grid-cols-2 gap-1.5" aria-hidden="true">
            {[0, 1, 2, 3].map((slot) => (
                <span
                    key={slot}
                    className={`size-9 rounded-[4px] transition-colors sm:size-12 ${slotColor}`}
                />
            ))}
        </div>
    )
}

const LayoutOptionCard = ({ option, selected, onSelect }) => {
    return (
        <button
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onSelect(option.id)}
            className={`group relative flex flex-col items-center justify-between rounded-2xl border p-4 text-center transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:p-6 ${
                selected
                    ? 'border-brand bg-brand/[0.04] ring-1 ring-brand'
                    : 'border-ink/10 bg-white hover:border-ink/25'
            }`}
        >
            <span
                className={`absolute top-3 right-3 flex size-6 items-center justify-center rounded-full bg-brand text-white transition-all sm:top-3.5 sm:right-3.5 sm:size-7 ${
                    selected ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
                }`}
                aria-hidden="true"
            >
                <CheckIcon className="size-3.5 sm:size-4" />
            </span>

            <div className="flex h-28 w-full items-center justify-center sm:h-32">
                <LayoutPreview id={option.id} selected={selected} />
            </div>

            <div className="mt-3 sm:mt-4">
                <p className="text-sm font-bold text-ink sm:text-base">
                    {option.title}
                </p>
                <p className="mt-0.5 text-xs text-ink/55 sm:text-sm">
                    {option.description}
                </p>
            </div>
        </button>
    )
}

export default LayoutOptionCard
