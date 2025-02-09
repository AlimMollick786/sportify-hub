import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

// ✅ Register the necessary components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);


const Dashboard = () => {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [
      {
        label: "Users",
        data: [200, 400, 600, 800, 1000],
        backgroundColor: "#007bff",
      },
    ],
  };

  return (
    <Container fluid>
      {/* Stats Cards */}
      <Row className="mt-4">
        <Col md={3}>
          <div className="stats-box">
            <h4>+55%</h4>
            <p>Growth</p>
          </div>
        </Col>
        <Col md={3}>
          <div className="stats-box">
            <h4>+3%</h4>
            <p>Revenue</p>
          </div>
        </Col>
        <Col md={3}>
          <div className="stats-box">
            <h4>-2%</h4>
            <p>Loss</p>
          </div>
        </Col>
        <Col md={3}>
          <div className="stats-box">
            <h4>+5%</h4>
            <p>Users</p>
          </div>
        </Col>
      </Row>

      {/* Information Cards */}
      <Row className="mt-4">
        <Col md={6}>
          <Card>
            <Card.Body>
              <h5 className="card-title">Build by developers</h5>
              <p>From colors, cards, and typography to complex elements.</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card>
            <Card.Body>
              <h5 className="card-title">Work with the Rockets 🚀</h5>
              <p>Wealth creation is an evolutionarily recent positive-sum game.</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Chart Section */}
      <Row className="mt-4">
        <Col md={12}>
          <Card>
            <Card.Body>
              <h5 className="card-title">User Growth</h5>
              <Bar data={data} />
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;
