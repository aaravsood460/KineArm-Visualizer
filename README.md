# KineArm Visualizer
### Interactive 2-Link Robotic Arm Simulator

**Bridging mechanical engineering, applied physics, and interactive software.**

<p align="center">
  <a href="https://kinearm-visualizer-phi.vercel.app/">🚀 Explore the Live Simulator</a>
  &nbsp; | &nbsp;
  <a href="https://github.com/aaravsood460/KineArm-Visualizer">View Source Code</a>
</p>

<p align="center">
  <img src="docs/images/kinearm-overview.png" alt="KineArm Visualizer" width="100%">
</p>

---

## About the Project

How can mathematical equations be translated into something you can actually see, control, and experiment with?

**KineArm Visualizer** is an interactive robotic arm simulator designed to explore the fundamentals of forward kinematics through a two-link mechanical system.

Developed out of my interest in mechanical engineering, robotics, and applied physics, this project brings together mathematical modeling and software development to demonstrate how changes in joint angles and link lengths affect a robotic arm's position.

Rather than limiting kinematics to equations on paper, KineArm provides a visual environment where users can adjust parameters, experiment with different configurations, and observe the resulting motion in real time.

The goal was to build more than a visualization: it was to create an interactive tool that connects the mathematics behind mechanical systems to their behavior.

## The Simulator

<p align="center">
  <img src="docs/images/kinearm-overview.png" alt="Main KineArm simulator interface" width="95%">
</p>

<p align="center">
  <em>The main workspace displays the robotic arm and its configuration.</em>
</p>

<p align="center">
  <img src="docs/images/kinearm-controls.png" alt="KineArm adjustable controls" width="95%">
</p>

<p align="center">
  <em>Interactive controls allow users to experiment with joint angles and link lengths.</em>
</p>

## Core Features

| Feature | Description |
|---|---|
| Two-Link Robotic Arm | Models a planar robotic arm with two connected segments. |
| Adjustable Joint Angles | Changes the rotational position of each joint. |
| Customizable Link Lengths | Allows experimentation with different arm dimensions. |
| Forward Kinematics | Calculates the end-effector position from the arm's configuration. |
| Real-Time Visualization | Updates the visual model as parameters change. |
| Coordinate Tracking | Represents the end effector's position within the workspace. |

## Engineering Behind the Simulation

At the center of KineArm is **forward kinematics**, a fundamental principle in robotics used to determine an end effector's position from known joint angles and link dimensions.

The simulator models two connected links:

- \(L_1\): Length of the first link.
- \(L_2\): Length of the second link.
- \(\theta_1\): First joint angle.
- \(\theta_2\): Second joint angle, measured relative to the first link.

## Technology Stack

| Technology | Application |
|---|---|
| React | Interactive user interface and component architecture |
| JavaScript (ES6+) | Kinematic calculations and application logic |
| HTML5 Canvas | Robotic arm rendering and coordinate visualization |
| CSS3 | Interface design and styling |
| Bootstrap | Responsive layout and interface components |

## Engineering Concepts

KineArm brings together several foundational engineering and computational concepts:

**Mechanical Engineering**
- Robotic arm geometry and joint configurations.
- Link dimensions and end-effector positioning.
- Planar mechanical systems.

**Applied Mathematics & Physics**
- Trigonometric relationships.
- Cartesian coordinate systems.
- Angular measurements and rotational motion.
- Forward kinematics.

**Computer Science**
- Computational modeling.
- Interactive application development.
- Real-time parameter updates.
- Visual representation of mathematical calculations.

## About the Developer

**Aarav Sood | Aspiring Mechanical Engineer**

I am interested in the intersection of mechanical engineering, robotics, and computer science, particularly how computational tools can be used to model and understand physical systems.

KineArm Visualizer reflects that interest by combining concepts from physics and mathematics with software development to create an interactive engineering application.

**Connect:** [GitHub Profile](https://github.com/aaravsood460)

---

<p align="center">
  <strong>KineArm Visualizer</strong>
  <br>
  
