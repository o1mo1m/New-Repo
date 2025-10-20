import React, { useState, useEffect } from "react";
import {
  DollarSign,
  Plane,
  CreditCard,
  Building2,
  Users,
  ArrowRight,
  Globe,
  TrendingUp,
  PieChart,
  BarChart3,
  Calendar
} from "lucide-react";

const AmexAirlineModel = () => {
  const [activeTab, setActiveTab] = useState("relationships");
  const [selectedFlow, setSelectedFlow] = useState("ticket-purchase");
  const [selectedAirline, setSelectedAirline] = useState("Delta Air Lines");
  const [timeframe, setTimeframe] = useState("annual");
  const [metrics, setMetrics] = useState({});

  const airlines = [
    { id: "delta", name: "Delta Air Lines", type: "Primary Partner", strength: 100, color: "bg-blue-600", code: "DAL" },
    { id: "american", name: "American Airlines", type: "Partner", strength: 60, color: "bg-red-500", code: "AAL" },
    { id: "united", name: "United Airlines", type: "Partner", strength: 50, color: "bg-blue-500", code: "UAL" },
    { id: "jetblue", name: "JetBlue", type: "Partner", strength: 40, color: "bg-indigo-500", code: "JBLU" },
    { id: "southwest", name: "Southwest", type: "Limited Partner", strength: 30, color: "bg-orange-500", code: "LUV" }
  ];

  const financialMetrics = {
    delta: {
      annual: { totalRevenue: 7.2, cardholders: 12.5, milesSold: 3.8, interchange: 1.2, coBrandRevenue: 4.5, loungeVisits: 2.1, awardRedemptions: 8.7 },
      quarterly: { totalRevenue: 1.8, cardholders: 12.5, milesSold: 0.95, interchange: 0.3, coBrandRevenue: 1.125, loungeVisits: 0.525, awardRedemptions: 2.175 }
    },
    american: {
      annual: { totalRevenue: 2.8, cardholders: 4.2, milesSold: 1.5, interchange: 0.6, coBrandRevenue: 1.8, loungeVisits: 0.8, awardRedemptions: 3.2 },
      quarterly: { totalRevenue: 0.7, cardholders: 4.2, milesSold: 0.375, interchange: 0.15, coBrandRevenue: 0.45, loungeVisits: 0.2, awardRedemptions: 0.8 }
    },
    united: {
      annual: { totalRevenue: 2.3, cardholders: 3.8, milesSold: 1.2, interchange: 0.5, coBrandRevenue: 1.5, loungeVisits: 0.6, awardRedemptions: 2.8 },
      quarterly: { totalRevenue: 0.575, cardholders: 3.8, milesSold: 0.3, interchange: 0.125, coBrandRevenue: 0.375, loungeVisits: 0.15, awardRedemptions: 0.7 }
    }
  };

  const cashFlows = [
    {
      id: "ticket-purchase",
      title: "Ticket Purchase Flow",
      description: "Direct flight booking transactions through AMEX cards",
      steps: [
        { party: "Cardholder", action: "Books flight using AMEX card", amount: "$500" },
        { party: "AMEX", action: "Pays airline (minus interchange)", amount: "$490" },
        { party: "Airline", action: "Receives payment, books revenue", amount: "$490" },
        { party: "AMEX", action: "Charges cardholder", amount: "$500" },
        { party: "AMEX", action: "Earns interchange fee", amount: "$10 (2%)" }
      ],
      insights: { annualValue: "~$15-20B in travel spend", amexRevenue: "$300-700M interchange", airlineBenefit: "Immediate cash flow" }
    },
    {
      id: "miles-purchase",
      title: "Miles Purchase by AMEX",
      description: "Bulk miles acquisition for cardholder rewards",
      steps: [
        { party: "AMEX", action: "Bulk purchases miles from airline", amount: "$2B/year" },
        { party: "Airline", action: "Sells miles at ~1.5-2¢ per mile", amount: "Immediate cash" },
        { party: "AMEX", action: "Issues miles to cardholders (spend bonuses)", amount: "Customer acquisition" },
        { party: "Cardholder", action: "Earns miles on card spend", amount: "1-3x per $1" },
        { party: "Airline", action: "Liability on balance sheet until redeemed", amount: "Deferred revenue" }
      ],
      insights: { annualValue: "$3.5-4B with Delta alone", amexRevenue: "Card fee revenue > $1B", airlineBenefit: "70-80% profit margins" }
    },
    {
      id: "redemption",
      title: "Miles Redemption Flow",
      description: "Cardholder reward redemption process",
      steps: [
        { party: "Cardholder", action: "Redeems miles for award ticket", amount: "25K-50K miles" },
        { party: "Airline", action: "Provides seat (marginal cost)", amount: "$50-100" },
        { party: "Airline", action: "Clears liability from books", amount: "Revenue recognition" },
        { party: "Airline", action: "Net profit per redemption", amount: "$200-400" },
        { party: "AMEX", action: "Customer loyalty maintained", amount: "Retention value" }
      ],
      insights: { annualValue: "8-10M award tickets", amexRevenue: "Increased card retention", airlineBenefit: "$375 avg profit per redemption" }
    },
    {
      id: "cobrand",
      title: "Co-Branded Card Revenue",
      description: "Partnership credit card economics",
      steps: [
        { party: "Cardholder", action: "Applies for Delta SkyMiles AMEX", amount: "$0-550 annual fee" },
        { party: "AMEX", action: "Issues card, pays acquisition bonus", amount: "70K-100K miles" },
        { party: "Delta", action: "Receives payment for miles", amount: "$1,400-2,000" },
        { party: "Cardholder", action: "Spends on card annually", amount: "$15,000 avg" },
        { party: "AMEX", action: "Shares interchange with Delta", amount: "50% split (~$225)" }
      ],
      insights: { annualValue: "Delta: $4-6B, AMEX: $2-3B", amexRevenue: "Interchange + annual fees", airlineBenefit: "Most profitable “route”" }
    }
  ];

  const parties = [
    {
      name: "American Express",
      role: "Card Issuer & Network",
      icon: "💳",
      responsibilities: [
        "Issue co-branded and proprietary cards",
        "Purchase miles in bulk from airline partners",
        "Process transactions and collect interchange fees",
        "Manage cardholder relationships",
        "Share revenue with airline partners",
        "Bear credit risk on cardholders"
      ],
      keyDesignations: ["CEO", "Chief Revenue Officer", "Partnership VP", "Treasury", "Risk Management"],
      revenueStreams: ["Interchange fees", "Annual fees", "Interest income", "Miles margin"]
    },
    {
      name: "Airlines (Delta primary)",
      role: "Service Provider & Co-Brand Partner",
      icon: "✈️",
      responsibilities: [
        "Sell miles to AMEX at wholesale rates",
        "Provide flight services and award seats",
        "Manage loyalty program operations",
        "Co-market credit cards with AMEX",
        "Maintain liability for unredeemed miles",
        "Provide partner benefits (lounge access, priority boarding)"
      ],
      keyDesignations: ["CEO", "CFO", "SVP Loyalty Programs", "Revenue Management", "Partnership Director"],
      revenueStreams: ["Miles sales", "Interchange share", "Ancillary revenue", "Award fees"]
    },
    {
      name: "Cardholders/Travelers",
      role: "Customer & Revenue Source",
      icon: "👥",
      responsibilities: [
        "Pay annual fees ($0-$695)",
        "Make purchases generating interchange",
        "Book flights and travel",
        "Accumulate and redeem miles",
        "Maintain creditworthiness"
      ],
      keyDesignations: ["Premium travelers", "Business travelers", "Leisure travelers", "Small business owners"],
      revenueStreams: ["Annual fees", "Interest payments", "Foreign transaction fees"]
    },
    {
      name: "Airports",
      role: "Infrastructure & Service Provider",
      icon: "🏢",
      responsibilities: [
        "Provide terminal space for lounges",
        "Lease space to airlines",
        "Charge landing fees and gate fees",
        "Collect passenger facility charges",
        "Provide security and operations"
      ],
      keyDesignations: ["Airport Authority CEO", "Commercial Director", "Operations VP"],
      revenueStreams: ["Lounge leases", "Landing fees", "Concession revenue", "Parking fees"]
    },
    {
      name: "Merchants/Airlines",
      role: "Transaction Acceptors",
      icon: "🏪",
      responsibilities: [
        "Accept AMEX cards for payment",
        "Pay merchant discount rate (2-3.5%)",
        "Process refunds and chargebacks",
        "Provide goods/services"
      ],
      keyDesignations: ["CFO", "Treasury", "Revenue Accounting", "Payment Processing"],
      revenueStreams: ["Ticket sales", "Ancillary services", "Loyalty program benefits"]
    }
  ];

  useEffect(() => {
    const airlineData = airlines.find((a) => a.name === selectedAirline);
    if (airlineData && financialMetrics[airlineData.id]) {
      setMetrics(financialMetrics[airlineData.id][timeframe]);
    } else {
      setMetrics({});
    }
  }, [selectedAirline, timeframe]);

  const formatNumber = (value, type = "currency") => {
    if (value === undefined || value === null) return "-";
    if (type === "currency") return `$${value}B`;
    if (type === "count") return `${value}M`;
    return value;
  };

  const MetricCard = ({ title, value, type, icon: Icon, change }) => (
    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4 text-blue-600" />
          <span className="text-sm font-medium text-gray-600">{title}</span>
        </div>
        {change !== undefined && (
          <span className={`text-xs font-medium ${change > 0 ? "text-green-600" : "text-red-600"}`}>
            {change > 0 ? "+" : ""}
            {change}%
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-gray-900">{formatNumber(value, type)}</p>
    </div>
  );

  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-50 to-blue-50 p-6 overflow-auto min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-blue-600 p-3 rounded-lg">
              <CreditCard className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900">AMEX Airline Partnership Ecosystem</h1>
              <p className="text-gray-600">Cash flows, relationships, and party responsibilities</p>
            </div>
            <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-2">
              <Calendar className="w-4 h-4 text-gray-600" />
              <select value={timeframe} onChange={(e) => setTimeframe(e.target.value)} className="bg-transparent text-sm font-medium text-gray-700 focus:outline-none">
                <option value="annual">Annual View</option>
                <option value="quarterly">Quarterly View</option>
              </select>
            </div>
          </div>

          <div className="flex gap-2 border-b">
            <button onClick={() => setActiveTab("relationships")} className={`px-4 py-2 font-medium transition-colors ${activeTab === "relationships" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-600 hover:text-gray-900"}`}>Partner Relationships</button>
            <button onClick={() => setActiveTab("cashflow")} className={`px-4 py-2 font-medium transition-colors ${activeTab === "cashflow" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-600 hover:text-gray-900"}`}>Cash Flow Models</button>
            <button onClick={() => setActiveTab("parties")} className={`px-4 py-2 font-medium transition-colors ${activeTab === "parties" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-600 hover:text-gray-900"}`}>Parties & Roles</button>
            <button onClick={() => setActiveTab("analytics")} className={`px-4 py-2 font-medium transition-colors ${activeTab === "analytics" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-600 hover:text-gray-900"}`}>Analytics</button>
          </div>
        </div>

        {/* Relationships tab content omitted for brevity in query */}
      </div>
    </div>
  );
};

export default AmexAirlineModel;