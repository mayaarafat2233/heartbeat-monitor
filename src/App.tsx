import { useEffect, useState } from "react";

type Service = {
  id: string;
  status: "ONLINE" | "OFFLINE";
  ping: number;
  lastSeen: string;
};

export default function App() {
  const [services, setServices] = useState<Service[]>([
    {
      id: "Auth Service",
      status: "ONLINE",
      ping: 23,
      lastSeen: new Date().toLocaleTimeString(),
    },
    {
      id: "Payment Service",
      status: "ONLINE",
      ping: 45,
      lastSeen: new Date().toLocaleTimeString(),
    },
    {
      id: "Notification Service",
      status: "ONLINE",
      ping: 17,
      lastSeen: new Date().toLocaleTimeString(),
    },
    {
      id: "Ticket Service",
      status: "ONLINE",
      ping: 31,
      lastSeen: new Date().toLocaleTimeString(),
    },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setServices((prev) =>
        prev.map((service) =>
          service.status === "ONLINE"
            ? {
                ...service,
                ping: Math.floor(Math.random() * 100) + 10,
                lastSeen: new Date().toLocaleTimeString(),
              }
            : service
        )
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const toggleService = (id: string) => {
    setServices((prev) =>
      prev.map((service) =>
        service.id === id
          ? {
              ...service,
              status:
                service.status === "ONLINE"
                  ? "OFFLINE"
                  : "ONLINE",
            }
          : service
      )
    );
  };

  const online = services.filter(
    (s) => s.status === "ONLINE"
  ).length;

  const offline = services.filter(
    (s) => s.status === "OFFLINE"
  ).length;

  return (
    <div
      style={{
        padding: 30,
        fontFamily: "Arial",
        maxWidth: 1000,
        margin: "auto",
      }}
    >
      <h1>
        Resilient Microservice Heartbeat &
        Probing Monitor
      </h1>

      <div
        style={{
          display: "flex",
          gap: 20,
          marginBottom: 25,
        }}
      >
        <div>
          <h3>Online Services</h3>
          <h2>{online}</h2>
        </div>

        <div>
          <h3>Offline Services</h3>
          <h2>{offline}</h2>
        </div>
      </div>

      {services.map((service) => (
        <div
          key={service.id}
          style={{
            border: "1px solid #ddd",
            padding: 15,
            borderRadius: 10,
            marginBottom: 15,
          }}
        >
          <h2>{service.id}</h2>

          <p>
            Status:
            <strong
              style={{
                color:
                  service.status === "ONLINE"
                    ? "green"
                    : "red",
                marginLeft: 10,
              }}
            >
              {service.status}
            </strong>
          </p>

          <p>
            Ping: {service.ping} ms
          </p>

          <p>
            Last Heartbeat:
            {service.lastSeen}
          </p>

          <button
            onClick={() =>
              toggleService(service.id)
            }
          >
            {service.status === "ONLINE"
              ? "Simulate Failure"
              : "Recover Service"}
          </button>
        </div>
      ))}
    </div>
  );
}