
import React from 'react'
import './home.css'
import {NavLink} from 'react-router-dom'

function Home() {
    return (
        <div>
            <h1>KineArm Visualizer</h1>

            <br />

            <div className="card">
                <p>2D Kinematics & Robotics Simulator</p>

                <br />

                <p>
                    A conceptual modeling environment built to apply AP Physics
                    kinematics theory to sports biomechanics. This simulator
                    maps multi-link pitching arm vector mechanics into a
                    real-time HTML Canvas to calculate precise release point
                    coordinates dynamically.
                </p>

                <br />
            </div>

            <br />
            <center>
            <button>
              <NavLink to="/main">Launch Simulator</NavLink>
            </button>
            </center>
            <footer>
                <div className="box">
                    <p>
                        Developed by Aarav Sood
                        <br />
                        <br />
                        Mechanical Engineering &
                        <br />
                        Computer Science Student
                    </p>
                </div>
            </footer>
        </div>
    )
}

export default Home
