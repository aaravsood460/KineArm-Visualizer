import React from 'react'

function Slider({ label, description, value, unit, min, max, onChange, onCommit }) {
    return (
        <div className="slider-group">
            <div className="slider-heading">
                <div>
                    <label className="slider-label">{label}</label>
                    <p className="slider-description">{description}</p>
                </div>

                <span className="slider-value">
                    {value}{unit}
                </span>
            </div>

            <input
                className="robot-slider"
                type="range"
                min={min}
                max={max}
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                onPointerUp={onCommit}
                onKeyUp={onCommit}
            />

            <div className="slider-range">
                <span>{min}{unit}</span>
                <span>{max}{unit}</span>
            </div>
        </div>
    )
}

function ControlPanel({ arm, setArm, onCommit }) {

    const set = (key) => (value) => {
        setArm(prev => ({ ...prev, [key]: value }))
    }

    return (
        <section className="control-card">

            <div className="section-heading">
                <div>
                    <h2>Joint Controls</h2>
                    <p>Adjust the dimensions and angles of your robotic arm.</p>
                </div>
            </div>

            <div className="slider-grid">

                <Slider
                    label="Link 1 Length"
                    description="Length of the first arm segment"
                    value={arm.L1}
                    unit=" units"
                    min={30}
                    max={300}
                    onChange={set("L1")}
                    onCommit={onCommit}
                />

                <Slider
                    label="Link 2 Length"
                    description="Length of the second arm segment"
                    value={arm.L2}
                    unit=" units"
                    min={40}
                    max={350}
                    onChange={set("L2")}
                    onCommit={onCommit}
                />

                <Slider
                    label="Joint 1 Angle"
                    description="Rotation of the base joint"
                    value={arm.angle1}
                    unit="°"
                    min={0}
                    max={180}
                    onChange={set("angle1")}
                    onCommit={onCommit}
                />

                <Slider
                    label="Joint 2 Angle"
                    description="Rotation of the second joint"
                    value={arm.angle2}
                    unit="°"
                    min={0}
                    max={180}
                    onChange={set("angle2")}
                    onCommit={onCommit}
                />

            </div>
        </section>
    )
}

export default ControlPanel;
