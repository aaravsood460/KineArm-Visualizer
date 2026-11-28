
import React from "react";
import "bootstrap/dist/css/bootstrap.css";

function Datalog({ log }) {
  return (
    <section className="data-card">

      <div className="section-heading">
        <br></br>
        <br></br>
        <h2>Movement Log</h2>
        <p>Recorded robotic arm positions and coordinates.</p>
      </div>

      {log.length === 0 ? (
        <p className="empty-log">
          No movements recorded yet.<br></br> Adjust a slider to begin.
        <br></br>
        </p>
      ) : (
        <div className="table-responsive">
          <table className="movement-table">

            <thead>
              <tr>
                <th>ID</th>
                <th>Angle 1</th>
                <th>Angle 2</th>
                <th>Joint X</th>
                <th>Joint Y</th>
                <th>Tip X</th>
                <th>Tip Y</th>
              </tr>
            </thead>

            <tbody>
              {log.slice().reverse().map((entry) => (
                <tr key={entry.id}>
                  <td>{entry.id}</td>
                  <td>{entry.angle1}°</td>
                  <td>{entry.angle2}°</td>
                  <td>{entry.x1}</td>
                  <td>{entry.y1}</td>
                  <td>{entry.x2}</td>
                  <td>{entry.y2}</td>
                </tr>
              ))}
            </tbody>

          </table>
          <br></br><br></br><br></br>
        </div>
        
      )}

    </section>
  );
}

export default Datalog;
