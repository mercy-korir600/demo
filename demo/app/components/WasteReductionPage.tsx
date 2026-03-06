"use client";

import { Leaf, Building2, GraduationCap, Heart } from "lucide-react";

type UnsoldItem = {
  crop: string;
  qty: string;
  daysListed: number;
  farmer: string;
  location: string;
};

type Recipient = {
  name: string;
  icon: any;
  type: string;
  capacity: string;
};

/* Simple Button Component */
function Button({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "6px 12px",
        backgroundColor: "#16a34a",
        color: "white",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "12px",
      }}
    >
      {children}
    </button>
  );
}

/* Simple Progress Bar */
function Progress({ value }: { value: number }) {
  return (
    <div
      style={{
        width: "100%",
        height: "6px",
        backgroundColor: "#e5e7eb",
        borderRadius: "4px",
      }}
    >
      <div
        style={{
          width: `${value}%`,
          height: "100%",
          backgroundColor: "#16a34a",
          borderRadius: "4px",
        }}
      />
    </div>
  );
}

const unsoldItems: UnsoldItem[] = [
  { crop: "Tomatoes", qty: "200kg", daysListed: 12, farmer: "Adebayo Farm", location: "Oyo State" },
  { crop: "Peppers", qty: "80kg", daysListed: 8, farmer: "Spice Connect", location: "Lagos State" },
  { crop: "Cassava", qty: "500kg", daysListed: 15, farmer: "Root Harvest", location: "Ondo State" },
];

const recipients: Recipient[] = [
  { name: "Lagos Food Bank", icon: Heart, type: "Food Bank", capacity: "Accepting donations" },
  { name: "Bright Future School", icon: GraduationCap, type: "School Program", capacity: "Needs 100kg grains weekly" },
  { name: "Green Earth NGO", icon: Building2, type: "NGO", capacity: "Redistributing to 5 communities" },
];

export default function WasteReductionPage() {
  return (
    <div style={{ padding: "24px", fontFamily: "Arial", display: "grid", gap: "24px" }}>
      
      <div>
        <h1 style={{ fontSize: "24px", fontWeight: "bold" }}>Waste Reduction Hub</h1>
        <p style={{ color: "gray", fontSize: "14px" }}>
          Connect unsold produce with food banks, NGOs, and feeding programs
        </p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px" }}>
        {[
          { label: "Produce Saved", value: "4,200kg", pct: 72 },
          { label: "Waste Reduced", value: "28%", pct: 28 },
          { label: "Beneficiaries", value: "1,840", pct: 85 },
        ].map((s) => (
          <div
            key={s.label}
            style={{
              padding: "16px",
              border: "1px solid #e5e7eb",
              borderRadius: "10px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "22px", fontWeight: "bold" }}>{s.value}</div>
            <div style={{ fontSize: "12px", color: "gray", margin: "6px 0 10px" }}>
              {s.label}
            </div>
            <Progress value={s.pct} />
          </div>
        ))}
      </div>

      {/* Produce At Risk */}
      <div style={{ border: "1px solid #e5e7eb", borderRadius: "10px", padding: "16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
          <Leaf size={20} />
          <h3>Produce At Risk</h3>
        </div>

        <div style={{ display: "grid", gap: "12px" }}>
          {unsoldItems.map((item) => (
            <div
              key={item.crop + item.farmer}
              style={{
                display: "flex",
                justifyContent: "space-between",
                border: "1px solid #eee",
                padding: "10px",
                borderRadius: "8px",
              }}
            >
              <div>
                <div style={{ fontWeight: "500", fontSize: "14px" }}>
                  {item.crop} — {item.qty}
                </div>
                <div style={{ fontSize: "12px", color: "gray" }}>
                  {item.farmer} · {item.location} · Listed {item.daysListed} days ago
                </div>
              </div>

              <Button>Match Recipient</Button>
            </div>
          ))}
        </div>
      </div>

      {/* Recipients */}
      <div>
        <h3 style={{ marginBottom: "16px" }}>Available Recipients</h3>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px" }}>
          {recipients.map((r) => {
            const Icon = r.icon;

            return (
              <div
                key={r.name}
                style={{
                  border: "1px solid #e5e7eb",
                  borderRadius: "10px",
                  padding: "16px",
                }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    background: "#f3f4f6",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "8px",
                    marginBottom: "10px",
                  }}
                >
                  <Icon size={18} />
                </div>

                <h4 style={{ fontSize: "14px", fontWeight: "600" }}>{r.name}</h4>
                <p style={{ fontSize: "12px", color: "gray" }}>{r.type}</p>
                <p style={{ fontSize: "12px", color: "green" }}>{r.capacity}</p>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}