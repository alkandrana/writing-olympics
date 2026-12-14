export default function ProgressBar({percent, min = 0, max = 100}) {
    return (
        <div className="progress">
            <div
                className="progress-bar"
                role="progressbar"
                style={{
                    width:
                        percent + "%",
                }}
                aria-valuenow={percent}
                aria-valuemin={min}
                aria-valuemax={max}
            ></div>
        </div>
    )
}